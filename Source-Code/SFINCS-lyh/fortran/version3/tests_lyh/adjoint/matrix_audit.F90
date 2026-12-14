program check_adjoint
#include "PETScVersions.F90"
 use sfincs_main, only: sfincs_init, sfincs_prepare
 use globalVariables
 use radialCoordinates, only: setInputRadialCoordinate
 use adjointDiagnostics
 use ieee_arithmetic
 implicit none
 Vec :: u,v
 PetscScalar :: result(4),tmpvalue,ref(4)
 integer :: i,j,lo,hi
 PetscErrorCode :: err
 call MPI_INIT(err)
 call sfincs_init(MPI_COMM_WORLD)
 call sfincs_prepare()
 call setInputRadialCoordinate()
 if (.not. allocated(ms_sensitivity)) allocate(ms_sensitivity(1),ns_sensitivity(1))
 ms_sensitivity(1)=1
 ns_sensitivity(1)=1
 call VecCreateMPI(MPIComm,PETSC_DECIDE,matrixSize,u,err)
 call VecDuplicate(u,v,err)
 call VecGetOwnershipRange(u,lo,hi,err)
 do i=lo,hi-1
   tmpvalue=sin(1.31d0*i)*.01d0
   call VecSetValue(u,i,tmpvalue,INSERT_VALUES,err)
 end do
 call VecAssemblyBegin(u,err)
 call VecAssemblyEnd(u,err)
 call VecSet(v,zero,err)
 discreteAdjointOption=.false.
 do j=1,3
    result=-12345
    call innerProduct(u,u,result(1),0)
    call particleFluxSensitivity(result(2),u,1,1,1)
    call heatFluxSensitivity(result(3),u,1,1,1)
    call parallelFlowSensitivity(result(4),u,1,1,1)
    ref=result
    call MPI_Bcast(ref,4,MPI_DOUBLE_PRECISION,0,MPIComm,err)
    if (any(result/=ref).or.any(.not.ieee_is_finite(result))) error stop "rank mismatch"
 end do
 print *, 'AUDIT rank',myRank,' values ',result
 if (Krook>0) then
    RHSMode=5
    call evaluateDiagnostics(u,u,v,1,1)
    error stop 'zero denominator was not rejected'
 end if
 call VecDestroy(u,err)
 call VecDestroy(v,err)
 call PetscFinalize(err)
 call MPI_FINALIZE(err)
 print *, 'AUDIT PASS'
end program
