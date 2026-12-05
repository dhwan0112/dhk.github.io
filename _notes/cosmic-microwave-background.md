---
note: "21-20-01"
subject: Earth Science
order: 25
date: 2026-12-02
title: "우주배경복사"
tags: [Physics, Astronomy, Cosmology, Blackbody Radiation, JavaScript, Simulation]
description: "우주배경복사는 온도 2.7255 K의 흑체 복사다. COBE/FIRAS가 잰 43개 채널의 스펙트럼은 Planck 법칙에서 봉우리 세기의 0.02 % 안쪽으로만 벗어난다. 우주가 팽창하면 흑체 스펙트럼은 모양을 지킨 채 온도만 T₀(1+z)로 바뀌므로, 이 복사는 z ≈ 1090, 약 2970 K에서 수소가 중성 원자가 되며 풀려난 빛이다. 광자 수 밀도, 재결합 온도, 그때의 우주 나이, 쌍극자에서 구한 태양의 속도를 직접 계산해 표준값과 맞춘다."
prerequisites: [blackbody-radiation]
related: [planck-constant, maxwell-boltzmann-distribution-from-collisions, fermi-dirac-distribution, maxwell-equations-fdtd, general-relativity, redshift-and-blueshift, hubble-lemaitre-law]
---

NOTE 21-20-01 · 우주배경복사
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 우주배경복사(cosmic microwave background, CMB)의 스펙트럼이 온도 하나로 정해지는 흑체 복사임을 측정값으로 확인한다.

$$B_\nu(T) = \frac{2h\nu^3}{c^2}\,\frac{1}{e^{h\nu/k_BT} - 1}, \qquad T_0 = 2.7255\ \mathrm{K}$$

2. 우주가 팽창해도 흑체 스펙트럼이 흑체로 남고 온도만 $$T = T_0(1+z)$$로 바뀌는 이유를 보인다.
3. 이 복사가 풀려난 시기(재결합, recombination)의 온도가 수소의 이온화 에너지에 해당하는 온도보다 훨씬 낮은 까닭을 Saha 식으로 계산한다.

### B. 적용 범위

