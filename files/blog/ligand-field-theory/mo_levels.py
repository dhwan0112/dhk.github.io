"""Kohn-Sham orbitals of two closed-shell d6 octahedral complexes.

[Co(NH3)6]3+  sigma-donor ligands only
Cr(CO)6       sigma donor and pi acceptor

RKS B3LYP / def2-SVP with density fitting (PySCF). For every orbital near the
frontier the script prints the energy and the Mulliken share of metal d
functions, ligand functions, and for Cr(CO)6 the share on C and on O.

Geometries are idealised: metal-ligand distances are set by hand (see GEOM),
not optimised. Output: mo_levels.json next to this file.
"""
import json
import os
import numpy as np
from pyscf import gto, dft

EV = 27.211386246
AXES = [np.array(v, float) for v in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))]
GEOM = {"Co-N": 1.96, "N-H": 1.02, "Co-N-H_deg": 112.0, "Cr-C": 1.915, "C-O": 1.140}


def perp(n):
    t = np.array([0.0, 0.0, 1.0]) if abs(n[2]) < 0.9 else np.array([1.0, 0.0, 0.0])
    u = np.cross(n, t)
    u /= np.linalg.norm(u)
    return u, np.cross(n, u)


def hexaammine():
    atoms = [("Co", np.zeros(3))]
    ang = np.radians(GEOM["Co-N-H_deg"])
    for n in AXES:
        N = n * GEOM["Co-N"]
        atoms.append(("N", N))
        u, v = perp(n)
        for k in range(3):
            p = 2 * np.pi * k / 3 + 0.3
            h = N + GEOM["N-H"] * (-np.cos(ang) * n + np.sin(ang) * (np.cos(p) * u + np.sin(p) * v))
            atoms.append(("H", h))
    return atoms


def hexacarbonyl():
    atoms = [("Cr", np.zeros(3))]
    for n in AXES:
        atoms.append(("C", n * GEOM["Cr-C"]))
        atoms.append(("O", n * (GEOM["Cr-C"] + GEOM["C-O"])))
    return atoms


def run(name, atoms, charge, metal):
    mol = gto.M(atom=[(s, tuple(p)) for s, p in atoms], charge=charge, spin=0, basis="def2-svp", verbose=3)
    mf = dft.RKS(mol).density_fit()
    mf.xc = "b3lyp"
    mf.conv_tol = 1e-9
    mf.kernel()
    assert mf.converged
    S = mf.get_ovlp()
    lab = mol.ao_labels(fmt=False)          # (atom index, symbol, shell, m)
    is_d = np.array([a == 0 and "d" in sh for a, sym, sh, m in lab])
    is_m = np.array([a == 0 for a, sym, sh, m in lab])
    sym = np.array([s for a, s, sh, m in lab])
    C = mf.mo_coeff
    pop = C * (S @ C)                        # Mulliken gross population per AO and MO
    nocc = mol.nelectron // 2
    rows = []
    for i in range(max(0, nocc - 40), min(C.shape[1], nocc + 25)):
        row = {"i": i, "occ": int(i < nocc), "e_eV": float(mf.mo_energy[i] * EV),
               "metal_d": float(pop[is_d, i].sum()), "metal_sp": float(pop[is_m & ~is_d, i].sum())}
        for el in sorted(set(sym) - {metal}):
            row[el] = float(pop[sym == el, i].sum())
        rows.append(row)
    return {"name": name, "e_tot": float(mf.e_tot), "nocc": nocc, "orbitals": rows}


def summarise(res):
    """Pick the d-rich sets: occupied t2g (3), empty eg* (2), occupied bonding eg (2)."""
    orbs = res["orbitals"]
    occ = sorted([o for o in orbs if o["occ"]], key=lambda o: -o["metal_d"])
    vir = sorted([o for o in orbs if not o["occ"]], key=lambda o: -o["metal_d"])
    t2g = sorted(occ[:3], key=lambda o: o["e_eV"])
    egs = sorted(vir[:2], key=lambda o: o["e_eV"])
    rest = sorted([o for o in occ[3:] if o["metal_d"] > 0.12], key=lambda o: -o["metal_d"])[:2]

    def avg(group, key):
        return float(np.mean([o[key] for o in group]))
    keys = [k for k in orbs[0] if k not in ("i", "occ")]
    out = {"t2g": {k: avg(t2g, k) for k in keys}, "eg_star": {k: avg(egs, k) for k in keys},
           "eg_bonding": {k: avg(rest, k) for k in keys},
           "t2g_spread_eV": t2g[-1]["e_eV"] - t2g[0]["e_eV"], "eg_star_spread_eV": egs[-1]["e_eV"] - egs[0]["e_eV"],
           "t2g_index": [o["i"] for o in t2g], "eg_star_index": [o["i"] for o in egs],
           "eg_bonding_index": [o["i"] for o in rest]}
    out["gap_eV"] = out["eg_star"]["e_eV"] - out["t2g"]["e_eV"]
    out["gap_cm"] = out["gap_eV"] * 8065.543937
    return out


def main():
    out = {"method": "RKS B3LYP/def2-SVP, density fitting, PySCF", "geometry_angstrom": GEOM}
    for name, atoms, charge, metal in (("[Co(NH3)6]3+", hexaammine(), 3, "Co"), ("Cr(CO)6", hexacarbonyl(), 0, "Cr")):
        res = run(name, atoms, charge, metal)
        res["summary"] = summarise(res)
        out[name] = res
        print(name, json.dumps(res["summary"], indent=1))
    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, "mo_levels.json"), "w") as f:
        json.dump(out, f, indent=1)


if __name__ == "__main__":
    main()
