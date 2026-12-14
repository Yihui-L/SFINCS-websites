from pathlib import Path
import sys,re,h5py,numpy as np,subprocess
v=Path(sys.argv[1]).resolve()
out=Path(sys.argv[2])
out.mkdir(parents=True)
case=(v.parent/'examples/geometryScheme4_2species_noEr_withPhi1InDKE/input.namelist').read_text()
case=re.sub(r'(?i)includePhi1InKineticEquation\s*=.*','',case)
case=re.sub(r'(?i)includePhi1\s*=.*','includePhi1=.false.',case)
for name,n in [('Ntheta',7),('Nzeta',11),('Nxi',10),('Nx',5)]:case=re.sub(r'(?im)^ +'+name+r'\s*=.*','  '+name+'='+str(n),case)
case=case.split('&export_f')[0]+'&export_f\n/\n&adjointOptions\n/\n'
failures=[]
def run(label,mode,adj='',extra='',args=(),ranks=1,fail=False):
 d=out/label;d.mkdir()
 s=case.replace('&general','&general\n RHSMode='+str(mode)+'\n'+extra).replace('&adjointOptions','&adjointOptions\n '+adj)
 if label.startswith('nonlinear'):s=s.replace('includePhi1=.false.','includePhi1=.true.\n includePhi1InKineticEquation=.true.')
 if label=='adaptive':s=s.replace('&otherNumericalParameters','&otherNumericalParameters\n Nxi_for_x_option=3').replace('&export_f','&export_f\n export_delta_f=.true.\n export_f_xi_option=0')
 (d/'input.namelist').write_text(s)
 with (d/'log').open('w') as f:
    r=subprocess.run(['mpirun','-np',str(ranks),str(v),'-ksp_converged_reason',*args],cwd=d,stdout=f,stderr=subprocess.STDOUT,timeout=150)
 log=(d/'log').read_text(errors='ignore')
 try:
    with h5py.File(d/'sfincsOutput.h5') as f:
        if fail: assert r.returncode!=0 and 'finished' not in f and 'Nonlinear solve failed' in log
        else:
            assert r.returncode==0 and f['finished'][()]==1 and 'PETSC ERROR' not in log
            if mode==4:
                assert 'dParticleFluxdLambda' not in f
                val=f['dParallelFlowdLambda'][:]
                # B_mn varies over modes. I,G,iota have a single mode slot.
                assert np.isfinite(val[:,0,0,:]).all() and np.isfinite(val[0,:,0,:]).all()
                assert np.isnan(val[:,:,1,:]).all() and np.isnan(val[1:,1:,0,:]).all()
            if label.startswith('root'):
                g=f['particleFlux_vm_rN'][:,-1]
                j=np.dot(f['Zs'][:],g);assert abs(j)<=1e-12
                print(label,f['Er'][()],j)
            if label=='adaptive':assert np.isfinite(f['delta_f'][:]).all()
            if label.startswith('nonlinear'):assert f['didNonlinearCalculationConverge'][()]==1
            assert np.isnan(f['gpsiHatpsiHat'][:]).all()
    print('PASS',label,flush=True)
 except Exception as e:failures.append(label);print('FAIL',label,repr(e),r.returncode,flush=True)
run('flow',4,'adjointParallelFlowOption=.true.,.false.\n mMinAdjoint=1,mMaxAdjoint=1,nMinAdjoint=0,nMaxAdjoint=1')
run('adaptive',1)
run('nonlinear',1)
run('nonlinear_bad',1,args=['-snes_max_it','1','-snes_rtol','1e-15','-snes_atol','1e-30'],fail=True)
for o in [2,1,3]:
 run('root'+str(o),1,extra='ambipolarSolve=.true.,ambipolarSolveOption='+str(o)+', Er_min=-50,Er_max=50, NEr_ambipolarSolve=40,Er_search_tolerance_f=1e-12')

if failures: raise RuntimeError(failures)
