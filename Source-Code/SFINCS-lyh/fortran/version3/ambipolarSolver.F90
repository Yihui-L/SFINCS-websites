module ambipolarSolver
  use, intrinsic :: ieee_arithmetic, only: ieee_is_finite

#include "PETScVersions.F90"

  implicit none

  ! Initial guess for Er
  PetscScalar :: Er_init

  integer, private :: evaluations

  contains

  !! This subroutine begins the search for ambipolarEr by bracketing radialCurrent = zero
  subroutine mainAmbipolarSolver

    use globalVariables
    use solver
    use writeHDF5Output

    implicit none

    double precision :: time1, time2
    PetscScalar :: ambipolarEr
    PetscErrorCode :: ierr
    integer :: RHSMode_init

    ! If RHSMode>3, perform ambipolarSolve with adjoint diagnostics
    RHSMode_init = 1
    if (RHSMode>3) then
      RHSMode_init = RHSmode
      RHSMode = 1
    end if

    evaluations = 0
    Er_init = Er
    if (.not. ieee_is_finite(Er_init)) error stop "Non-finite initial Er"
    if (Er_init < Er_min .or. Er_init > Er_max) then
      if (ambipolarSolveOption == 3) error stop "Newton seed outside Er bounds"
      Er_init = Er_min/2 + Er_max/2
    end if

    time1 = MPI_Wtime()
    if (ambipolarSolveOption==1) then
      call ambipolarSolverNewton_Bisection(ambipolarEr)
    else if (ambipolarSolveOption==2) then
      call ambipolarSolverBrent(ambipolarEr)
    else if (ambipolarSolveOption==3) then
      call ambipolarSolverNewton(ambipolarEr)
    end if
    ! No scalar relabelling: the accepted field must own the current distribution.
    if (Er /= ambipolarEr) error stop "Inconsistent ambipolar state"
    time2 = MPI_Wtime()
    if (masterProc) then
      print *,"Time for ambipolar solve: ",time2-time1, " seconds."
    end if

    if (masterProc) then
      if (ambipolarSolveOption == 2) then
        print *, "Brent algorithm successful."
      else
        print *, "Newton ambipolar solve was successful."
      end if
    end if

    ! Output was not written previously
    if ((debugAdjoint .eqv. .false.) .and. (RHSMode_init<4)) then
      call updateOutputFile(1, .false.)
    end if

    ! If adjoint solve required, call solver again with Er solution
    if (RHSMode_init>3) then
      RHSMode = RHSMode_init
      ambipolarSolve = .false.
      call mainSolverLoop()
      ambipolarSolve = .true.
    end if

  end subroutine mainAmbipolarSolver

  !> Ambipolar root is known to lie between x1 and x2 with radial current values
  !> f1 and f2
  ! Based on zbrent subroutine in Numerical Recipes, Chapber 9.3
  subroutine ambipolarSolverBrent(ambipolarEr)

    use globalVariables

    implicit none

    PetscScalar, intent(out) :: ambipolarEr
    PetscScalar :: Brent_a, Brent_b, Brent_fa, Brent_fb, Brent_c, Brent_fc, Brent_d, Brent_e
    PetscScalar :: Brent_tol1, Brent_p, Brent_q, Brent_r, Brent_s, Brent_xm

    Brent_a = Er_min
    call updateEr(Brent_a, Brent_fa)
    Brent_c = Er_max
    call updateEr(Brent_c, Brent_fc)
    if (abs(Brent_fa) <= Er_search_tolerance_f .or. abs(Brent_fc) <= Er_search_tolerance_f) then
      ! Probe the seed if budget permits, then actually solve the chosen endpoint.
      if (NEr_ambipolarSolve >= 4) then
        call updateEr(Er_init, Brent_fb)
        if (abs(Brent_fb) <= Er_search_tolerance_f) then
          ambipolarEr = Er_init
          return
        end if
      end if
      ambipolarEr = merge(Brent_a, Brent_c, abs(Brent_fa) < abs(Brent_fc))
      if (Er /= ambipolarEr) then
        call updateEr(ambipolarEr, Brent_fb)
        if (abs(Brent_fb) > Er_search_tolerance_f) error stop "Endpoint replay failed"
      end if
      return
    end if
    do while ((Brent_fa > zero) .eqv. (Brent_fc > zero))
      if (abs(Brent_fc) <= Er_search_tolerance_f) exit
      if (masterProc) print *, "Brent: expanding bracket within evaluation budget"
      if (abs(Brent_fa) < abs(Brent_fc)) then
        Brent_a = Brent_a - (Brent_c - Brent_a)
        call updateEr(Brent_a, Brent_fa)
        if (abs(Brent_fa) <= Er_search_tolerance_f) then
          ambipolarEr = Brent_a
          return
        end if
      else
        Brent_c = Brent_c + (Brent_c - Brent_a)
        call updateEr(Brent_c, Brent_fc)
      end if
    end do
    if (abs(Brent_fc) <= Er_search_tolerance_f) then
      ambipolarEr = Brent_c
      return
    end if
    Brent_b = Er_init
    if (Brent_b <= Brent_a .or. Brent_b >= Brent_c) Brent_b = Brent_a/2 + Brent_c/2
    call updateEr(Brent_b, Brent_fb)
    if ((Brent_fb > zero) .eqv. (Brent_fc > zero)) then
      Brent_c = Brent_a
      Brent_fc = Brent_fa
    end if
    Brent_a = Brent_c
    Brent_fa = Brent_fc
    Brent_d = Brent_b - Brent_a
    Brent_e = Brent_d

    do
      if (abs(Brent_fb) <= Er_search_tolerance_f) exit
      if ((Brent_fb > zero) .eqv. (Brent_fc > zero)) then
        Brent_c = Brent_a
        Brent_fc = Brent_fa
        Brent_e = Brent_b - Brent_a
        Brent_d = Brent_e
      end if
      if (abs(Brent_fc) < abs(Brent_fb)) then
        Brent_a = Brent_b
        Brent_b = Brent_c
        Brent_c = Brent_a
        Brent_fa = Brent_fb
        Brent_fb = Brent_fc
        Brent_fc = Brent_fa
      end if
      ! A current tolerance is not a field increment. Only the residual
      ! accepts a Brent root. Abort on floating-point stagnation.
      Brent_tol1 = max(tiny(one), two*epsilon(one)*abs(Brent_b))
      Brent_xm = (Brent_c-Brent_b)/2
      if (abs(Brent_xm) <= Brent_tol1) error stop "Brent stagnated above current tolerance"

      if (abs(Brent_e) >= Brent_tol1 .and. abs(Brent_fa)>abs(Brent_fb)) then
         ! Attempt inverse quadratic interpolation
         Brent_s = Brent_fb / Brent_fa
         if (Brent_a == Brent_c) then
            Brent_p = 2.0*Brent_xm*Brent_s
            Brent_q = 1.0-Brent_s
         else
            Brent_q = Brent_fa / Brent_fc
            Brent_r = Brent_fb / Brent_fc
            Brent_p = Brent_s*(2.0*Brent_xm*Brent_q*(Brent_q-Brent_r)-(Brent_b-Brent_a)*(Brent_r-1.0))
            Brent_q = (Brent_q-1.0)*(Brent_r-1.0)*(Brent_s-1.0)
         end if
         if (Brent_p > 0) Brent_q = -Brent_q ! Check whether in bounds
         Brent_p = abs(Brent_p)
         if (2.0*Brent_p < min(3.0*Brent_xm*Brent_q-abs(Brent_tol1*Brent_q),abs(Brent_e*Brent_q))) then
           ! Accept interpolation
           Brent_e = Brent_d
           Brent_d = Brent_p / Brent_q
         else
           ! Interpolation failed, so use bisection
           Brent_d = Brent_xm
           Brent_e = Brent_d
         end if
      else
         ! Bounds are decreasing too slowly, so use bisection
         Brent_d = Brent_xm
         Brent_e = Brent_d
      end if
      ! Move last best guess to a.
      Brent_a = Brent_b
      Brent_fa = Brent_fb
      if (abs(Brent_d) > Brent_tol1) then
         ! Evaluate new trial root
         Brent_b = Brent_b + Brent_d
      else
         Brent_b = Brent_b + sign(Brent_tol1,Brent_xm)
      end if
      call updateEr(Brent_b, Brent_fb)
    end do
    ambipolarEr = Brent_b
  end subroutine ambipolarSolverBrent

  subroutine ambipolarSolverNewton_Bisection(ambipolarEr)
    use globalVariables
    implicit none
    PetscScalar, intent(out) :: ambipolarEr
    PetscScalar :: xl, xh, fl, fh, trialField, f, df, next, lastStep

    xl = Er_min
    xh = Er_max
    call updateEr(xl,fl)
    if (abs(fl) <= Er_search_tolerance_f) then
      ambipolarEr = xl
      return
    end if
    call updateEr(xh,fh)
    if (abs(fh) <= Er_search_tolerance_f) then
      ambipolarEr = xh
      return
    end if
    if ((fl > zero) .eqv. (fh > zero)) error stop "Newton-bisection requires a bracket"
    trialField = Er_init
    if (trialField <= xl .or. trialField >= xh) trialField = xl/2 + xh/2
    lastStep = xh - xl
    do
      call updateEr(trialField,f)
      if (abs(f) <= Er_search_tolerance_f) exit
      ! Use the sign of the current, not the sign of the field.
      if ((fl > zero) .eqv. (f > zero)) then
        xl = trialField
        fl = f
      else
        xh = trialField
      end if
      df = dRadialCurrentdEr
      next = xl/2 + xh/2
      if (ieee_is_finite(df) .and. abs(df) > tiny(one)) then
        if (abs(f/df) < abs(lastStep)/2 .and. trialField-f/df > xl .and. trialField-f/df < xh) next = trialField-f/df
      end if
      lastStep = next - trialField
      if (next == trialField) error stop "Newton-bisection stagnation"
      trialField = next
      if (abs(lastStep) < Er_search_tolerance_dx) then
        call updateEr(trialField,f)
        if (abs(f) > Er_search_tolerance_f) error stop "Small Newton step but excessive current"
        exit
      end if
    end do
    ambipolarEr = trialField
  end subroutine ambipolarSolverNewton_Bisection

  subroutine ambipolarSolverNewton(ambipolarEr)
    use globalVariables
    implicit none
    PetscScalar, intent(out) :: ambipolarEr
    PetscScalar :: trialField, f, dx
    trialField = Er_init
    do
      call updateEr(trialField,f)
      if (abs(f) <= Er_search_tolerance_f) exit
      if (.not. ieee_is_finite(dRadialCurrentdEr) .or. abs(dRadialCurrentdEr) <= tiny(one)) &
        error stop "Invalid Newton derivative"
      dx = f/dRadialCurrentdEr
      if (trialField-dx == trialField) error stop "Newton stagnation"
      trialField = trialField - dx
      if (trialField < Er_min .or. trialField > Er_max) error stop "Newton iterate outside Er bounds"
      if (abs(dx) < Er_search_tolerance_dx) then
        call updateEr(trialField,f)
        if (abs(f) > Er_search_tolerance_f) error stop "Small Newton step but excessive current"
        exit
      end if
    end do
    ambipolarEr = trialField
  end subroutine ambipolarSolverNewton

  subroutine updateEr(thisEr,radialCurrent)

    use globalVariables
    use solver

    implicit none

    PetscScalar :: thisEr, radialCurrent
    PetscErrorCode :: ierr
    PetscScalar, dimension(:), allocatable :: array
    if (evaluations >= NEr_ambipolarSolve) error stop "Ambipolar evaluation budget exhausted"
    if (.not. ieee_is_finite(thisEr)) error stop "Non-finite Er trial"
    evaluations = evaluations + 1

    allocate(array(1))

    Er = thisEr
    if (masterProc) then
      print *, "Solving with Er = ", Er
    end if

    ! Update dPhiHatdpsiHat, dPhiHatdpsiN, dPhiHatdrHat, dPhiHatdrN
    dPhiHatdpsiHat = ddrHat2ddpsiHat * (-Er)
    dPhiHatdpsiN = ddpsiHat2ddpsiN * dPhiHatdpsiHat
    dPhiHatdrHat = ddpsiHat2ddrHat * dPhiHatdpsiHat
    dPhiHatdrN   = ddpsiHat2ddrN   * dPhiHatdpsiHat

    call mainSolverLoop()

    if (masterProc) then
      array(1) = sum(particleFlux_vm_rN(1:Nspecies)*Zs(1:Nspecies))
    end if
    ! Broadcast value of radialCurrent to all procs
#if defined(PETSC_USE_REAL_SINGLE)
    call MPI_BCAST(array,1,MPI_REAL,0,MPIComm,ierr)
#else
    call MPI_BCAST(array,1,MPI_DOUBLE_PRECISION,0,MPIComm,ierr)
#endif
    if (ierr /= 0) error stop "Radial current broadcast failed"
    if (.not. ieee_is_finite(array(1))) error stop "Non-finite radial current"
    if (masterProc) print *, "Ambipolar evaluation, Er, Jr: ", evaluations, Er, array(1)
    radialCurrent = array(1)

  end subroutine

end module ambipolarSolver
