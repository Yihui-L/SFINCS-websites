#!/usr/bin/env bash
# Usage: bash matrix_audit.sh PATH_TO_BUILT_FORTRAN_VERSION3 [NEW_EVIDENCE_DIR]
set -eu
v=$(cd "$1" && pwd)
src=$(cd "$(dirname "$0")" && pwd)
mkdir "${2:-adjoint-operator-evidence}"
out=$(cd "${2:-adjoint-operator-evidence}" && pwd)
cat >"$out/check.mk" <<'MK'
include makefile
.PHONY: adjoint_operator_audit
adjoint_operator_audit:
	$(FC) $(EXTRA_COMPILE_FLAGS) -I. -I$(LIBSTELL_DIR) "$(AUDIT_SRC)/matrix_audit.F90" -o "$(AUDIT_OUT)/matrix_audit" libsfincs.a $(LIBSTELL_FOR_SFINCS) $(EXTRA_LINK_FLAGS) $(PETSC_LIB)
MK
make -C "$v" -f "$out/check.mk" AUDIT_SRC="$src" AUDIT_OUT="$out" adjoint_operator_audit
cd "$out"
cat >input.namelist <<'CFG'
&general
 RHSMode=4, ambipolarSolveOption=1
/
&geometryParameters
 geometryScheme=1, IHat=0.35, GHat=4.2, iota=0.46, helicity_n=3,
 epsilon_t=-0.08, epsilon_h=0.03
/
&speciesParameters
 Zs=1,-1, mHats=1,0.7, nHats=0.5,0.5, THats=0.9,1.5,
 dNHatdrHats=-0.4,-0.4, dTHatdrHats=-0.8,-1.1
/
&physicsParameters
 Er=2, collisionOperator=0, includePhi1=.false., magneticDriftScheme=0,
 useDKESExBDrift=.false., includeXDotTerm=.true., includeElectricFieldTermInXiDot=.true.
/
&resolutionParameters
 Ntheta=7, Nzeta=9, Nx=6, Nxi=6, NL=4
/
&otherNumericalParameters
 Nxi_for_x_option=0, xGridScheme=5, xDotDerivativeScheme=0,
 ExBDerivativeSchemeTheta=3, ExBDerivativeSchemeZeta=3
/
&preconditionerOptions
 preconditioner_theta=0, preconditioner_zeta=0
/
&export_f
/
&adjointOptions
 discreteAdjointOption=.false., adjointRadialCurrentOption=.true.,
 mMaxAdjoint=1, nMaxAdjoint=1
/
CFG
if ! ./matrix_audit >audit.log 2>&1 || ! grep -q 'AUDIT PASS' audit.log || grep -q 'PETSC ERROR' audit.log; then
  tail -60 audit.log
  exit 1
fi
grep 'AUDIT ' audit.log
