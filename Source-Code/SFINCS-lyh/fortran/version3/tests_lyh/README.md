# Verification of SFINCS-lyh

Run from the maintained snapshot's `fortran/version3` directory. Choose a fresh results directory outside the source tree for each run. The reference build uses real double precision, PETSc with MUMPS, Open MPI, HDF5 Fortran, NetCDF Fortran and a shared LAPACK/BLAS installation. Use the matching MPI compiler and launcher. The example profile expects a common installation prefix in `PETSC_DIR`. Other installations may need their own makefile.

```sh
export SFINCS_SYSTEM=lyh_art
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
make -j4
v=$PWD
out=$(mktemp -d)
python3 tests_lyh/grid_audit.py "$v" "$out/grid"
python3 tests_lyh/transport_force.py "$v/sfincs" "$out/forces"
python3 tests_lyh/extra.py "$v/sfincs" "$out/branches"
bash tests_lyh/matrix_audit.sh "$v" "$out/adaptive"
LEGENDRE_OPTION=0 bash tests_lyh/matrix_audit.sh "$v" "$out/fixed"
bash tests_lyh/thermal/matrix_audit.sh "$v" "$out/thermal"
bash tests_lyh/rhs/matrix_audit.sh "$v" "$out/rhs"
NP=2 bash tests_lyh/adjoint/matrix_audit.sh "$v" "$out/adjoint"
python3 tests_lyh/regress.py "$v/sfincs" "$out/upstream"
```

Use Python with NumPy and h5py. The upstream example checks also require h5dump. The Python tests use assertions, so run without optimization. The adjoint driver injects a zero slope in a separate run. Its expected error appears in the log. Check the driver exit code.

- The grid driver links the built library and checks 12 periodic stencils at sizes 5 through 87. It verifies the retained Legendre counts at and on both sides of integer thresholds, diagnostic and collision floors, the fixed count, and two polynomial grids. It assembles no kinetic system.
- The matrix drivers compare assembled operators to directional differences and a known zero-speed coupling. The thermal driver compares the Maxwellian source and energy moment with an independent test-particle formula at three resolutions.
- The transport-force test checks a non-unit temperature in the second column using a separate single-drive solve. The branch checks include an intentional SNES failure and all three ambipolar methods.
- The regression driver runs 23 selected examples, including all seven simplified W7-X (geometry scheme 4) cases, against unchanged bundled reference values. Some additional upstream examples require equilibrium files outside this installation snapshot.
- The [W7-X regression](https://yihui-l.github.io/SFINCS-websites/Ambipolar/) uses a separate pinned VMEC equilibrium. Its script, inputs and tabulated results are distributed together with the case.

Each test isolates an implementation property. For production studies track the same electric-field branch across a sequence of finer meshes. Check target observables, the physical current balance and the solver residuals separately. A positive KSP status can reflect a preconditioned norm. Compare with the true residual and an independent solver when the system is poorly conditioned.

## Fixed-field and diagnostic checks

Use the pinned [W7-X equilibrium](https://raw.githubusercontent.com/Yihui-L/T3D-websites/bf2fdd2f91ec5590638e30d0368b472fe8c94a87/Source-Code/T3D-lyh/tests/data/wout_w7x.nc) from the public test case. The linear driver checks its SHA-256 digest. Set `wout` to its absolute path. The independent VMEC checks require SciPy and a NetCDF3 file. Use a fresh output directory for each suite as above.

```sh
t="$v/tests_lyh"
python3 "$t/boozer_check.py" "$v/sfincs" "$out/boozer"
python3 "$t/external_phi.py" "$v/sfincs" "$out/phi"
(cd "$out" && python3 "$t/vmec_geometry_check.py" "$v/sfincs" "$wout")
python3 "$t/linear_check.py" "$v/sfincs" "$wout" "$out/linear"
python3 "$t/metric_check.py" "$wout" "$out/linear/fill0/sfincsOutput.h5" "$out/linear/xi126/sfincsOutput.h5"
e="$out/upstream/fortran/version3/examples"
g="$e/geometryScheme4_2species_noEr_withPhi1InDKE/sfincsOutput.h5"
a="$e/tokamak_1species_FPCollisions_noEr_withPhi1InDKE/sfincsOutput.h5"
python3 "$t/momentum_check.py" "$g" "$a"
python3 "$t/ntv_check.py" "$out/linear/fill0/sfincsOutput.h5" "$g" "$a"
```

- The [three fixed-field inputs](w7x/) use a hydrogen plasma with kinetic electrons. The small case checks invariance under three glibc allocator fill patterns. The next case checks GMRES and FGMRES on the same grid. Add `--large` to the linear driver for the more expensive 21-speed FGMRES case. Each accepted solve must satisfy the unpreconditioned residual check. The flag `-ksp_converged_reason` reports the original Krylov solve. Read the **last** `Linear residual check` and the process status before using output. A bounded correction may have followed that Krylov solve.
- Geometry tests include a poloidal phase shift, both radial boundaries, signed helicities, sine harmonics and toroidal quadrature. With only one Boozer surface the code warns and takes missing radial derivatives to be zero. Use more surfaces for models requiring those derivatives.
- The metric test reconstructs the VMEC surface and classical fluxes independently. The momentum test uses the parallel flow moment and the radial electric drift. VMEC lacks a viscosity kernel in this version. Check `NTVAvailable`, `uHatAvailable` and `classicalFluxAvailable` (1 true, −1 false) before reading the corresponding diagnostics. The Boozer NTV test checks internal consistency with pressure anisotropy. It does not calibrate the absolute torque.
- The thermal driver also tests two nonzero polynomial weights, a 22-speed matrix action and exterior Rosenbluth potentials. The external potential driver checks valid periodic data and malformed inputs separately.

See [classical transport](https://arxiv.org/abs/1903.12511), [speed discretization](https://arxiv.org/abs/1210.5289), [barycentric extrapolation](https://people.maths.ox.ac.uk/~trefethen/barystab.pdf) and PETSc's [residual norm](https://petsc.org/release/manualpages/KSP/KSPGetResidualNorm/) and [FGMRES](https://petsc.org/release/manualpages/KSP/KSPFGMRES/) descriptions.

## Continuous adjoint during the electric-field search

Run `bash "$v/tests_lyh/adjoint_operator/matrix_audit.sh" "$v" "$out/adjoint_operator"` after building the real double-precision library. Use a new output directory. The single-rank probe compares assembled matrices in the field search and in fixed-field adjoint mode, checks both upwind directions for each sign of the field, and tests the field-odd part of the direct plus adjoint operators on an angular constant. The projection follows [Paul et al., equation (3.14)](https://arxiv.org/abs/1904.06430). This checks matrix assembly, not a complete sensitivity calculation.
