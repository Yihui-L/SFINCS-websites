! Continuous adjoint only. Small real double-precision, single-rank test.
! Includes no linear solver or root finder.
program adjoint_operator_audit
#include "PETScVersions.F90"
 use sfincs_main, only: sfincs_init, sfincs_prepare
 use globalVariables
 use radialCoordinates, only: setInputRadialCoordinate
 use indices
 use ieee_arithmetic
 implicit none
 Mat :: direct, adj, during_search
 Vec :: state, impulse, plateau, response, odd_part
 PetscBool :: identical
 PetscErrorCode :: err
 PetscScalar :: grad, phase
 PetscScalar, pointer :: entries(:)
 PetscReal :: mismatch, scale, predicted
 integer :: direction, which, jt, jz, idx
 logical :: passed
 integer, parameter :: speed_node=3, tc=2, zc=3

 call MPI_INIT(err)
 call sfincs_init(MPI_COMM_WORLD)
 if (numProcs/=1) error stop "single rank required"
 call sfincs_prepare()
 call setInputRadialCoordinate()
 if (RHSMode/=4 .or. discreteAdjointOption .or. useDKESExBDrift .or. .not.includeXDotTerm &
     .or. .not.includeElectricFieldTermInXiDot) error stop "expected continuous adjoint and full trajectories"
 if (Ntheta<7 .or. Nzeta<7 .or. ExBDerivativeSchemeTheta/=3 .or. ExBDerivativeSchemeZeta/=3) &
     error stop "need two resolved biased stencils"
 grad=dPhiHatdpsiHat
 if (grad==zero .or. GHat==zero .or. IHat==zero) error stop "need nonzero flows in both angles"
 passed=.true.
 firstMatrixCreation=.true.
 call VecCreateMPI(MPIComm,PETSC_DECIDE,matrixSize,state,err)
 call VecSet(state,zero,err)
 call VecDuplicate(state,f0,err)
 call init_f0()
 call VecDuplicate(state,impulse,err)
 call VecDuplicate(state,plateau,err)
 call VecDuplicate(state,response,err)
 call VecDuplicate(state,odd_part,err)
 call VecSet(impulse,zero,err)
 call VecSet(plateau,zero,err)
 call VecSet(odd_part,zero,err)
 idx=getIndex(1,speed_node,1,tc,zc,BLOCK_F)
 call VecSetValue(impulse,idx,one,INSERT_VALUES,err)
 do jz=1,Nzeta
    do jt=1,Ntheta
       idx=getIndex(1,speed_node,1,jt,jz,BLOCK_F)
       call VecSetValue(plateau,idx,one,INSERT_VALUES,err)
    end do
 end do
 call VecAssemblyBegin(impulse,err)
 call VecAssemblyEnd(impulse,err)
 call VecAssemblyBegin(plateau,err)
 call VecAssemblyEnd(plateau,err)

 do direction=-1,1,2
    phase=direction*one
    dPhiHatdpsiHat=phase*grad
    call assemble(direct,1,4)
    call check_stencil(direct,1)
    call accumulate(direct)
    call MatDestroy(direct,err)
    do which=4,5
       call assemble(adj,which,4)
       call assemble(during_search,which,1)
       call MatEqual(adj,during_search,identical,err)
       if (err/=0) error stop "MatEqual failed"
       print *, "AUDIT RHSMode 4/1, matrix, direction, identical",which,direction,identical
       if (.not.identical) passed=.false.
       call check_stencil(during_search,which)
       if (which==4) call accumulate(during_search)
       call MatDestroy(adj,err)
       call MatDestroy(during_search,err)
    end do
 end do

 ! In A+A^dagger the streaming terms cancel on an angular constant.
 ! Odd differencing in the electric field also removes collisions and sources.
 ! Check the surviving (q/T) Phi' v_m.grad(psi) term, equation (3.14)
 ! of Paul et al., arXiv:1904.06430. P0 projection of (1+xi^2) is 4/3.
 call VecGetArray(odd_part,entries,err)
 mismatch=zero
 scale=zero
 do jz=1,Nzeta
    do jt=1,Ntheta
       idx=getIndex(1,speed_node,1,jt,jz,BLOCK_F)
       predicted=(four/three)*alpha*Delta*grad*x2(speed_node)*DHat(jt,jz) &
            *(IHat*dBHatdzeta(jt,jz)-GHat*dBHatdtheta(jt,jz))/BHat(jt,jz)**3
       scale=max(scale,abs(predicted))
       mismatch=max(mismatch,abs(entries(idx+1)-predicted))
       if (.not.ieee_is_finite(entries(idx+1))) error stop "nonfinite correction"
    end do
 end do
 call VecRestoreArray(odd_part,entries,err)
 if (scale<1.d-12) error stop "degenerate correction test"
 print *, "AUDIT relative adjoint field correction error",mismatch/scale
 if (mismatch>2.d-9*scale) passed=.false.
 call VecDestroy(impulse,err)
 call VecDestroy(plateau,err)
 call VecDestroy(response,err)
 call VecDestroy(odd_part,err)
 call VecDestroy(state,err)
 call VecDestroy(f0,err)
 call PetscFinalize(err)
 call MPI_FINALIZE(err)
 if (.not.passed) error stop "continuous adjoint check failed"
 print *, "AUDIT PASS"

