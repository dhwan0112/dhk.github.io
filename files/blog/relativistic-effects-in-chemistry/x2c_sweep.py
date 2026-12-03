"""Atomic Hartree-Fock with the spin-free X2C-1e Hamiltonian at a scaled speed of light.
c = c0 / sqrt(lam): lam = 0 is the non-relativistic limit, lam = 1 the physical value.
Closed-shell atoms use RHF, atoms with one s electron outside closed shells use UHF (the density stays spherical).
Basis: ANO-RCC primitives, uncontracted, s/p/d/f only.
usage: x2c_sweep.py SYMBOL lam1,lam2,...
"""
import sys, json
import numpy as np
from pyscf import gto, scf, lib
from pyscf.dft import gen_grid, numint

C0 = 137.035999177
sym = sys.argv[1]
lams = [float(x) for x in sys.argv[2].split(',')]
spin = 1 if sym in ('H', 'Li', 'Na', 'K', 'Rb', 'Cs', 'Fr', 'Cu', 'Ag', 'Au') else 0

raw = gto.uncontract(gto.load('ano', sym))
bas = [b for b in raw if b[0] <= 3]
mol = gto.M(atom=sym + ' 0 0 0', basis={sym: bas}, verbose=0, spin=spin)
ao_l = []
for ib in range(mol.nbas):
    l = mol.bas_angular(ib)
    ao_l += [l] * ((2 * l + 1) * mol.bas_nctr(ib))
ao_l = np.array(ao_l)
S = mol.intor('int1e_ovlp')
grids = gen_grid.Grids(mol)
grids.atom_grid = (500, 50)
grids.prune = None
grids.build()
ao = numint.eval_ao(mol, grids.coords)
rr = np.linalg.norm(grids.coords, axis=1)
print(sym, 'nao', mol.nao_nr(), flush=True)


def shells(e, c, occ):
    res = []
    for i in np.argsort(e):
        if occ[i] < 0.5:
            continue
        w = [float(c[ao_l == l, i] @ S[np.ix_(ao_l == l, ao_l == l)] @ c[ao_l == l, i]) for l in range(4)]
        l = int(np.argmax(w))
        phi = ao @ c[:, i]
        res.append((l, float(e[i]), float(np.sum(grids.weights * phi * phi * rr)), max(w)))
    out = {}
    n_by_l = {}
    last = None
    for l, en, rm, w in res:
        if last and last[0] == l and abs(last[1] - en) < 2e-4 * max(1, abs(en)):
            last[3].append(en); last[4].append(rm)
            continue
        n_by_l[l] = n_by_l.get(l, l) + 1
        last = [l, en, str(n_by_l[l]) + 'spdf'[l], [en], [rm], w]
        out[last[2]] = last
    return {k: {'e': float(np.mean(v[3])), 'r': float(np.mean(v[4])), 'deg': len(v[3]), 'purity': v[5]} for k, v in out.items()}


out = {}
dm = None
for lam in lams:
    mf = scf.UHF(mol) if spin else scf.RHF(mol)
    if lam > 0:
        lib.param.LIGHT_SPEED = C0 / np.sqrt(lam)
        mf = mf.x2c()
    mf.conv_tol = 1e-10
    mf.max_cycle = 300
    etot = mf.kernel(dm0=dm)
    dm = mf.make_rdm1()
    if spin:
        sa = shells(mf.mo_energy[0], mf.mo_coeff[0], mf.mo_occ[0])
        sb = shells(mf.mo_energy[1], mf.mo_coeff[1], mf.mo_occ[1])
        s2 = mf.spin_square()[0]
        rec = {'etot': float(etot), 'conv': bool(mf.converged), 'alpha': sa, 'beta': sb, 's2': float(s2)}
        keys = list(sa.keys())[-4:]
        print(sym, 'lam', lam, 'E', round(float(etot), 6), mf.converged, 'S2', round(s2, 5),
              {k: (round(sa[k]['e'], 5), round(sa[k]['r'], 4), sa[k]['deg']) for k in keys},
              {k: (round(sb[k]['e'], 5), round(sb[k]['r'], 4), sb[k]['deg']) for k in list(sb.keys())[-2:]}, flush=True)
    else:
        sa = shells(mf.mo_energy, mf.mo_coeff, mf.mo_occ)
        rec = {'etot': float(etot), 'conv': bool(mf.converged), 'orb': sa}
        keys = list(sa.keys())[-4:]
        print(sym, 'lam', lam, 'E', round(float(etot), 6), mf.converged,
              {k: (round(sa[k]['e'], 5), round(sa[k]['r'], 4), sa[k]['deg']) for k in keys}, flush=True)
    out[str(lam)] = rec
json.dump(out, open('sweep_%s.json' % sym, 'w'), indent=1)
