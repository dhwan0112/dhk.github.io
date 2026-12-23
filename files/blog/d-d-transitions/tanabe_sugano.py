"""Term energies of an octahedral d^n ion from a full diagonalisation.

The basis is every Slater determinant of n electrons in the ten d spin-orbitals.
The Hamiltonian is the octahedral ligand field (splitting 10 Dq) plus the Coulomb
repulsion between the d electrons written with the Racah parameters B and C
(A only shifts every level by the same amount and is left out).
Spin-orbit coupling is not included.

Each level is labelled by its spin multiplicity, its orbital degeneracy and the
character of a fourfold rotation, which together fix the irreducible representation:
  degeneracy 1: A1 (+1) or A2 (-1);  2: E (0);  3: T1 (+1) or T2 (-1).
In d5 the levels 4A1 and 4E from the 4G term coincide for every Delta (at 10B + 5C above 6A1);
they are reported together as 4A1+E.

Usage: python3 tanabe_sugano.py  ->  tanabe_sugano.json and a printed self-check
"""
import itertools
import json
from fractions import Fraction
from math import factorial, sqrt

import numpy as np

M = [-2, -1, 0, 1, 2]
C_OVER_B = 4.5


def wigner3j(j1, j2, j3, m1, m2, m3):
    if m1 + m2 + m3 != 0 or abs(j1 - j2) > j3 or j1 + j2 < j3 or abs(m1) > j1 or abs(m2) > j2 or abs(m3) > j3:
        return 0.0
    f = factorial
    tri = Fraction(f(j1 + j2 - j3) * f(j1 - j2 + j3) * f(-j1 + j2 + j3), f(j1 + j2 + j3 + 1))
    pre = tri * f(j1 + m1) * f(j1 - m1) * f(j2 + m2) * f(j2 - m2) * f(j3 + m3) * f(j3 - m3)
    s = Fraction(0)
    for t in range(0, j1 + j2 + j3 + 1):
        args = [t, j3 - j2 + t + m1, j3 - j1 + t - m2, j1 + j2 - j3 - t, j1 - t - m1, j2 - t + m2]
        if min(args) < 0:
            continue
        d = 1
        for a in args:
            d *= f(a)
        s += Fraction((-1) ** t, d)
    return (-1) ** (j1 - j2 - m3) * sqrt(pre) * float(s)


def ck(k, m, mp):
    """Gaunt coefficient c^k(2 m, 2 m')."""
    return (-1) ** m * 5.0 * wigner3j(2, k, 2, 0, 0, 0) * wigner3j(2, k, 2, -m, m - mp, mp)


def coulomb(b, c):
    """<m1 m2| 1/r12 |m3 m4> for d orbitals, with F0 = 0."""
    fk = {2: 49.0 * b + 7.0 * c, 4: 441.0 * c / 35.0}
    v = np.zeros((5, 5, 5, 5))
    for i, m1 in enumerate(M):
        for j, m2 in enumerate(M):
            for k_, m3 in enumerate(M):
                for l, m4 in enumerate(M):
                    if m1 + m2 != m3 + m4:
                        continue
                    v[i, j, k_, l] = sum(ck(k, m1, m3) * ck(k, m4, m2) * fk[k] for k in (2, 4))
    return v


def ligand_field(dq):
    h = np.zeros((5, 5))
    for i, m in enumerate(M):
        h[i, i] = {2: 1.0, 1: -4.0, 0: 6.0}[abs(m)] * dq
    h[0, 4] = h[4, 0] = 5.0 * dq
    return h