contains
 subroutine assemble(op,kind,mode)
   Mat :: op
   integer,intent(in) :: kind,mode
   RHSMode=mode
   ambipolarSolve=(mode==1)
   call preallocateMatrix(op,1)
   call populateMatrix(op,kind,state)
 end subroutine

 subroutine accumulate(op)
   Mat :: op
   call MatMult(op,plateau,response,err)
   if (err/=0) error stop "plateau action failed"
   call VecAXPY(odd_part,phase,response,err)
   if (err/=0) error stop "accumulation failed"
 end subroutine

 subroutine check_stencil(op,kind)
   ! Inspect a column at fixed species, speed and L=0. Only ExB couples
   ! this mode to a different angle at the same L when magnetic drifts are off.
   Mat :: op
   integer,intent(in) :: kind
   integer :: axis,nodes,j,center,offset,it,iz,row
   PetscScalar :: velocity,step,ref,peak,defect
   PetscScalar, pointer :: column(:)
   ! Points -3,-2,-1,0,+1,+2 of the fifth-order backward-biased derivative.
   integer,parameter :: numerator(-3:2)=[-2,15,-60,20,30,-3]
   call MatMult(op,impulse,response,err)
   if (err/=0) error stop "impulse action failed"
   call VecGetArray(response,column,err)
   do axis=1,2
      nodes=merge(Ntheta,Nzeta,axis==1)
      center=merge(tc,zc,axis==1)
      step=two*pi/nodes/merge(1,NPeriods,axis==1)
      peak=zero
      defect=zero
      do j=1,nodes
         if (j==center) cycle
         it=merge(j,tc,axis==1)
         iz=merge(zc,j,axis==1)
         row=getIndex(1,speed_node,1,it,iz,BLOCK_F)
         velocity=alpha*Delta*dPhiHatdpsiHat*DHat(it,iz)*merge(GHat,-IHat,axis==1)/(two*BHat(it,iz)**2)
         if (kind==4 .or. kind==5) velocity=-velocity
         offset=modulo(merge(center-j,j-center,velocity>zero)+3,nodes)-3
         ref=zero
         if (offset<=2) ref=abs(velocity)*numerator(offset)/(60*step)
         if (.not.ieee_is_finite(column(row+1))) error stop "nonfinite angular entry"
         peak=max(peak,abs(ref))
         defect=max(defect,abs(column(row+1)-ref))
      end do
      if (peak<1.d-12) error stop "degenerate stencil test"
      print *, "AUDIT matrix, axis, sign, relative stencil error",kind,axis,direction,defect/peak
      if (defect>2.d-11*peak) passed=.false.
   end do
   call VecRestoreArray(response,column,err)
 end subroutine
end program
