---
note: "46-05-03"
subject: Physics
order: 29
date: 2026-12-02
title: "Planck 상수"
tags: [Physics, Quantum Mechanics, Thermal Radiation, Blackbody Radiation, Planck Constant, JavaScript, Simulation]
description: "진동수 ν인 진동자의 에너지가 hν의 정수배만 될 수 있다고 두면 평균 에너지는 hν/(e^{hν/k_BT} − 1)이 되고, 흑체 스펙트럼은 Planck 법칙이 된다. 이 식은 낮은 진동수에서 Rayleigh-Jeans 법칙, 높은 진동수에서 Wien 분포식으로 넘어간다. Planck는 1901년에 전체 복사량과 봉우리 파장의 측정값 두 개에서 h = 6.55×10⁻³⁴ J·s, k = 1.346×10⁻²³ J/K를 얻었다. 지금의 h = 6.626 070 15×10⁻³⁴ J·s는 2019년부터 SI의 정의값이다."
prerequisites: [blackbody-radiation, rayleigh-jeans-law]
related: [cosmic-microwave-background, fermi-dirac-distribution, bell-inequality, millikan-oil-drop-experiment, schrodinger-equation, bohr-model]
---

NOTE 46-05-03 · Planck 상수
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 진동자의 에너지가 $$h\nu$$의 정수배라는 가정에서 흑체 스펙트럼의 식(Planck 법칙)을 유도한다.

$$u_\nu(T) = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/k_BT} - 1}$$

