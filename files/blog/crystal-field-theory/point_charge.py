"""Point-charge crystal field for the five real d orbitals.

Each ligand is a point charge -Z e at distance a from the metal. For r < a,
    1/|r - a| = sum_k r^k / a^(k+1) P_k(cos gamma),
and only k = 0, 2, 4 have matrix elements between d orbitals. The electron
energy from one ligand is  Z e^2/(4 pi eps0) * sum_k <r^k>/a^(k+1) <d_i|P_k|d_j>.
The angular factors are integrated on a Gauss-Legendre x uniform-phi grid,
which is exact for these polynomials.

Radial averages <r^2>, <r^4> come from a UHF calculation of the free ion
(PySCF), 3d^1 for Ti3+ and 3d^9 (the hole orbital) for Cu2+.

Output: point_charge.json next to this file.
"""
import json
import os
import numpy as np

HARTREE_CM = 219474.6313632
BOHR_A = 0.529177210544

# ---------- angular part ----------
xg, wg = np.polynomial.legendre.leggauss(16)
phi = (np.arange(32) + 0.5) * 2 * np.pi / 32
CT, PH = np.meshgrid(xg, phi, indexing="ij")
WT = np.outer(wg, np.full(32, 2 * np.pi / 32))
ST = np.sqrt(1 - CT ** 2)
X, Y, Zc = ST * np.cos(PH), ST * np.sin(PH), CT

NAMES = ["z2", "x2-y2", "xy", "xz", "yz"]
D = np.array([
    np.sqrt(5 / (16 * np.pi)) * (3 * Zc ** 2 - 1),
    np.sqrt(15 / (16 * np.pi)) * (X ** 2 - Y ** 2),
    np.sqrt(15 / (4 * np.pi)) * X * Y,
    np.sqrt(15 / (4 * np.pi)) * X * Zc,
    np.sqrt(15 / (4 * np.pi)) * Y * Zc,
])


def legendre(k, c):
    return {0: np.ones_like(c), 2: (3 * c ** 2 - 1) / 2, 4: (35 * c ** 4 - 30 * c ** 2 + 3) / 8}[k]


def angular(direction, k):
    """5x5 matrix <d_i| P_k(cos gamma) |d_j> for a ligand along `direction`."""
    n = np.asarray(direction, float)
    n = n / np.linalg.norm(n)
    c = X * n[0] + Y * n[1] + Zc * n[2]
    P = legendre(k, c)
    return np.einsum("iab,jab,ab,ab->ij", D, D, P, WT)


def field(ligands, r2, r4, drop_k0=True):
    """ligands: list of (position vector in bohr, charge Z). Returns 5x5 matrix in hartree."""
    H = np.zeros((5, 5))
    for pos, Z in ligands:
        a = np.linalg.norm(pos)
        if not drop_k0:
            H += Z / a * angular(pos, 0)
        H += Z * r2 / a ** 3 * angular(pos, 2)
        H += Z * r4 / a ** 5 * angular(pos, 4)
    return H


def octa(a, az=None):
    az = a if az is None else az
    return [((a, 0, 0), 1), ((-a, 0, 0), 1), ((0, a, 0), 1), ((0, -a, 0), 1), ((0, 0, az), 1), ((0, 0, -az), 1)]


def square(a):
    return octa(a)[:4]


def tetra(a):
    s = a / np.sqrt(3)
    return [((s, s, s), 1), ((s, -s, -s), 1), ((-s, s, -s), 1), ((-s, -s, s), 1)]


def cube(a):
    s = a / np.sqrt(3)
    return [((i * s, j * s, k * s), 1) for i in (1, -1) for j in (1, -1) for k in (1, -1)]


def diag(H):
    off = np.abs(H - np.diag(np.diag(H))).max()
    assert off < 1e-12, off
    return dict(zip(NAMES, np.diag(H).tolist()))


# ---------- radial part ----------
def radial(symbol, charge, spin, basis="ano-rcc"):
    """<r^2>, <r^4> (bohr^2, bohr^4) of the open 3d orbital from spin-averaged-free UHF."""
    from pyscf import gto, scf
    mol = gto.M(atom=symbol + " 0 0 0", charge=charge, spin=spin,
                basis={symbol: gto.uncontract(gto.load(basis, symbol))}, verbose=0)
    mf = scf.UHF(mol)
    mf.conv_tol = 1e-11
    mf.kernel()
    assert mf.converged
    lab = mol.ao_labels()
    S = mol.intor("int1e_ovlp")
    with mol.with_common_origin((0, 0, 0)):
        R2 = mol.intor("int1e_r2")
        R4 = mol.intor("int1e_r4")
    dmask = np.array(["d" in s.split()[2] for s in lab])
    # d1: the occupied alpha d orbital. d9: the empty beta d orbital (the hole).
    if spin == 1 and symbol == "Ti":
        cands = [(mf.mo_coeff[0][:, i], mf.mo_energy[0][i]) for i in range(mol.nao) if mf.mo_occ[0][i] > 0]
    else:
        cands = [(mf.mo_coeff[1][:, i], mf.mo_energy[1][i]) for i in range(mol.nao) if mf.mo_occ[1][i] == 0]
    best = None
    for c, e in cands:
        pop = (c * (S @ c))[dmask].sum()
        if pop > 0.99 and (best is None or (symbol == "Ti" and e > best[1]) or (symbol != "Ti" and e < best[1])):
            best = (c, e, pop)
    c, e, pop = best
    return {"ion": symbol, "charge": charge, "basis": basis + " (uncontracted)", "e_tot": mf.e_tot,
            "orbital_energy": e, "d_population": float(pop),
            "r2": float(c @ R2 @ c), "r4": float(c @ R4 @ c)}


