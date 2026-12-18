"""Test SFINCS's asymmetric VMEC reader, radial endpoints and full Nyquist spectrum.

Usage: python vmec_geometry_check.py /path/to/sfincs symmetric-wout.nc
The original NetCDF3 file is read only. The generated file is a test of parity
and interpolation using a shifted poloidal angle, not a new VMEC equilibrium.
"""
import shutil
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np
from scipy.io import netcdf_file
import boozer_check as grid
from metric_check import vmec


def shifted_copy(source, dest, ntheta):
    """Replace f(theta) by f(theta-2*pi/ntheta) in the VMEC Fourier basis."""
    shutil.copyfile(source, dest)
    with netcdf_file(dest, 'a', mmap=False) as nc:
        fields = nc.variables
        lasym = fields.get('lasym__logical__', fields.get('lasym'))
        if lasym is None or lasym.data.item() != 0:
            raise ValueError('Expected a stellarator-symmetric input with lasym=0')
        lasym.data[...] = 1
        pairs = ['rmnc','zmns','lmns','bmnc','gmnc','bsubumnc','bsubvmnc',
                 'bsubsmns','bsupumnc','bsupvmnc','raxis_cc','zaxis_cs']
        for name in pairs:
            src = fields[name]
            cosine = name.endswith('c')
            partner = name[:-1]+('s' if cosine else 'c')
            if partner not in fields:
                nc.createVariable(partner, src.typecode(), src.dimensions)
            if name in ('raxis_cc', 'zaxis_cs'):
                fields[partner][:] = np.zeros_like(src.data)  # m=0
                continue
            key = 'xm' if name in ('rmnc','zmns','lmns') else 'xm_nyq'
            phase = 2*np.pi*fields[key][:]/ntheta
            signed_sine = np.sin(phase)*(1 if cosine else -1)
            fields[partner][:] = src[:]*signed_sine
            src[:] = src[:]*np.cos(phase)


def load(path):
    with netcdf_file(path, 'r', mmap=False) as nc:
        return {k: np.asarray(v.data, dtype=float) for k,v in nc.variables.items()
                if k.startswith(('rmn','zmn','bsup','bmn','gmn','xm','xn'))
                or k in ('phi','mpol','ntor','nfp','iotas')}


def run(label, filename, option, wish, nyquist, s):
    geo = f"""geometryScheme=5, VMECRadialOption={option}, rN_wish={wish},
 VMEC_Nyquist_option={nyquist}, equilibriumFile='../{filename}'"""
    try:
        with grid.run(label, geo, 7) as out:
            grid.check(out, 'psiN', s)
            vmec(load(grid.folder/filename), out, nyquist==2)
            names = ['BHat','DHat','gpsiHatpsiHat','dBHatdtheta','dBHatdzeta',
                     'dBHatdpsiHat','BHat_sub_psi','dBHat_sub_psi_dtheta',
                     'dBHat_sub_psi_dzeta','BHat_sub_theta','BHat_sub_zeta',
                     'BHat_sup_theta','BHat_sup_zeta','dBHat_sup_theta_dpsiHat',
                     'dBHat_sup_zeta_dpsiHat','dBHat_sup_theta_dzeta',
                     'dBHat_sup_zeta_dtheta']
            return {name:out[name][:] for name in names}
    except Exception:
        print((grid.folder/label/'log').read_text()[-2500:],file=sys.stderr)
        raise


def main(source):
    base, shifted = 'wout_base.nc', 'wout_shifted.nc'
    (grid.folder/base).symlink_to(source)
    shifted_copy(source, grid.folder/shifted, 11)
    half_spacing = 0.5/(len(load(source)['phi'])-1)
    for name,option,wish,nyquist,s in [
            ('first_half', 1, 0.0001, 1, half_spacing),
            ('last_half', 1, 1., 1, 1.-half_spacing),
            ('last_full', 2, 1., 2, 1.)]:
        original = run(name, base, option, wish, nyquist, s)
        rotated = run(name+'_shift', shifted, option, wish, nyquist, s)
        for field,values in original.items():
            np.testing.assert_allclose(rotated[field], np.roll(values,1,axis=1),
                                       atol=2.e-11, rtol=2.e-9,
                                       equal_nan=False, err_msg=field)
        print('PASS',name,'asymmetric phase shift and radial endpoint')


if __name__ == '__main__':
    grid.solver = Path(sys.argv[1]).resolve()
    with TemporaryDirectory(prefix='vmec_check_', dir='.') as directory:
        grid.folder = Path(directory).resolve()
        main(Path(sys.argv[2]).resolve())
