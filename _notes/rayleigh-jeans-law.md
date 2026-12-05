---
note: "46-05-02"
subject: Physics
order: 28
date: 2026-12-02
title: "Rayleigh-Jeans 법칙"
tags: [Physics, Quantum Mechanics, Thermal Radiation, Blackbody Radiation, Statistical Mechanics, JavaScript, Simulation]
description: "공동 안 전자기파의 정상파 모드를 세면 진동수 ν 근처에 단위 부피당 8πν²/c³개가 있다. 고전 등분배 정리로 모드마다 k_BT를 주면 u_ν = 8πν²k_BT/c³가 된다. 이 식은 hν ≪ k_BT인 긴 파장에서 측정과 맞지만, 진동수의 제곱으로 끝없이 커져 전체 에너지가 발산한다. 1 % 안에서 맞는 범위는 hν/k_BT < 0.02이고, 5772 K의 500 nm에서는 실제 세기의 29배를 준다."
prerequisites: [blackbody-radiation]
related: [planck-constant, maxwell-boltzmann-distribution-from-collisions, cosmic-microwave-background]
---

NOTE 46-05-02 · Rayleigh-Jeans 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. NOTE 46-05-01이 남긴 흑체 스펙트럼의 함수꼴을 고전 전자기학과 고전 통계역학으로 계산한다.

$$u_\nu(T) = \frac{8\pi\nu^2}{c^3}\,k_BT, \qquad B_\lambda(T) = \frac{2ck_BT}{\lambda^4}$$

2. 이 식이 높은 진동수에서 끝없이 커져 공동의 전체 에너지가 발산함을 보인다. 이 결과를 자외선 파탄(ultraviolet catastrophe)이라 부른다.
3. 식이 측정과 맞는 범위를 수치로 정한다.

### B. 적용 범위

1. 유도는 정육면체 공동으로 하지만 결과는 공동의 모양과 무관하다(NOTE 46-05-01의 3.A).
2. 고전 물리만 쓴다. 이 식을 고치는 가정과 그 결과는 NOTE 46-05-03에서 다룬다. 4절의 비교에는 그 노트의 Planck 법칙을 가져와 쓴다.

### C. 결과 요약

1. 부피 $$V$$의 공동에서 진동수가 $$\nu$$보다 낮은 전자기파 모드는 $$8\pi V\nu^3/3c^3$$개다. 1 cm³ 공동에는 600 THz(파장 500 nm) 아래에 $$6.7\times10^{13}$$개가 있다.
2. 고전 통계에서 모드 하나의 평균 에너지는 진동수와 무관하게 $$k_BT$$다(그림 1). 그래서 $$u_\nu \propto \nu^2$$이고 봉우리가 없다.
3. 진동수 $$\nu_c$$까지 더한 에너지는 $$\nu_c^3$$에 비례해 한없이 커진다. 실제 전체 에너지 $$aT^4$$과 같아지는 곳은 $$h\nu_c/k_BT = 2.69$$이고, 그 위로는 식이 실제보다 많은 에너지를 준다(그림 2).
4. Planck 법칙에 대한 비는 $$(e^x - 1)/x$$, $$x = h\nu/k_BT$$다. 1 % 안에서 맞는 범위는 $$x < 0.0199$$, 10 % 안은 $$x < 0.188$$이다(그림 3).
5. 우주배경복사를 처음 잰 4080 MHz에서는 3.7 % 크고, 5772 K의 500 nm에서는 29배다.

## 2. 준비 정보

### A. 필요한 개념

