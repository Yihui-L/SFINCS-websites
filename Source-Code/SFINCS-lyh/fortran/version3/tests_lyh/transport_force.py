"""Compare the temperature column of RHSMode 2 to a pure x^2 drive in RHSMode 1."""
from pathlib import Path
import sys,subprocess,h5py,numpy as np,re
exe=Path(sys.argv[1]).resolve()
out=Path(sys.argv[2])
out.mkdir(parents=True,exist_ok=False)
base=(exe.parent/'examples/transportMatrix_geometryScheme2/input.namelist').read_text()
errors=[]
for T in (0.5,1.,2.):
    for mode in (2,1):
        d=out/f'T{T}_mode{mode}'
        d.mkdir()
        text=base.replace('RHSMode = 2','RHSMode = '+str(mode)).replace('THats = 1.0d+0',f'THats = {T}').replace('nHats = 1.0d+0','nHats = 0.7')
        text=text.replace('&geometryParameters','&geometryParameters\n  inputRadialCoordinateForGradients=0')
        text=text.replace('&speciesParameters',f'&speciesParameters\n  dnHatdpsiHats={1.5*0.7/T}, dTHatdpsiHats=1')
        text=text.replace('Ntheta = 15','Ntheta = 7').replace('Nzeta = 13','Nzeta = 9').replace('Nxi = 16','Nxi = 12').replace('Nx = 8','Nx = 6').replace('solverTolerance = 1d-6','solverTolerance = 1d-9')
        (d/'input.namelist').write_text(text)
        with (d/'log').open('w') as f:
            subprocess.run(['mpirun','-np','1',str(exe)],cwd=d,stdout=f,stderr=subprocess.STDOUT,timeout=120,check=True)
        with h5py.File(d/'sfincsOutput.h5') as f:
            assert f['finished'][()]==1
            values=np.array([f[k][0,mode-1] for k in ('particleFlux_vm_psiHat','heatFlux_vm_psiHat','FSABFlow')])
            if mode==2:col=values
            else:
                delta=np.max(abs(col-values)/np.maximum(abs(values),1e-22))
                print('THat',T,'RHSMode2',col,'RHSMode1',values,'max relative difference',delta,flush=True)
                errors.append(delta)
assert max(errors)<1e-6 and np.isfinite(errors).all()
