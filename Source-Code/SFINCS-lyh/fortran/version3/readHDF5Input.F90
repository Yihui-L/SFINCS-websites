module readHDF5Input

  use HDF5
  use, intrinsic :: ieee_arithmetic, only: ieee_is_finite

#include "PETScVersions.F90"

  implicit none

  interface readVariable
    module procedure readVariable_integer
    module procedure readVariable_scalar
    module procedure readVariable_1d
    module procedure readVariable_2d
    module procedure readVariable_3d
  end interface readVariable

  integer(HID_T), private :: fileID, groupID

contains

  subroutine openInputFile(fileName, groupName)

    character(len=*), intent(in) :: fileName, groupName
    integer :: HDF5Error

    call h5open_f(HDF5Error)
    if (HDF5Error < 0) error stop "HDF5 initialization failed"

    ! Open input file
    call h5fopen_f(trim(fileName), H5F_ACC_RDONLY_F, fileID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error opening file: ", fileName
      error stop 1
    end if
       
    ! Open group
    call h5gopen_f(fileID, trim(groupName), groupID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error opening group: ",groupName
      error stop 1
    end if

  end subroutine openInputFile

  subroutine closeInputFile()

    integer :: HDF5Error

    ! Close the group
    call h5gclose_f(groupID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing input group"
      error stop 1
    end if

    ! Close the file
    call h5fclose_f(fileID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing input file"
      error stop 1
    end if

  end subroutine closeInputFile

  ! The Fortran dimensions argument describes the destination buffer. It
  ! cannot protect a read with H5S_ALL from a mismatched file dataspace.
  subroutine checkedDataset(varname, expected, dataSetID)
    character(len=*), intent(in) :: varname
    integer(HSIZE_T), intent(in) :: expected(:)
    integer(HID_T), intent(out) :: dataSetID
    integer(HID_T) :: space
    integer(HSIZE_T) :: count, actual(size(expected)), maximum(size(expected))
    integer :: n, err
    call h5dopen_f(groupID, varname, dataSetID, err)
    if (err < 0) then
       print *, "Cannot open external dataset ", varname
       error stop 1
    end if
    call h5dget_space_f(dataSetID, space, err)
    if (err < 0) error stop "Cannot open external dataspace"
    if (size(expected) == 0) then
       ! Accept a scalar or a single-element array from another writer.
       call h5sget_simple_extent_npoints_f(space, count, err)
       if (err < 0) error stop "Cannot count external data"
       if (count /= 1) then
          print *, "Expected one value for ", varname
          error stop 1
       end if
    else
       call h5sget_simple_extent_ndims_f(space, n, err)
       if (err < 0) error stop "Cannot obtain external rank"
       if (n /= size(expected)) then
          print *, "Incorrect rank for ", varname, n, " expected ", size(expected)
          error stop 1
       end if
       call h5sget_simple_extent_dims_f(space, actual, maximum, err)
       if (err < 0) error stop "Cannot obtain external dimensions"
       if (any(actual /= expected)) then
          print *, "Incorrect dimensions for ", varname, actual, " expected ", expected
          error stop 1
       end if
    end if
    call h5sclose_f(space, err)
    if (err < 0) error stop "Cannot close external dataspace"
  end subroutine checkedDataset

  subroutine readVariable_integer(variable,varname)

    integer, intent(inout) :: variable
    character(len=*), intent(in) :: varname
    integer(HID_T) :: dataSetID
    integer(HSIZE_T), dimension(0) :: dimensions
    integer :: HDF5Error

    double precision :: rawInteger

    dimensions = shape(variable)

    call checkedDataset(varname, dimensions, dataSetID)

    ! Read variable
    call h5dread_f(dataSetID, H5T_NATIVE_DOUBLE, rawInteger, dimensions, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error reading variable: ",varname
      error stop 1
    end if

    if (.not. ieee_is_finite(rawInteger)) error stop "Nonfinite external integer"
    if (abs(rawInteger) > dble(huge(variable)) .or. rawInteger /= aint(rawInteger)) &
       error stop "Invalid external integer"
    variable = int(rawInteger)

    ! Close Dataset
    call h5dclose_f(dataSetID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing dataset for variable: ",varname
      error stop 1
    end if

  end subroutine readVariable_integer

  subroutine readVariable_scalar(variable,varname)

    PetscScalar, intent(inout) :: variable
    character(len=*), intent(in) :: varname
    integer(HID_T) :: dataSetID
    integer(HSIZE_T), dimension(0) :: dimensions
    integer :: HDF5Error

    dimensions = shape(variable)

    call checkedDataset(varname, dimensions, dataSetID)

    ! Read variable
    call h5dread_f(dataSetID, H5T_NATIVE_DOUBLE, variable, dimensions, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error reading variable: ",varname
      error stop 1
    end if

    ! Close Dataset
    call h5dclose_f(dataSetID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing dataset for variable: ",varname
      error stop 1
    end if

  end subroutine readVariable_scalar

  subroutine readVariable_1d(variable,varname)

    PetscScalar, intent(inout), dimension(:), allocatable :: variable
    character(len=*), intent(in) :: varname
    integer(HID_T) :: dataSetID
    integer(HSIZE_T), dimension(1) :: dimensions
    integer :: HDF5Error

    if (.not. allocated(variable)) then
      print *,"Tried to read into unallocated array: ",varname
      error stop 1
    end if

    dimensions = shape(variable)

    call checkedDataset(varname, dimensions, dataSetID)

    ! Read variable
    call h5dread_f(dataSetID, H5T_NATIVE_DOUBLE, variable, dimensions, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error reading variable: ",varname
      error stop 1
    end if

    ! Close Dataset
    call h5dclose_f(dataSetID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing dataset for variable: ",varname
      error stop 1
    end if

  end subroutine readVariable_1d

  subroutine readVariable_2d(variable,varname)

    PetscScalar, intent(inout), dimension(:,:), allocatable :: variable
    character(len=*), intent(in) :: varname
    integer(HID_T) :: dataSetID
    integer(HSIZE_T), dimension(2) :: dimensions
    integer :: HDF5Error

    if (.not. allocated(variable)) then
      print *,"Tried to read into unallocated array: ",varname
      error stop 1
    end if

    dimensions = shape(variable)

    call checkedDataset(varname, dimensions, dataSetID)

    ! Read variable
    call h5dread_f(dataSetID, H5T_NATIVE_DOUBLE, variable, dimensions, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error reading variable: ",varname
      error stop 1
    end if

    ! Close Dataset
    call h5dclose_f(dataSetID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing dataset for variable: ",varname
      error stop 1
    end if

  end subroutine readVariable_2d

  subroutine readVariable_3d(variable,varname)

    PetscScalar, intent(inout), dimension(:,:,:), allocatable :: variable
    character(len=*), intent(in) :: varname
    integer(HID_T) :: dataSetID
    integer(HSIZE_T), dimension(3) :: dimensions
    integer :: HDF5Error

    if (.not. allocated(variable)) then
      print *,"Tried to read into unallocated array: ",varname
      error stop 1
    end if

    dimensions = shape(variable)

    call checkedDataset(varname, dimensions, dataSetID)

    ! Read variable
    call h5dread_f(dataSetID, H5T_NATIVE_DOUBLE, variable, dimensions, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error reading variable: ",varname
      error stop 1
    end if

    ! Close Dataset
    call h5dclose_f(dataSetID, HDF5Error)
    if (HDF5Error < 0) then
      print *,"Error closing dataset for variable: ",varname
      error stop 1
    end if

  end subroutine readVariable_3d

  ! Use the source period for wrapping, including offset and singleton grids.
  subroutine periodicBracket(grid, period, arg, lower, upper, wLower, wUpper)
    PetscScalar, intent(in) :: grid(:), period, arg
    integer, intent(out) :: lower, upper
    PetscScalar, intent(out) :: wLower, wUpper
    PetscScalar :: xq, xUpper
    xq = modulo(arg - grid(1), period) + grid(1)
    lower = 1
    do while (lower < size(grid))
       if (grid(lower+1) > xq) exit
       lower = lower + 1
    end do
    if (lower < size(grid)) then
       upper = lower + 1
       xUpper = grid(upper)
    else
       upper = 1
       xUpper = grid(1) + period
    end if
    if (xq == grid(lower)) then
       wUpper = 0
    else
       if (xUpper <= grid(lower)) error stop "Invalid periodic interpolation interval"
       wUpper = (xq - grid(lower)) / (xUpper - grid(lower))
    end if
    wLower = 1 - wUpper
  end subroutine periodicBracket

  subroutine setPhi1()
    !!Reads Phi1 from an external file and sets it globally

    use globalVariables, only: Phi1Hat, dPhi1Hatdtheta, dPhi1Hatdzeta, externalPhi1Filename, theta, zeta, ddtheta, ddzeta, Ntheta, Nzeta, NPeriods, pi, masterProc!, zetaMax

    integer :: externalNzeta, externalNtheta, externalNIterations, externalNPeriods
    integer :: i, j, err
    integer(HID_T) :: dataSetID
    character(len=*), parameter :: line="******************************************************************"

    integer :: itheta, izeta, indexZetaUpper, indexZetaLower, indexThetaUpper, indexThetaLower

    PetscScalar, dimension(:), allocatable :: externalTheta, externalZeta

    PetscScalar, dimension(:,:,:), allocatable :: externalPhi1Hat

    PetscScalar :: intervalZeta, intervalTheta, wZetaUpper, wZetaLower, wThetaUpper, wThetaLower
    PetscScalar, parameter :: intervalRelTol=1d-4, gridAbsTol=1d-8
    PetscScalar :: periodZeta, periodTheta, tolPhi
    logical :: sameGrid

    if (masterProc) then
       print *,""
       print *,"-------------------------------------------------------"
       print *,"Reading Phi1Hat from ",externalPhi1Filename
    end if

    call openInputFile(externalPhi1Filename, "/")

    call readVariable(externalNzeta, "Nzeta")
    call readVariable(externalNtheta, "Ntheta")
    call readVariable(externalNIterations, "NIterations")
    call readVariable(externalNPeriods, "NPeriods")

    ! *******************************************************************************
    ! Validate the input data from the external file
    ! ******************************************************************************* 

    if (externalNzeta<1) then !!We allow Nzeta to be 1 in case of toroidal symmetry
       if (masterProc) then
          print *,"Error! Nzeta must be at least 1 in ",externalPhi1Filename
       end if
       error stop 1
    end if

    if (externalNtheta<2) then !!There must be at least two grid points in theta
       if (masterProc) then
          print *,"Error! Ntheta must be at least 2 in ",externalPhi1Filename
       end if
       error stop 1
    end if

    if (externalNIterations<1) then
       if (masterProc) then
          print *,"Error! NIterations must be positive in ",externalPhi1Filename
       end if
       error stop 1
    end if
    
    if (externalNPeriods<1) then
       if (masterProc) then
          print *,"Error! NPeriods must be positive in ",externalPhi1Filename
       end if
       error stop 1
    end if

    ! Verify the large field before trusting dimensions for any allocations.
    call checkedDataset("Phi1Hat", int([externalNIterations, externalNtheta, externalNzeta], HSIZE_T), dataSetID)
    call h5dclose_f(dataSetID, err)
    if (err < 0) error stop "Cannot close external Phi1Hat"
    allocate(externalZeta(externalNzeta), externalTheta(externalNtheta), stat=err)
    if (err /= 0) error stop "Cannot allocate external coordinates"
    call readVariable(externalZeta, "zeta")
    call readVariable(externalTheta, "theta")
    if (.not. all(ieee_is_finite(externalTheta)) .or. .not. all(ieee_is_finite(externalZeta))) &
       error stop "Nonfinite external angle"
    periodTheta = 2*pi
    periodZeta = 2*pi/externalNPeriods

    if ((NPeriods .ne. externalNPeriods) .and. masterProc) then
       print *,line
       print *,line
       print *,"**   WARNING: You are reading an external Phi1Hat "
       print *,"**            from a file with a different number of toroidal periods."
       print *,"**            Is the geometry correct for this Phi1?"
       print *,line
       print *,line
    end if

    if ((externalZeta(1) < 0) .or. (externalZeta(externalNzeta) > periodZeta + gridAbsTol/externalNPeriods)) then
       if (masterProc) then
          print *,"Error! All elements of the zeta array must be between 0 and 2*pi/NPeriods in ",externalPhi1Filename
       end if
       error stop 1
    end if

    if ((externalTheta(1) < 0) .or. (externalTheta(externalNtheta) > periodTheta + gridAbsTol)) then
       if (masterProc) then
          print *,"Error! All elements of the theta array must be between 0 and 2*pi in ",externalPhi1Filename
       end if
       error stop 1
    end if

    if (externalNzeta == 1) then
       intervalZeta = 2*pi/externalNPeriods
    else
       intervalZeta = externalZeta(2) - externalZeta(1)
    end if

    intervalTheta = externalTheta(2) - externalTheta(1)

    if (intervalZeta == 0 .or. intervalTheta == 0) then
       if (masterProc) then
          print *,"Error! The zeta, theta arrays should not contain duplicate numbers in ",externalPhi1Filename
       end if
       error stop 1
    end if

    do j=2,externalNzeta
       if (externalZeta(j-1) >= externalZeta(j)) then
          if (masterProc) then
             print *,"Error! zeta grid points are not sorted in increasing order in ",externalPhi1Filename
          end if
          error stop 1
       end if
       if (abs( (externalZeta(j)-externalZeta(j-1)-intervalZeta)/intervalZeta ) > intervalRelTol) then
          if (masterProc) then
             print *,"Error! zeta grid points must be uniformly spaced in ",externalPhi1Filename
             print *,"Grid points:",externalZeta
          end if
          error stop 1
       end if
    end do

    do i=2,externalNtheta
       if (externalTheta(i-1) >= externalTheta(i)) then
          if (masterProc) then
             print *,"Error! theta grid points are not sorted in increasing order in ",externalPhi1Filename
          end if
          error stop 1
       end if
       if (abs( (externalTheta(i)-externalTheta(i-1)-intervalTheta)/intervalTheta ) > intervalRelTol) then
          if (masterProc) then
             print *,"Error! theta grid points must be uniformly spaced in ",externalPhi1Filename
             print *,"Grid points:",externalTheta
          end if
          error stop 1
       end if
    end do

    ! *******************************************************************************
    ! Read Phi1 from the external file and interpolate to the current theta, zeta grid
    ! *******************************************************************************

    ! Fortran order reverses the file axes (zeta, theta, iteration).
    allocate(externalPhi1Hat(externalNIterations, externalNtheta, externalNzeta), stat=err)
    if (err /= 0) error stop "Cannot allocate external Phi1Hat"
    call readVariable(externalPhi1Hat, "Phi1Hat")
    if (.not. all(ieee_is_finite(externalPhi1Hat(externalNIterations,:,:)))) &
       error stop "Nonfinite external Phi1Hat"

    ! The mesh is periodic. An explicitly duplicated endpoint is also
    ! acceptable if the two records describe the same physical potential.
    tolPhi = gridAbsTol * max(1.d0, maxval(abs(externalPhi1Hat(externalNIterations,:,:))))
    if (abs(externalTheta(externalNtheta)-externalTheta(1)-periodTheta) <= gridAbsTol) then
       if (any(abs(externalPhi1Hat(externalNIterations,1,:) - &
                   externalPhi1Hat(externalNIterations,externalNtheta,:)) > tolPhi)) &
          error stop "Inconsistent periodic theta endpoint"
    else if (abs(periodTheta/intervalTheta-externalNtheta) > intervalRelTol*externalNtheta) then
       error stop "External theta mesh does not cover one period uniformly"
    end if
    if (abs(externalZeta(externalNzeta)-externalZeta(1)-periodZeta) <= gridAbsTol/externalNPeriods) then
       if (any(abs(externalPhi1Hat(externalNIterations,:,1) - &
                   externalPhi1Hat(externalNIterations,:,externalNzeta)) > tolPhi)) &
          error stop "Inconsistent periodic zeta endpoint"
    else if (abs(periodZeta/intervalZeta-externalNzeta) > intervalRelTol*externalNzeta) then
       error stop "External zeta mesh does not cover one period uniformly"
    end if

    sameGrid = externalNzeta == Nzeta .and. externalNtheta == Ntheta
    if (sameGrid) sameGrid = all(abs(externalZeta-zeta) < gridAbsTol/externalNPeriods) .and. &
                             all(abs(externalTheta-theta) < gridAbsTol)
    if (sameGrid) then
       Phi1Hat = externalPhi1Hat(externalNIterations,:,:)
    else
       do izeta = 1, Nzeta
          call periodicBracket(externalZeta,periodZeta,zeta(izeta),indexZetaLower,indexZetaUpper,wZetaLower,wZetaUpper)
          do itheta = 1, Ntheta
             call periodicBracket(externalTheta,periodTheta,theta(itheta),indexThetaLower,indexThetaUpper,wThetaLower,wThetaUpper)
             Phi1Hat(itheta,izeta) = &
                  wZetaLower * (wThetaLower * externalPhi1Hat(externalNIterations,indexThetaLower,indexZetaLower) &
                              + wThetaUpper * externalPhi1Hat(externalNIterations,indexThetaUpper,indexZetaLower)) &
                + wZetaUpper * (wThetaLower * externalPhi1Hat(externalNIterations,indexThetaLower,indexZetaUpper) &
                              + wThetaUpper * externalPhi1Hat(externalNIterations,indexThetaUpper,indexZetaUpper))
          end do
       end do
    end if

    dPhi1Hatdtheta = matmul(ddtheta,Phi1Hat)
    dPhi1Hatdzeta = transpose(matmul(ddzeta,transpose(Phi1Hat)))

    if (.not. all(ieee_is_finite(Phi1Hat)) .or. .not. all(ieee_is_finite(dPhi1Hatdtheta)) .or. &
        .not. all(ieee_is_finite(dPhi1Hatdzeta))) error stop "Nonfinite interpolated Phi1Hat or derivative"
    call closeInputFile()

    if(allocated(externalTheta))deallocate(externalTheta)
    if(allocated(externalZeta))deallocate(externalZeta)
    if(allocated(externalPhi1Hat))deallocate(externalPhi1Hat)

    if (masterProc) then
       !print *,""
       print *,"-------------------------------------------------------" 
       !print *,""
    end if

  end subroutine setPhi1

end module readHDF5Input

