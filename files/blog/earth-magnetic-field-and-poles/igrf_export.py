"""IGRF-14 synthesis -> pole tracks, dipole moment and a sample site, for the
Earth magnetic field note (geomag.json read by assets/js/notesviz.js).

Usage:  python igrf_export.py IGRF14.shc geomag.json

IGRF14.shc is the IAGA coefficient file (doi:10.5281/zenodo.14012302).
Field: Schmidt semi-normalised spherical harmonics to degree 13, evaluated on
the WGS84 ellipsoid (geodetic latitude, height 0). Dip pole = point where the
horizontal field vanishes (Newton iteration). Geomagnetic pole = axis of the
degree-1 (dipole) terms. Coefficients are linear in time between 5-year epochs;
2025-2030 uses the published secular variation (a forecast).
"""
import json, math, sys
import numpy as np

SHC = sys.argv[1]
OUT = sys.argv[2]
A = 6371.2  # km, IGRF reference radius

lines = [l for l in open(SHC) if not l.startswith('#')]
head = lines[0].split()
nmax, ntimes = int(head[1]), int(head[2])
epochs = [float(x) for x in lines[1].split()]
coef = {}
for l in lines[2:]:
    p = l.split()
    if len(p) < 3:
        continue
    n, m = int(p[0]), int(p[1])
    coef[(n, m)] = np.array([float(x) for x in p[2:]])
assert len(epochs) == ntimes


def gh_at(year):
    i = np.searchsorted(epochs, year, side='right') - 1
    i = min(max(i, 0), len(epochs) - 2)
    f = (year - epochs[i]) / (epochs[i + 1] - epochs[i])
    g = np.zeros((nmax + 1, nmax + 1)); h = np.zeros((nmax + 1, nmax + 1))
    for (n, m), v in coef.items():
        val = v[i] + f * (v[i + 1] - v[i])
        if m >= 0:
            g[n, m] = val
        else:
            h[n, -m] = val
    return g, h


def schmidt(theta):
    """P[n,m], dP[n,m] Schmidt semi-normalised, d/dtheta."""
    c, s = math.cos(theta), math.sin(theta)
    P = np.zeros((nmax + 2, nmax + 2)); dP = np.zeros_like(P)
    P[0, 0] = 1.0
    for n in range(1, nmax + 1):
        for m in range(0, n + 1):
            if n == m:
                k = 1.0 if n == 1 else math.sqrt(1 - 1 / (2 * n))
                P[n, n] = k * s * P[n - 1, n - 1]
                dP[n, n] = k * (s * dP[n - 1, n - 1] + c * P[n - 1, n - 1])
            else:
                a = (2 * n - 1) / math.sqrt(n * n - m * m)
                b = math.sqrt(((n - 1) ** 2 - m * m) / (n * n - m * m)) if n - 1 >= m else 0
                P[n, m] = a * c * P[n - 1, m] - (b * P[n - 2, m] if n >= 2 else 0)
                dP[n, m] = a * (c * dP[n - 1, m] - s * P[n - 1, m]) - (b * dP[n - 2, m] if n >= 2 else 0)
    return P, dP


WGS_A, WGS_B = 6378.137, 6356.752


def geodetic_to_geocentric(lat, alt=0.0):
    """WGS84 geodetic latitude/height -> geocentric radius, colatitude, rotation angle."""
    phi = math.radians(lat)
    a2, b2 = WGS_A ** 2, WGS_B ** 2
    s, c = math.sin(phi), math.cos(phi)
    rho = math.sqrt(a2 * c * c + b2 * s * s)
    zz = (alt + b2 / rho) * s
    xx = (alt + a2 / rho) * c
    r = math.hypot(xx, zz)
    theta = math.atan2(xx, zz)  # geocentric colatitude
    psi = (math.pi / 2 - phi) - theta  # rotation from geocentric to geodetic frame
    return r, theta, psi


