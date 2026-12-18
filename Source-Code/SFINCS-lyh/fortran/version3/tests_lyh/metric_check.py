"""Independent VMEC metric, field and classical-flux checks on SFINCS v3 HDF5.

Run python metric_check.py wout.nc run1/sfincsOutput.h5 [run2/sfincsOutput.h5 ...].
Use unscaled VMEC geometry (rippleScale=1) with min_Bmn_to_load=0 and
VMEC_Nyquist_option=1. For the untruncated Nyquist spectrum add --nyquist.
Only the final diagnostic is checked. NetCDF3, real double precision.
"""
import argparse
import numpy as np
import h5py
from scipy.io import netcdf_file


def compare(label, observed, expected):
    a, b = map(np.asarray, (observed, expected))
    if a.shape != b.shape or not np.isfinite(a).all() or not np.isfinite(b).all():
        raise ValueError(f'{label}: dimensions or finiteness check failed {a.shape} {b.shape}')
    error = np.max(abs(a-b)) / max(float(np.max(abs(b))), 1e-30)
    print(f'{label} max error / max reference = {error:.3e}')
    if error > 1e-9:
        raise ValueError(f'{label}: mismatch')


def vmec(w, out, nyquist):
    """Reconstruct each mode with a complex exponential and invert via a cross product."""
    rho2 = out['psiN'][()].item()
    edge = w['phi'][-1]/(2*np.pi)
    compare('psiAHat', out['psiAHat'][()], edge)
    ns = len(w['phi'])
    full = np.linspace(0, 1, ns)
    half = (full[1:]+full[:-1])/2
    dpsi = edge/(ns-1)
    # Interpolate a whole spectrum at once, extending the first/last segment if needed.
    def interp(grid, values):
        k = np.clip(grid.searchsorted(rho2, side='right')-1, 0, len(grid)-2)
        weight = (rho2-grid[k])/(grid[k+1]-grid[k])
        return values[k] + weight*(values[k+1] - values[k])

    # The stored half mesh has a dummy entry at index 0.
    iotas = w['iotas'][1:]
    compare('iota', out['iota'][()], interp(half, iotas))
    k = np.clip(int(np.floor(rho2*(ns-1)-0.5 + 1.e-11)), 0, ns-3)
    compare('diotadpsiHat', out['diotadpsiHat'][()], np.diff(iotas)[k]/dpsi)
    theta, zeta = np.meshgrid(out['theta'][:], out['zeta'][:])
    def evaluate(spec, suffix='', keep=None):
        m, n = w['xm'+suffix], w['xn'+suffix]
        is_valid = np.arange(len(m)) if keep is None else np.flatnonzero(keep)
        # xn already includes the field period. Chunk to bound working memory.
        result = np.zeros_like(theta)
        for start in range(0, len(is_valid), 64):
            indices = is_valid[start:start+64]
            arg = theta[..., None]*m[indices] - zeta[..., None]*n[indices]
            result += (np.exp(1j*arg) @ spec[indices]).real
        return result

    def complex_pair(name):
        return w.get(name+'c', 0.) - 1j*w.get(name+'s', 0.)

    rc, zc = complex_pair('rmn'), complex_pair('zmn')
    r, z = [interp(full, coeff) for coeff in (rc, zc)]
    def basis(d):
        return np.stack([evaluate(d*r), np.zeros_like(theta), evaluate(d*z)], axis=-1)
    xt = basis(1j*w['xm'])
    xz = basis(-1j*w['xn'])
    xz[..., 1] = evaluate(r)   # cylindrical e_phi component
    xp = np.stack([evaluate(interp(half, np.diff(rc, axis=0)/dpsi)),
                   np.zeros_like(theta), evaluate(interp(half, np.diff(zc, axis=0)/dpsi))], axis=-1)
    normal = np.cross(xt, xz)
    gradpsi = normal / np.sum(xp*normal, axis=-1)[..., None]
    g = np.sum(gradpsi**2, axis=-1)
    compare('gpsiHatpsiHat', out['gpsiHatpsiHat'][:], g)
    if np.min(g) <= 0:
        raise ValueError('invalid metric')

    keep = None if nyquist else ((abs(w['xm_nyq']) < w['mpol']) &
                                 (abs(w['xn_nyq']) <= w['ntor']*w['nfp']))
    def field(spec):
        return evaluate(spec, '_nyq', keep)
    b = field(interp(half, complex_pair('bmn')[1:]))
    jac = field(interp(half, complex_pair('gmn')[1:])) / edge
    compare('BHat', out['BHat'][:], b)
    compare('DHat', out['DHat'][:], 1/jac)
    for tag, name, direction, factor in [
            ('bsupumn','theta','zeta',-1j*w['xn_nyq']),
            ('bsupvmn','zeta','theta',1j*w['xm_nyq'])]:
        coeff = complex_pair(tag)[1:]
        mode = interp(half, coeff)
        compare('BHat_sup_'+name, out['BHat_sup_'+name][:], field(mode))
        key = 'dBHat_sup_'+name+'_d'
        compare(key+direction, out[key+direction][:], field(factor*mode))
        slope = np.diff(coeff,axis=0)/dpsi
        gradient = interp(full, np.pad(slope,((1,1),(0,0)),mode='edge'))
        compare(key+'psiHat', out[key+'psiHat'][:], field(gradient))
    return g*jac / (b*b*jac.sum())


