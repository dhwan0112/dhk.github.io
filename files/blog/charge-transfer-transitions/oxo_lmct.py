"""Tetraoxo anions of d0 metals: Kohn-Sham orbitals and TD-DFT singlet excitations.

RKS B3LYP/def2-TZVP on a regular tetrahedron, then TD-DFT (full, not TDA).
For every frontier orbital the Mulliken share of metal 3d functions and of oxygen is printed,
and for every excitation the energy, oscillator strength and the leading orbital pairs.

Usage: python3 oxo_lmct.py MnO4  ->  MnO4_lmct.json   (also VO4, CrO4)
"""
import json
import sys
import numpy as np
from pyscf import gto, dft, tddft

# metal, charge, metal-oxygen distance in angstrom
IONS = {"VO4": ("V", -3, 1.72), "CrO4": ("Cr", -2, 1.65), "MnO4": ("Mn", -1, 1.629)}
HARTREE_EV = 27.211386245988
EV_CM = 8065.543937


def build(metal, charge, r):
    a = r / np.sqrt(3.0)
    atoms = [(metal, (0.0, 0.0, 0.0))]
    for s in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)):
        atoms.append(("O", tuple(a * x for x in s)))
    return gto.M(atom=atoms, charge=charge, spin=0, basis="def2-tzvp", symmetry=False, verbose=4)


def shares(mol, mf):
    s = mf.get_ovlp()
    labels = mol.ao_labels(fmt=None)
    d_idx = [i for i, l in enumerate(labels) if l[0] == 0 and l[2].endswith("d")]
    o_idx = [i for i, l in enumerate(labels) if l[0] != 0]
    out = []
    for k in range(mf.mo_coeff.shape[1]):
        c = mf.mo_coeff[:, k]
        pop = c * (s @ c)
        out.append((float(pop[d_idx].sum()), float(pop[o_idx].sum())))
    return out


def group(energies, tol=2e-4):
    sets, cur = [], [0]
    for i in range(1, len(energies)):
        if abs(energies[i] - energies[cur[-1]]) < tol:
            cur.append(i)
        else:
            sets.append(cur)
            cur = [i]
    sets.append(cur)
    return sets


def main():
    name = sys.argv[1] if len(sys.argv) > 1 else "MnO4"
    metal, charge, r = IONS[name]
    mol = build(metal, charge, r)
    mf = dft.RKS(mol)
    mf.xc = "b3lyp"
    mf.grids.level = 4
    mf.conv_tol = 1e-10
    mf.kernel()
    nocc = mol.nelectron // 2
    sh = shares(mol, mf)
    e = mf.mo_energy * HARTREE_EV
    orbital_sets = []
    for g in group(mf.mo_energy):
        if g[-1] < nocc - 12 or g[0] > nocc + 6:
            continue
        orbital_sets.append({
            "first": g[0], "degeneracy": len(g), "occupied": g[0] < nocc,
            "energy_eV": float(np.mean(e[g])),
            "metal_d": float(np.mean([sh[i][0] for i in g])),
            "oxygen": float(np.mean([sh[i][1] for i in g]))})
    set_of = {}
    for n, st in enumerate(orbital_sets):
        for i in range(st["first"], st["first"] + st["degeneracy"]):
            set_of[i] = n

    td = tddft.TDDFT(mf)
    td.nstates = 24
    td.conv_tol = 1e-6
    td.kernel()
    f = td.oscillator_strength()
    states = []
    for n, (x, y) in enumerate(td.xy):
        w = 2.0 * (x * x - y * y)
        pairs = {}
        for i in range(w.shape[0]):
            for a in range(w.shape[1]):
                key = (set_of.get(i, -1), set_of.get(nocc + a, -1))
                pairs[key] = pairs.get(key, 0.0) + float(w[i, a])
        top = sorted(pairs.items(), key=lambda kv: -kv[1])[:3]
        states.append({"energy_eV": float(td.e[n] * HARTREE_EV), "energy_cm": float(td.e[n] * HARTREE_EV * EV_CM),
                       "f": float(f[n]), "pairs": [[k[0], k[1], v] for k, v in top]})
    out = {"method": "RKS/TD-DFT B3LYP/def2-TZVP, PySCF", "ion": name, "charge": charge, "r_metal_o_angstrom": r,
           "e_tot_hartree": float(mf.e_tot), "n_occ": nocc, "orbital_sets": orbital_sets, "states": states}
    with open(name + "_lmct.json", "w") as fh:
        json.dump(out, fh, indent=1)
    for n, st in enumerate(orbital_sets):
        print(n, st)
    for st in states:
        print("%.3f eV %7.0f cm-1 f=%.4f %s" % (st["energy_eV"], st["energy_cm"], st["f"], st["pairs"]))


if __name__ == "__main__":
    main()
