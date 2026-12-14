#!/usr/bin/env bash
set -eu
# Usage: bash matrix_audit.sh PATH_TO_BUILT_FORTRAN_VERSION3 [EVIDENCE_DIR]
v=$(cd "$1" && pwd)
src=$(cd "$(dirname "$0")" && pwd)
mkdir -p "${2:-matrix-evidence}"
out=$(cd "${2:-matrix-evidence}" && pwd)
cat >"$out/check.mk" <<'MK'
include makefile
matrix_audit:
	$(FC) $(EXTRA_COMPILE_FLAGS) -I. -I$(LIBSTELL_DIR) "$(AUDIT_SRC)/matrix_audit.F90" -o "$(AUDIT_OUT)/matrix_audit" libsfincs.a $(LIBSTELL_FOR_SFINCS) $(EXTRA_LINK_FLAGS) $(PETSC_LIB)
MK
make -C "$v" -f "$out/check.mk" AUDIT_SRC="$src" AUDIT_OUT="$out" matrix_audit
cd "$out"
status=0
run() {
 mkdir -p "$1"
 cat >"$1/input.namelist" <<CFG
&general
/
&geometryParameters
 geometryScheme=1, IHat=0.35, GHat=4.2, iota=0.46, helicity_n=3
/
&speciesParameters
 Zs=1,-1, mHats=1,0.7, nHats=0.5,0.5, THats=0.9,1.5,
 dNHatdrHats=-0.4,-0.4, dTHatdrHats=-0.8,-1.1
/
&physicsParameters
 Er=2, collisionOperator=0, $2
/
&resolutionParameters
 Ntheta=7, Nzeta=7, Nx=6, Nxi=8, NL=4
/
&otherNumericalParameters
 Nxi_for_x_option=0, $3
/
&preconditionerOptions
 preconditioner_theta=0, preconditioner_zeta=0
/
&export_f
 export_delta_f=.true., export_f_xi_option=0, export_f_theta_option=0, export_f_zeta_option=0
/
&adjointOptions
/
CFG
 echo "$1"
 (cd "$1" && mpirun -np "${NP:-1}" ../matrix_audit >audit.log 2>&1) || status=1
 if ! grep -q 'AUDIT PASS' "$1/audit.log" || grep -q 'PETSC ERROR' "$1/audit.log"; then
   status=1
   tail -24 "$1/audit.log"
 fi
 grep 'AUDIT ' "$1/audit.log" || true
}
run adjoint 'includePhi1=.false.' 'xGridScheme=5'
mkdir -p slope
sed 's/Er=2,/Er=2, Krook=.1,/' adjoint/input.namelist > slope/input.namelist
if (cd slope && mpirun -np "${NP:-1}" ../matrix_audit >audit.log 2>&1); then status=1; fi
grep 'Undefined ambipolar adjoint derivative' slope/audit.log || status=1
exit "$status"