1. 하늘 전체에서 평균한 스펙트럼(단극 성분)과 쌍극자 성분만 다룬다. 쌍극자를 뺀 뒤에 남는 방향별 온도 요동과 그 각 파워 스펙트럼은 다루지 않는다.
2. 재결합은 열평형을 가정한 Saha 식으로만 계산한다. 실제 재결합은 평형보다 늦게 진행한다(4.C).
3. 우주 모형은 평탄한 ΛCDM이고, 매개변수는 Planck 위성 2018년 결과를 정리한 PDG 2024 [[9]](#ref-9) 표의 값을 쓴다.

### C. 결과 요약

1. COBE/FIRAS의 43개 채널(2.27~21.33 cm⁻¹)은 2.725 K의 Planck 곡선에서 rms 0.07 MJy/sr만큼 벗어난다. 봉우리 세기 383.5 MJy/sr의 0.02 %다(그림 1).
2. $$T_0 = 2.7255$$ K에서 $$B_\nu$$의 최대는 160.2 GHz, 광자 수 밀도는 410.7 cm⁻³, 에너지 밀도는 0.2606 eV/cm³다. 바리온 하나에 광자가 약 $$1.7\times10^9$$개 있다.
3. 팽창은 모든 광자의 진동수를 같은 비율로 낮춘다. 진동수마다의 광자 점유수는 그대로이므로 스펙트럼은 온도 $$T_0(1+z)$$의 흑체로 남는다(그림 2).
4. Saha 식에서 수소의 절반이 중성이 되는 온도는 3735 K($$z = 1369$$)다. $$13.6\ \mathrm{eV}/k_B = 157\,900$$ K의 42분의 1이다(그림 3). Planck 위성이 정한 마지막 산란의 적색편이는 $$z_* = 1089.92$$로, 온도 2973 K, 우주 나이 약 37만 년에 해당한다.
5. 쌍극자 진폭 3.3621 mK는 태양이 이 복사에 대해 369.8 km/s로 움직인다는 뜻이다.

## 2. 준비 정보

### A. 필요한 개념

1. 열평형에서의 분포 함수. 기체 분자의 속력 분포는 NOTE 31-20-01에서 다룬다. 광자는 수가 보존되지 않는 Bose 입자여서 Planck 분포를 따른다. 흑체 복사의 정의와 Planck 법칙의 유도는 NOTE 46-05-01과 NOTE 46-05-03에서 다룬다. Fermi 입자의 분포는 NOTE 45-20-01에서 다룬다.
2. 전자기파의 진동수와 파장, $$\lambda\nu = c$$(NOTE 41-30-01).
3. 적색편이 $$1 + z = \lambda_\text{관측}/\lambda_\text{방출}$$와 척도 인자(scale factor) $$a$$. 팽창하는 우주에서 $$1 + z = a_0/a$$다(NOTE 21-20-02의 3.D).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | Planck 법칙과 Saha 식을 페이지를 열 때 계산해 SVG로 그린다 |
| Python, SciPy | 4.A의 대조값(봉우리 위치, 적분, Saha 식의 근, 나이 적분). 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-cosmo.js`]({{ '/assets/js/notesviz-cosmo.js' | relative_url }}) | `cmb-spectrum`, `cmb-redshift`, `cmb-recombination` 장면과 FIRAS 표의 43개 값 |

## 3. 절차

### A. 발견과 스펙트럼 측정

1. Alpher[[4]](#ref-4)와 Herman은 1949년에 뜨거웠던 초기 우주의 복사가 지금 약 5 K로 남아 있다고 계산했다(Wilson 강연 [[3]](#ref-3)).
2. Penzias[[1]](#ref-1)와 Wilson은 1965년에 파장 7.35 cm(4080 MHz)에서 초과 안테나 온도 3.5 K를 보고했다. 같은 호의 Dicke 외 논문 [[2]](#ref-2)이 이것을 우주 흑체 복사로 해석했다.
3. 4080 MHz는 $$h\nu/k_BT_0 = 0.07$$로 스펙트럼의 낮은 진동수 끝이다. 이 영역에서는 $$B_\nu \approx 2\nu^2k_BT/c^2$$(Rayleigh-Jeans 근사, NOTE 46-05-02)여서 한 진동수의 세기만으로는 흑체인지 가릴 수 없다. 봉우리와 그 너머까지 재야 한다.
4. COBE 위성의 FIRAS는 2~21 cm⁻¹ 구간을 43개 채널로 쟀다. 스펙트럼은 측정 오차 안에서 Planck 법칙과 같다(Mather 외 [[5]](#ref-5), Fixsen 외 [[6]](#ref-6)).
5. 현재 쓰는 온도는 FIRAS와 다른 측정을 종합한 $$T_0 = 2.72548 \pm 0.00057$$ K다(Fixsen [[7]](#ref-7)). PDG [[9]](#ref-9) 표는 2.7255(6) K로 적는다.

<figure>
<div class="nv-player" data-nv="cmb-spectrum" aria-label="Animation: the 43 COBE FIRAS intensity measurements between 2 and 21 inverse centimetres as circles, and a Planck curve whose temperature falls from 3.5 K to 2.2 K and then settles at 2.725 K, where it passes through every circle; the readout gives the temperature and the rms distance between curve and points"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. FIRAS 스펙트럼(원, LAMBDA 표)과 온도 \(T\)의 Planck 곡선(선). \(T\)를 3.5 K에서 2.2 K로 내렸다가 2.725 K에 맞춘다. 곡선의 높이와 봉우리 위치가 함께 움직이므로 43개 점을 모두 지나는 온도는 하나뿐이다. 가로축은 파수 \(1/\lambda\)이고 1 cm⁻¹는 29.98 GHz다.</figcaption>
</figure>

### B. Planck 법칙에서 나오는 값

1. $$x = h\nu/k_BT$$로 두면 $$B_\nu \propto x^3/(e^x - 1)$$이다. 미분해 0으로 두면 $$x = 3(1 - e^{-x})$$이고, 근은 $$x = 2.8214$$다.

$$\nu_\text{max} = 2.8214\,\frac{k_BT}{h} = 58.789\ \mathrm{GHz/K}\times T \;\;\Rightarrow\;\; \nu_\text{max}(T_0) = 160.2\ \mathrm{GHz}\ (5.345\ \mathrm{cm^{-1}})$$

2. 파장당 세기 $$B_\lambda = B_\nu\,c/\lambda^2$$의 최대는 $$x = 5(1 - e^{-x})$$, 곧 $$x = 4.9651$$에서 생긴다. $$T_0$$에서 $$\lambda_\text{max} = 1.063$$ mm다. $$c/\nu_\text{max} = 1.871$$ mm와 다르다. 봉우리의 위치는 세기를 어떤 변수당으로 재는지에 따라 달라진다.
3. 광자 수 밀도와 에너지 밀도는 Planck 분포를 모든 진동수와 방향에 대해 적분한 값이다.

$$n_\gamma = 16\pi\zeta(3)\left(\frac{k_BT}{hc}\right)^3, \qquad u_\gamma = \frac{8\pi^5k_B^4}{15h^3c^3}\,T^4$$

4. $$T_0 = 2.7255$$ K를 넣으면 $$n_\gamma = 410.7$$ cm⁻³, $$u_\gamma = 0.2606$$ eV/cm³다. 광자 하나의 평균 에너지는 $$u_\gamma/n_\gamma = 2.701\,k_BT_0 = 6.34\times10^{-4}$$ eV다.
5. 바리온 대 광자 비는 $$\eta = n_b/n_\gamma = 6.04\times10^{-10}$$이다(PDG [[9]](#ref-9), 빅뱅 핵합성에서 구한 값). 바리온 하나에 광자가 $$1/\eta = 1.66\times10^9$$개 있다. 이 비는 3.D에서 재결합 온도를 정한다.

### C. 팽창과 온도

1. 팽창하는 우주에서 자유롭게 진행하는 광자의 파장은 척도 인자에 비례해 늘어난다. 적색편이 $$z$$에서 진동수 $$\nu$$였던 광자는 지금 $$\nu_0 = \nu/(1+z)$$로 관측된다.
2. 온도 $$T$$의 흑체에서 진동수 $$\nu$$인 모드 하나에 들어 있는 평균 광자 수(점유수)는 다음과 같다.

$$\bar n(\nu) = \frac{1}{e^{h\nu/k_BT} - 1}$$

3. 산란과 흡수가 없으면 광자는 생기지도 사라지지도 않는다. 모드의 진동수만 $$\nu \to \nu_0$$로 바뀌고 그 모드의 점유수는 그대로다.

$$\bar n_0(\nu_0) = \bar n\big(\nu_0(1+z)\big) = \frac{1}{e^{h\nu_0(1+z)/k_BT} - 1} = \frac{1}{e^{h\nu_0/k_BT_0} - 1}, \qquad T_0 = \frac{T}{1+z}$$

4. 마지막 식은 온도 $$T_0$$인 흑체의 점유수다. 흑체 복사는 팽창 뒤에도 흑체 복사이고 온도만 $$1/(1+z)$$배가 된다. 물질과 더 상호작용하지 않아도 스펙트럼의 모양이 유지된다.
5. 3.B.3과 맞춰 본다. $$n_\gamma \propto T^3 \propto (1+z)^3$$이므로 광자 수 밀도는 부피에 반비례한다. 광자 수가 보존된다는 가정과 같다. $$u_\gamma \propto (1+z)^4$$에서 남는 $$(1+z)$$ 하나는 광자마다 에너지가 줄어든 몫이다.
6. $$B_\nu$$의 최대는 $$\nu_\text{max} \propto T$$, $$B_\nu(\nu_\text{max}) \propto T^3$$을 따라 움직인다. 두 축을 모두 로그로 잡으면 곡선은 모양이 변하지 않고 기울기 3인 직선을 따라 평행이동한다.

<figure>
<div class="nv-player" data-nv="cmb-redshift" aria-label="Animation: on logarithmic axes of frequency and intensity, a Planck curve starts at 2973 K at redshift 1090 with its maximum near 175 terahertz beside the visible band, and slides down and to the left along a straight line without changing shape as the redshift falls to zero, ending at 2.7255 K with its maximum at 160 gigahertz"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. \(1+z\)가 1091에서 1로 줄어드는 동안의 Planck 곡선(두 축 모두 로그). 파선은 처음과 지금의 곡선, 점선은 최대점이 지나는 길이다. 마지막 산란 때 \(B_\nu\)의 최대는 175 THz(파장 1.7 μm)의 근적외선이었고, 지금은 160 GHz의 마이크로파다. 음영은 가시광선(400~790 THz)이다.</figcaption>
</figure>

### D. 재결합과 마지막 산란

1. 온도가 높을 때 수소는 양성자와 전자로 나뉘어 있다. 광자는 자유 전자에 Thomson 산란되어 멀리 가지 못하므로 우주는 불투명하다.
2. 반응 $$p + e^- \rightleftharpoons \mathrm{H} + \gamma$$가 평형이면 이온화된 비율 $$x = n_e/n_\mathrm{H}$$는 Saha 식을 따른다. $$B = 13.6$$ eV는 수소의 이온화 에너지다.

$$\frac{x^2}{1 - x} = \frac{1}{n_\mathrm{H}}\left(\frac{m_ek_BT}{2\pi\hbar^2}\right)^{3/2} e^{-B/k_BT}, \qquad n_\mathrm{H} = (1 - Y_p)\,\eta\,n_\gamma(T)$$

3. $$Y_p = 0.2448$$은 헬륨의 질량비다(PDG [[9]](#ref-9)). 헬륨은 수소보다 먼저 중성이 되므로 이 온도 범위에서는 전자를 내놓지 않는다고 본다.
4. 식을 $$x$$에 대해 풀면 다음 표가 된다.

| $$x$$ | $$T$$ (K) | $$z$$ | $$k_BT$$ (eV) |
|---|---|---|---|
| 0.99 | 4292 | 1574 | 0.370 |
| 0.9 | 4009 | 1470 | 0.345 |
| 0.5 | 3735 | 1369 | 0.322 |
| 0.1 | 3416 | 1253 | 0.294 |
| 0.01 | 3092 | 1133 | 0.266 |

5. 절반이 중성이 되는 온도 3735 K는 $$B/k_B = 157\,900$$ K의 42분의 1이다. 원인은 3.B.5의 광자 수다. 바리온 하나에 광자가 $$1.66\times10^9$$개 있어서, $$k_BT \ll B$$여도 Planck 분포의 꼬리에 있는 광자만으로 원자를 다시 이온화할 수 있다. 식에서는 $$1/n_\mathrm{H}$$가 큰 인자로 나타난다. $$\eta = 1$$로 두고 같은 식을 풀면 $$x = 0.5$$가 되는 온도는 7930 K로 올라간다.
6. $$x$$가 줄면 산란 상대인 자유 전자가 사라져 광자가 자유롭게 진행한다. 지금 관측하는 광자가 마지막으로 산란된 곳을 마지막 산란면이라 한다. Planck 위성 자료에서 광학적 깊이가 1이 되는 적색편이는 $$z_* = 1089.92 \pm 0.25$$다(PDG [[9]](#ref-9)).

$$T_* = T_0(1 + z_*) = 2.7255 \times 1090.92 = 2973\ \mathrm{K}, \qquad k_BT_* = 0.256\ \mathrm{eV}$$

7. 그때의 우주 나이는 Friedmann 방정식을 적분해 구한다. $$h = 0.674$$, $$\Omega_m = 0.315$$, $$\Omega_r = 9.21\times10^{-5}$$(광자와 질량 없는 중성미자 $$N_\text{eff} = 3.044$$), $$\Omega_\Lambda = 1 - \Omega_m - \Omega_r$$을 넣으면 37.1만 년이다.

$$t_* = \frac{1}{H_0}\int_0^{1/(1+z_*)}\frac{da}{a\sqrt{\Omega_r a^{-4} + \Omega_m a^{-3} + \Omega_\Lambda}} = 3.71\times10^{5}\ \text{년}$$

<figure>
<div class="nv-player" data-nv="cmb-recombination" aria-label="Animation: the Saha ionised fraction of hydrogen plotted against temperature from 5000 K down to 2500 K; a marker moves down the curve while a row of forty dots changes from filled (ionised) to open (neutral); the fraction is 0.5 at 3735 K and nearly zero at 2973 K, the Planck last-scattering redshift 1090"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(\eta = 6.04\times10^{-10}\)일 때 Saha 식이 주는 수소의 이온화 비율. 가로축은 온도이고 아래 줄은 같은 시점의 적색편이 \(z = T/T_0 - 1\)이다. 위의 점 40개는 그 비율만큼 채워진다. 세로 파선은 Planck 위성이 정한 마지막 산란 \(z_* = 1090\)이다.</figcaption>
</figure>

### E. 쌍극자

1. 흑체 복사에 대해 속도 $$v = \beta c$$로 움직이는 관측자는 방향마다 다른 온도의 흑체를 본다. $$\theta$$는 운동 방향과 시선 사이의 각이다.

$$T(\theta) = T_0\,\frac{\sqrt{1 - \beta^2}}{1 - \beta\cos\theta} \approx T_0\,(1 + \beta\cos\theta)$$

2. 측정된 쌍극자 진폭은 $$d = 3.3621 \pm 0.0010$$ mK다(PDG [[9]](#ref-9), Planck 2018 I [[11]](#ref-11)). $$d = T_0\beta$$에서 다음을 얻는다.

$$\beta = \frac{3.3621\times10^{-3}}{2.7255} = 1.2336\times10^{-3}, \qquad v = \beta c = 369.8\ \mathrm{km/s}$$

3. 방향은 은하 좌표 $$(l, b) = (264.02°, 48.25°)$$다. 이 속도는 태양의 값이다. 같은 표에서 국부 은하군의 속도는 620 ± 15 km/s다(PDG [[9]](#ref-9)).

## 4. 시험 및 검사

### A. 표준값과의 대조

3절의 식에 SI 상수 [[13]](#ref-13)와 $$T_0 = 2.7255$$ K를 넣어 계산한 값을 PDG [[9]](#ref-9) 표의 값과 비교했다.

| 양 | 이 노트의 계산 | PDG 2024 [[9]](#ref-9) |
|---|---|---|
| 광자 수 밀도 $$n_\gamma$$ | 410.73 cm⁻³ | 410.73(27) cm⁻³ |
| 광자 에너지 밀도 $$u_\gamma$$ | 0.2606 eV/cm³ | ≈ 0.260 eV/cm³ |
| 태양의 속도 $$v$$ | 369.82 km/s | 369.82(11) km/s |
| 마지막 산란 때의 나이 $$t_*$$ | 371.2 kyr | 371.8(10) kyr |
| 지금의 나이 $$t_0$$ | 13.79 Gyr | 13.797(23) Gyr |

1. $$t_*$$와 $$t_0$$는 3.D.7의 적분에서 위 끝을 각각 $$1/(1+z_*)$$과 1로 둔 값이다. 차이는 PDG[[9]](#ref-9)가 적은 불확도 안에 있다.
2. Saha 식의 근(3.D.4)은 그림 3의 JavaScript와 SciPy `brentq`로 따로 계산했고, 표에 적은 자릿수까지 같다.

### B. FIRAS 자료의 성격

1. LAMBDA [[8]](#ref-8) 표의 세기는 2.725 K 흑체 스펙트럼에 측정 잔차(Fixsen 외 [[6]](#ref-6), 표 4)를 더한 값으로 배포된다. 그래서 이 표에 Planck 곡선을 맞추면 온도는 당연히 2.725 K 근처가 된다. 오차로 가중한 최소제곱 맞춤은 2.72502 K, $$\chi^2 = 45.1$$(43점)이다.
2. 그림 1이 확인하는 것은 온도 값이 아니라 잔차의 크기다. 43점의 rms 잔차는 0.072 MJy/sr이고, 가장 큰 잔차는 오차가 큰 마지막 채널(21.33 cm⁻¹)의 0.43 MJy/sr다.
3. 절대 온도 2.7255 K는 스펙트럼의 모양이 아니라 기준 흑체의 온도 교정에서 정해진다(Fixsen [[7]](#ref-7)). 2.725 K와 2.7255 K의 차이는 그 교정 불확도 0.0006 K 안에 있다.

### C. 실제와 다른 점

1. 실제 재결합은 Saha 평형보다 늦다. 바닥 상태로 바로 결합하면 방출된 광자가 곧 다른 원자를 이온화하므로, 재결합은 들뜬 상태를 거쳐 느리게 진행한다(Peebles [[12]](#ref-12)). $$z_* = 1090$$에서 Saha 식은 $$x = 0.004$$를 주지만 실제 이온화 비율은 이보다 크다. 그림 3은 재결합이 일어나는 온도의 크기를 보이는 추정이다.
2. 마지막 산란은 한 순간이 아니라 두께가 있는 구간에서 일어난다. $$z_*$$는 그 대표값이다.
3. 스펙트럼은 방향에 따라 조금씩 다르다. 쌍극자가 $$10^{-3}$$ 수준으로 가장 크고, 이 노트는 그보다 작은 요동을 다루지 않는다.

## 5. 종료

### A. 결과 정리

1. 우주배경복사는 $$T_0 = 2.7255$$ K의 흑체 복사이고, FIRAS 스펙트럼은 Planck 법칙에서 봉우리 세기의 0.02 % 수준으로만 벗어난다.
2. 팽창은 점유수를 보존한 채 진동수만 낮추므로 흑체는 흑체로 남고 $$T = T_0(1+z)$$다.
3. 광자가 바리온보다 $$1.7\times10^9$$배 많아서 수소는 약 3700 K까지 식은 뒤에야 중성이 된다. 지금 보는 복사는 $$z_* = 1090$$, 2973 K, 우주 나이 약 37만 년의 마지막 산란면에서 왔다.
4. 쌍극자 3.3621 mK는 태양의 속도 369.8 km/s에 해당한다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Penzias & Wilson | Penzias, A. A. & Wilson, R. W. (1965). A Measurement of Excess Antenna Temperature at 4080 Mc/s. *Astrophys. J.* 142, 419. doi:10.1086/148307 <span class="ref-unverified">(본문의 오차 ±1.0 K는 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Dicke 외 | Dicke, R. H., Peebles, P. J. E., Roll, P. G. & Wilkinson, D. T. (1965). Cosmic Black-Body Radiation. *Astrophys. J.* 142, 414. doi:10.1086/148306. 같은 호에 실린 해석 논문 |
| <span id="ref-3">[3]</span> | Wilson 강연 | Wilson, R. W. The Cosmic Microwave Background Radiation. Nobel Lecture, 1978년 12월 8일(nobelprize.org). 7.35 cm 측정 과정, 3.5 K, Alpher와 Herman의 5 K 예측 |
| <span id="ref-4">[4]</span> | Alpher & Herman | Alpher, R. A. & Herman, R. C. (1949). Remarks on the Evolution of the Expanding Universe. *Phys. Rev.* 75, 1089–1095. doi:10.1103/PhysRev.75.1089 <span class="ref-unverified">(5 K는 Wilson 강연의 인용으로 확인, 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Mather 외 | Mather, J. C. et al. (1994). Measurement of the cosmic microwave background spectrum by the COBE FIRAS instrument. *Astrophys. J.* 420, 439. doi:10.1086/173574 |
| <span id="ref-6">[6]</span> | Fixsen 외 | Fixsen, D. J. et al. (1996). The Cosmic Microwave Background Spectrum from the Full COBE FIRAS Data Set. *Astrophys. J.* 473, 576–587. doi:10.1086/178173. 표 4가 그림 1의 자료다 |
| <span id="ref-7">[7]</span> | Fixsen | Fixsen, D. J. (2009). The Temperature of the Cosmic Microwave Background. *Astrophys. J.* 707, 916–920. doi:10.1088/0004-637X/707/2/916. $$T_0 = 2.72548 \pm 0.00057$$ K |
| <span id="ref-8">[8]</span> | LAMBDA | NASA LAMBDA, COBE/FIRAS CMB monopole spectrum, `firas_monopole_spec_v1.txt`(2005). lambda.gsfc.nasa.gov/data/cobe/firas/monopole_spec/ |
| <span id="ref-9">[9]</span> | PDG | Navas, S. et al. (Particle Data Group) (2024). Review of Particle Physics. *Phys. Rev. D* 110, 030001. doi:10.1103/PhysRevD.110.030001. 2장 Astrophysical Constants and Parameters 표: $$T_0$$, 쌍극자, $$n_\gamma$$, $$\rho_\gamma$$, $$\eta$$, $$Y_p$$, $$z_*$$, $$t_*$$, $$h$$, $$\Omega_m$$ |
| <span id="ref-10">[10]</span> | Planck 2018 VI | Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. *Astron. Astrophys.* 641, A6. doi:10.1051/0004-6361/201833910. PDG 표에 실린 우주론 매개변수의 원출처 |
| <span id="ref-11">[11]</span> | Planck 2018 I | Planck Collaboration (2020). Planck 2018 results. I. Overview and the cosmological legacy of Planck. *Astron. Astrophys.* 641, A1. doi:10.1051/0004-6361/201833880. 쌍극자와 태양 속도의 원출처 |
| <span id="ref-12">[12]</span> | Peebles | Peebles, P. J. E. (1968). Recombination of the Primeval Plasma. *Astrophys. J.* 153, 1. doi:10.1086/149628. 평형에서 벗어난 재결합 계산 |
| <span id="ref-13">[13]</span> | SI 상수 | $$h$$, $$c$$, $$k_B$$, $$e$$는 2019년 SI 정의값이다. $$m_e = 9.109\,383\,7\times10^{-31}$$ kg, 수소 이온화 에너지 13.6057 eV(Rydberg 에너지) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 46-05-01 | [흑체 복사]({{ '/notes/blackbody-radiation/' | relative_url }}). Kirchhoff 법칙, Stefan-Boltzmann 법칙, Wien 변위 법칙 |
| NOTE 46-05-02 | [Rayleigh-Jeans 법칙]({{ '/notes/rayleigh-jeans-law/' | relative_url }}). 낮은 진동수 근사와 그것이 맞는 범위 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). Planck 법칙의 유도 |
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). 충돌로 열평형 분포에 도달하는 과정 |
| NOTE 45-20-01 | [Fermi-Dirac 분포]({{ '/notes/fermi-dirac-distribution/' | relative_url }}). 분모의 부호만 다른 Fermi 입자의 점유수 |
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 전자기파의 전파 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cosmo.js' | relative_url }}"></script>
