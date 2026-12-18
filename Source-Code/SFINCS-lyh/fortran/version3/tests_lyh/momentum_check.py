"""Reconstruct the E x B momentum flux from independent HDF5 moments.

Pass one or more sfincsOutput.h5 files from the examples
geometryScheme4_2species_noEr_withPhi1InDKE and/or
tokamak_1species_FPCollisions_noEr_withPhi1InDKE. No solver invocation.
Reference equations: doc/manual/version3/equations.tex (radial E x B drift)
and outputParameters.tex (flow and momentumFlux definitions).
"""
from pathlib import Path
import sys

import h5py
import numpy as np


def check(path):
    with h5py.File(path, "r") as f:
        def get(key):
            a = np.asarray(f[key][()])
            if not np.isfinite(a).all():
                raise ValueError(f"{key} contains nonfinite data")
            return a

        def last(key):
            return get(key)[..., -1]

        if get("finished") != 1 or get("includePhi1") != 1:
            raise ValueError("Expected a finished run with includePhi1 enabled")
        # h5py order is (zeta, theta, species, iteration).
        b = get("BHat")
        d = get("DHat")
        m = get("mHats")
        flow = last("flow")
        if flow.shape != (int(get("Nzeta")), int(get("Ntheta")), len(m)):
            raise ValueError("Unexpected flow dimensions")
        if flow.shape[:2] != b.shape or b.shape != d.shape:
            raise ValueError("Inconsistent angle grids")
        # Uniform periodic quadrature covers all NPeriods. Use the signed
        # Jacobian directly instead of relying on the solver's VPrimeHat.
        area = (2 * np.pi)**2
        volume = area * np.mean(1 / d)
        np.testing.assert_allclose(volume, get("VPrimeHat"), rtol=2e-12)
        # Since mBar*vBar**2 = 2*TBar, PhiBar/(vBar*BBar*RBar)
        # is alpha*Delta/2. The radial E x B velocity is independent of v.
        cross = (get("BHat_sub_theta") * last("dPhi1Hatdzeta")
                 - get("BHat_sub_zeta") * last("dPhi1Hatdtheta"))
        radial_drift = get("alpha") * get("Delta") * 0.5 * d * cross / b**2
        weight = radial_drift / (volume * d)
        expected = (weight * b)[..., None] * m * flow
        observed = last("momentumFluxBeforeSurfaceIntegral_vE")
        amps = np.max(np.abs(expected), axis=(0, 1))
        if not np.all(amps > 0):
            raise ValueError("The case has no nonzero electrostatic momentum signal for some species")
        gains = (observed * expected).sum(axis=(0, 1)) / (expected**2).sum(axis=(0, 1))
        errors = np.max(np.abs(observed - expected), axis=(0, 1)) / amps
        print(path, "momentum gains", gains, "relative Linf errors", errors, flush=True)
        np.testing.assert_allclose(errors, 0, atol=2e-11)
        np.testing.assert_equal(last("momentumFluxBeforeSurfaceIntegral_vE0"), 0.)
        # The non-Maxwellian particle and energy moments provide two further
        # independent checks. Subtract the background *discrete* moments to
        # avoid assuming exact Maxwellian quadrature at finite speed resolution.
        for label, moment in [("particle", last("densityPerturbation")),
                              ("heat", 0.75 * last("pressurePerturbation"))]:
            full = last(label + "FluxBeforeSurfaceIntegral_vE")
            base = last(label + "FluxBeforeSurfaceIntegral_vE0")
            np.testing.assert_allclose(full - base, weight[..., None] * moment,
                                       rtol=5e-11, atol=2e-13 * np.max(np.abs(full)))
        # Check surface-integral weighting and all four radial coordinates.
        # Use a normwise absolute tolerance for nearly cancelling integrals.
        integ = area * np.mean(expected, axis=(0, 1))
        s = get("psiN")
        pa = get("psiAHat")
        for coord, factor in [("psiHat", 1.), ("psiN", 1 / pa),
                              ("rN", 1 / (2 * pa * np.sqrt(s))),
                              ("rHat", get("aHat") / (2 * pa * np.sqrt(s)))]:
            def flux(component):
                return last("momentumFlux_" + component + "_" + coord)
            residual = np.abs(flux("vE") - factor * integ) / (abs(factor) * area * amps)
            np.testing.assert_allclose(residual, 0, atol=2e-11)
            np.testing.assert_equal(flux("vE0"), 0.)
            np.testing.assert_allclose(flux("vd"), flux("vm") + flux("vE"),
                                       rtol=2e-12, atol=2e-13 * np.max(np.abs(flux("vm"))))
            np.testing.assert_allclose(flux("vd1"), flux("vm"), rtol=2e-12)
        print("PASS E x B moments, surface integration and radial conversions", flush=True)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("usage: python momentum_check.py sfincsOutput.h5 [...]")
    for filename in sys.argv[1:]:
        check(Path(filename))