1. 양 끝이 고정된 줄의 정상파. 길이 $$L$$에 반파장이 정수 개 들어간다.
2. Boltzmann 인자와 등분배 정리. 에너지에 제곱 꼴로 들어가는 변수 하나마다 평균 에너지 $$k_BT/2$$가 돌아간다(NOTE 31-20-01).
3. 분광 에너지 밀도 $$u_\nu$$와 복사 휘도 $$B_\nu = c\,u_\nu/4\pi$$(NOTE 46-05-01의 3.C).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 정상파, 누적 에너지(Simpson 적분), 두 근사식의 비를 페이지를 열 때 계산해 SVG로 그린다 |
| Python, SciPy | 1.C와 3.D, 4.A의 수치. 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-blackbody.js`]({{ '/assets/js/notesviz-blackbody.js' | relative_url }}) | `rj-modes`, `rj-catastrophe`, `rj-validity` 장면 |

## 3. 절차

### A. 모드 세기

1. 한 변이 $$L$$인 정육면체 공동을 생각한다. 벽에서 전기장의 접선 성분이 0이어야 하므로, 각 방향으로 반파장이 정수 개 들어가는 정상파만 남는다.

$$\mathbf{k} = \frac{\pi}{L}(n_x, n_y, n_z), \qquad \nu = \frac{c\lvert\mathbf{k}\rvert}{2\pi} = \frac{c}{2L}\sqrt{n_x^2 + n_y^2 + n_z^2}$$

2. $$n_x, n_y, n_z$$는 음이 아닌 정수이고, 정수 조합 하나가 정상파 하나다. 진동수가 $$\nu$$보다 낮은 조합의 수는 반지름 $$2L\nu/c$$인 구의 8분의 1 부피와 같다. 편광이 두 가지이므로 2를 곱한다.

$$N(\nu) = 2\times\frac{1}{8}\times\frac{4\pi}{3}\left(\frac{2L\nu}{c}\right)^3 = \frac{8\pi V}{3c^3}\,\nu^3$$

3. 단위 부피, 단위 진동수 구간의 모드 수는 이 식을 미분한 값이다.

$$g(\nu) = \frac{1}{V}\frac{dN}{d\nu} = \frac{8\pi\nu^2}{c^3}$$

4. 이 결과에는 고전과 양자의 구별이 없다. NOTE 46-05-03에서도 그대로 쓴다. 모드의 수에는 위쪽 끝이 없다. 진동수를 올리면 더 짧은 정상파가 계속 들어간다.
5. $$V = 1$$ cm³, $$\nu = 600$$ THz(파장 500 nm)를 넣으면 $$N = 6.70\times10^{13}$$이다.

### B. 모드마다 k_BT

1. 정상파 하나는 조화 진동자 하나와 같다. 전기장 에너지와 자기장 에너지가 각각 진폭의 제곱 꼴이어서, 진동자의 위치와 운동량에 해당하는 제곱 항이 둘 있다.
2. 고전 통계에서 에너지 $$E$$인 상태의 확률은 $$e^{-E/k_BT}$$에 비례하고 $$E$$는 연속으로 어떤 값이든 가질 수 있다. 평균은 다음과 같다.

$$\langle E\rangle = \frac{\int_0^\infty E\,e^{-E/k_BT}\,dE}{\int_0^\infty e^{-E/k_BT}\,dE} = k_BT$$

3. 이 값은 진동수와 무관하다. 1 GHz의 모드와 1000 THz의 모드가 같은 에너지를 갖는다.

<figure>
<div class="nv-player" data-nv="rj-modes" aria-label="Animation: standing waves between two walls appear one by one from one half wavelength up to ten half wavelengths, each vibrating at its own rate and each labelled with the same energy k_B T; the readout counts the modes and the classical energy, which reaches ten k_B T"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 길이 \(L\)인 1차원 공동의 정상파를 낮은 진동수부터 10개까지 놓은 모습. 고전 통계는 모드마다 같은 \(k_BT\)를 준다. 모드를 더 넣는 데 한계가 없으므로 에너지도 한계 없이 늘어난다.</figcaption>
</figure>

### C. Rayleigh-Jeans 법칙

1. 모드 수에 모드당 평균 에너지를 곱한다.

$$u_\nu = g(\nu)\,\langle E\rangle = \frac{8\pi\nu^2}{c^3}\,k_BT$$

2. 복사 휘도로 쓰면 다음과 같다.

$$B_\nu = \frac{2\nu^2k_BT}{c^2}, \qquad B_\lambda = \frac{2ck_BT}{\lambda^4}$$

3. 이 식은 NOTE 46-05-01의 Wien 변위 꼴 $$u_\nu = \nu^3F(\nu/T)$$를 만족한다. $$F \propto T/\nu$$인 경우다. 열역학의 조건은 어기지 않는다.
4. 식에 들어 있는 상수는 $$c$$와 $$k_B$$뿐이다. 진동수의 크기를 정할 상수가 없어서 봉우리가 생길 수 없다. $$k_BT$$를 진동수로 바꾸려면 에너지와 진동수를 잇는 상수가 하나 더 있어야 한다.

### D. 자외선 파탄

1. 진동수 $$\nu_c$$ 아래의 에너지 밀도를 구한다.

$$\int_0^{\nu_c} u_\nu\,d\nu = \frac{8\pi k_BT}{3c^3}\,\nu_c^3$$

2. $$\nu_c \to \infty$$에서 발산한다. 유한한 온도의 공동이 무한한 에너지를 갖는다는 뜻이다. 모드마다 열용량 $$k_B$$가 있고 모드가 무한히 많으므로 공동의 열용량도 무한대다. 이런 공동은 물질과 열평형에 이를 수 없다. 물질의 에너지가 복사의 높은 진동수 모드로 끝없이 빠져나간다.
3. 측정되는 전체 에너지 밀도는 $$aT^4$$이다(NOTE 46-05-01의 3.D). 위 식과의 비는 $$x_c = h\nu_c/k_BT$$로 쓰면 다음과 같다. $$a$$의 식은 NOTE 46-05-03의 3.D에서 가져왔다.

$$\frac{1}{aT^4}\int_0^{\nu_c} u_\nu\,d\nu = \frac{5}{\pi^4}\,x_c^3$$

4. 비가 1이 되는 곳은 $$x_c = (\pi^4/5)^{1/3} = 2.69$$다. 300 K에서 1 cm³ 공동의 실제 복사 에너지는 $$aT^4V = 6.13\times10^{-12}$$ J다. Rayleigh-Jeans 법칙으로 500 nm까지만 더해도 $$6.70\times10^{13}\times k_BT = 2.78\times10^{-7}$$ J로, 실제의 $$4.5\times10^4$$배다.

<figure>
<div class="nv-player" data-nv="rj-catastrophe" aria-label="Animation: against the dimensionless frequency x from 0 to 12, the Rayleigh-Jeans curve x squared leaves the top of the plot while the Planck curve x cubed over e to the x minus one rises to 1.42 at x equal to 2.82 and falls back to zero; a vertical cutoff line sweeps to the right and the areas under both curves up to the cutoff are shaded; the readout gives the two areas, the first growing as x cubed over three to 576 and the second levelling off at 6.48, just below its limit 6.49"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. \(x = h\nu/k_BT\)에 대한 Rayleigh-Jeans 법칙(\(x^2\))과 Planck 법칙(\(x^3/(e^x-1)\)). 세로 파선까지의 넓이가 그 진동수 아래의 에너지다. Rayleigh-Jeans의 넓이 \(x^3/3\)은 끝없이 커지고 Planck의 넓이는 \(\pi^4/15 = 6.494\)로 수렴한다. 1500 K에서 \(x = 1\)은 31.3 THz(파장 9.59 μm)다.</figcaption>
</figure>

### E. 측정과 역사의 순서

1. Rayleigh는 1900년 6월에 등분배를 낮은 진동수 모드에 적용해 긴 파장에서 세기가 $$T\lambda^{-4}$$에 비례한다고 제안했다. 높은 진동수에는 등분배가 성립하지 않는다고 보고 지수 감쇠 인자를 곱했다(Rayleigh 1900 [[1]](#ref-1)).
2. 같은 해 Lummer와 Pringsheim, Rubens[[5]](#ref-5)와 Kurlbaum의 측정이 Wien 분포식이 긴 파장에서 어긋남을 보였다(Planck 1901 [[7]](#ref-7)의 서론). Rubens와 Kurlbaum은 결정의 잔류선으로 고른 수십 μm의 적외선에서 세기가 온도에 거의 비례함을 쟀다.
3. 계수까지 갖춘 3.C의 식은 1905년에 나왔다. Rayleigh가 계수를 계산했고 Jeans가 그 값에서 8배의 오류를 바로잡았다. Einstein도 같은 해 광양자 논문에서 같은 식과 그 발산을 적었다(Rayleigh 1905 [[2]](#ref-2), Jeans 1905 [[3]](#ref-3), Einstein [[4]](#ref-4)).
4. Planck의 식은 1900년 10월과 12월에 발표되었다(Planck 1901 [[7]](#ref-7)의 머리말). 3.C의 식보다 5년 앞선다. Planck가 고치려 한 것은 Wien 분포식과 긴 파장 측정 사이의 차이였다. 자외선 파탄이라는 이름은 Ehrenfest가 1911년에 붙였다(Ehrenfest [[6]](#ref-6)).

## 4. 시험 및 검사

### A. 식이 맞는 범위

1. 측정과 맞는 식은 NOTE 46-05-03의 Planck 법칙이다. 모드의 평균 에너지가 $$k_BT$$ 대신 $$h\nu/(e^{x} - 1)$$이다. 두 식의 비는 $$x = h\nu/k_BT$$만의 함수다.

$$\frac{u_\nu^\text{RJ}}{u_\nu^\text{Planck}} = \frac{e^x - 1}{x} = 1 + \frac{x}{2} + \frac{x^2}{6} + \cdots$$

2. Wien 분포식(NOTE 46-05-01의 3.E.4)과 Planck 법칙의 비는 $$1 - e^{-x}$$다. Rayleigh-Jeans 법칙은 $$x \ll 1$$에서, Wien 분포식은 $$x \gg 1$$에서 맞는다.

| 경우 | $$x = h\nu/k_BT$$ | Rayleigh-Jeans / Planck | Wien / Planck |
|---|---|---|---|
| 우주배경복사, 4080 MHz, 2.7255 K | 0.0718 | 1.037 | 0.069 |
| Rubens와 Kurlbaum, 51.2 μm, 1773 K | 0.158 | 1.084 | 0.147 |
| 실온 물체, 10 μm, 300 K | 4.80 | 25.0 | 0.992 |
| 태양, 500 nm, 5772 K | 4.99 | 29.1 | 0.993 |
| 1500 K, 500 nm | 19.2 | $$1.1\times10^7$$ | 1.000 |

3. Rayleigh-Jeans 법칙이 1 % 안에서 맞는 범위는 $$x < 0.0199$$, 5 % 안은 $$x < 0.0968$$, 10 % 안은 $$x < 0.188$$이다. 비가 2가 되는 곳은 $$x = 1.26$$이다.
4. 둘째 줄이 1900년 측정의 상황이다. 51.2 μm, 1773 K에서 Wien 분포식은 실제 세기의 15 %만 주고 Rayleigh-Jeans 법칙은 8 % 크다. 긴 파장 측정이 Wien 분포식을 버리게 한 이유다.
5. 전파천문학에서는 $$x \ll 1$$이어서 세기를 밝기 온도 $$T_b = c^2B_\nu/2\nu^2k_B$$로 적는다. 3.C.2를 온도에 대해 푼 식이다. 첫째 줄처럼 3.7 %의 차이가 있으므로 정밀 측정에서는 Planck 법칙으로 환산한다(NOTE 21-20-01의 3.A.3).

<figure>
<div class="nv-player" data-nv="rj-validity" aria-label="Animation: on a logarithmic axis of x from 0.01 to 10, the ratio of the Rayleigh-Jeans law to the Planck law starts at 1 and climbs out of the plot above x equal to 1, while the ratio of the Wien law to the Planck law rises from near 0 to 1; two markers move along the curves and the readout gives both ratios; dashed vertical lines mark the cosmic microwave background at 4080 megahertz, the 51.2 micrometre measurement at 1773 K and sunlight at 500 nanometres"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. Planck 법칙에 대한 Rayleigh-Jeans 법칙의 비 \((e^x-1)/x\)와 Wien 분포식의 비 \(1-e^{-x}\). 가로축은 로그 눈금이다. 두 근사는 서로 반대쪽 끝에서 맞고, \(x \approx 1\) 근처에서는 어느 쪽도 맞지 않는다.</figcaption>
</figure>

### B. 수치 확인

1. 1.C와 3.D, 4.A의 값은 2019년 SI 정의값으로 계산했다. $$x_c = 2.6908$$과 4.A.3의 네 값은 SciPy `brentq`로 구했다.
2. 그림 2의 Planck 넓이는 JavaScript에서 400구간 Simpson 적분으로 구한다. $$x = 12$$에서 6.480이고, SciPy `quad`의 값과 소수 여섯째 자리까지 같다. 극한값 $$\pi^4/15 = 6.4939$$와의 차이는 $$x > 12$$의 꼬리다.

### C. 식이 틀린 곳

1. 3.A의 모드 수는 옳다. 틀린 것은 3.B.2에서 모드의 에너지가 연속으로 어떤 값이든 가질 수 있다고 둔 가정이다.
2. 에너지가 $$h\nu$$의 정수배만 될 수 있으면, $$h\nu \gg k_BT$$인 모드는 첫 단을 오르는 데 필요한 에너지를 얻을 확률이 $$e^{-h\nu/k_BT}$$로 작아져 거의 비어 있게 된다. 높은 진동수의 모드는 수는 많지만 에너지를 갖지 못한다(NOTE 46-05-03의 3.A).

## 5. 종료

### A. 결과 정리

1. 공동의 전자기파 모드는 단위 부피, 단위 진동수당 $$8\pi\nu^2/c^3$$개다. 고전 등분배로 모드마다 $$k_BT$$를 주면 $$u_\nu = 8\pi\nu^2k_BT/c^3$$이다.
2. 이 식은 $$h\nu \ll k_BT$$에서 측정과 맞고, 그 밖에서는 실제보다 크며, 전체 에너지가 발산한다.
3. 식에는 진동수의 크기를 정하는 상수가 없다. 스펙트럼이 꺾이는 자리를 정하려면 에너지와 진동수를 잇는 상수가 필요하고, 그것이 NOTE 46-05-03의 $$h$$다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Rayleigh 1900 | Rayleigh, Lord (1900). Remarks upon the law of complete radiation. *Phil. Mag.* 49, 539–540. doi:10.1080/14786440009463878 <span class="ref-unverified">(3.E.1의 내용은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Rayleigh 1905 | Rayleigh, Lord (1905). The Dynamical Theory of Gases and of Radiation. *Nature* 72, 54–55. doi:10.1038/072054c0 <span class="ref-unverified">(3.E.3의 내용은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Jeans 1905 | Jeans, J. H. (1905). On the partition of energy between matter and Æther. *Phil. Mag.* 10, 91–98. doi:10.1080/14786440509463348. 같은 해 Jeans, J. H. A Comparison between Two Theories of Radiation. *Nature* 72, 293–294. doi:10.1038/072293d0 <span class="ref-unverified">(3.E.3의 내용은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Einstein | Einstein, A. (1905). Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt. *Ann. Phys.* 322, 132–148. doi:10.1002/andp.19053220607 <span class="ref-unverified">(3.E.3의 내용은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Rubens & Kurlbaum | Rubens, H. & Kurlbaum, F. (1901). Anwendung der Methode der Reststrahlen zur Prüfung des Strahlungsgesetzes. *Ann. Phys.* 309, 649–666. doi:10.1002/andp.19013090402. 먼저 *Sitzungsber. Akad. Wiss. Berlin*, 1900년 10월 25일, 929쪽에 발표(Planck 1901의 각주) <span class="ref-unverified">(파장 51.2 μm, 최고 온도 약 1500 °C는 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | Ehrenfest | Ehrenfest, P. (1911). Welche Züge der Lichtquantenhypothese spielen in der Theorie der Wärmestrahlung eine wesentliche Rolle? *Ann. Phys.* 341, 91–118. doi:10.1002/andp.19113411106 <span class="ref-unverified">("자외선 파탄"이라는 이름의 출처라는 점은 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Planck 1901 | Planck, M. (1901). Ueber das Gesetz der Energieverteilung im Normalspectrum. *Ann. Phys.* 309, 553–563. doi:10.1002/andp.19013090310. 서론: Lummer와 Pringsheim, Rubens와 Kurlbaum의 측정이 Wien 분포식이 일반적으로 성립하지 않음을 보였다는 서술 |
| <span id="ref-8">[8]</span> | SI 상수 | $$h$$, $$c$$, $$k_B$$는 2019년 SI 정의값이다 |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 46-05-01 | [흑체 복사]({{ '/notes/blackbody-radiation/' | relative_url }}). Kirchhoff 법칙, $$\sigma T^4$$, Wien 변위 법칙 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). 모드의 평균 에너지를 고친 식 |
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). Boltzmann 인자와 등분배 |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). 4080 MHz 측정이 Rayleigh-Jeans 영역에 있는 예 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-blackbody.js' | relative_url }}"></script>
