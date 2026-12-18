"""Check the real-double library against exact mode counts and periodic stencils."""
from fractions import Fraction
from pathlib import Path
import subprocess
import sys


def expected(x, option, nxi, nl):
    if option == 0:
        return nxi
    # Evaluate the floor exactly on the binary64 node returned by the library.
    z = Fraction.from_float(x) / 2
    ramp = nxi * (1 + 9 * (z**2 if option == 2 else z)) // 10
    return max(3, nl, ramp) if option == 3 else max(4, nl, min(nxi, ramp))


def check(out, name, option, grid=3, xmax=5.0, nx=10, nxi=80, nl=4, k=0):
    case = out / name
    case.mkdir()
    (case / "input.namelist").write_text(f"""&general
 solveSystem=.false.
/
&geometryParameters
 geometryScheme=1, IHat=0.35, GHat=4.2, iota=0.46, helicity_n=3
/
&speciesParameters
 Zs=1,-1, mHats=1,0.7, nHats=0.5,0.5, THats=0.9,1.5,
 dNHatdrHats=0,0, dTHatdrHats=0,0
/
&physicsParameters
 collisionOperator=0
/
&resolutionParameters
 Ntheta=7, Nzeta=7, Nx={nx}, Nxi={nxi}, NL={nl}, xMax={xmax:.17g}
/
&otherNumericalParameters
 xGridScheme={grid}, xGrid_k={k}, Nxi_for_x_option={option}
/
&preconditionerOptions
/
&export_f
/
&adjointOptions
/
""")
    text = run(out, case)
    pairs = [line.split()[1:] for line in text.splitlines() if line.startswith("GRID_NODE ")]
    if len(pairs) != nx:
        raise RuntimeError(f"{name} returned {len(pairs)} speed nodes, expected {nx}")
    for j, (node, count) in enumerate(pairs):
        x = float(node)
        if grid in (3, 4) and abs(x - xmax*j/nx) > 2.e-15:
            raise RuntimeError(f"{name} unexpected speed {x} at index {j+1}")
        target = expected(x, option, nxi, nl)
        if int(count) != target:
            raise RuntimeError(f"{name} x={x:.17g} retained {count} modes, expected {target}")
    print("PASS", name, *(count for _, count in pairs))


def run(out, case, *args):
    log = case / "grid.log"
    with log.open("w") as stream:
        result = subprocess.run([out / "grid_audit", *args], cwd=case, stdout=stream,
                                stderr=subprocess.STDOUT, timeout=120)
    text = log.read_text(errors="replace")
    if result.returncode or "GRID_AUDIT_PASS" not in text or "PETSC ERROR" in text:
        raise RuntimeError(f"Grid check failed in {log}\n{text[-1200:]}")
    return text


def main():
    v, out = (Path(arg).resolve() for arg in sys.argv[1:])
    out.mkdir(parents=True)
    makefile = out / "grid.mk"
    makefile.write_text("""include makefile
.PHONY: grid_audit
grid_audit:
\t$(FC) $(EXTRA_COMPILE_FLAGS) -I. -I$(LIBSTELL_DIR) "$(PROBE)" -o "$(DRIVER)" libsfincs.a $(LIBSTELL_FOR_SFINCS) $(EXTRA_LINK_FLAGS) $(PETSC_LIB)
""")
    probe = Path(__file__).resolve().with_suffix(".F90")
    subprocess.run(["make", "-C", v, "-f", makefile, f"PROBE={probe}",
                    f"DRIVER={out / 'grid_audit'}", "grid_audit"], check=True)
    print(run(out, out, "periodic").strip())
    check(out, "fixed", 0)
    for option in (1, 2, 3):
        for side, step in (("below", -1), ("exact", 0), ("above", 1)):
            check(out, f"ramp{option}_{side}", option, xmax=5.0+step*2.0**-43)
        check(out, f"diagnostic_floor{option}", option, grid=4, nxi=8, nl=2)
        check(out, f"collision_floor{option}", option, grid=4, nxi=8, nl=6)
    check(out, "spectral", 1, grid=5, nx=21)
    check(out, "spectral_weight2", 1, grid=5, k=2)


if __name__ == "__main__":
    main()
