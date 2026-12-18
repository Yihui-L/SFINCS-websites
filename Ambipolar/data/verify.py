"""W7-X regression. Supply an executable, the pinned wout and a fresh results directory."""
from pathlib import Path
import argparse, csv, hashlib, re, subprocess
import h5py
import numpy as np

p=argparse.ArgumentParser(description=__doc__)
p.add_argument("solver",type=Path)
p.add_argument("equilibrium",type=Path)
p.add_argument("out",type=Path)
p.add_argument("--base",type=Path,default=Path(__file__).resolve().parent)
p.add_argument("--launcher",default="mpirun")
args=p.parse_args()
eq=args.equilibrium.resolve()
assert hashlib.sha256(eq.read_bytes()).hexdigest()=="3ff3765e5b2d49d3b48785ee917b91ba6834b6cac28c84aa93eb11c7c9c02154"
args.out.mkdir(parents=True,exist_ok=False)
results={}
failed=[]
def run(label,source='ordinary1',ranks=1,edits=(),flags=(),reject=None):
    text=(args.base/(source+'.in')).read_text()
    for k,v in edits:
        assert k in text,k
        text=text.replace(k,v)
    d=args.out/label
    d.mkdir()
    (d/'wout_w7x.nc').symlink_to(eq)
    (d/'input.namelist').write_text(text)
    with (d/'output.out').open('w') as log:
        proc=subprocess.run([args.launcher,'-np',str(ranks),str(args.solver.resolve()),'-ksp_converged_reason',*flags],
                 cwd=d,stdout=log,stderr=subprocess.STDOUT,timeout=600)
    log=(d/'output.out').read_text(errors='replace')
    (d/'rc').write_text(str(proc.returncode))
    path=d/'sfincsOutput.h5'
    try:
        with h5py.File(path) as f: finished='finished' in f and int(f['finished'][()])==1
    except OSError: finished=False
    if reject:
        assert proc.returncode!=0 and not finished and re.search(reject,log,re.I),log[-1000:]
        print(label,'correctly rejected',proc.returncode,flush=True)
        return
    assert proc.returncode==0 and finished and 'PETSC ERROR' not in log and 'HDF5-DIAG' not in log,log[-1300:]
    with h5py.File(path) as f:
        def value(name): return float(f[name][()])
        er,a,rho,pa=map(value,('Er','aHat','rN','psiAHat'))
        for key,ref in zip(('dPhiHatdrHat','dPhiHatdrN','dPhiHatdpsiN','dPhiHatdpsiHat'),(-er,-a*er,-a*er/(2*rho),-a*er/(2*rho*pa))):
            np.testing.assert_allclose(value(key),ref,rtol=2e-12,atol=2e-14)
        np.testing.assert_allclose(value('psiN'),rho**2)
        g,q=[f[k+'_vm_rN'][:,-1] for k in ('particleFlux','heatFlux')]
        for prefix,flux in [('particleFlux',g),('heatFlux',q)]:
            for coord,factor in [('rHat',a),('psiN',2*rho),('psiHat',2*pa*rho)]:
                np.testing.assert_allclose(f[prefix+'_vm_'+coord][:,-1],flux*factor,rtol=2e-11,atol=1e-20)
        current=f['Zs'][:]*g
        j=np.sum(current)
        eta=abs(j)/max(np.max(abs(current)),np.finfo(float).tiny)
        n=log.count('Solving with Er =')
        if n:
            assert abs(j)<=1.e-12 and 'Brent algorithm successful' in log
            assert log.count('Linear solve converged due to CONVERGED_')==n
        row=dict(case=label,ranks=ranks,ntheta=int(value('Ntheta')),nzeta=int(value('Nzeta')),nxi=int(value('Nxi')),nx=int(value('Nx')),
            trials=n,Er=er,Jr=j,eta=eta,Gamma_i=g[0],Gamma_e=g[1],Q_i=q[0],Q_e=q[1],dPhiHatdrN=value('dPhiHatdrN'))
        assert np.isfinite(list(row.values())[1:]).all()
        results[label]=row
        print(label,n,er,eta,q,flush=True)

def check(*a,**kw):
    try: run(*a,**kw)
    except Exception as exc:
        failed.append(a[0])
        print(a[0],'FAILED',repr(exc),flush=True)
check('baseline')
check('historical_upper','swap1')
if 'baseline' in results:
    upper=results['baseline']['Er'] + 5.e-7
    check('endpoint','swap1',edits=[('2.108662105502023',str(upper))])
    if 'endpoint' in results:
        assert results['endpoint']['trials']==4
        np.testing.assert_allclose(results['endpoint']['Er'],upper,atol=1.e-14,rtol=0)
check('one_step','kspcheck1',flags=['-ksp_max_it','1'],reject='DIVERGED_ITS|Linear solve failed')
check('mpi_fail',ranks=2,flags=['-ksp_max_it','1'],reject='DIVERGED_ITS|Linear solve failed')
check('two_ranks',ranks=2)
check('four_ranks',ranks=4)
check('direct','direct1')
check('psiN','ambis1')
check('fixed_rho','r1')
check('fixed_psiN','s1')
check('no_monitor',flags=['-snes_monitor_cancel'])
check('invalid_option',edits=[('ambipolarsolveoption = 2','ambipolarsolveoption = 4')],reject='ambipolarSolveOption')
check('bad_input',edits=[('geometryparameters','absent')],reject='geometryParameters')
check('no_bracket',edits=[('er_max = 20','er_max = -18'),('solve = 32','solve = 4')],reject='budget exhausted')
check('low_budget',edits=[('solve = 32','solve = 2')],reject='Insufficient')
check('last_allowed',edits=[('solve = 32','solve = '+str(results.get('baseline',{}).get('trials',10)))])
check('bad_gradient',edits=[('-0.07617097590336543','NaN')],reject='non-finite')
check('long_input',edits=[('&general','!'+('a'*100500)+'\n&general')])
if 'endpoint' in results:
    check('endpoint_fixed','r1',edits=[('-1.0425580427129397',str(results['endpoint']['dPhiHatdrN']))])
for nx in (3,4,5,6,8):
    check('nx'+str(nx),edits=[('nx = 2','nx = '+str(nx))])
for ntheta,nzeta,nxi,nx in [(7,11,8,4),(9,13,10,5),(11,15,12,6)]:
    check('grid'+str(ntheta),edits=[('ntheta = 7','ntheta = '+str(ntheta)),('nzeta = 11','nzeta = '+str(nzeta)),('nxi = 8','nxi = '+str(nxi)),('nx = 2','nx = '+str(nx)),('0.0001','1e-6')])
if results:
    with (args.out/'results.csv').open('w',newline='') as stream:
        writer=csv.DictWriter(stream,fieldnames=next(iter(results.values())).keys())
        writer.writeheader()
        writer.writerows(results.values())
if failed: raise RuntimeError(failed)
def compare(first,second):
    names=['Er','Gamma_i','Gamma_e','Q_i','Q_e']
    x,y=[[results[label][k] for k in names] for label in [first,second]]
    np.testing.assert_allclose(x,y,atol=2e-18,rtol=1e-7)
    print(first,second,'max relative difference',np.max(abs(np.array(x)/y-1)))
for other in ['two_ranks','four_ranks','psiN','no_monitor','last_allowed','long_input']:
    compare('baseline',other)
compare('fixed_rho','fixed_psiN')
compare('endpoint','endpoint_fixed')
print('Verification passed')
