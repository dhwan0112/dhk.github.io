"""화성 역행 노트의 수치를 계산하고 JPL Horizons와 대조한다.

1) 원궤도·같은 평면 모형: 회합 주기, 정류 시각, 역행 기간과 역행 호.
2) JPL Kepler 궤도 요소(Standish & Williams, Table 1, J2000 황도, 1800-2050 유효)
   https://ssd.jpl.nasa.gov/planets/approx_pos.html
   로 지구 중심 황경·황위를 계산하고(빛 전파 시간 1회 보정), 2003-2035년의
   충, 정류, 역행 기간, 역행 호를 구한다. 사이트의 notesviz.js(mars-sky,
   mars-oppositions)와 같은 계산이다.
3) --horizons: JPL Horizons API에서 겉보기 황경·황위(ObsEcLon/ObsEcLat,
   1일 간격)를 받아 같은 값을 구해 나란히 출력한다(인터넷 필요).

실행: python mars_check.py [--horizons]
필요: numpy
"""
import sys, time, urllib.parse, urllib.request
import numpy as np

D = np.pi / 180

# ---------- 1. 원궤도 모형 ----------
def circular():
    a, PE, PM = 1.524, 365.25, 686.98
    wE, wM = 2 * np.pi / PE, 2 * np.pi / PM
    t = np.arange(-200, 200, 0.001)
    lam = np.unwrap(np.arctan2(a * np.sin(wM * t) - np.sin(wE * t), a * np.cos(wM * t) - np.cos(wE * t)))
    r = np.gradient(lam, t)
    st = t[1:][np.diff(np.sign(r)) != 0]
    S = 1 / (1 / PE - 1 / PM)
    arc = (np.interp(st[0], t, lam) - np.interp(st[1], t, lam)) / D
    print('원궤도 모형: 회합 주기 %.1f d, 정류 %.1f / %+.1f d, 역행 %.1f d, 역행 호 %.1f deg' % (S, st[0], st[1], st[1] - st[0], arc))

