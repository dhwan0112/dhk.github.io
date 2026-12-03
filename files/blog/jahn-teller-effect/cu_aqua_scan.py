"""Tetragonal distortion of [Cu(H2O)6]2+ (d9) along the Q_theta mode.

Six waters on the +-x, +-y, +-z axes in the T_h arrangement (the water on x lies
in the xy plane, the one on y in the yz plane, the one on z in the zx plane).
Rigid waters: O-H 0.97 angstrom, H-O-H 106 degrees.

Step 1: all six Cu-O equal to R, find R0 at the energy minimum of that scan.
Step 2: axial Cu-O = R0 + 2 d, equatorial Cu-O = R0 - d (mean kept at R0).
        Two runs follow the two electronic states by the maximum overlap method:
        one starts at large positive d (hole in x2-y2) and steps down,
        the other starts at negative d (hole in z2) and steps up.

UKS B3LYP / def2-SVP with density fitting (PySCF). Gas phase, no solvent,
no geometry relaxation other than the two coordinates. Output: cu_aqua_scan.json.
"""
import json
import os
import sys
import numpy as np
from pyscf import gto, dft, scf

HARTREE_CM = 219474.6313632
OH, HOH = 0.97, np.radians(106.0)
AX = {"x": np.array([1.0, 0, 0]), "y": np.array([0, 1.0, 0]), "z": np.array([0, 0, 1.0])}
INPLANE = {"x": "y", "y": "z", "z": "x"}           # T_h arrangement


def geometry(r_ax, r_eq):
    atoms = [("Cu", (0.0, 0.0, 0.0))]
    for a in "xyz":
        R = r_ax if a == "z" else r_eq
        for sgn in (1, -1):
            n, u = sgn * AX[a], AX[INPLANE[a]]
            O = n * R
            atoms.append(("O", tuple(O)))
            for s in (1, -1):
                atoms.append(("H", tuple(O + OH * (np.cos(HOH / 2) * n + s * np.sin(HOH / 2) * u))))
    return atoms


def make(r_ax, r_eq):
    mol = gto.M(atom=geometry(r_ax, r_eq), charge=2, spin=1, basis="def2-svp", verbose=0)
    mf = dft.UKS(mol).density_fit()
    mf.xc = "b3lyp"
    mf.conv_tol = 1e-8
    mf.max_cycle = 150
    return mol, mf


def hole(mol, mf):
    """Mulliken spin population in the Cu d functions, by real component."""
    S = mf.get_ovlp()
    dm = mf.make_rdm1()
    spin = np.einsum("ij,ji->i", dm[0] - dm[1], S)
    out = {}
    for i, (a, sym, sh, m) in enumerate(mol.ao_labels(fmt=False)):
        if a == 0 and "d" in sh:
            out[m] = out.get(m, 0.0) + float(spin[i])
    return out


def single(r_ax, r_eq, prev=None, mom=True):
    mol, mf = make(r_ax, r_eq)
    if prev is None:
        mf.kernel()
    else:
        dm0, mo0, occ0 = prev
        if mom:
            mf = scf.addons.mom_occ(mf, mo0, occ0)
        mf.kernel(dm0=dm0)
    if not mf.converged:
        mf = mf.newton()
        mf.kernel(dm0=mf.make_rdm1())
    return mol, mf


def main():
    out = {"method": "UKS B3LYP/def2-SVP, density fitting, PySCF", "water": {"O-H": OH, "H-O-H_deg": 106.0}}
    # ---- step 1: breathing scan ----
    Rs = [1.98, 2.03, 2.08, 2.13, 2.18]
    Es = []
    for R in Rs:
        mol, mf = single(R, R)
        Es.append(mf.e_tot)
        print("breathing", R, mf.e_tot, mf.converged, flush=True)
    c = np.polyfit(Rs, Es, 3)
    roots = np.roots(np.polyder(c))
    R0 = float([r.real for r in roots if abs(r.imag) < 1e-9 and Rs[0] < r.real < Rs[-1] and np.polyval(np.polyder(c, 2), r.real) > 0][0])
    out["breathing"] = {"R": Rs, "E": Es, "R0": R0, "E_fit_R0": float(np.polyval(c, R0))}
    print("R0", R0, flush=True)

    # ---- step 2: tetragonal scan, two state-following runs ----
    ds = [round(x, 3) for x in np.arange(-0.14, 0.2001, 0.02)]
    branches = {}
    for name, order in (("from_elongated", ds[::-1]), ("from_compressed", ds)):
        prev, rows = None, []
        for d in order:
            mol, mf = single(R0 + 2 * d, R0 - d, prev)
            h = hole(mol, mf)
            rows.append({"d": d, "E": float(mf.e_tot), "converged": bool(mf.converged), "S2": float(mf.spin_square()[0]),
                         "spin_dz2": h.get("z^2", 0.0), "spin_dx2y2": h.get("x2-y2", 0.0),
                         "spin_d_total": float(sum(h.values()))})
            print(name, json.dumps(rows[-1]), flush=True)
            prev = (mf.make_rdm1(), mf.mo_coeff, mf.mo_occ)
        branches[name] = sorted(rows, key=lambda r: r["d"])
    out["tetragonal"] = branches
    out["d_values"] = ds
    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, "cu_aqua_scan.json"), "w") as f:
        json.dump(out, f, indent=1)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "test":
        import time
        t = time.time()
        mol, mf = single(2.27, 1.97)
        print(mf.e_tot, mf.converged, hole(mol, mf), time.time() - t)
    else:
        main()