class Space:
    """Determinants of n electrons in spin-orbitals p = 2*orbital + spin (spin 0 = up)."""

    def __init__(self, n):
        self.n = n
        self.dets = [d for d in itertools.combinations(range(10), n)]
        self.index = {d: i for i, d in enumerate(self.dets)}
        self.dim = len(self.dets)

    def _apply(self, det, create, destroy):
        occ = list(det)
        sign = 1
        for p in destroy:
            if p not in occ:
                return None, 0
            sign *= (-1) ** occ.index(p)
            occ.remove(p)
        for p in reversed(create):
            if p in occ:
                return None, 0
            pos = sum(1 for q in occ if q < p)
            sign *= (-1) ** pos
            occ.insert(pos, p)
        return tuple(occ), sign

    def one_body(self, h):
        out = np.zeros((self.dim, self.dim))
        for j, det in enumerate(self.dets):
            for q in det:
                for p in range(10):
                    if p % 2 != q % 2 or h[p // 2, q // 2] == 0.0:
                        continue
                    new, s = self._apply(det, [p], [q])
                    if new is not None:
                        out[self.index[new], j] += s * h[p // 2, q // 2]
        return out

    def two_body(self, v):
        out = np.zeros((self.dim, self.dim))
        for j, det in enumerate(self.dets):
            for r, s_ in itertools.permutations(det, 2):
                for p in range(r % 2, 10, 2):
                    for q in range(s_ % 2, 10, 2):
                        val = v[p // 2, q // 2, r // 2, s_ // 2]
                        if val == 0.0:
                            continue
                        new, sg = self._apply(det, [p, q], [r, s_])
                        if new is not None:
                            out[self.index[new], j] += 0.5 * sg * val
        return out

    def s2(self):
        """S^2 = S- S+ + Sz + Sz^2 with S+ = sum_j a+(j up) a(j down)."""
        out = np.zeros((self.dim, self.dim))
        for j, det in enumerate(self.dets):
            ms = sum(0.5 if p % 2 == 0 else -0.5 for p in det)
            out[j, j] += ms * ms + ms
            for a in range(5):
                mid, s1 = self._apply(det, [2 * a], [2 * a + 1])
                if mid is None:
                    continue
                for b in range(5):
                    new, s2 = self._apply(mid, [2 * b + 1], [2 * b])
                    if new is not None:
                        out[self.index[new], j] += s1 * s2
        return out

    def c4(self):
        ph = np.zeros(self.dim, dtype=complex)
        for j, det in enumerate(self.dets):
            ph[j] = np.exp(-0.5j * np.pi * sum(M[p // 2] for p in det))
        return ph

    def ms(self):
        return np.array([sum(0.5 if p % 2 == 0 else -0.5 for p in det) for det in self.dets])


def levels(space, h1, h2, s2, c4, dq, b):
    """Sorted list of (energy, multiplicity, irrep) for one value of Dq."""
    h = dq * h1 + h2 + 1e-3 * b * s2
    e, vec = np.linalg.eigh(h)
    ss = np.einsum("ij,ij->j", vec, s2 @ vec)
    e = e - 1e-3 * b * ss
    out, i = [], 0
    while i < len(e):
        j = i
        while j + 1 < len(e) and abs(e[j + 1] - e[i]) < 1e-6 * b and abs(ss[j + 1] - ss[i]) < 1e-6:
            j += 1
        mult = int(round(sqrt(4.0 * ss[i] + 1.0)))
        deg = (j - i + 1) // mult
        block = vec[:, i:j + 1]
        chi = np.real(np.einsum("ij,i,ij->", block.conj(), c4, block)) / mult
        if deg == 1:
            name = "A1" if chi > 0 else "A2"
        elif deg == 2:
            name = "E"
        elif deg == 3:
            # a twofold rotation about the same axis has character -1 for T1 and T2 and +3 for A + E
            chi2 = np.real(np.einsum("ij,i,ij->", block.conj(), c4 * c4, block)) / mult
            if chi2 > 0:
                name = "A1+E" if chi > 0 else "A2+E"
            else:
                name = "T1" if chi > 0 else "T2"
        else:
            name = "?%d" % deg
        out.append((float(np.mean(e[i:j + 1])), mult, name))
        i = j + 1
    return out


_CACHE = {}


def operators(n, c_over_b=C_OVER_B):
    """Operators for octahedral d^n. For n > 5 the 10 - n holes are used, with the sign of Dq reversed."""
    if (n, c_over_b) not in _CACHE:
        holes = n > 5
        space = Space(10 - n if holes else n)
        _CACHE[(n, c_over_b)] = (space, space.one_body(ligand_field(1.0)), space.two_body(coulomb(1.0, c_over_b)),
                                 space.s2(), space.c4(), -1.0 if holes else 1.0)
    return _CACHE[(n, c_over_b)]


def diagram(n, xs, c_over_b=C_OVER_B):
    """E/B above the ground level against Delta/B for octahedral d^n."""
    space, h1, h2, s2, c4, sign = operators(n, c_over_b)
    rows = []
    for x in xs:
        lv = levels(space, h1, h2, s2, c4, sign * x / 10.0, 1.0)
        e0 = min(l[0] for l in lv)
        rows.append(sorted([(l[0] - e0, l[1], l[2]) for l in lv]))
    return rows


def track(rows):
    """Follow each (multiplicity, irrep) family across the diagram by energy order inside the family.

    Where two levels cross exactly on a grid point they cannot be told apart there;
    such a point is filled in from its two neighbours."""
    fams = {}
    for r, lv in enumerate(rows):
        seen = {}
        bad = set("%d%s" % (m, nm[1:]) for _, m, nm in lv if nm.startswith("?"))
        for e, mult, name in lv:
            if name.startswith("?"):
                continue
            key = "%d%s" % (mult, name)
            k = seen.get(key, 0)
            seen[key] = k + 1
            fams.setdefault((key, k), [None] * len(rows))[r] = round(e, 3)
        if bad:
            for (key, k), ys in fams.items():
                ys[r] = None
    for ys in fams.values():
        for r in range(1, len(ys) - 1):
            if ys[r] is None and ys[r - 1] is not None and ys[r + 1] is not None:
                ys[r] = round(0.5 * (ys[r - 1] + ys[r + 1]), 3)
    return fams


def self_check():
    b, c = 1.0, C_OVER_B
    sp = Space(2)
    lv = levels(sp, sp.one_body(ligand_field(1.0)), sp.two_body(coulomb(b, c)), sp.s2(), sp.c4(), 0.0, b)
    e = sorted(set(round(l[0] - min(x[0] for x in lv), 6) for l in lv))
    want = sorted([0.0, 5 * b + 2 * c, 15 * b, 12 * b + 2 * c, 22 * b + 7 * c])
    print("d2 free ion (3F, 1D, 3P, 1G, 1S):", e, "expected", want)
    assert np.allclose(e, want, atol=1e-6)
    # d8 octahedron: closed formulas for the spin-allowed bands
    for x in (5.0, 10.0, 20.0):
        rows = diagram(8, [x])
        tri = [l for l in rows[0] if l[1] == 3]
        t2 = [l[0] for l in tri if l[2] == "T2"][0]
        t1 = sorted(l[0] for l in tri if l[2] == "T1")
        root = sqrt((15 - 0.6 * x) ** 2 + 0.64 * x * x)
        want = [x, 0.5 * (15 + 3 * x) - 0.5 * root, 0.5 * (15 + 3 * x) + 0.5 * root]
        print("d8 Delta/B = %4.1f: %s expected %s" % (x, [round(v, 4) for v in [t2] + t1], [round(v, 4) for v in want]))
        assert np.allclose([t2] + t1, want, atol=1e-6)


def crossover(n, lo, hi):
    def ground(x):
        lv = diagram(n, [x])[0]
        return lv[0][1]
    g0 = ground(lo)
    for _ in range(40):
        mid = 0.5 * (lo + hi)
        if ground(mid) == g0:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)


def main():
    self_check()
    # the first point is just off zero so that the free-ion terms are already resolved into their octahedral parts
    xs = [0.02] + [round(0.5 * i, 1) for i in range(1, 81)]
    out = {"c_over_b": C_OVER_B, "delta_over_b": xs, "configurations": {}}
    for n in range(2, 9):
        rows = diagram(n, xs)
        fams = track(rows)
        ground = "%d%s" % (rows[0][0][1], rows[0][0][2])
        keep = {}
        for (key, k), ys in fams.items():
            if all(y is not None for y in ys) and min(ys) < 70.0:
                keep["%s#%d" % (key, k + 1)] = ys
        entry = {"ground_at_0": ground, "ground_at_40": "%d%s" % (rows[-1][0][1], rows[-1][0][2]), "levels": keep}
        if n in (4, 5, 6, 7):
            entry["spin_crossover_delta_over_b"] = round(crossover(n, 5.0, 40.0), 3)
        out["configurations"]["d%d" % n] = entry
        print("d%d ground %s -> %s, %d curves" % (n, entry["ground_at_0"], entry["ground_at_40"], len(keep)),
              entry.get("spin_crossover_delta_over_b", ""))
    with open("tanabe_sugano.json", "w") as fh:
        json.dump(out, fh, separators=(",", ":"))
    # a lighter copy for the figure: every second point, two decimals
    viz = {}
    for name in ("d2", "d3", "d5", "d6", "d8"):
        lv = out["configurations"][name]["levels"]
        viz[name] = {k: [round(v, 2) for v in ys[::2]] for k, ys in lv.items() if min(ys[:61]) < 62.0}
    with open("tanabe_sugano_viz.json", "w") as fh:
        json.dump({"x": xs[::2], "levels": viz}, fh, separators=(",", ":"))


if __name__ == "__main__":
    main()
