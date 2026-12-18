"""Check SFINCS v3 optional diagnostics on completed, nonresonant test cases.

For Boozer input use an odd angular mesh. The pressure-anisotropy identity
checks the existing SFINCS normalization internally. It cannot establish an
absolute torque normalization or supply an NTV kernel in VMEC coordinates.
"""
import sys
import h5py
import numpy as np


def check(f):
    def get(key):
        return f[key][()]

    def require_values(available, *keys):
        predicate = np.isfinite if available else np.isnan
        for name in keys:
            if not predicate(get(name)).all():
                raise AssertionError(f"{name} availability mismatch")

    np.testing.assert_equal(get("finished"), 1)
    scheme = int(get("geometryScheme"))
    boozer = scheme in (1, 2, 3, 4, 11, 12, 13)
    if not boozer and scheme not in (5, 6, 7):
        raise ValueError(f"Unrecognized geometry scheme {scheme}")
    have_ntv = boozer and get("Nxi_for_x").max() >= 3
    have_metric = np.isfinite(get("gpsiHatpsiHat")).all()
    for name, valid in (("uHat", boozer), ("NTV", have_ntv), ("classicalFlux", have_metric)):
        np.testing.assert_equal(get(name+"Available"), 1 if valid else -1,
                                err_msg=f"Incorrect {name} availability flag")
    require_values(boozer, "uHat")
    require_values(have_ntv, "NTV", "NTVBeforeSurfaceIntegral")
    require_values(have_metric, "gpsiHatpsiHat", "classicalParticleFluxNoPhi1_psiHat",
                   "classicalHeatFluxNoPhi1_psiHat", "classicalParticleFlux_psiHat",
                   "classicalHeatFlux_psiHat")
    require_values(True, "FSABjHat", "particleFlux_vm_psiHat", "heatFlux_vm_psiHat")
    if not boozer:
        return
    # Independent Fourier solution of the magnetic differential equation
    # for u with vanishing (0,0) coefficient. np.fft uses m*theta+k*zeta.
    b = get("BHat")
    nz, nt = b.shape
    if nz % 2 == 0 or nt % 2 == 0:
        raise ValueError("This reference requires odd angular grids")
    g, i, t = get("GHat"), get("IHat"), get("iota")
    h = 1/b**2
    m = np.rint(np.fft.fftfreq(nt)*nt)[None, :]
    k = np.rint(np.fft.fftfreq(nz)*nz)[:, None]*get("NPeriods")
    denominator = k + t*m
    denominator[0, 0] = 1.
    if np.min(abs(denominator)) < 1.e-8:
        raise ValueError("This reference requires a nonresonant surface")
    u = np.fft.ifft2(-t*(g*m-i*k)/denominator*np.fft.fft2(h)).real
    np.testing.assert_allclose(get("uHat"), u, atol=2.e-11, rtol=2.e-11)
    if not have_ntv:
        return
    # Both moments use the same x^4-weighted L=2 coefficient. Its factors
    # 4*pi*(2/5) and -8*pi/5 cancel in their ratio apart from the sign.
    bt, bz = get("dBHatdtheta"), get("dBHatdzeta")
    a = (u-g*h.mean())*(t*bt+bz)
    c = t*h*(g*bt-i*bz)
    area = (2*np.pi)**2
    vp = area*np.mean(1/get("DHat"))
    p = get("pressureAnisotropy")
    pred = -((a+c)/b)[:, :, None, None]*p/vp
    scale = np.max((abs(a)+abs(c))/b)*np.max(abs(p))/abs(vp)
    np.testing.assert_allclose(get("NTVBeforeSurfaceIntegral"), pred,
                               atol=5.e-10*scale, rtol=5.e-10)
    np.testing.assert_allclose(get("NTV"), area*pred.mean(axis=(0, 1)),
                               atol=5.e-10*scale*area, rtol=5.e-10)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("usage: python ntv_check.py sfincsOutput.h5 [...]")
    for filename in sys.argv[1:]:
        with h5py.File(filename) as output:
            check(output)
        print("PASS optional diagnostics", filename, flush=True)