def classical(out, weight, potential):
    """Buller et al. (2019), equations (3.9)-(3.10), Appendix A. SFINCS units."""
    z, m, t, n, dn, dt = [out[key][:] for key in
                          ('Zs','mHats','THats','nHats','dnHatdpsiHat','dTHatdpsiHat')]
    phi = out['alpha'][()]*potential
    pressure_drive = (t*dn/n+dt)/z
    gt = dt/t
    s = dt/z
    coeff = out['Delta'][()]**2 * out['nu_n'][()] * z * np.sqrt(m/t**3) / 2
    particle, conductive = np.zeros_like(z), np.zeros_like(z)
    for a in range(len(z)):
        for b in range(len(z)):
            ratio = m[a]/m[b]
            x2 = ratio*t[b]/t[a]
            common = (1+x2)**(-2.5)
            m00 = -(1+ratio)*(1+x2)*common
            m01 = -1.5*(1+ratio)*common
            m11 = -(3.25+4*x2+7.5*x2*x2)*common
            n11 = 6.75*ratio*common
            w = weight*n[a]*n[b]*np.exp(-phi*(z[a]/t[a]+z[b]/t[b]))
            drive = pressure_drive[a]-pressure_drive[b]+phi*(gt[a]-gt[b])
            particle[a] += z[b]**2*np.sum(w*(m00*drive-m01*(s[a]-x2*s[b])))
            conductive[a] += z[b]**2*np.sum(w*(m01*drive-m11*s[a]-n11*s[b]))
    particle *= coeff
    total = t*(2.5*particle-coeff*conductive)/2
    return particle, total


def check(w, filename, nyquist):
    print(filename)
    with h5py.File(filename) as out:
        if out['rippleScale'][()] != 1 or out['geometryScheme'][()] != 5:
            raise ValueError('requires unscaled VMEC geometry')
        weight = vmec(w, out, nyquist)
        phi = out['Phi1Hat'][..., -1] if 'Phi1Hat' in out else 0.
        for suffix, potential in [('NoPhi1',0.), ('',phi)]:
            pf, hf = classical(out,weight,potential)
            rho = out['rN'][()]
            for tag, result in [('Particle',pf),('Heat',hf)]:
                key = 'classical'+tag+'Flux'+suffix+'_'
                for coord, dr in [('psiHat',1.),('psiN',1/out['psiAHat'][()]),
                                  ('rN',1/(2*rho*out['psiAHat'][()])),
                                  ('rHat',out['aHat'][()]/(2*rho*out['psiAHat'][()]))]:
                    if not suffix and key+coord not in out:
                        raise ValueError(f'missing {key+coord}: use a completed RHSMode=1 solve')
                    value = out[key+coord][:]
                    compare(key+coord, value if suffix else value[:, -1], result*dr)
    print('PASS')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('wout')
    parser.add_argument('outputs',nargs='+')
    parser.add_argument('--nyquist',action='store_true')
    args = parser.parse_args()
    with netcdf_file(args.wout, 'r', mmap=False) as dataset:
        w = {key: np.asarray(field.data, dtype=float) for key,field in dataset.variables.items()
             if key.startswith(('rmn','zmn','bsup','bmn','gmn','xm','xn'))
             or key in ('phi','mpol','ntor','nfp','iotas')}
    for path in args.outputs:
        check(w, path, args.nyquist)
