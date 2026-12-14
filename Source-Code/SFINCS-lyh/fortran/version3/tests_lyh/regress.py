"""Run bundled tests in fresh directories. Capture exit status and HDF5 checks separately."""
from concurrent.futures import ThreadPoolExecutor
import os,subprocess,sys,shutil,re
from pathlib import Path
import h5py,numpy as np
exe=Path(sys.argv[1]).resolve()
base=exe.parent
dest=Path(sys.argv[2]).resolve()
dest.mkdir(parents=True)
tree=dest/'fortran/version3/examples'
tree.mkdir(parents=True)
shutil.copy2(base/'examples/testsCommon.py',tree)
(dest/'equilibria').symlink_to(base.parents[1]/'equilibria')
def run(src):
    d=tree/src.name
    d.mkdir()
    for f in ['tests.py','input.namelist']: shutil.copy2(src/f,d)
    try:
        with open(d/'output.out','w') as fh:
            rc=subprocess.run(['mpirun','-np','1',str(exe),'-ksp_converged_reason'],cwd=d,stdout=fh,stderr=subprocess.STDOUT,timeout=300).returncode
        assert rc==0, 'Solver returned '+str(rc)
        log=(d/'output.out').read_text(errors='ignore')
        assert 'PETSC ERROR' not in log and 'HDF5-DIAG' not in log
        with h5py.File(d/'sfincsOutput.h5') as f:
            assert f['finished'][()]==1
            for k in ('FSABFlow','particleFlux_vm_psiHat','heatFlux_vm_psiHat','FSABjHat'):
                assert np.isfinite(f[k][:]).all(),k
        with open(d/'tests.log','w') as fh:
            tc=subprocess.run([sys.executable,'tests.py'],cwd=d,stdout=fh,stderr=subprocess.STDOUT,timeout=90).returncode
        t=(d/'tests.log').read_text()
        assert tc==0 and 'TEST FAILED' not in t and 'Test passed:' in t, 'test status '+str(tc)
        print('PASS',src.name,t.count('Test passed:'),flush=True)
        return True
    except Exception as e:
        print('FAIL',src.name,repr(e),flush=True)
        return False
cases=[t.parent for t in sorted((base/'examples').glob('*/tests.py')) if t.parent.name.startswith(('geometryScheme4_', 'tokamak','inductive','quick','monoenergetic_geometryScheme5_netCDF','transportMatrix_geometryScheme2','monoenergetic_geometryScheme1')) and not t.parent.name.endswith('11')]
if len(sys.argv)>3:cases=[base/'examples'/a for a in sys.argv[3:]]
with ThreadPoolExecutor(3) as pool:status=list(pool.map(run,cases))
print(sum(status),'/',len(status))
sys.exit(not all(status))