2. 이 식이 NOTE 46-05-02의 Rayleigh-Jeans 법칙과 NOTE 46-05-01의 Wien 분포식을 양 끝의 극한으로 품고 있음을 보인다.
3. 상수 $$h$$가 스펙트럼에서 맡는 역할을 밝히고, Planck[[1]](#ref-1)가 1901년에 두 측정값에서 $$h$$와 $$k_B$$를 구한 계산을 다시 한다.

### B. 적용 범위

1. 3.A와 3.B는 지금 교과서가 쓰는 유도(에너지 준위와 Boltzmann 인자)다. Planck[[1]](#ref-1)의 1901년 논문은 엔트로피에서 출발하는 다른 길을 썼고, 3.C에 따로 적는다.
2. 광전 효과, 원자 스펙트럼처럼 $$h$$가 나타나는 다른 현상은 3.F에서 언급만 한다.
3. 진동자의 바닥 에너지 $$h\nu/2$$는 온도에 따라 변하지 않아 스펙트럼에 나타나지 않으므로 뺀다.

### C. 결과 요약

1. 에너지가 $$nh\nu$$인 진동자의 평균 에너지는 $$h\nu/(e^x - 1)$$, $$x = h\nu/k_BT$$다. $$x = 0.1$$에서 $$0.951\,k_BT$$, $$x = 1$$에서 $$0.582\,k_BT$$, $$x = 5$$에서 $$0.034\,k_BT$$, $$x = 10$$에서 $$4.5\times10^{-4}\,k_BT$$다(그림 1).
2. 모드 수 $$8\pi\nu^2/c^3$$에 이 평균 에너지를 곱한 것이 Planck 법칙이다. $$x \ll 1$$에서 Rayleigh-Jeans 법칙이 되고 그때 $$h$$는 식에서 사라진다. $$x \gg 1$$에서는 Wien 분포식이 된다.
3. 스펙트럼이 꺾이는 자리는 $$h\nu \approx 2.82\,k_BT$$다. $$h$$를 줄이면 꺾이는 자리가 높은 진동수로 밀려나고 전체 에너지는 $$1/h^3$$으로 커진다. $$h \to 0$$이 자외선 파탄이다(그림 2).
4. Planck 법칙을 적분하면 $$\sigma = 2\pi^5k_B^4/15h^3c^2$$, $$b = hc/4.9651\,k_B$$다. 측정값 두 개가 미지수 $$h$$, $$k_B$$ 두 개를 정한다(그림 3).
5. Planck[[1]](#ref-1)가 1901년 논문에 적은 입력값으로 다시 계산하면 $$h = 6.55\times10^{-34}$$ J·s, $$k = 1.346\times10^{-23}$$ J/K로 논문의 값과 같다. 지금의 값보다 각각 1.2 %, 2.5 % 작다.
6. 2019년부터 $$h = 6.626\,070\,15\times10^{-34}$$ J·s는 불확도가 없는 정의값이고, 킬로그램이 이 값으로 정의된다.

## 2. 준비 정보

### A. 필요한 개념

1. 공동의 모드 수 $$g(\nu) = 8\pi\nu^2/c^3$$(NOTE 46-05-02의 3.A).
2. Boltzmann 인자 $$e^{-E/k_BT}$$와 분배 함수, 등비급수의 합.
3. $$\sigma T^4$$과 $$\lambda_\text{max}T = b$$(NOTE 46-05-01의 3.D, 3.E).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 준위의 확률, 스펙트럼, 1901년 입력값에서 $$h$$와 $$k$$를 구하는 계산을 페이지를 열 때 수행해 SVG로 그린다 |
| Python, SciPy | 4.A의 대조 계산. 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-blackbody.js`]({{ '/assets/js/notesviz-blackbody.js' | relative_url }}) | `planck-ladder`, `planck-h-limit`, `planck-hk` 장면 |

## 3. 절차

### A. 에너지의 단과 평균 에너지

1. 진동수 $$\nu$$인 진동자(공동의 모드 하나)가 가질 수 있는 에너지를 다음으로 제한한다. NOTE 46-05-02의 3.B.2에서 바꾸는 것은 이 가정 하나다.

$$E_n = n\,h\nu, \qquad n = 0, 1, 2, \ldots$$

2. 준위 $$n$$의 확률은 Boltzmann 인자에 비례한다. $$x = h\nu/k_BT$$로 두면 분배 함수는 등비급수다.

$$Z = \sum_{n=0}^{\infty} e^{-nx} = \frac{1}{1 - e^{-x}}, \qquad P_n = (1 - e^{-x})\,e^{-nx}$$

3. 평균 에너지는 다음과 같다.

$$\langle E\rangle = \sum_{n=0}^{\infty} n\,h\nu\,P_n = -h\nu\,\frac{d\ln Z}{dx} = \frac{h\nu}{e^{h\nu/k_BT} - 1}$$

4. $$x \ll 1$$이면 $$e^x - 1 \approx x$$여서 $$\langle E\rangle \approx k_BT$$다. 단의 높이가 $$k_BT$$보다 훨씬 낮으면 에너지가 연속인 것과 구별되지 않고 고전 등분배가 그대로 나온다.
5. $$x \gg 1$$이면 $$\langle E\rangle \approx h\nu\,e^{-x}$$다. 첫 단이 $$k_BT$$보다 훨씬 높아서 진동자는 거의 언제나 $$n = 0$$에 있다. $$x = 5$$에서 $$P_0 = 0.993$$이다.
6. 평균 양자 수 $$\langle n\rangle = 1/(e^x - 1)$$는 화학 퍼텐셜이 0인 Bose-Einstein 분포다. Fermi 입자의 점유수와는 분모의 부호가 다르다(NOTE 45-20-01의 3.B).

<figure>
<div class="nv-player" data-nv="planck-ladder" aria-label="Animation: horizontal bars show the probability of each energy level of an oscillator, with the levels spaced h nu apart on a vertical axis in units of k_B T; as h nu grows from 0.25 to 6 k_B T the levels spread apart, the probability gathers in the lowest level, and a line marking the mean energy falls from 0.88 k_B T to 0.015 k_B T below the fixed dashed line of the classical value k_B T"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 진동자 하나의 에너지 준위(세로 위치)와 각 준위의 확률(막대 길이). 단의 높이 \(h\nu\)를 \(0.25\,k_BT\)에서 \(6\,k_BT\)로 키운다. 단이 촘촘하면 평균 에너지가 고전값 \(k_BT\)(파선)에 가깝고, 단이 높아지면 바닥 준위에 몰려 평균 에너지가 0으로 간다.</figcaption>
</figure>

### B. Planck 법칙

1. 모드 수(NOTE 46-05-02의 3.A.3)에 3.A.3의 평균 에너지를 곱한다.

$$u_\nu = \frac{8\pi\nu^2}{c^3}\cdot\frac{h\nu}{e^{h\nu/k_BT} - 1} = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/k_BT} - 1}$$

2. 복사 휘도로 쓰면 다음과 같다(NOTE 46-05-01의 3.C).

$$B_\nu = \frac{2h\nu^3}{c^2}\,\frac{1}{e^{h\nu/k_BT} - 1}, \qquad B_\lambda = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda k_BT} - 1}$$

3. 이 식은 Wien 변위 꼴 $$u_\nu = \nu^3F(\nu/T)$$이다(NOTE 46-05-01의 3.E.1).
4. 낮은 진동수의 극한은 Rayleigh-Jeans 법칙이다. $$h$$가 약분되어 사라진다.

$$x \ll 1: \quad u_\nu \to \frac{8\pi\nu^2}{c^3}\,k_BT$$

5. 높은 진동수의 극한은 Wien 분포식이다. Wien의 두 상수가 $$\alpha = 8\pi h/c^3$$, $$\beta = h/k_B$$로 정해진다.

$$x \gg 1: \quad u_\nu \to \frac{8\pi h\nu^3}{c^3}\,e^{-h\nu/k_BT}$$

6. $$h$$의 역할은 두 영역의 경계를 정하는 것이다. $$B_\nu$$의 봉우리는 $$h\nu = 2.8214\,k_BT$$에 있다. Rayleigh-Jeans 법칙에 없던 진동수의 눈금(NOTE 46-05-02의 3.C.4)이 $$k_BT/h$$로 생긴다. $$h$$가 0에 가까울수록 봉우리가 높은 진동수로 밀려나고 곡선은 더 멀리까지 $$\nu^2$$을 따라간다.

<figure>
<div class="nv-player" data-nv="planck-h-limit" aria-label="Animation: the blackbody spectrum per unit frequency at 5772 K drawn with the Planck constant replaced by a scaled value that falls from 1.5 to 0.4 times the measured one; the maximum moves from 226 terahertz to 848 terahertz and the curve follows the dashed Rayleigh-Jeans parabola further before turning over; the readout gives the scaled constant, the frequency of the maximum and the total energy, which grows to 15.6 times that for the measured constant, whose curve stays as a thin line"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 5772 K에서 \(h\) 대신 \(h'\)을 넣은 Planck 곡선. \(h'\)을 \(1.5h\)에서 \(0.4h\)로 줄인다. 파선은 \(h\)가 들어 있지 않은 Rayleigh-Jeans 법칙, 가는 실선은 실제 \(h\)의 곡선이다. 봉우리의 진동수는 \(1/h'\), 전체 에너지는 \(1/h'^3\)에 비례한다.</figcaption>
</figure>

### C. Planck의 1901년 유도

Planck 자신은 3.A와 다른 순서로 같은 식에 이르렀다. 논문(Planck 1901 [[1]](#ref-1))의 절 번호를 따라 적는다.

1. 진동수 $$\nu$$인 진동자(Planck의 용어로 공명자) $$N$$개가 전체 에너지 $$U_N = NU$$를 나눠 갖는다. 엔트로피를 $$S_N = k\log W$$로 둔다(1~2절, 식 3).
2. $$W$$를 세려면 $$U_N$$을 한없이 나눌 수 있는 연속량이 아니라 크기 $$\varepsilon$$인 에너지 요소 $$P$$개로 이루어진 양으로 보아야 한다. $$U_N = P\varepsilon$$(3절, 식 4).
3. $$P$$개의 요소를 $$N$$개의 진동자에 나누는 방법의 수는 다음과 같다(3절).

$$\mathfrak{R} = \frac{(N + P - 1)!}{(N - 1)!\,P!}$$

4. Stirling 근사를 쓰면 진동자 하나의 엔트로피가 평균 에너지 $$U$$의 함수로 나온다(5절, 식 6).

$$S = k\left\{\left(1 + \frac{U}{\varepsilon}\right)\log\left(1 + \frac{U}{\varepsilon}\right) - \frac{U}{\varepsilon}\log\frac{U}{\varepsilon}\right\}$$

5. Wien 변위 법칙은 $$S$$가 $$U/\nu$$만의 함수일 것을 요구한다. 그러려면 $$\varepsilon$$이 진동수에 비례해야 한다(10절).

$$\varepsilon = h\nu$$

6. $$1/T = dS/dU$$에서 $$U = h\nu/(e^{h\nu/kT} - 1)$$이고(식 11), 스펙트럼은 3.B.1의 식이다(식 12). $$h$$와 $$k$$는 이 논문에서 "보편 상수"로 함께 도입되었다. $$k$$를 지금 Boltzmann 상수라 부른다.
7. 3.A의 유도와 다른 점은 순서다. Planck는 준위마다 Boltzmann 인자를 주는 대신 경우의 수에서 엔트로피를 먼저 구했다. 두 길 모두 에너지를 $$h\nu$$ 단위로 센다는 가정이 있어야 같은 식에 닿는다.

### D. 적분으로 얻는 상수

1. Planck 법칙을 모든 진동수에 대해 적분한다. $$\int_0^\infty x^3/(e^x - 1)\,dx = \pi^4/15$$를 쓴다.

$$u = \int_0^\infty u_\nu\,d\nu = \frac{8\pi k_B^4T^4}{h^3c^3}\cdot\frac{\pi^4}{15} = aT^4, \qquad a = \frac{8\pi^5k_B^4}{15h^3c^3}$$

2. NOTE 46-05-01의 3.D에서 값이 정해지지 않았던 상수가 나온다.

$$\sigma = \frac{ac}{4} = \frac{2\pi^5k_B^4}{15h^3c^2}$$

3. $$B_\lambda$$를 미분해 봉우리를 구하면 $$x = 5(1 - e^{-x})$$, $$x = 4.9651$$이다.

$$b = \lambda_\text{max}T = \frac{hc}{4.9651\,k_B}$$

4. 두 식을 거꾸로 읽으면 측정값에서 상수를 구하는 식이 된다. $$\sigma$$는 $$k_B^4/h^3$$을, $$b$$는 $$h/k_B$$를 준다.

$$k_B = \frac{k_B^4}{h^3}\left(\frac{h}{k_B}\right)^3 \propto \frac{\sigma b^3}{c}, \qquad h = \frac{h}{k_B}\,k_B \propto \frac{\sigma b^4}{c^2}$$

### E. 1901년의 수치

Planck 1901 [[1]](#ref-1)의 11~12절에 적힌 값과 계산을 그대로 따른다. 단위는 원문의 cgs다.

1. Kurlbaum[[3]](#ref-3)의 측정에서 100 °C와 0 °C의 흑체가 1 cm²에서 1초에 내는 에너지의 차이는 $$7.31\times10^5$$ erg다. $$c = 3\times10^{10}$$ cm/s로 에너지 밀도의 상수를 구한다.

$$a = \frac{4\times7.31\times10^5}{3\times10^{10}\times(373^4 - 273^4)} = 7.061\times10^{-15}\ \mathrm{erg\,cm^{-3}\,K^{-4}}$$

2. 3.D.1의 식과 같다고 두면 다음과 같다(식 14). Planck는 $$\pi^4/90$$ 자리에 급수 $$1 + 1/2^4 + 1/3^4 + \cdots = 1.0823$$을 썼다.

$$\frac{k^4}{h^3} = \frac{a\,c^3}{48\pi\times1.0823} = 1.1682\times10^{15}$$

3. Lummer[[4]](#ref-4)와 Pringsheim의 측정값 $$\lambda_m T = 0.294$$ cm·K를 3.D.3에 넣는다.

$$\frac{h}{k} = \frac{4.9651\times0.294}{3\times10^{10}} = 4.866\times10^{-11}$$

4. 두 값에서 상수가 나온다(식 15, 16).

$$h = 6.55\times10^{-27}\ \mathrm{erg\,s}, \qquad k = 1.346\times10^{-16}\ \mathrm{erg/K}$$

5. SI로는 $$6.55\times10^{-34}$$ J·s, $$1.346\times10^{-23}$$ J/K다. 지금의 값과 비교한다.

| 양 | 1901년 | 지금 | 차이 |
|---|---|---|---|
| $$\sigma$$ (Kurlbaum의 값에서 환산) | $$5.30\times10^{-8}$$ W m⁻² K⁻⁴ | $$5.670\times10^{-8}$$ | −6.6 % |
| $$b$$ | $$2.94\times10^{-3}$$ m·K | $$2.898\times10^{-3}$$ | +1.5 % |
| $$h$$ | $$6.55\times10^{-34}$$ J·s | $$6.626\times10^{-34}$$ | −1.2 % |
| $$k$$ | $$1.346\times10^{-23}$$ J/K | $$1.381\times10^{-23}$$ | −2.5 % |

6. $$h \propto \sigma b^4$$이어서 $$\sigma$$의 −6.6 %와 $$b^4$$의 +6.0 %가 대부분 상쇄된다. 입력값보다 $$h$$가 더 정확하게 나온 까닭이다. $$k \propto \sigma b^3$$은 상쇄가 덜 되어 −2.5 %가 남는다.
7. $$k$$를 알면 기체 상수에서 Avogadro 수가, Faraday 상수에서 기본 전하가 나온다. Planck는 1900년 12월 발표에서 이렇게 구한 기본 전하를 $$4.69\times10^{-10}$$ esu로 적었다 <span class="ref-unverified">(Planck 1900 [[2]](#ref-2)의 값, 원문 미확인)</span>. 지금의 값 $$4.803\times10^{-10}$$ esu보다 2.4 % 작다. 3.E.5에서 $$k$$가 2.5 % 작은 것과 맞는다. Millikan이 1913년에 기름방울로 직접 잰 값은 $$4.774\times10^{-10}$$ esu다(NOTE 31-10-02).

<figure>
<div class="nv-player" data-nv="planck-hk" aria-label="Animation: in the plane of h and k, a straight line shows the pairs allowed by the measured peak wavelength and a second, flatter curve shows the pairs allowed by the measured total radiation; a marker slides up the straight line while the readout gives h, k and the Stefan-Boltzmann constant that the pair implies, and stops where the two curves cross at h equal to 6.55 and k equal to 1.346; an open circle marks the present SI values 6.626 and 1.381"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \((h, k)\) 평면에서 두 측정값이 허용하는 곡선. 직선은 \(\lambda_mT = 0.294\) cm·K가 정하는 \(h/k\), 다른 곡선은 Kurlbaum의 전체 복사량이 정하는 \(k^4/h^3\)이다. 점은 직선을 따라 올라가며 그 \((h, k)\)가 주는 \(\sigma\)를 읽고, 측정값과 같아지는 교점에서 멈춘다. 열린 원은 2019년 SI의 정의값이다.</figcaption>
</figure>

### F. 그 뒤의 h

1. Einstein은 1905년에 빛 자체가 에너지 $$h\nu$$의 덩어리로 흡수되고 방출된다고 보고 광전 효과를 설명했다(Einstein [[5]](#ref-5)).
2. Millikan은 1916년에 광전 효과의 저지 전압과 진동수의 관계에서 $$h = 6.57\times10^{-27}$$ erg·s를 얻었다(Millikan [[6]](#ref-6)). 흑체 복사와 무관한 측정에서 같은 상수가 나왔다. Bohr는 1913년에 원자가 내는 빛의 진동수를 $$h\nu = E_i - E_f$$로 두어 수소의 선 스펙트럼을 유도했다(NOTE 31-10-03).
3. 2019년 5월 20일부터 SI는 $$h$$의 값을 고정한다. 킬로그램은 $$h$$, $$c$$, 세슘 진동수 $$\Delta\nu_\mathrm{Cs}$$의 고정값으로 정의된다(SI [[9]](#ref-9)). 고정값은 Kibble 저울과 규소 구의 원자 수 세기 측정을 모은 2017년 특별 조정에서 정했다(Newell 외 [[7]](#ref-7)).

$$h = 6.626\,070\,15\times10^{-34}\ \mathrm{J\,s} = 4.135\,667\,696\ldots\times10^{-15}\ \mathrm{eV\,s}$$

4. $$k_B = 1.380\,649\times10^{-23}$$ J/K도 같은 날부터 정의값이다. 그래서 $$\sigma$$와 $$b$$도 불확도가 없다(NOTE 46-05-01의 4.A).
5. $$hc = 1239.84$$ eV·nm다. 500 nm 광자의 에너지는 2.48 eV이고, 300 K에서 $$k_BT = 0.0259$$ eV다. 실온에서 가시광선 모드는 $$x = 96$$이어서 3.A.5에 따라 비어 있다. NOTE 46-05-02의 3.D.4에서 고전 계산이 $$4.5\times10^4$$배 틀린 이유다.

## 4. 시험 및 검사

### A. 수치 대조

| 양 | 이 노트의 계산 | 기준값 |
|---|---|---|
| $$\sigma = 2\pi^5k_B^4/15h^3c^2$$ | $$5.670\,374\,419\times10^{-8}$$ W m⁻² K⁻⁴ | $$5.670\,374\,419\ldots\times10^{-8}$$ (CODATA 2022 [[8]](#ref-8)) |
| $$b = hc/4.9651\,k_B$$ | $$2.897\,771\,955\times10^{-3}$$ m·K | $$2.897\,771\,955\ldots\times10^{-3}$$ (CODATA 2022 [[8]](#ref-8)) |
| $$c_1 = 2\pi hc^2$$ | $$3.741\,771\,852\times10^{-16}$$ W m² | $$3.741\,771\,852\ldots\times10^{-16}$$ (CODATA 2022 [[8]](#ref-8)) |
| $$c_2 = hc/k_B$$ | $$1.438\,776\,877\times10^{-2}$$ m·K | $$1.438\,776\,877\ldots\times10^{-2}$$ (CODATA 2022 [[8]](#ref-8)) |
| 1901년 입력값에서 $$a$$ | $$7.0616\times10^{-15}$$ | $$7.061\times10^{-15}$$ (Planck 1901 [[1]](#ref-1)) |
| 1901년 입력값에서 $$k^4/h^3$$ | $$1.1682\times10^{15}$$ | $$1.1682\times10^{15}$$ (Planck 1901 [[1]](#ref-1), 식 14) |
| 1901년 입력값에서 $$h$$ | $$6.549\times10^{-27}$$ erg·s | $$6.55\times10^{-27}$$ (Planck 1901 [[1]](#ref-1), 식 15) |
| 1901년 입력값에서 $$k$$ | $$1.3458\times10^{-16}$$ erg/K | $$1.346\times10^{-16}$$ (Planck 1901 [[1]](#ref-1), 식 16) |

1. 위 네 줄은 2019년 SI 정의값에서 계산했다. 아래 네 줄은 3.E의 입력값(원문의 $$c = 3\times10^{10}$$ cm/s, 1.0823, 4.9651 포함)으로 다시 계산한 값이고, 논문에 인쇄된 자릿수까지 같다.
2. 그림 3의 JavaScript는 같은 입력값에서 교점을 계산한다. Python 계산과 같은 값을 준다.
3. 3.E.6의 상쇄는 $$0.934\times1.0146^4 = 0.990$$으로 확인된다. 남는 차이는 $$c$$를 $$3\times10^{10}$$으로 둔 데서 온다.

### B. 측정으로 확인된 정도

1. 우주배경복사의 스펙트럼은 COBE/FIRAS의 43개 채널에서 2.725 K의 Planck 법칙과 봉우리 세기의 0.02 % 안에서 일치한다(NOTE 21-20-01의 3.A).
2. 그 측정의 낮은 진동수 끝은 Rayleigh-Jeans 영역이고 봉우리 너머는 Wien 영역이다. 식 하나가 두 영역과 그 사이를 모두 맞춘다.

### C. 이 노트의 유도가 가정한 것

1. 3.A는 에너지 준위 $$nh\nu$$와 Boltzmann 인자를 가정으로 받아들인다. 준위가 왜 그런지는 양자역학의 조화 진동자 풀이에서 나오고, 이 노트의 범위 밖이다. 그 풀이가 출발하는 방정식은 NOTE 46-07-01에 있다.
2. Planck[[1]](#ref-1)의 1901년 논문은 $$\varepsilon = h\nu$$를 진동자들이 나눠 갖는 에너지의 셈 단위로 도입했다. 빛 자체가 $$h\nu$$의 덩어리라는 해석은 3.F.1의 Einstein에서 나왔다.

## 5. 종료

### A. 결과 정리

1. 진동자의 에너지를 $$h\nu$$의 정수배로 제한하면 평균 에너지가 $$h\nu/(e^{h\nu/k_BT} - 1)$$이 되고, 높은 진동수의 모드가 비어 전체 에너지가 유한해진다.
2. Planck 법칙은 $$h\nu \ll k_BT$$에서 Rayleigh-Jeans 법칙, $$h\nu \gg k_BT$$에서 Wien 분포식이고, 그 경계를 $$h$$가 정한다.
3. $$\sigma$$와 $$b$$는 $$h$$, $$k_B$$, $$c$$로 쓰인다. Planck는 두 측정값에서 $$h = 6.55\times10^{-34}$$ J·s를 얻었고, 지금의 정의값 $$6.626\,070\,15\times10^{-34}$$ J·s와 1.2 % 다르다.
4. 흑체 복사에서 시작한 세 노트의 흐름은 다음과 같다. 열역학이 스펙트럼의 꼴을 함수 하나로 줄였고(NOTE 46-05-01), 고전 통계로 계산한 그 함수는 발산했으며(NOTE 46-05-02), 발산을 없애는 데 필요한 상수가 $$h$$다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Planck 1901 | Planck, M. (1901). Ueber das Gesetz der Energieverteilung im Normalspectrum. *Ann. Phys.* 309, 553–563. doi:10.1002/andp.19013090310. 독일어 Wikisource의 전문으로 읽었다. 3절 $$\varepsilon$$의 도입, 식 (6), 10절 $$\varepsilon = h\nu$$, 식 (11)~(13), 11~12절의 수치와 식 (14)~(16) |
| <span id="ref-2">[2]</span> | Planck 1900 | Planck, M. (1900). *Verh. Dtsch. Phys. Ges.* 2, 202(10월 19일)와 237(12월 14일). 서지는 Planck 1901의 머리말에서 확인 <span class="ref-unverified">(두 발표문의 제목과 본문은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Kurlbaum | Kurlbaum, F. (1898). *Wied. Ann.* 65, 759. 0 °C와 100 °C 흑체의 전체 복사량 차이. Planck 1901의 11절에서 인용한 값을 썼다 <span class="ref-unverified">(원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Lummer & Pringsheim | Lummer, O. & Pringsheim, E. (1900). *Verh. Dtsch. Phys. Ges.* 2, 163과 176. $$\lambda_m\vartheta = 2940$$ μm·K. Planck 1901의 12절에서 인용한 값을 썼다 <span class="ref-unverified">(원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Einstein | Einstein, A. (1905). Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt. *Ann. Phys.* 322, 132–148. doi:10.1002/andp.19053220607 <span class="ref-unverified">(3.F.1의 내용은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | Millikan | Millikan, R. A. (1916). A Direct Photoelectric Determination of Planck's "h". *Phys. Rev.* 7, 355–388. doi:10.1103/PhysRev.7.355 <span class="ref-unverified">(3.F.2의 값 6.57×10⁻²⁷ erg·s는 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Newell 외 | Newell, D. B. et al. (2018). The CODATA 2017 values of h, e, k, and N_A for the revision of the SI. *Metrologia* 55, L13–L16. doi:10.1088/1681-7575/aa950a. 정의값을 정한 특별 조정 <span class="ref-unverified">(조정값 6.626 070 150(69)×10⁻³⁴ J·s는 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | CODATA 2022 | Mohr, P. J., Newell, D. B., Taylor, B. N. & Tiesinga, E. (2025). CODATA recommended values of the fundamental physical constants: 2022. *Rev. Mod. Phys.* 97, 025002. doi:10.1103/RevModPhys.97.025002. $$h$$, $$k_B$$, $$\sigma$$, $$b$$, 복사 상수 $$c_1$$, $$c_2$$의 값은 NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |
| <span id="ref-9">[9]</span> | SI | BIPM (2019). *The International System of Units (SI)*, 9판. $$h$$, $$c$$, $$\Delta\nu_\mathrm{Cs}$$의 값을 고정해 킬로그램을 정의 <span class="ref-unverified">(본문은 원문 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 46-05-01 | [흑체 복사]({{ '/notes/blackbody-radiation/' | relative_url }}). Kirchhoff 법칙, $$\sigma T^4$$, Wien 변위 법칙 |
| NOTE 46-05-02 | [Rayleigh-Jeans 법칙]({{ '/notes/rayleigh-jeans-law/' | relative_url }}). 모드 세기와 고전 등분배의 결과 |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). Planck 법칙이 봉우리 세기의 0.02 % 안에서 확인된 측정 |
| NOTE 45-20-01 | [Fermi-Dirac 분포]({{ '/notes/fermi-dirac-distribution/' | relative_url }}). 분모의 부호가 반대인 Fermi 입자의 점유수 |
| NOTE 46-10-01 | [Bell 부등식]({{ '/notes/bell-inequality/' | relative_url }}). 양자역학의 예측이 고전적 설명의 한계를 넘는 다른 예 |
| NOTE 31-10-02 | [Millikan 기름방울 실험]({{ '/notes/millikan-oil-drop-experiment/' | relative_url }}). 기본 전하를 직접 잰 값과, 거기서 거꾸로 구한 $$k$$와 $$h$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-blackbody.js' | relative_url }}"></script>
