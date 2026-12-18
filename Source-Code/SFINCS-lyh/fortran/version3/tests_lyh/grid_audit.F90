! Exercise the library grid routines without building or solving a kinetic system.
program grid_audit
#include "PETScVersions.F90"
  use sfincs_main, only: sfincs_init, sfincs_prepare
  use globalVariables, only: Nx, x, Nxi, Nxi_for_x, min_x_for_L, one, two, zero, pi
  use, intrinsic :: ieee_arithmetic, only: ieee_is_finite
  implicit none
  PetscErrorCode :: ierr
  integer :: j, ell
  character(len=16) :: mode

  call get_command_argument(1,mode)
  if (mode == 'periodic') then
     call check_periodic()
  else
     call MPI_Init(ierr)
     call sfincs_init(MPI_COMM_WORLD)
     call sfincs_prepare()
     if (lbound(min_x_for_L,1) /= 0 .or. size(min_x_for_L) /= max(Nxi,maxval(Nxi_for_x))) &
          error stop 'Incorrect Legendre index range'
     do ell=0,ubound(min_x_for_L,1)
        if (min_x_for_L(ell) /= 1+count(Nxi_for_x <= ell)) error stop 'Incorrect first speed for Legendre mode'
     end do
     do j=1,Nx
        print '(a,es26.17e3,1x,i0)', 'GRID_NODE ', x(j), Nxi_for_x(j)
     end do
     call PetscFinalize(ierr)
     call MPI_Finalize(ierr)
  end if
  print *, 'GRID_AUDIT_PASS'

contains
  subroutine check_periodic()
    integer, parameter :: schemes(*) = [80,81,90,91,100,101,110,111,120,121,130,131]
    integer :: n, is, scheme, direction, i, k, col, coeff(-3:2)
    integer, allocatable :: row(:)
    PetscScalar, allocatable :: grid(:), weights(:), d(:,:), d2(:,:)
    PetscScalar :: dx, err, worst
    worst = zero
    do n=5,87
       allocate(grid(n),weights(n),d(n,n),d2(n,n),row(n))
       dx = two*pi/n
       do is=1,size(schemes)
          scheme = schemes(is)
          call uniformDiffMatrices(n,zero,two*pi,scheme,grid,weights,d,d2)
          if (.not. all(ieee_is_finite(d))) error stop 'Nonfinite derivative matrix'
          ! Integer stencil weights in units of 1/(60 dx), ordered by signed offset.
          select case (scheme/20)
          case (4)
             coeff = [0,10,-60,30,20,0]
          case (5)
             coeff = [-5,30,-90,50,15,0]
          case (6)
             coeff = [-2,15,-60,20,30,-3]
          end select
          direction = merge(1,-1,mod(scheme,20)<10)
          err = maxval(abs(dx*sum(d,dim=2)))
          do i=1,n
             row = 0
             do k=-3,2
                col = 1+modulo(i-1+direction*k,n)
                row(col) = row(col)+direction*coeff(k)
             end do
             err = max(err,maxval(abs(dx*d(i,:)-row*(one/60))))
          end do
          if (err > 64*epsilon(one)) then
             print *, 'N, scheme, max error', n, scheme, err
             error stop 'Periodic stencil mismatch'
          end if
          worst = max(worst,err)
       end do
       deallocate(grid,weights,d,d2,row)
    end do
    print *, 'Periodic stencils checked', (87-5+1)*size(schemes), 'max error', worst
  end subroutine
end program