def field(g, h, lat, lon, geodetic=True):
    """Return (X north, Y east, Z down) nT in the geodetic frame at height 0."""
    if geodetic:
        r, th, psi = geodetic_to_geocentric(lat)
    else:
        r, th, psi = A, math.radians(90 - lat), 0.0
    ph = math.radians(lon)
    P, dP = schmidt(th)
    Br = Bt = Bp = 0.0
    s = math.sin(th)
    for n in range(1, nmax + 1):
        k = (A / r) ** (n + 2)
        for m in range(0, n + 1):
            cm, sm = math.cos(m * ph), math.sin(m * ph)
            gc = g[n, m] * cm + h[n, m] * sm
            Br += k * (n + 1) * gc * P[n, m]
            Bt += -k * gc * dP[n, m]
            if s > 1e-12:
                Bp += k * m * (g[n, m] * sm - h[n, m] * cm) * P[n, m] / s
    X, Z = -Bt, -Br
    Xd = X * math.cos(psi) - Z * math.sin(psi)  # rotate (X, Z) by psi
    Zd = X * math.sin(psi) + Z * math.cos(psi)
    return Xd, Bp, Zd


def dip_pole(g, h, guess):
    """Newton on (X, Y)=0 in a local tangent plane around guess (lat, lon)."""
    lat, lon = guess
    for _ in range(60):
        X, Y, Z = field(g, h, lat, lon)
        if math.hypot(X, Y) < 1e-4:
            break
        # numerical Jacobian in local metric coordinates (deg)
        e = 1e-3
        X1, Y1, _ = field(g, h, lat + e, lon)
        X2, Y2, _ = field(g, h, lat, lon + e)
        J = np.array([[(X1 - X) / e, (X2 - X) / e], [(Y1 - Y) / e, (Y2 - Y) / e]])
        d = np.linalg.solve(J, -np.array([X, Y]))
        step = max(1.0, np.abs(d).max() / 0.5)
        lat += d[0] / step; lon += d[1] / step
        if lat > 89.999:
            lat = 89.999
    lon = (lon + 180) % 360 - 180
    return lat, lon


def geomag_pole(g, h):
    g10, g11, h11 = g[1, 0], g[1, 1], h[1, 1]
    B0 = math.sqrt(g10 ** 2 + g11 ** 2 + h11 ** 2)
    lat = 90 - math.degrees(math.acos(-g10 / B0))
    lon = math.degrees(math.atan2(-h11, -g11))
    return lat, lon, B0


years = list(range(1900, 2031, 5))
out = {'years': years, 'geomag': [], 'dipN': [], 'dipS': [], 'B0': [], 'moment': []}
gN, gS = (70.0, -96.0), (-72.0, 155.0)
for y in years:
    g, h = gh_at(y)
    la, lo, B0 = geomag_pole(g, h)
    gN = dip_pole(g, h, gN); gS = dip_pole(g, h, gS)
    out['geomag'].append([round(la, 3), round(lo, 3)])
    out['dipN'].append([round(float(gN[0]), 3), round(float(gN[1]), 3)])
    out['dipS'].append([round(float(gS[0]), 3), round(float(gS[1]), 3)])
    out['B0'].append(round(B0, 1))
    M = 4 * math.pi * (A * 1e3) ** 3 * B0 * 1e-9 / (4 * math.pi * 1e-7)
    out['moment'].append(round(M / 1e22, 4))  # 1e22 A m^2

# Inclination / declination at a few places, 2025
places = {'Seoul': (37.566, 126.978)}
g, h = gh_at(2025.0)
out['places'] = {}
for name, (la, lo) in places.items():
    X, Y, Z = field(g, h, la, lo)
    H = math.hypot(X, Y)
    out['places'][name] = {'lat': la, 'lon': lo, 'D': round(math.degrees(math.atan2(Y, X)), 2),
                           'I': round(math.degrees(math.atan2(Z, H)), 2), 'F': round(math.hypot(H, Z))}
# Dipole tilt 2025
la, lo, _ = geomag_pole(g, h)
out['tilt2025'] = round(90 - la, 3)
json.dump(out, open(OUT, 'w'))
for k in ('geomag', 'dipN', 'dipS', 'moment'):
    print(k, out[k][0], out[k][10], out[k][-3], out[k][-2], out[k][-1])
print(out['places'], out['tilt2025'])