def main():
    out = {}
    # --- angular coefficients for one ligand on z ---
    out["one_ligand_z"] = {k: diag(angular((0, 0, 1), k)) for k in (2, 4)}

    # --- geometry factors with r2 = 0 (pure r^4): energies in units of Z<r^4>/a^5 ---
    oh = diag(field(octa(1.0), 0.0, 1.0))
    td = diag(field(tetra(1.0), 0.0, 1.0))
    cu = diag(field(cube(1.0), 0.0, 1.0))
    out["oh_r4"] = oh
    out["td_r4"] = td
    out["cube_r4"] = cu
    d_oh = oh["z2"] - oh["xy"]
    out["delta_oh_over_G4"] = d_oh                      # expect 5/3
    out["delta_td_over_delta_oh"] = (td["z2"] - td["xy"]) / d_oh      # expect -4/9
    out["delta_cube_over_delta_oh"] = (cu["z2"] - cu["xy"]) / d_oh    # expect -8/9
    out["oh_in_Dq"] = {k: v / (d_oh / 10) for k, v in oh.items()}

    # --- square planar: separate r^2 and r^4 parts, in units of G2 = Z<r^2>/a^3, G4 = Z<r^4>/a^5 ---
    sq2 = diag(field(square(1.0), 1.0, 0.0))
    sq4 = diag(field(square(1.0), 0.0, 1.0))
    out["square_r2"] = sq2
    out["square_r4"] = sq4
    Dq = d_oh / 10
    # textbook table (Krishnamurthy & Schaap 1969): x2-y2 12.28, xy 2.28, z2 -4.28, xz/yz -5.14 Dq
    # x2-y2 minus xy has no r^2 part; z2 minus xz fixes the ratio G2/G4.
    target = -4.28 - (-5.14)
    ratio = (target * Dq - (sq4["z2"] - sq4["xz"])) / (sq2["z2"] - sq2["xz"])
    out["square_ratio_G2_over_G4_for_textbook"] = ratio
    out["square_in_Dq_at_that_ratio"] = {k: (ratio * sq2[k] + sq4[k]) / Dq for k in NAMES}

    # --- free-ion radial averages ---
    ti = radial("Ti", 3, 1)
    cu2 = radial("Cu", 2, 1)
    out["Ti3+"] = ti
    out["Cu2+"] = cu2

    # --- Ti3+ with six unit charges at 2.03 angstrom ---
    a = 2.03 / BOHR_A
    G2, G4 = ti["r2"] / a ** 3, ti["r4"] / a ** 5
    out["Ti_oh"] = {"a_angstrom": 2.03, "a_bohr": a, "G2_hartree": G2, "G4_hartree": G4,
                    "ten_Dq_hartree": d_oh * G4, "ten_Dq_cm": d_oh * G4 * HARTREE_CM,
                    "ratio_G2_over_G4": G2 / G4,
                    "k0_shift_hartree": 6 / a, "k0_shift_eV": 6 / a * 27.211386246}
    sqTi = {k: (G2 * sq2[k] + G4 * sq4[k]) for k in NAMES}
    out["Ti_square_in_Dq"] = {k: v / (d_oh * G4 / 10) for k, v in sqTi.items()}

    # --- tetragonal path: z ligands from a to far away (Ti radial values, a = 2.03 angstrom) ---
    path = []
    for s in np.linspace(1.0, 3.0, 41):
        H = field(octa(a, a * s), ti["r2"], ti["r4"])
        e = diag(H)
        mean = np.mean(list(e.values()))
        path.append({"az_over_a": float(s), **{k: (v - mean) * HARTREE_CM for k, v in e.items()}})
    out["Ti_tetragonal_path_cm"] = path

    # --- Cu2+ tetragonal distortion at fixed mean 2.09 angstrom: axial a + 2d, equatorial a - d ---
    a_cu = 2.09 / BOHR_A
    rows = []
    for dA in np.linspace(-0.12, 0.16, 15):
        d = dA / BOHR_A
        lig = [((a_cu - d, 0, 0), 1), ((-(a_cu - d), 0, 0), 1), ((0, a_cu - d, 0), 1), ((0, -(a_cu - d), 0), 1),
               ((0, 0, a_cu + 2 * d), 1), ((0, 0, -(a_cu + 2 * d)), 1)]
        e = diag(field(lig, cu2["r2"], cu2["r4"]))
        mean = np.mean(list(e.values()))
        rows.append({"delta_angstrom": float(dA), **{k: (v - mean) * HARTREE_CM for k, v in e.items()}})
    out["Cu_tetragonal_cm"] = rows

    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, "point_charge.json"), "w") as f:
        json.dump(out, f, indent=1)
    for k in ("one_ligand_z", "oh_in_Dq", "delta_oh_over_G4", "delta_td_over_delta_oh", "delta_cube_over_delta_oh",
              "square_r2", "square_r4", "square_ratio_G2_over_G4_for_textbook", "square_in_Dq_at_that_ratio",
              "Ti3+", "Cu2+", "Ti_oh", "Ti_square_in_Dq"):
        print(k, json.dumps(out[k]))


if __name__ == "__main__":
    main()
