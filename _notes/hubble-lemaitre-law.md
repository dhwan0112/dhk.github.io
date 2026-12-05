---
note: "21-20-03"
subject: Earth Science
order: 55
date: 2026-12-05
title: "Hubble-Lemaître 법칙"
tags: [Physics, Astronomy, Cosmology, Hubble-Lemaître Law, Hubble Constant, Expanding Universe, Redshift, JavaScript, Simulation]
description: "은하의 후퇴 속도는 거리에 비례한다, v = H₀D. 균일하게 팽창하는 공간에서는 어느 은하에서 보아도 같은 비례 관계가 나오고, 균일하고 등방인 속도장은 이 꼴뿐이다. Hubble이 1929년에 쓴 은하 24개의 표를 다시 맞추면 기울기가 424 km/s/Mpc로, 거리 눈금의 오차 때문에 지금의 값 67~73 km/s/Mpc의 약 6배다. 적색편이와 거리의 정확한 관계, 후퇴 속도가 빛의 속력을 넘는 거리, Hubble 시간과 우주의 나이를 평탄한 ΛCDM 모형으로 계산한다."
prerequisites: [redshift-and-blueshift]
related: [cosmic-microwave-background, doppler-effect, general-relativity, definite-integral-definition]
---

NOTE 21-20-03 · Hubble-Lemaître 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 은하의 후퇴 속도 $$v$$가 거리 $$D$$에 비례한다는 Hubble-Lemaître 법칙을 관측 자료와 균일한 팽창의 기하에서 각각 얻는다.

$$v = H_0 D$$

2. Hubble 상수 $$H_0$$의 측정값과, 1929년의 값이 지금보다 훨씬 컸던 이유를 확인한다.
3. 적색편이 $$z$$, 거리 $$D$$, 후퇴 속도 $$v$$ 사이의 정확한 관계를 적분으로 계산하고, $$cz = H_0D$$가 근사로 성립하는 범위를 정한다.
4. Hubble 시간 $$1/H_0$$과 우주의 나이를 비교한다.

### B. 적용 범위

1. 우주는 큰 규모에서 균일하고 등방이라고 본다. 은하 하나하나의 고유 운동은 3.D에서만 다룬다.
2. 수치 계산에는 평탄한 ΛCDM 모형을 쓴다. $$H_0 = 67.4$$ km/s/Mpc, $$\Omega_m = 0.315$$(Planck 2018), $$\Omega_r = 9.21\times10^{-5}$$, $$\Omega_\Lambda = 1 - \Omega_m - \Omega_r$$로, NOTE 21-20-01과 같은 값이다.
3. 거리를 재는 방법(세페이드 변광성, Ia형 초신성 등)의 세부와 Friedmann 방정식의 유도는 다루지 않는다.

### C. 결과 요약

