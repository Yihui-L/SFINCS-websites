"""Perturb allocations and check unpreconditioned linear residuals at fixed field."""
import argparse
from pathlib import Path
import hashlib
import os
import re
import subprocess

import h5py
import numpy as np

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('solver', type=Path)
parser.add_argument('wout', type=Path)
parser.add_argument('out', type=Path)
parser.add_argument('--large', action='store_true', help='also solve Nx=21 with FGMRES')
args = parser.parse_args()
assert hashlib.sha256(args.wout.read_bytes()).hexdigest() == '3ff3765e5b2d49d3b48785ee917b91ba6834b6cac28c84aa93eb11c7c9c02154'
args.out.mkdir(parents=True)
inputs = Path(__file__).resolve().parent/'w7x'


def run(name, source, fill=None, budget=700, flexible=False):
    d = args.out/name
    d.mkdir()
    (d/'wout_w7x.nc').symlink_to(args.wout.resolve())
    (d/'input.namelist').write_bytes((inputs/(source+'.in')).read_bytes())
    env = os.environ.copy()
    if fill is not None:
        env['MALLOC_PERTURB_'] = str(fill)
    cmd = [str(args.solver.resolve()), '-ksp_converged_reason', '-ksp_max_it', str(budget),
           '-mat_mumps_cntl_1', '0.01', '-ksp_gmres_cgs_refinement_type', 'refine_always',
           '-ksp_pc_side', 'right', '-ksp_norm_type', 'unpreconditioned']
    if flexible:
        cmd += ['-ksp_type', 'fgmres', '-ksp_gmres_restart', str(min(850, budget)),
                '-ksp_view_final_residual']
    with (d/'output.out').open('w') as log:
        rc = subprocess.run(cmd, cwd=d, env=env, stdout=log, stderr=subprocess.STDOUT,
                            timeout=2400).returncode
    (d/'rc').write_text(str(rc))
    log = (d/'output.out').read_text(errors='replace')
    checks = re.findall(r'Linear residual check \d+ norm=\s*(\S+) rhs=\s*(\S+) limit=\s*(\S+)', log)
    assert rc == 0 and checks and log.count('Linear solve converged due to CONVERGED_') == 1, log[-1200:]
    assert 'PETSC ERROR' not in log and 'HDF5-DIAG' not in log
    r, b, lim = map(float, checks[-1])
    assert np.isfinite([r,b,lim]).all() and r <= lim and b > 0
    np.testing.assert_allclose(lim/b, 1.e-9, rtol=1.e-12, atol=0)
    with h5py.File(d/'sfincsOutput.h5') as h:
        assert h['finished'][()] == 1 and h['classicalFluxAvailable'][()] == 1
        assert h['NTVAvailable'][()] == h['uHatAvailable'][()] == -1
        assert np.isnan(h['NTV'][:]).all() and np.isnan(h['uHat'][:]).all()
        data = {k:h[k][()] for k in h if k.startswith(('classicalParticleFlux','classicalHeatFlux',
                                                     'particleFlux_vm_', 'heatFlux_vm_', 'gpsiHatpsiHat'))}
    assert len(data) >= 25 and all(np.isfinite(x).all() for x in data.values())
    print('PASS', name, 'relative residual', r/b, 'updates', len(checks)-1,
          'classical particle flux', data['classicalParticleFlux_rN'][0,-1], flush=True)
    return data


reference = run('fill0','alloc',0)
for byte in (64,255):
    result = run('fill'+str(byte),'alloc',byte)
    assert result.keys() == reference.keys()
    for key, array in result.items():
        np.testing.assert_array_equal(array, reference[key], err_msg=key)
print('PASS allocation invariance',len(reference),'datasets',flush=True)
run('xi126','xi126')
run('independent_ksp','xi126',flexible=True)
if args.large:
    run('nx21','nx21',budget=900,flexible=True)
