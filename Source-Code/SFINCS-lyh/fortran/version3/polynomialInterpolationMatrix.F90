subroutine polynomialInterpolationMatrix(N, M, xk, x, alpxk, alpx, matrix)
  ! This module returns the matrix for spectral interpolation from any grid to
  ! any other grid, using any weights. However, the method is poorly
  ! conditioned unless the points of the initial grid (on which the function
  ! is already known) correspond to Gaussian integration
  ! abscissae for the given weight.  No warning is given in the case of
  ! poor conditioning.  The grid points onto which you interpolate need not
  ! be nicely distributed.  The weight function does not appear in this module;
  ! rather, the weight evaluated on both grids is specified as an input.
  !
  ! This algorithm closely follows polint.m for MATLAB
  ! Part of DMSuite
  ! written by J.A.C. Weideman, S.C. Reddy 1998
  ! Available here
  ! http://www.mathworks.com/matlabcentral/fileexchange/29
  ! or here
  ! http://dip.sun.ac.za/~weideman/research/differ.html
  !
  ! Note from DMSuite's polint function:
  !     The code implements the barycentric formula; see page 252 in
  !     P. Henrici, Essentials of Numerical Analysis, Wiley, 1982.
  !
  ! The type PetscScalar is used, so this module can be used in a PETSc
  ! application. However, no other PETSc functionality is used, so you can
  ! replace the type with e.g. real if you want to build a non-PETSc
  ! application.
  !
  ! Matt Landreman
  ! Massachusetts Institute of Technology
  ! Plasma Science & Fusion Center
  ! November, 2012
  !

  ! Inputs:
  !   N = number of grid points on which the function is known.
  !   M = number of grid points onto which we would like to interpolate.
  !   xk(N) = grid points on which the function is known.
  !   alpxk(N) = weight function evaluated on the xk grid.
  !   x(M) = grid onto which we would like to interpolate.
  !   alpx(M) = weight function evaluated on the x grid.
  !
  ! Outputs:
  !   matrix(M,N) = interpolation matrix.
  !
  ! xk and alpxk should be 1D arrays with the same size. (Call it N.)
  ! x and alpx should be 1D arrays with the same size. (Call it M.)
  ! matrix should be preallocated with size (M rows) x (N columns).

#include "PETScVersions.F90"

  implicit none

  integer, intent(in) :: N, M
  PetscScalar, dimension(N), intent(in) :: xk, alpxk
  PetscScalar, dimension(M), intent(in) :: x, alpx
  PetscScalar, intent(out) :: matrix(M,N)
  integer :: i, j
  PetscScalar, dimension(N) :: dx, w
  PetscScalar :: nearest, scale

  ! First barycentric formula (Webb, Trefethen & Gonnet, 2012).
  ! The second formula divides by an alternating sum that can nearly vanish
  ! outside the source nodes, as occurs between different species' speed grids.
  do j = 1,N
     dx = xk(j)-xk
     dx(j) = 1
     w(j) = 1/product(dx)
  end do
  matrix = 0
  do i = 1,M
     ! The Maxwellian can underflow at the other species' largest speeds.
     if (alpx(i) == 0) cycle
     dx = x(i)-xk
     j = minloc(abs(dx),dim=1)
     nearest = dx(j)
     if (nearest == 0) then
        matrix(i,j) = alpx(i)/alpxk(j)
     else
        ! Exclude the nearest difference from the product and denominator.
        dx(j) = 1
        scale = product(dx)
        matrix(i,:) = (scale*w)*(nearest/dx)*(alpx(i)/alpxk)
        matrix(i,j) = (scale*w(j))*(alpx(i)/alpxk(j))
     end if
  end do

end subroutine polynomialInterpolationMatrix
