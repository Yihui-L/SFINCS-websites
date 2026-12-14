# Verification of SFINCS-lyh

Run from the maintained snapshot's `fortran/version3` directory. Choose a fresh results directory outside the source tree for each run. The reference build uses real double precision, PETSc with MUMPS, Open MPI, HDF5 Fortran, NetCDF Fortran and a shared LAPACK/BLAS installation. Use the matching MPI compiler and launcher. The example profile expects a common installation prefix in `PETSC_DIR`. Other installations may need their own makefile.

```sh
export SFINCS_SYSTEM=lyh_art
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
make -j4
v=$PWD
out=$(mktemp -d)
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

- The matrix drivers compare assembled operators to directional differences and a known zero-speed coupling. The thermal driver compares the Maxwellian source and energy moment with an independent test-particle formula at three resolutions.
- The transport-force test checks a non-unit temperature in the second column using a separate single-drive solve. The branch checks include an intentional SNES failure and all three ambipolar methods.
- The regression driver runs 23 selected examples, including all seven simplified W7-X (geometry scheme 4) cases, against unchanged bundled reference values. Some additional upstream examples require equilibrium files outside this installation snapshot.
- The [W7-X regression](https://yihui-l.github.io/SFINCS-websites/Ambipolar/) uses a separate pinned VMEC equilibrium. Its script, inputs and tabulated results are distributed together with the case.

Each test isolates an implementation property. For production studies track the same electric-field branch across a sequence of finer meshes. Check target observables, the physical current balance and the solver residuals separately. A positive KSP status can reflect a preconditioned norm. Compare with the true residual and an independent solver when the system is poorly conditioned.
