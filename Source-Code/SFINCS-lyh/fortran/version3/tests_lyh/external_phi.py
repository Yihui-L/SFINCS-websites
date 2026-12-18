"""Check external Phi1Hat geometry, metadata, interpolation and malformed input.

Run python3 external_phi.py /path/to/sfincs /new/path/to/results.
Only the seven fields specified in inputParameters.tex are supplied.
"""
from pathlib import Path
import re
import subprocess
import sys

import h5py
import numpy as np


def make_data(nt, nz, *, offset=0., endpoints=False):
    u = np.linspace(0., 2*np.pi, nt, endpoint=endpoints) + offset
    v = np.linspace(0., 2*np.pi/5, nz, endpoint=endpoints) + offset/5
    phi = 1.e-5 * (np.sin(u)[None, :] + 0.2*np.cos(5*v[:, None]))
    return dict(Ntheta=nt, Nzeta=nz, NPeriods=5, NIterations=2, theta=u, zeta=v,
                Phi1Hat=np.stack([np.zeros_like(phi), phi], axis=-1))


def check_output(f, fields):
    """Two independent 1D periodic NumPy interpolations, last record only."""
    source = fields["Phi1Hat"][:, :, -1]
    theta = f["theta"][:]
    zeta = f["zeta"][:]
    tmp = np.array([np.interp(theta, fields["theta"], values, period=2*np.pi)
                    for values in source])
    ref = np.array([np.interp(zeta, fields["zeta"], values, period=2*np.pi/5)
                    for values in tmp.T]).T
    np.testing.assert_allclose(f["Phi1Hat"][:, :, -1], ref, atol=1.e-16, rtol=1.e-11)
    for key in ("dPhi1Hatdtheta", "dPhi1Hatdzeta", "heatFlux_vm_rN", "particleFlux_vm_rN"):
        if not np.isfinite(f[key][...]).all():
            raise ValueError("Nonfinite " + key)


def main(exe, out):
    out.mkdir(parents=True, exist_ok=False)
    example = exe.parent / "examples/geometryScheme4_2species_noEr_withPhi1InDKE/input.namelist"
    text = example.read_text().split("&export_f")[0] + "&export_f\n/\n&adjointOptions\n/\n"
    text = text.replace("&physicsParameters", "&physicsParameters\n readExternalPhi1=.true.")
    for key, value in [("Ntheta", 7), ("Nzeta", 11), ("Nxi", 10), ("Nx", 5)]:
        text = re.sub(r"(?im)^ +" + key + r"\s*=.*", f"  {key}={value}", text)

    def run(label, fields, failure=None):
        directory = out / label
        directory.mkdir()
        (directory / "input.namelist").write_text(text)
        field_file = directory / "externalPhi1.h5"
        if fields is None:
            field_file.write_bytes(b"invalid external field")
        else:
            with h5py.File(field_file, "w") as f:
                for key, value in fields.items():
                    f[key] = value
        log = directory / "log"
        with log.open("w") as stream:
            status = subprocess.run(["mpirun", "-np", "1", str(exe)], cwd=directory,
                                    stdout=stream, stderr=subprocess.STDOUT, timeout=120)
        target = directory / "sfincsOutput.h5"
        if failure:
            if status.returncode == 0 or failure not in log.read_text(errors="replace"):
                raise RuntimeError(f"Expected {failure!r} in {log}")
            if target.exists():
                with h5py.File(target) as f:
                    if "finished" in f and f["finished"][()] == 1:
                        raise RuntimeError(f"{label} failed but marked successful")
        else:
            if status.returncode:
                raise RuntimeError(f"See {log}")
            with h5py.File(target) as f:
                np.testing.assert_equal(f["finished"][()], 1)
                check_output(f, fields)
        print("PASS", label, flush=True)

    base = make_data(7, 11)
    run("native", base)
    run("shifted", make_data(8, 6, offset=0.17))
    run("one_zeta", dict(make_data(6, 1), NPeriods=np.array([5])))
    run("duplicate_endpoints", make_data(9, 7, endpoints=True))
    run("bad_file", None, "Error opening file")
    run("missing_phi", {k:v for k,v in base.items() if k != "Phi1Hat"}, "Cannot open external dataset")
    run("integer_shape", dict(base, Ntheta=np.array([7, 7])), "Expected one value")
    run("fractional_integer", dict(base, Ntheta=7.5), "Invalid external integer")
    run("empty_history", dict(base, NIterations=0), "NIterations must be positive")
    run("theta_shape", dict(base, theta=np.arange(8.)), "Incorrect dimensions")
    run("rank", dict(base, Phi1Hat=base["Phi1Hat"][:, :, -1]), "Incorrect rank")
    run("axis_order", dict(base, Phi1Hat=base["Phi1Hat"].swapaxes(0, 1)), "Incorrect dimensions")
    run("bad_period", dict(base, theta=base["theta"]*0.75), "does not cover one period")
    bad = make_data(7, 11)
    bad["zeta"][1] = np.inf
    run("infinite_angle", bad, "Nonfinite external angle")
    bad = make_data(7, 11)
    bad["Phi1Hat"][0, 2, -1] = np.nan
    run("nan_phi", bad, "Nonfinite external Phi1Hat")
    bad = make_data(9, 7, endpoints=True)
    bad["Phi1Hat"][0, 2, -1] = 1.0
    run("endpoint_conflict", bad, "Inconsistent periodic zeta endpoint")


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve())
