"""Verify analytic Boozer harmonics and interpolated .bc derivatives on small grids.

Usage: python boozer_check.py /path/to/sfincs fresh-output-directory
The synthetic .bc inputs check coordinate algebra only, not a force-balanced equilibrium.
"""
import subprocess
import sys
from pathlib import Path
import h5py
import numpy as np


def run(label, geo, nzeta, bc=None):
    case = folder/label
    case.mkdir()
    if bc is not None:
        (case/'model.bc').write_text(bc)
    (case/'input.namelist').write_text(f"""&general
 solveSystem=.false.
/
&geometryParameters
 {geo}
/
&speciesParameters
 Zs=1,-1, mHats=1,0.000545, nHats=0.5,0.5, THats=0.9,1.5,
 dNHatdrHats=-0.4,-0.4, dTHatdrHats=-0.8,-1.1
/
&physicsParameters
 Er=0, collisionOperator=0
/
&resolutionParameters
 Ntheta=11, Nzeta={nzeta}, Nx=6, Nxi=8, NL=4
/
&otherNumericalParameters
/
&preconditionerOptions
/
&export_f
/
&adjointOptions
/
""")
    with (case/'log').open('w') as log:
        subprocess.run(['mpirun','-np','1',str(solver)],cwd=case,stdout=log,
                       stderr=subprocess.STDOUT,check=True,timeout=90)
    return h5py.File(case/'sfincsOutput.h5')


def check(out, name, value):
    actual = out[name][()]
    np.testing.assert_allclose(actual, value, atol=2e-12, rtol=1e-10,
                               equal_nan=False, err_msg=name)


def check_u(out, b, periods, iota, g, current):
    # Independent spectral inversion in the full complex FFT basis. The
    # convention for B is m*theta - n*zeta, opposite to the FFT zeta index.
    nz, nt = b.shape
    m = np.fft.fftfreq(nt)[None, :]*nt
    n = -np.fft.fftfreq(nz)[:, None]*nz*periods
    denom = n - iota*m
    denom[0, 0] = 1.
    multiplier = iota*(g*m+current*n)/denom
    u = np.fft.ifft2(multiplier*np.fft.fft2(b**-2)).real
    check(out,'uHat',u)


def analytic(label, n, secondary, amplitude, nz, periods, keep=True):
    geo = f"""geometryScheme=1, iota=0.4325, GHat=4.2, IHat=0.31,
 B0OverBBar=1.7, epsilon_t=-0.08, epsilon_h=0.04,
 helicity_l=3, helicity_n={n}, epsilon_antisymm={amplitude},
 helicity_antisymm_l=4, helicity_antisymm_n={secondary}"""
    with run(label, geo, nz) as out:
        t, z = np.meshgrid(out['theta'][:],out['zeta'][:])
        check(out,'NPeriods',periods)
        p, q = 3*t-n*z, 4*t-secondary*z
        a = 0.04 if keep else 0.
        b = 1.7*(1-0.08*np.cos(t)+a*np.cos(p)+amplitude*np.sin(q))
        bt = 1.7*(0.08*np.sin(t)-3*a*np.sin(p)+4*amplitude*np.cos(q))
        bz = 1.7*(n*a*np.sin(p)-secondary*amplitude*np.cos(q))
        check(out,'BHat',b)
        check_u(out,b,periods,0.4325,4.2,0.31)
        check(out,'dBHatdtheta',bt)
        check(out,'dBHatdzeta',bz)
        check(out,'dBHat_sup_zeta_dtheta',2*b*bt/(4.2+0.4325*0.31))
        check(out,'dBHat_sup_theta_dzeta',2*b*0.4325*bz/(4.2+0.4325*0.31))
    print('PASS',label)


def shells(scheme, surface=0.25, single=False):
    # B_10=0 while R_10 and Z_10 specify the circular cross section.
    # For scheme 12 retain a helical B sine with zero cosine coefficient.
    grid = [surface] if single else [0.2,0.4]
    raw = ['m n ns nfp phi a R',f'2 1 {len(grid)} 5 -6.283185307179586 1 5']
    for s in grid:
        r, b0, h = 0.4+s, 1.8+s, 0.02+0.1*s
        raw.extend(['s iota Ipol Itor dp Vprime', '[A]',
                    f'{s} {-0.4-0.05*s} {(4+s)*1e6} 0 0 0','m n geometry and field'])
        if scheme == 11:
            raw.extend([f'0 0 5 0 0 {b0}',f'1 0 {r} {r} 0 0',f'2 1 0 0 0 {h}'])
        else:
            raw.extend([f'0 0 5 0 0 0 0 0 {b0} 0',f'1 0 {r} 0 0 {r} 0 0 0 0',
                        f'2 1 0 0 0 0 0 0 0 {h}'])
    wish = 0.1 if single else surface**0.5
    geo=f"geometryScheme={scheme}, VMECRadialOption={int(single)}, rN_wish={wish}, equilibriumFile='model.bc'"
    with run(f'bc{scheme}_{surface}_{len(grid)}',geo,5,'\n'.join(raw)+'\n') as out:
        t,z = np.meshgrid(out['theta'][:],out['zeta'][:])
        trig = np.cos if scheme==11 else np.sin
        mode = trig(2*t+5*z)
        # Complex-step derivative of the analytic B^zeta and B^theta.
        check(out,'rN',surface**0.5)
        step = 1.e-20
        s = surface + (0j if single else 1j*step)
        iota, g = 0.4+0.05*s, 4+s
        b = 1.8+s+(0.02+0.1*s)*mode
        bz = b**2/g
        check(out,'BHat',b.real)
        check_u(out,b.real,5,iota.real,g.real,0.)
        check(out,'dBHatdpsiHat',b.imag/step)
        check(out,'BHat_sup_zeta',bz.real)
        check(out,'dBHat_sup_zeta_dpsiHat',bz.imag/step)
        check(out,'dBHat_sup_theta_dpsiHat',(iota*bz).imag/step)
        # |x_theta cross x_zeta| = minor radius times major radius.
        minor = 0.4+surface
        check(out,'gpsiHatpsiHat',(minor*(5+minor*np.cos(t))*bz.real)**2)
    print('PASS .bc',scheme,surface,'grid',grid)


if __name__ == '__main__':
    solver = Path(sys.argv[1]).resolve()
    folder = Path(sys.argv[2])
    folder.mkdir(parents=True)
    analytic('poloidal', 5, 0, 0., 5, 5)
    analytic('signed', -5, 0, 0., 5, 5)
    analytic('mixed', -6, 4, 0.015, 9, 2)
    analytic('axisymmetric_projection', 5, 0, 0., 1, 5, keep=False)
    shells(11)
    shells(12)
    shells(11, 0.2)
    shells(12, 0.2)
    shells(11, 0.2, single=True)
    shells(12, 0.2, single=True)