# ---------- 2. JPL 궤도 요소 ----------
EL = {'E': ([1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0],
            [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]),
      'M': ([1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
            [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343])}

def helio(p, jd):
    T = (np.asarray(jd, float) - 2451545.0) / 36525
    e0, r = EL[p]
    a, e, I, L, w, O = [e0[i] + r[i] * T for i in range(6)]
    om, M = w - O, (L - w + 180) % 360 - 180
    E = M + (e / D) * np.sin(M * D)
    for _ in range(30):
        E = E + (M - (E - (e / D) * np.sin(E * D))) / (1 - e * np.cos(E * D))
    xp, yp = a * (np.cos(E * D) - e), a * np.sqrt(1 - e * e) * np.sin(E * D)
    co, so, cO, sO, cI, sI = np.cos(om * D), np.sin(om * D), np.cos(O * D), np.sin(O * D), np.cos(I * D), np.sin(I * D)
    return np.array([(co * cO - so * sO * cI) * xp + (-so * cO - co * sO * cI) * yp,
                     (co * sO + so * cO * cI) * xp + (-so * sO + co * cO * cI) * yp,
                     (so * sI) * xp + (co * sI) * yp])

def geo(jd):
    rE = helio('E', jd)
    d = helio('M', jd) - rE
    tau = np.linalg.norm(d, axis=0) * 0.0057755183  # au -> d
    d = helio('M', np.asarray(jd) - tau) - rE
    lon = np.unwrap(np.arctan2(d[1], d[0])) / D
    lat = np.arctan2(d[2], np.hypot(d[0], d[1])) / D
    sun = np.unwrap(np.arctan2(-rE[1], -rE[0])) / D
    return lon, lat, sun, np.linalg.norm(d, axis=0)

def crossings(t, f):  # sign changes of f, located by linear interpolation
    i = np.nonzero(np.diff(np.sign(f)) != 0)[0]
    return t[i] - f[i] * (t[i + 1] - t[i]) / (f[i + 1] - f[i])

def events(t, lon, sun, dist):
    st = crossings(t, np.gradient(lon, t))
    cand = crossings(t, np.sin((lon - sun) * D))
    ops = [c for c in cand if np.cos((np.interp(c, t, lon) - np.interp(c, t, sun)) * D) < 0]
    out = []
    for op in ops:
        s = np.sort(st[np.argsort(np.abs(st - op))[:2]])
        out.append((op, s[0], s[1], s[1] - s[0], np.interp(s[0], t, lon) - np.interp(s[1], t, lon), np.interp(op, t, dist)))
    return out

def jd2date(jd):
    z = int(jd + 0.5); al = int((z - 1867216.25) / 36524.25); A = z + 1 + al - al // 4
    B = A + 1524; C = int((B - 122.1) / 365.25); Dd = int(365.25 * C); E = int((B - Dd) / 30.6001)
    day = B - Dd - int(30.6001 * E); m = E - 1 if E < 14 else E - 13; y = C - 4716 if m > 2 else C - 4715
    return '%04d-%02d-%02d' % (y, m, day)

J0, J1 = 2452640.5, 2464693.5  # 2003-01-01 .. 2036-01-01

def kepler_table():
    t = np.arange(J0, J1, 0.05)
    lon, lat, sun, dist = geo(t)
    return events(t, lon, sun, dist)

# ---------- 3. JPL Horizons ----------
def horizons(body):
    rows = []
    for y in range(2003, 2036, 8):
        p = {'format': 'text', 'COMMAND': "'%s'" % body, 'CENTER': "'500@399'", 'EPHEM_TYPE': "'OBSERVER'",
             'START_TIME': "'%d-01-01'" % y, 'STOP_TIME': "'%d-01-01'" % min(y + 8, 2036), 'STEP_SIZE': "'1 d'",
             'QUANTITIES': "'31,20'", 'TIME_TYPE': "'TT'", 'CAL_FORMAT': "'JD'"}
        url = 'https://ssd.jpl.nasa.gov/api/horizons.api?' + urllib.parse.urlencode(p)
        for attempt in range(4):
            try:
                txt = urllib.request.urlopen(url, timeout=120).read().decode()
                break
            except OSError:
                if attempt == 3: raise
                time.sleep(5 * (attempt + 1))
        for ln in txt.split('$$SOE')[1].split('$$EOE')[0].strip().splitlines():
            s = ln.split(); rows.append([float(s[0]), float(s[1]), float(s[2]), float(s[3])])
    a = np.array(sorted({r[0]: r for r in rows}.values()))
    return a[:, 0], np.unwrap(a[:, 1] * D) / D, a[:, 3]

if __name__ == '__main__':
    circular()
    kt = kepler_table()
    hz = None
    if '--horizons' in sys.argv:
        t, lon, dist = horizons('499')
        _, sun, _ = horizons('10')
        hz = events(t, lon, sun, dist)
    print('\n충          정류 - 정류               역행(d)  호(deg)  지구-화성(au)' + ('   Horizons 역행  호' if hz else ''))
    durs = []
    for i, (op, s1, s2, dur, arc, dd) in enumerate(kt):
        line = '%s  %s - %s  %6.1f  %6.2f   %.3f' % (jd2date(op), jd2date(s1), jd2date(s2), dur, arc, dd)
        if hz:
            h = min(hz, key=lambda r: abs(r[0] - op))
            line += '      %6.1f  %6.2f' % (h[3], h[4])
            durs.append(h[3])
        print(line)
    k = [r[3] for r in kt]
    print('\n궤도 요소: 역행 %.1f-%.1f d, 평균 %.1f d, 충 간격 %.0f-%.0f d' % (min(k), max(k), np.mean(k), *[f(np.diff([r[0] for r in kt])) for f in (min, max)]))
    if durs: print('Horizons: 역행 %.1f-%.1f d, 평균 %.1f d' % (min(durs), max(durs), np.mean(durs)))