1. Hubble[[1]](#ref-1)의 1929년 표(은하 24개)에 원점을 지나는 직선을 맞추면 기울기가 424 km/s/Mpc다. Hubble이 태양의 운동까지 함께 풀어 얻은 값은 465 ± 50과 513 ± 60이고, 그는 500을 택했다(그림 1).
2. 모든 거리가 같은 비율 $$a(t)$$로 늘어나면 어느 은하에서 보아도 $$v = HD$$, $$H = \dot a/a$$다. 팽창의 중심은 없다(그림 2).
3. 지금의 측정값은 67.4 ± 0.5(우주배경복사, Planck)에서 73.04 ± 1.04(세페이드와 초신성, SH0ES) 사이다. 1929년의 값이 7배쯤 컸던 것은 거리를 그만큼 가깝게 잡았기 때문이다.
4. 은하의 고유 속도는 수백 km/s다. $$H_0D$$가 이보다 커지는 거리는 5~10 Mpc이고, 그 안쪽에서는 M31처럼 다가오는 은하도 있다.
5. $$cz = H_0D$$는 $$z \ll 1$$에서만 맞다. 정확한 거리는 $$D = c\int_0^z dz'/H(z')$$이고, $$z = 1$$에서 $$cz/H_0$$보다 24 % 작다(그림 3).
6. 후퇴 속도 $$v = H_0D$$는 $$D > c/H_0 = 4448$$ Mpc, 곧 $$z > 1.48$$에서 빛의 속력보다 크다.
7. Hubble 시간은 $$1/H_0 = 14.51$$ Gyr, 같은 모형에서 우주의 나이는 13.79 Gyr다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. 적색편이 $$1 + z = \lambda_\text{관측}/\lambda_\text{방출}$$와 우주 팽창에 의한 적색편이 $$1 + z = a_\text{관측}/a_\text{방출}$$(NOTE 21-20-02).
2. 거리 단위. 1 pc $$= 3.0857\times10^{16}$$ m $$= 3.2616$$ 광년, 1 Mpc $$= 10^6$$ pc.
3. 정적분(NOTE 11-25-02). 거리와 나이를 적분으로 구한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~4. 최소제곱 기울기와 ΛCDM 적분(Simpson 공식)을 페이지를 열 때 계산한다 |
| Node.js 22 | 4절의 표. 그림과 같은 함수를 불러 값을 계산했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-redshift.js`]({{ '/assets/js/notesviz-redshift.js' | relative_url }}) | `hubble-1929`, `hubble-expansion`, `hubble-vz`, `hubble-age` 장면과 Hubble (1929) [[1]](#ref-1) 표 1의 24개 값 |

## 3. 절차

### A. 관측에서 얻은 비례 관계

1. Slipher는 1912년부터 나선 성운의 스펙트럼을 찍어 시선 속도를 쟀다. 대부분이 적색편이를 보였고, M31을 비롯한 몇 개만 다가오고 있었다(OpenStax Astronomy [[7]](#ref-7) 26.5).
2. Lemaître[[2]](#ref-2)는 1927년에 일반상대성이론의 팽창하는 해에서 속도가 거리에 비례함을 유도했다. 당시의 속도와 거리 자료로 비례 상수를 계산해, 자료를 묶는 방법에 따라 575와 670 km/s/Mpc를 얻었다(Way & Nussbaumer [[3]](#ref-3)). 1931년의 영문 번역본에는 약 625 km/s/Mpc만 실렸다(Kragh [[4]](#ref-4)).
3. Hubble[[1]](#ref-1)은 1929년에 거리를 추정할 수 있는 은하 24개의 표를 냈다. 거리는 0.032~2.0 Mpc, 속도는 −220~+1090 km/s다. 24개 가운데 5개가 음수(접근)다.
4. Hubble은 태양의 운동 $$(X, Y, Z)$$를 함께 미지수로 두고 식 $$rK + X\cos\alpha\cos\delta + Y\sin\alpha\cos\delta + Z\sin\delta = v$$를 풀었다. 24개를 따로 쓰면 $$K = 465 \pm 50$$, 9개 무리로 묶으면 $$K = 513 \pm 60$$ km/s/Mpc였고, 어림값으로 500을 택했다.
5. 같은 표의 거리와 속도만으로 원점을 지나는 직선 $$v = Kr$$을 최소제곱으로 맞추면 다음과 같다.

$$K = \frac{\sum r_iv_i}{\sum r_i^2} = 424\ \mathrm{km\,s^{-1}\,Mpc^{-1}}, \qquad \text{잔차의 rms} = 224\ \mathrm{km/s}$$

6. 잔차가 큰 것은 3.D의 고유 속도 때문이다. 직선 관계는 Hubble[[8]](#ref-8)과 Humason이 1931년에 20 000 km/s까지 넓힌 자료에서 뚜렷해졌다(OpenStax Astronomy [[7]](#ref-7) 26.5).
7. 국제천문연맹(IAU [[6]](#ref-6))은 2018년에 이 법칙을 Hubble-Lemaître 법칙으로 부르기를 권고하는 결의 B4를 전자 투표에 부쳤다. 회원 11 072명 가운데 4060명이 투표해 78 %가 찬성, 20 %가 반대, 2 %가 기권했다(IAU [[6]](#ref-6)). 결의안의 역사 서술에는 반론도 있다(Kragh [[4]](#ref-4)).

<figure>
<div class="nv-player" data-nv="hubble-1929" aria-label="Animation: the 24 galaxies of Hubble's 1929 table plotted as radial velocity against distance up to 2 megaparsecs, 19 red points with positive velocity and 5 blue points with negative velocity including M31; a straight line through the origin swings from a slope of 150 to 800 and settles at the least-squares value of 424 kilometres per second per megaparsec, where the rms residual is 224 kilometres per second; an amber line then shows the slope 70 for comparison, lying far below the points"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. Hubble (1929) 표 1의 은하 24개와 원점을 지나는 직선. 붉은 점은 멀어지는 은하, 푸른 점은 다가오는 은하다. 기울기를 바꾸면 잔차의 rms가 424 km/s/Mpc에서 가장 작다. 마지막에 나타나는 선은 같은 거리 눈금에 지금의 값 70 km/s/Mpc를 그린 것이다. 차이는 속도가 아니라 가로축의 거리에서 온다(3.C.4).</figcaption>
</figure>

### B. 균일한 팽창

1. 은하의 위치를 시간에 따라 변하지 않는 좌표 $$\boldsymbol\chi_i$$와 모든 은하에 공통인 척도 인자 $$a(t)$$로 쓴다.

$$\mathbf r_i(t) = a(t)\,\boldsymbol\chi_i$$

2. 은하 $$j$$에서 본 은하 $$i$$의 위치와 속도는 다음과 같다. 점은 시간 미분이다.

$$\mathbf r_i - \mathbf r_j = a\,(\boldsymbol\chi_i - \boldsymbol\chi_j), \qquad \dot{\mathbf r}_i - \dot{\mathbf r}_j = \dot a\,(\boldsymbol\chi_i - \boldsymbol\chi_j) = \frac{\dot a}{a}\,(\mathbf r_i - \mathbf r_j)$$

3. 기준으로 삼은 은하 $$j$$가 무엇이든 상대 속도는 상대 위치에 같은 수를 곱한 값이다. 그 수가 Hubble 매개변수이고, 지금의 값이 Hubble 상수 $$H_0$$다.

$$v = H(t)\,D, \qquad H(t) = \frac{\dot a}{a}$$

4. 모든 은하가 자기를 중심으로 다른 은하들이 멀어진다고 본다. 특별한 중심이 없다(그림 2).
5. 거꾸로, 어느 은하에서 보아도 같은 속도장 $$\mathbf v(\mathbf r)$$가 보인다고 가정한다. 은하 A에서 본 은하 B의 위치가 $$\mathbf r_B$$이면, B에서 본 속도장은 $$\mathbf v(\mathbf r) - \mathbf v(\mathbf r_B)$$이고 이것이 $$\mathbf v(\mathbf r - \mathbf r_B)$$와 같아야 한다.

$$\mathbf v(\mathbf r - \mathbf r_B) = \mathbf v(\mathbf r) - \mathbf v(\mathbf r_B)$$

6. 이 조건을 만족하는 연속인 $$\mathbf v$$는 $$\mathbf r$$의 선형 함수다. 방향에 따른 차이도 없다고 하면(등방) 남는 것은 $$\mathbf v = H\mathbf r$$뿐이다. 속도가 거리에 비례한다는 관계는 균일하고 등방인 우주가 가질 수 있는 유일한 팽창 법칙이다.

<figure>
<div class="nv-player" data-nv="hubble-expansion" aria-label="Animation: a field of galaxies whose mutual distances all grow by the same factor; in the first half the view is centred on galaxy A, every other galaxy moves directly away from A and its arrow is proportional to its distance from A; in the second half the same expansion is replayed centred on galaxy B, and now every galaxy including A moves directly away from B with an arrow proportional to its distance from B"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 모든 간격이 같은 비율로 늘어나는 은하들. 앞 절반은 은하 A를, 뒤 절반은 같은 팽창을 은하 B를 가운데 두고 본 것이다. 화살표는 가운데 은하에 대한 속도이고 길이가 거리에 비례한다. 두 경우의 무늬가 같다.</figcaption>
</figure>

### C. Hubble 상수의 값

1. $$H_0$$의 단위는 속도를 거리로 나눈 km/s/Mpc이고 차원은 시간의 역수다. $$H_0 = 67.4$$ km/s/Mpc는 $$2.184\times10^{-18}$$ s⁻¹이다.
2. 측정 방법은 두 갈래다. 하나는 가까운 거리부터 차례로 눈금을 이어 먼 은하의 거리와 적색편이를 직접 재는 방법이고, 다른 하나는 우주배경복사나 은하 분포의 무늬를 ΛCDM 모형에 맞춰 $$H_0$$를 구하는 방법이다.

| 측정 | $$H_0$$ (km/s/Mpc) | 방법 |
|---|---|---|
| Hubble (1929) [[1]](#ref-1) | 500 | 세페이드와 가장 밝은 별, 은하 24개 |
| Freedman 외 (2001) [[11]](#ref-11) | 72 ± 8 | Hubble 우주망원경 Key Project, 세페이드로 눈금을 맞춘 다섯 방법 |
| Planck 2018 VI [[12]](#ref-12) | 67.4 ± 0.5 | 우주배경복사, ΛCDM 가정 |
| Riess 외 (2022) [[13]](#ref-13) | 73.04 ± 1.04 | 세페이드와 Ia형 초신성(SH0ES) |
| DESI (2025) [[14]](#ref-14) | 68.52 ± 0.62 | 바리온 음향 진동, 핵합성과 배경복사의 각 척도 결합, ΛCDM 가정 |
| Freedman 외 (2025) [[15]](#ref-15) | 70.39 ± 1.22 ± 1.33 ± 0.70 | 적색거성 가지 끝(TRGB)과 Ia형 초신성(CCHP) |

3. Planck의 값과 Riess 외의 값은 5.6 km/s/Mpc 다르다. 두 불확도를 제곱해 더한 1.15의 4.9배다. 이 차이를 Hubble 긴장(Hubble tension)이라 부르며, 원인은 정해지지 않았다.
4. 1929년의 값이 7배쯤 컸던 것은 거리 때문이다. Hubble의 표에서 M31은 0.275 Mpc, 처녀자리 은하단은 2.0 Mpc인데, 지금의 측정값은 각각 0.761 ± 0.011 Mpc(Li 외 [[16]](#ref-16))와 16.5 Mpc(Mei 외 [[17]](#ref-17))다. 거리가 2.8배와 8.3배로 늘어난 만큼 기울기가 줄어든다.
5. 거리 눈금은 세페이드 변광성의 주기-광도 관계를 다시 정하고(Baade [[9]](#ref-9)), 먼 은하에서 가장 밝은 별로 본 천체가 별이 아니었음을 가려내면서(Sandage [[10]](#ref-10)) 고쳐졌다. <span class="ref-unverified">(두 논문의 본문 미확인)</span>

### D. 고유 속도

1. 은하는 주변 질량의 중력을 받아 팽창과 별개로 움직인다. 이 속도를 고유 속도(peculiar velocity) $$v_\text{pec}$$라 한다. 관측되는 시선 속도는 둘의 합이다.

$$v_r \approx H_0D + v_{\text{pec},r}$$

2. 고유 속도의 크기는 수백 km/s다. 우리은하가 속한 국부 은하군은 우주배경복사에 대해 620 ± 15 km/s로 움직인다(PDG [[22]](#ref-22)).
3. $$H_0 = 70$$ km/s/Mpc일 때 $$H_0D$$가 300 km/s가 되는 거리는 4.3 Mpc, 600 km/s가 되는 거리는 8.6 Mpc다. 이보다 가까운 은하에서는 고유 속도가 팽창 항과 비슷하거나 더 커서 부호가 섞인다.
4. M31은 0.761 Mpc에 있어 $$H_0D = 53$$ km/s뿐이다. 측정된 $$cz = -297$$ km/s는 태양의 은하 회전 운동과 두 은하가 서로 끌려 다가오는 운동에서 온다(NOTE 21-20-02의 3.C.1). 중력으로 묶인 계의 내부는 팽창을 따르지 않는다.
5. Hubble[[1]](#ref-1)의 1929년 표는 지금의 거리 눈금으로 모두 약 17 Mpc 안쪽이다. 그림 1에서 점들이 직선 주위로 넓게 흩어진 까닭이다.
6. $$H_0$$를 재려면 고유 속도의 몫이 작아지는 먼 은하를 써야 한다. 100 Mpc에서는 $$H_0D = 7000$$ km/s여서 300 km/s의 고유 속도가 4 %다.

### E. 적색편이, 거리, 후퇴 속도

1. 법칙에 들어가는 $$D$$는 지금 이 순간 두 은하 사이의 거리(고유 거리, proper distance)이고, $$v$$는 그 거리가 늘어나는 빠르기다. 둘 다 직접 재는 양이 아니다. 재는 것은 적색편이와, 밝기나 크기에서 추정한 거리다.
2. 빛이 좌표 $$\chi$$만큼 떨어진 은하에서 온다. NOTE 21-20-02의 3.D.2에서 $$d\chi = c\,dt/a$$이고, $$1 + z = a_0/a$$를 미분하면 $$dz = -(1 + z)H\,dt$$다. 두 식에서 $$dt$$를 지우고 지금의 척도 인자 $$a_0$$를 곱하면 다음을 얻는다.

$$D = a_0\chi = c\int_0^z\frac{dz'}{H(z')}$$

3. 평탄한 ΛCDM 모형에서 $$H(z)$$는 다음과 같다.

$$H(z) = H_0\,E(z), \qquad E(z) = \sqrt{\Omega_r(1+z)^4 + \Omega_m(1+z)^3 + \Omega_\Lambda}$$

4. $$z \ll 1$$이면 $$E \approx 1$$이어서 $$D \approx cz/H_0$$다. 이 범위에서만 법칙을 $$cz = H_0D$$로 쓸 수 있다. 다음 차수까지 쓰면 다음과 같다. $$q_0 = \Omega_r + \Omega_m/2 - \Omega_\Lambda = -0.527$$은 감속 매개변수다.

$$D \approx \frac{c}{H_0}\left[z - \frac{1 + q_0}{2}\,z^2\right]$$

5. $$z = 0.1$$에서 $$D$$는 $$cz/H_0$$보다 2.4 % 작고, $$z = 1$$에서는 24 % 작다(4.B).
6. 후퇴 속도는 정의에 따라 $$v = H_0D$$다. $$D$$가 Hubble 거리 $$c/H_0 = 4448$$ Mpc보다 크면 $$v > c$$다. $$z = 1.48$$이 그 경계다.
7. 이것은 특수상대성이론과 어긋나지 않는다. $$v$$는 한 관성계 안에서 물체가 지나가는 속도가 아니라, 멀리 떨어진 두 점 사이의 거리가 늘어나는 빠르기다. 어느 은하도 자기 근처의 빛을 앞지르지 않는다(Davis & Lineweaver [[18]](#ref-18)).
8. 먼 천체의 $$z$$를 Doppler 식에 넣어 구한 속도(NOTE 21-20-02의 3.B.3)는 언제나 $$c$$보다 작지만, 팽창하는 우주의 후퇴 속도와는 다른 양이다(그림 3).
9. 관측에서는 밝기를 아는 천체의 겉보기 밝기에서 광도 거리 $$d_L = (1 + z)D$$를 구해 $$z$$와 비교한다. Ia형 초신성에서 얻은 $$d_L(z)$$가 감속하는 우주의 예측보다 커서, 팽창이 가속하고 있음이 알려졌다(Riess 외 1998 [[20]](#ref-20), Perlmutter 외 [[21]](#ref-21)).

<figure>
<div class="nv-player" data-nv="hubble-vz" aria-label="Animation: velocity in units of the speed of light against redshift from 0 to 6; a dashed straight line is c times z, a blue curve is the special-relativistic Doppler velocity, which stays below the speed of light, and a red curve is the recession velocity H0 times the proper distance in flat Lambda-CDM, which crosses the speed of light at redshift 1.48 and reaches 1.89 at redshift 6; a marker sweeps across and the readout lists the three values and the proper distance in gigaparsecs"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 적색편이를 속도로 바꾸는 세 가지 식. 파선은 \(cz\), 푸른 선은 특수상대론의 Doppler 식, 붉은 선은 ΛCDM 모형의 후퇴 속도 \(H_0D\)다. \(z &lt; 0.1\)에서는 셋이 겹친다. 붉은 선은 \(z = 1.48\)에서 \(c\)를 넘고, 푸른 선은 \(c\)에 다가가기만 한다.</figcaption>
</figure>

### F. Hubble 시간과 우주의 나이

1. $$H_0$$의 역수는 시간이다. Hubble 시간이라 부른다.

$$\frac{1}{H_0} = \frac{977.8}{H_0\,[\mathrm{km\,s^{-1}\,Mpc^{-1}}]}\ \mathrm{Gyr}$$

2. 은하들이 지금의 속도 그대로 계속 움직여 왔다면 $$D/v = 1/H_0$$ 전에 모두 한 점에 있었다. $$H_0 = 67.4$$에서 14.51 Gyr, 73.04에서 13.39 Gyr다. Hubble의 500에서는 1.96 Gyr다.
3. 실제 팽창 속도는 일정하지 않았다. 나이는 $$dt = da/(aH)$$를 적분해 구한다.

$$t_0 = \frac{1}{H_0}\int_0^1\frac{da}{\sqrt{\Omega_ra^{-2} + \Omega_ma^{-1} + \Omega_\Lambda a^2}} = \frac{0.9506}{H_0} = 13.79\ \mathrm{Gyr}$$

4. 물질만 있는 평탄한 우주라면 $$a \propto t^{2/3}$$이어서 나이는 $$2/(3H_0) = 9.67$$ Gyr다. ΛCDM의 나이가 $$1/H_0$$에 가까운 것은 처음의 감속과 나중의 가속이 거의 상쇄되기 때문이다(그림 4).
5. $$H$$는 공간에 대해서만 상수이고 시간에 따라 변한다. $$z = 1$$일 때 $$H = H_0E(1) = 120.7$$ km/s/Mpc였다. 지금은 팽창이 가속하고 있어 $$\dot a$$는 커지지만 $$H = \dot a/a$$는 계속 줄어든다.

<figure>
<div class="nv-player" data-nv="hubble-age" aria-label="Animation: scale factor against time in gigayears relative to today for three histories that share today's Hubble constant of 67.4; a dashed straight line of constant expansion speed reaches zero at minus 14.51, a blue matter-only curve at minus 9.67 and a red Lambda-CDM curve at minus 13.79; a dot moves along the red curve from the beginning to today while the readout gives the age, scale factor, redshift, the Hubble parameter falling from thousands to 67.4 and its inverse rising to 14.51 gigayears"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 지금의 \(H_0\)가 같은 세 가지 팽창 이력. 세 곡선은 오늘의 점에서 서로 접한다. 파선(속도 일정)이 \(a = 0\)에 닿는 시각이 \(-1/H_0\)다. 물질만 있는 우주(푸른 선)는 계속 감속해 왔으므로 더 젊고, ΛCDM(붉은 선)은 감속하다가 가속으로 바뀌어 나이가 \(1/H_0\)의 0.95배다. 점이 지나는 동안 \(H(t)\)는 줄어든다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 1929년 자료의 재계산

Hubble (1929) [[1]](#ref-1) 표 1의 24개 값으로 계산했다.

| 맞춤 | 기울기 (km/s/Mpc) | 비고 |
|---|---|---|
| 원점을 지나는 직선 | 424 | 잔차의 rms 224 km/s |
| 절편을 둔 직선 | 454 | 절편 −41 km/s, 상관 계수 0.79 |
| Hubble, 24개와 태양 운동 | 465 ± 50 | 원문의 값 |
| Hubble, 9개 무리와 태양 운동 | 513 ± 60 | 원문의 값 |

1. 태양 운동을 넣지 않은 단순한 맞춤은 Hubble의 값보다 작지만 그 불확도의 한두 배 안에 있다.
2. 기울기를 500으로 두면 rms가 240 km/s, 70으로 두면 452 km/s다.

### B. 적색편이와 거리

3.E.2의 적분을 Simpson 공식으로 계산했다. 되돌아본 시간은 빛이 온 시간이다.

| $$z$$ | $$cz/H_0$$ (Mpc) | $$D$$ (Mpc) | $$v = H_0D$$ | 되돌아본 시간 (Gyr) |
|---|---|---|---|---|
| 0.01 | 44.5 | 44.4 | $$0.0100c$$ | 0.14 |
| 0.1 | 444.8 | 434.1 | $$0.0976c$$ | 1.35 |
| 0.5 | 2224 | 1951 | $$0.439c$$ | 5.21 |
| 1 | 4448 | 3401 | $$0.765c$$ | 7.95 |
| 1.48 | 6593 | 4448 | $$1.000c$$ | 9.49 |
| 2 | 8896 | 5311 | $$1.194c$$ | 10.52 |
| 5 | 22 240 | 7944 | $$1.786c$$ | 12.62 |
| 1090 | | 13 864 | $$3.117c$$ | 13.79 |

1. $$z = 0.1$$에서 3.E.4의 2차 근사는 $$D = 434.3$$ Mpc를 주어 적분값과 0.04 % 다르다.
2. 우주배경복사가 나온 곳($$z = 1090$$)까지의 지금 거리는 13 864 Mpc, 곧 452억 광년이다. 나이 137.9억 년에 $$c$$를 곱한 값보다 큰 것은 빛이 오는 동안 지나온 구간도 계속 늘어났기 때문이다.

### C. 나이

| 양 | 이 노트의 계산 | 비교 |
|---|---|---|
| $$c/H_0$$ | 4448 Mpc (145.1억 광년) | |
| $$1/H_0$$ | 14.51 Gyr | |
| $$t_0$$ | 13.79 Gyr | 13.797(23) Gyr (PDG [[22]](#ref-22)) |
| $$H_0t_0$$ | 0.9506 | |

### D. 주요 오개념

1. "우주는 한 점에서 폭발해 은하들이 그 중심에서 날아가고 있다." 팽창에는 중심이 없다. 모든 은하에서 같은 법칙이 보인다(3.B.4).
2. "모든 은하가 멀어진다." 가까운 은하는 고유 속도가 더 커서 다가오기도 한다. 법칙은 수십 Mpc 이상에서 드러난다(3.D).
3. "후퇴 속도는 빛의 속력을 넘을 수 없다." $$z > 1.48$$인 은하는 모두 $$v > c$$로 멀어지고 있고, 그 빛이 관측된다(3.E.6).
4. "Hubble 법칙은 $$cz = H_0D$$다." 이 꼴은 $$z \ll 1$$에서의 근사다. 모든 거리에서 성립하는 것은 같은 시각의 고유 거리와 후퇴 속도 사이의 $$v = HD$$다(3.E.1).
5. "Hubble 상수는 변하지 않는다." 같은 시각의 모든 곳에서 같다는 뜻이고, 시간에 따라서는 줄어들어 왔다(3.F.5).
6. "팽창하면 은하도 원자도 함께 커진다." 중력이나 전자기력으로 묶인 계의 크기는 팽창을 따르지 않는다(3.D.4).

## 5. 종료

### A. 결과 정리

1. 균일하고 등방인 팽창에서는 $$v = H(t)D$$, $$H = \dot a/a$$가 모든 은하에서 성립하고, 이 꼴이 유일하다.
2. Hubble[[1]](#ref-1)의 1929년 자료는 약 500 km/s/Mpc를 주었고, 거리 눈금이 고쳐진 지금의 값은 67~73 km/s/Mpc다. 두 측정 갈래 사이에 약 5σ의 차이가 남아 있다.
3. 고유 속도 때문에 수 Mpc 안쪽에서는 청색편이를 보이는 은하가 있다.
4. $$cz = H_0D$$는 $$z \ll 1$$의 근사다. 정확한 거리는 $$c\int dz/H$$이고, 후퇴 속도는 $$z > 1.48$$에서 $$c$$를 넘는다.
5. $$1/H_0 = 14.51$$ Gyr이고 ΛCDM 모형의 나이는 그 0.95배인 13.79 Gyr다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Hubble | Hubble, E. (1929). A relation between distance and radial velocity among extra-galactic nebulae. *Proc. Natl. Acad. Sci.* 15(3), 168–173. doi:10.1073/pnas.15.3.168. 표 1이 그림 1의 자료다 |
| <span id="ref-2">[2]</span> | Lemaître | Lemaître, G. (1927). Un Univers homogène de masse constante et de rayon croissant rendant compte de la vitesse radiale des nébuleuses extra-galactiques. *Ann. Soc. Sci. Bruxelles* A47, 49–59 <span class="ref-unverified">(서지와 본문 미확인)</span>. 영문 번역: (1931) *Mon. Not. R. Astron. Soc.* 91, 483–490. doi:10.1093/mnras/91.5.483 |
| <span id="ref-3">[3]</span> | Way & Nussbaumer | Way, M. J. & Nussbaumer, H. (2011). Lemaître's Hubble relationship. *Phys. Today* 64(8), 8. doi:10.1063/PT.3.1194. Lemaître가 1927년에 얻은 575와 670 km/s/Mpc |
| <span id="ref-4">[4]</span> | Kragh | Kragh, H. (2018). Hubble Law or Hubble-Lemaître Law? The IAU Resolution. arXiv:1809.02557. 1931년 번역본의 약 625 km/s/Mpc, 결의안의 역사 서술에 대한 비판 |
| <span id="ref-5">[5]</span> | Livio | Livio, M. (2011). Mystery of the missing text solved. *Nature* 479, 171–173. doi:10.1038/479171a <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-6">[6]</span> | IAU | International Astronomical Union (2018-10-29). IAU members vote to recommend renaming the Hubble law as the Hubble–Lemaître law. 보도자료 iau1812. 결의 B4의 전자 투표 결과 |
| <span id="ref-7">[7]</span> | OpenStax Astronomy | Fraknoi, A., Morrison, D. & Wolff, S. C. *Astronomy 2e*. OpenStax. 26.5 The Expanding Universe. Slipher의 관측, Hubble과 Humason의 1931년 결과 <span class="ref-unverified">(저자와 연도 미확인)</span> |
| <span id="ref-8">[8]</span> | Hubble & Humason | Hubble, E. & Humason, M. L. (1931). The Velocity-Distance Relation among Extra-Galactic Nebulae. *Astrophys. J.* 74, 43 <span class="ref-unverified">(서지와 본문 미확인)</span> |
| <span id="ref-9">[9]</span> | Baade | Baade, W. (1956). The Period-Luminosity Relation of the Cepheids. *Publ. Astron. Soc. Pac.* 68, 5. doi:10.1086/126870 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-10">[10]</span> | Sandage | Sandage, A. (1958). Current Problems in the Extragalactic Distance Scale. *Astrophys. J.* 127, 513. doi:10.1086/146483 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-11">[11]</span> | Freedman 외 (2001) | Freedman, W. L. et al. (2001). Final Results from the Hubble Space Telescope Key Project to Measure the Hubble Constant. *Astrophys. J.* 553, 47–72. doi:10.1086/320638. $$H_0 = 72 \pm 8$$ |
| <span id="ref-12">[12]</span> | Planck 2018 VI | Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. *Astron. Astrophys.* 641, A6. doi:10.1051/0004-6361/201833910. $$H_0 = 67.4 \pm 0.5$$, $$\Omega_m = 0.315 \pm 0.007$$ |
| <span id="ref-13">[13]</span> | Riess 외 (2022) | Riess, A. G. et al. (2022). A Comprehensive Measurement of the Local Value of the Hubble Constant with 1 km s⁻¹ Mpc⁻¹ Uncertainty from the Hubble Space Telescope and the SH0ES Team. *Astrophys. J. Lett.* 934, L7. doi:10.3847/2041-8213/ac5c5b. $$H_0 = 73.04 \pm 1.04$$ |
| <span id="ref-14">[14]</span> | DESI | DESI Collaboration (2025). DESI 2024 VI: Cosmological Constraints from the Measurements of Baryon Acoustic Oscillations. *J. Cosmol. Astropart. Phys.* 02, 021. doi:10.1088/1475-7516/2025/02/021. $$H_0 = 68.52 \pm 0.62$$ |
| <span id="ref-15">[15]</span> | Freedman 외 (2025) | Freedman, W. L. et al. (2025). Status Report on the Chicago-Carnegie Hubble Program (CCHP): Measurement of the Hubble Constant Using the Hubble and James Webb Space Telescopes. *Astrophys. J.* 985, 203. doi:10.3847/1538-4357/adce78. $$H_0 = 70.39 \pm 1.22 \pm 1.33 \pm 0.70$$ |
| <span id="ref-16">[16]</span> | Li 외 | Li, S. et al. (2021). A Sub-2% Distance to M31 from Photometrically Homogeneous Near-infrared Cepheid Period–Luminosity Relations Measured with the Hubble Space Telescope. *Astrophys. J.* 920, 84. doi:10.3847/1538-4357/ac1597. 761 ± 11 kpc <span class="ref-unverified">(권과 쪽 미확인, 값은 초록에서 확인)</span> |
| <span id="ref-17">[17]</span> | Mei 외 | Mei, S. et al. (2007). The ACS Virgo Cluster Survey. XIII. SBF Distance Catalog and the Three-dimensional Structure of the Virgo Cluster. *Astrophys. J.* 655, 144–162. doi:10.1086/509598. 처녀자리 은하단까지 16.5 ± 0.1 ± 1.1 Mpc |
| <span id="ref-18">[18]</span> | Davis & Lineweaver | Davis, T. M. & Lineweaver, C. H. (2004). Expanding Confusion: Common Misconceptions of Cosmological Horizons and the Superluminal Expansion of the Universe. *Publ. Astron. Soc. Aust.* 21, 97–109. doi:10.1071/AS03040 |
| <span id="ref-19">[19]</span> | Hogg | Hogg, D. W. (1999). Distance measures in cosmology. arXiv:astro-ph/9905116. 공변 거리, 광도 거리, 되돌아본 시간의 식 |
| <span id="ref-20">[20]</span> | Riess 외 (1998) | Riess, A. G. et al. (1998). Observational Evidence from Supernovae for an Accelerating Universe and a Cosmological Constant. *Astron. J.* 116, 1009–1038. doi:10.1086/300499 |
| <span id="ref-21">[21]</span> | Perlmutter 외 | Perlmutter, S. et al. (1999). Measurements of Ω and Λ from 42 High-Redshift Supernovae. *Astrophys. J.* 517, 565–586. doi:10.1086/307221 |
| <span id="ref-22">[22]</span> | PDG | Navas, S. et al. (Particle Data Group) (2024). Review of Particle Physics. *Phys. Rev. D* 110, 030001. doi:10.1103/PhysRevD.110.030001. 우주의 나이 13.797(23) Gyr, 국부 은하군의 속도 620 ± 15 km/s |
| <span id="ref-23">[23]</span> | NED | NASA/IPAC Extragalactic Database(2026-12-05 조회). M31 $$z = -0.000991$$, M87 $$z = 0.004283$$ |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 21-20-02 | [적색편이와 청색편이]({{ '/notes/redshift-and-blueshift/' | relative_url }}). $$z$$의 정의와 세 원인 |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). 같은 ΛCDM 매개변수로 계산한 재결합 시기와 나이 |
| NOTE 40-10-01 | [Doppler 효과]({{ '/notes/doppler-effect/' | relative_url }}). 운동에 의한 적색편이의 식 |
| NOTE 11-25-02 | [정적분의 정의]({{ '/notes/definite-integral-definition/' | relative_url }}) |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-redshift.js' | relative_url }}"></script>
