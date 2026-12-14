! Run as a single MPI rank, linked to the existing SFINCS Fortran library.
! Compare actual matrix actions against centered differences of residuals.
program matrix_audit
#include "PETScVersions.F90"
 use sfincs_main, only: sfincs_init, sfincs_prepare
 use globalVariables
 use radialCoordinates, only: setInputRadialCoordinate
 use indices
 use export_f, only: map_xi_to_export_f_xi
 use ieee_arithmetic
 implicit none
 Vec :: u, probe, rp, rm, deriv, aux
 Mat :: jac
 SNES :: mysnes
 PetscErrorCode :: err
 integer :: ictx(1), i, j, k, a, b, t, z, ix0, mtest
 PetscScalar :: ca, cb, fn, xa, xb, tau, ch, massratio, moment, analytic, weighted, xcoeff
 PetscScalar :: h, value, delt, G0,I0,q0,D0,weight,expected,largest,raw
 PetscScalar, allocatable :: b0(:,:),bt0(:,:),bz0(:,:)
 PetscScalar, pointer :: values(:)
 PetscReal :: refnorm, diffnorm
 logical :: passed
 character(len=48) :: name
 call MPI_INIT(err)
 call sfincs_init(MPI_COMM_WORLD)
 if (numProcs/=1) error stop 'use one rank'
 call sfincs_prepare()
 call setInputRadialCoordinate()
 passed=.true.
 if (size(map_xi_to_export_f_xi,2)<maxval(Nxi_for_x)) error stop 'Legendre map too small'
 print *, 'AUDIT max retained modes, reference =',maxval(Nxi_for_x),Nxi
 if (xDotDerivativeScheme==-1) then
    largest=max(maxval(abs(matmul(ddx_xDot_plus,expx2)+2*x*expx2)),maxval(abs(matmul(ddx_xDot_minus,expx2)+2*x*expx2)))
    call check('one-sided Maxwellian derivative',largest,1.d-9)
 end if
 call VecCreateMPI(MPIComm,PETSC_DECIDE,matrixSize,u,err)
 call VecDuplicate(u,probe,err)
 call VecDuplicate(u,rp,err)
 call VecDuplicate(u,rm,err)
 call VecDuplicate(u,deriv,err)
 call VecDuplicate(u,aux,err)
 call VecDuplicate(u,f0,err)
 call init_f0()
 call SNESCreate(MPIComm,mysnes,err)
 call VecGetArray(u,values,err)
 do i=1,matrixSize
    values(i)=0.01d0*sin(i*1.37d0)
 end do
 call VecRestoreArray(u,values,err)
 firstMatrixCreation=.true.
 h=2.d-5
 if (includeTemperatureEquilibrationTerm) then
    call VecSet(aux,zero,err)
    call evaluateResidual(mysnes,aux,rp,ictx,err)
    includeTemperatureEquilibrationTerm=.false.
    call evaluateResidual(mysnes,aux,rm,ictx,err)
    includeTemperatureEquilibrationTerm=.true.
    call VecAXPY(rp,-one,rm,err)
    call VecGetArray(rp,values,err)
    do a=1,Nspecies
       b=3-a
       tau=THats(a)/THats(b)
       massratio=mHats(a)/mHats(b)
       ca=3*sqrtpi/four*nHats(b)*(Zs(a)*Zs(b))**2/(THats(a)*sqrt(THats(a)*mHats(a)))
       largest=0; raw=0; analytic=0; moment=0
       do j=1,Nx
          xa=x(j); xb=xa*sqrt(tau/massratio)
          fn=nHats(a)*(mHats(a)/(pi*THats(a)))**1.5d0*exp(-xa**2)
          ch=(erf(xb)-two*xb*exp(-xb**2)/sqrtpi)/(two*xb**2)
          ! Test-particle energy scattering C_ab[F_a,F_b] using F'=-2xF, F''=(4x^2-2)F.
          expected=-nu_n*ca*fn*(ch/xa*(4*xa**2-two) - two*xa*(-two*(tau/massratio)*ch*(one-massratio) &
                 + (erf(xb)-ch)/xa**2) + four/sqrtpi*tau*sqrt(tau/massratio)*exp(-xb**2))
          i=getIndex(a,j,1,1,1,BLOCK_F)
          raw=max(raw,abs(expected))
          largest=max(largest,abs(values(i+1)-expected))
          xcoeff=xWeights(j)*xa**4*THats(a)*(THats(a)/mHats(a))**1.5d0
          moment=moment+xcoeff*values(i+1)
          analytic=analytic+xcoeff*expected
       end do
       print *, 'AUDIT energy moment ratio for species ',a,' Nx ',Nx,': ',moment/analytic
       call check('C_ab Maxwellian, max error', largest/raw,1.d-5)
    end do
    call VecRestoreArray(rp,values,err)
 end if
 if (includePhi1) then
    call VecSet(probe,zero,err)
    do t=1,Ntheta
       do z=1,Nzeta
          i=getIndex(1,1,1,t,z,BLOCK_QN)
          value=sin(theta(t)-Nperiods*zeta(z))
          call VecSetValue(probe,i,value,INSERT_VALUES,err)
       end do
    end do
    call VecAssemblyBegin(probe,err)
    call VecAssemblyEnd(probe,err)
    call preallocateMatrix(jac,1)
    call populateMatrix(jac,1,u)
    call MatMult(jac,probe,deriv,err)
    call MatDestroy(jac,err)
    call VecWAXPY(aux,h,probe,u,err)
    call evaluateResidual(mysnes,aux,rp,ictx,err)
    call VecWAXPY(aux,-h,probe,u,err)
    call evaluateResidual(mysnes,aux,rm,ictx,err)
    call compare('dR/dPhi1',2.d-7)
 else
    G0=GHat
    I0=IHat
    q0=iota
    D0=dPhiHatdpsiHat
    b0=BHat
    bt0=dBHatdtheta
    bz0=dBHatdzeta
    if (.not. allocated(ms_sensitivity)) allocate(ms_sensitivity(1),ns_sensitivity(1))
    ms_sensitivity(1)=1
    ns_sensitivity(1)=1
    if (pointAtX0) then
       ! For ell=0, f(x=0) is a free degree of freedom (Neumann).
       ! Its contribution to L=2 can only arise through the x-dot stencil.
       call VecSet(probe,zero,err)
       do t=1,Ntheta
          do z=1,Nzeta
             i=getIndex(1,1,1,t,z,BLOCK_F)
             call VecSetValue(probe,i,one,INSERT_VALUES,err)
          end do
       end do
       call VecAssemblyBegin(probe,err)
       call VecAssemblyEnd(probe,err)
       call preallocateMatrix(jac,1)
       call populateMatrix(jac,1,u)
       call MatMult(jac,probe,deriv,err)
       call MatDestroy(jac,err)
       call VecGetArray(deriv,values,err)
       largest=zero
       raw=zero
       do t=1,Ntheta
          do z=1,Nzeta
             weight = -alpha*Delta*D0*DHat(t,z)/(four*BHat(t,z)**3) * &
                      (IHat*dBHatdzeta(t,z)-GHat*dBHatdtheta(t,z))
             do j=2,Nx
                expected=(two/three)*weight*x(j)*merge(ddx_xDot_plus(j,1),ddx_xDot_minus(j,1),weight>0)
                i=getIndex(1,j,3,t,z,BLOCK_F)
                raw=max(raw,abs(expected))
                largest=max(largest,abs(values(i+1)-expected))
             end do
          end do
       end do
       call VecRestoreArray(deriv,values,err)
       if (raw<1.d-12) error stop 'x=0 test did not exercise stencil'
       call check('x=0 free column L=0 to L=2',largest/raw,1.d-10)
    end if
    do k=0,4
       call set_equilibrium(zero)
       call preallocateMatrix(jac,1)
       call populatedMatrixdLambda(jac,k,1)
       call MatMult(jac,u,deriv,err)
       call MatDestroy(jac,err)
       call set_equilibrium(h)
       call preallocateMatrix(jac,1)
       call populateMatrix(jac,1,u)
       call MatMult(jac,u,rp,err)
       call MatDestroy(jac,err)
       call set_equilibrium(-h)
       call preallocateMatrix(jac,1)
       call populateMatrix(jac,1,u)
       call MatMult(jac,u,rm,err)
       call MatDestroy(jac,err)
       write(name,'(A,I1)') 'dA/dLambda ', k
       call compare(name,5.d-7)
    end do
 end if
 call SNESDestroy(mysnes,err)
 call VecDestroy(u,err)
 call VecDestroy(probe,err)
 call VecDestroy(deriv,err)
 call VecDestroy(f0,err)
 call VecDestroy(rp,err)
 call VecDestroy(rm,err)
 call VecDestroy(aux,err)
 call PetscFinalize(err)
 call MPI_FINALIZE(err)
 if (.not. passed) error stop 'discrete check failed'
 print *, 'AUDIT PASS'
contains
 subroutine check(label,metric,limit)
 character(*),intent(in) :: label
 PetscReal,intent(in) :: metric,limit
 logical :: good
 good=ieee_is_finite(metric) .and. metric<=limit
 passed=passed.and.good
 print *, 'AUDIT ',trim(label), ' error = ',metric,' pass = ',good
 end subroutine
 subroutine compare(label,limit)
 character(*),intent(in) :: label
 PetscReal,intent(in) :: limit
 call VecAXPY(rp,-one,rm,err)
 call VecScale(rp,one/(two*h),err)
 call VecNorm(rp,NORM_INFINITY,refnorm,err)
 call VecAXPY(rp,-one,deriv,err)
 call VecNorm(rp,NORM_INFINITY,diffnorm,err)
 if(refnorm<1d-14) error stop 'unexcited test'
 call check(label,diffnorm/refnorm,limit)
 end subroutine
 subroutine set_equilibrium(step)
 PetscScalar,intent(in) :: step
 integer :: it,iz
 PetscScalar :: phase,amp
 GHat=G0+merge(step,zero,k==3)
 IHat=I0+merge(step,zero,k==2)
 iota=q0+merge(step,zero,k==4)
 dPhiHatdpsiHat=D0+merge(step,zero,k==0)
 amp=merge(step,zero,k==1)
 do it=1,Ntheta
    do iz=1,Nzeta
       phase=theta(it)-Nperiods*zeta(iz)
       BHat(it,iz)=b0(it,iz)+amp*cos(phase)
       dBHatdtheta(it,iz)=bt0(it,iz)-amp*sin(phase)
       dBHatdzeta(it,iz)=bz0(it,iz)+amp*Nperiods*sin(phase)
    end do
 end do
 DHat=BHat**2/(GHat+iota*IHat)
 BHat_sub_theta=IHat
 BHat_sub_zeta=GHat
 BHat_sup_theta=iota*DHat
 BHat_sup_zeta=DHat
 VPrimeHat=dot_product(thetaWeights,matmul(one/DHat,zetaWeights))
 FSABHat2=dot_product(thetaWeights,matmul(BHat**2/DHat,zetaWeights))/VPrimeHat
 end subroutine
end program
