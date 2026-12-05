---
note: "45-20-01"
subject: Physics
order: 24
date: 2026-12-02
title: "Fermi-Dirac 분포"
tags: [Physics, Solid State Physics, Statistical Mechanics, Fermi Gas, JavaScript, Simulation]
description: "한 상태에 전자가 하나까지만 들어갈 수 있으면 평균 점유수는 1/(e^{(E−μ)/kT}+1)이 된다. T = 0에서는 μ까지 꽉 찬 계단이고, 온도가 오르면 μ 둘레 4.39 kT 폭에서만 풀린다. E − μ가 kT보다 훨씬 크면 Boltzmann 인자와 같아진다. 구리의 Fermi 에너지는 7.04 eV, Fermi 온도는 8.17×10⁴ K여서 300 K의 전자 열용량은 고전값의 1.2 %뿐이다."
related: [bloch-theorem, maxwell-boltzmann-distribution-from-collisions]
---

NOTE 45-20-01 · Fermi-Dirac 분포
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 온도 $$T$$, 화학 퍼텐셜 $$\mu$$인 계에서 에너지 $$E$$인 한 상태에 들어 있는 페르미온의 평균 개수가 다음과 같음을 유도한다(Fermi-Dirac 분포 [[1]](#ref-1)[[2]](#ref-2)).

$$f(E) = \frac{1}{e^{(E-\mu)/k_BT} + 1}$$

2. $$E - \mu \gg k_BT$$에서 이 식이 Boltzmann 인자로 넘어가는 조건을 정한다. Maxwell-Boltzmann 분포(NOTE 31-20-01)는 이 극한에서 나온다.
3. 자유 전자 기체에 적용해 Fermi 에너지 $$E_F$$, 온도에 따른 $$\mu(T)$$, 전자 열용량을 구하고 수치 적분과 대조한다.

### B. 적용 범위

1. 서로 상호작용하지 않는 동일한 페르미온(스핀 1/2)이 열평형에 있는 경우를 다룬다. 전자, 양성자, 중성자, ³He 원자가 페르미온이다.
2. 3.C와 3.D는 3차원 자유 전자 기체다. 전자는 부피 $$V$$ 안에서 퍼텐셜을 느끼지 않고, 스핀 때문에 궤도 상태 하나에 둘까지 들어간다.
3. 결정 속 전자는 상태가 Bloch 상태 $$E_n(k)$$(NOTE 45-10-01)로 바뀌고 상태 밀도 $$g(E)$$가 달라진다. 점유수 $$f(E)$$는 그대로다.
4. 그림의 에너지는 $$E_F$$ 또는 $$\mu$$ 단위, 온도는 Fermi 온도 $$T_F = E_F/k_B$$ 단위로 쓴다.

### C. 결과 요약

1. 한 상태의 점유수가 0 또는 1뿐이면 큰 바른틀 분배 함수는 두 항의 합이고, 평균 점유수가 $$f(E)$$다. $$f(\mu) = 1/2$$이고 $$T = 0$$에서는 $$\mu$$에서 끊기는 계단이다. $$f$$가 0.9에서 0.1로 떨어지는 폭은 $$2\ln 9\,k_BT = 4.39\,k_BT$$다(그림 1).
2. Boltzmann 인자 $$e^{-(E-\mu)/k_BT}$$와 $$f$$의 비는 정확히 $$1 + e^{-(E-\mu)/k_BT}$$다. $$E - \mu = 3k_BT$$에서 5.0 %, $$5k_BT$$에서 0.67 % 차이가 난다(그림 2).
3. 자유 전자 기체의 Fermi 에너지는 $$E_F = (\hbar^2/2m_e)(3\pi^2 n)^{2/3}$$다. 구리는 $$n = 8.49\times10^{28}$$ m⁻³에서 $$E_F = 7.04$$ eV, $$T_F = 8.17\times10^4$$ K다.
4. 전자 수를 고정하면 $$\mu$$는 온도가 오를수록 내려가고 $$T = 0.989\,T_F$$에서 0을 지난다(그림 3). $$T \ll T_F$$에서 $$\mu \approx E_F[1 - (\pi^2/12)(T/T_F)^2]$$, 열용량은 $$C_V \approx (\pi^2/2)Nk_B\,T/T_F$$다. 300 K의 구리에서 이 값은 고전값 $$\tfrac32 Nk_B$$의 1.2 %다(4.A, 4.B).

## 2. 준비 정보

### A. 필요한 개념

1. Boltzmann 인자와 분배 함수, 입자 수가 변하는 계의 Gibbs 인자 $$e^{-(E - \mu N)/k_BT}$$.
2. Pauli 배타 원리: 같은 한 입자 상태에 페르미온은 둘 이상 들어가지 못한다.
3. 상자 속 자유 입자의 에너지 $$E = \hbar^2k^2/2m$$와 주기 경계 조건(NOTE 45-10-01의 3.A.3).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 3의 $$\mu(T)$$를 페이지를 열 때 Simpson 적분과 이분법으로 계산해 SVG로 그린다 |
| SciPy `integrate.quad`, `optimize.brentq` | 4.A의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-solid.js`]({{ '/assets/js/notesviz-solid.js' | relative_url }}) | `fermi-step`, `fermi-boltzmann`, `fermi-gas` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 한 상태의 평균 점유수

1. 에너지 $$E$$인 한 입자 상태 하나를 계로 잡는다. 나머지 전체는 온도 $$T$$, 화학 퍼텐셜 $$\mu$$인 저장조다. 계는 저장조와 에너지와 입자를 주고받는다.
2. 계에 입자가 $$n$$개 있을 확률은 Gibbs 인자 $$e^{-n(E-\mu)/k_BT}$$에 비례한다.
3. Pauli 배타 원리에 따라 $$n$$은 0 또는 1이다. 큰 바른틀 분배 함수(grand partition function)는 두 항뿐이다.

$$\mathcal{Z} = 1 + e^{-(E-\mu)/k_BT}$$

4. 평균 점유수는 $$n = 1$$일 확률과 같다.

$$f(E) = \langle n\rangle = \frac{e^{-(E-\mu)/k_BT}}{1 + e^{-(E-\mu)/k_BT}} = \frac{1}{e^{(E-\mu)/k_BT} + 1}$$

5. $$E = \mu$$이면 $$f = 1/2$$다. $$f(\mu+\delta) + f(\mu-\delta) = 1$$이므로 $$\mu$$ 위에 생긴 전자와 $$\mu$$ 아래에 생긴 빈자리의 분포가 대칭이다.
6. $$T \to 0$$이면 $$E < \mu$$에서 $$f = 1$$, $$E > \mu$$에서 $$f = 0$$인 계단이 된다. 입자는 에너지가 낮은 상태부터 하나씩 채운다.
7. $$f = 0.9$$와 $$f = 0.1$$은 $$E = \mu \mp k_BT\ln 9$$에 있다. 계단이 풀리는 폭은 $$2\ln 9\,k_BT = 4.39\,k_BT$$이고, 이 폭 밖의 점유수는 거의 바뀌지 않는다.

<figure>
<div class="nv-player" data-nv="fermi-step" aria-label="Animation: the Fermi-Dirac function f(E) from E = 0 to 2 mu while kT rises from 0 to 0.25 mu; the step at mu smears out, the curve always passes through f = 1/2 at E = mu, and a shaded band marks where f falls from 0.9 to 0.1"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. \(k_BT\)를 0에서 \(0.25\,\mu\)까지 올릴 때의 \(f(E)\). 점선은 \(T = 0\)의 계단이다. 곡선은 언제나 \((\mu, 1/2)\)을 지나고, 음영은 \(f\)가 0.9에서 0.1로 떨어지는 구간으로 폭이 \(4.39\,k_BT\)다.</figcaption>
</figure>

### B. 고전 극한

1. $$E - \mu \gg k_BT$$이면 분모의 1을 버릴 수 있다.

$$f(E) \approx e^{-(E-\mu)/k_BT}$$

   이 식이 Boltzmann 인자다. 두 식의 비는 근사 없이 $$e^{-(E-\mu)/k_BT}/f = 1 + e^{-(E-\mu)/k_BT}$$다.
2. 모든 상태에서 $$f \ll 1$$이면 한 상태에 두 입자가 몰릴 일이 거의 없어 배타 원리가 드러나지 않는다. 바닥 상태 $$E = 0$$에서도 성립해야 하므로 조건은 $$e^{\mu/k_BT} \ll 1$$이다.
3. 이상 기체에서 이 조건은 $$n\lambda^3 \ll 1$$과 같다. $$\lambda = h/\sqrt{2\pi mk_BT}$$는 열적 de Broglie 파장이고 $$n$$은 수밀도다. 입자 사이 거리가 파장보다 훨씬 길어야 한다는 뜻이다.
4. 300 K, 1 atm의 질소는 $$\lambda = 0.190$$ Å, $$n\lambda^3 = 1.7\times10^{-7}$$이다. 고전 통계가 성립하고, 속력 분포는 Maxwell-Boltzmann 분포(NOTE 31-20-01)다.
5. 300 K의 구리 속 전도 전자는 $$\lambda = 43.0$$ Å, $$n\lambda^3 = 6.8\times10^3$$이다. 고전 극한에서 멀리 벗어나 있어 $$f(E)$$를 그대로 써야 한다.

<figure>
<div class="nv-player" data-nv="fermi-boltzmann" aria-label="Animation: the Fermi-Dirac function and the Boltzmann factor on a logarithmic axis against (E - mu)/kT from -4 to 8; a marker moves to the right and the two values approach each other, their ratio being 1 + exp(-x)"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. \((E-\mu)/k_BT\)에 대한 Fermi-Dirac 분포(실선)와 Boltzmann 인자(파선). 세로축은 로그 눈금이다. \(\mu\) 아래에서 Boltzmann 인자는 1을 넘지만 \(f\)는 1에서 멈춘다. \(\mu\) 위로 \(k_BT\)의 몇 배만 올라가면 두 곡선이 겹친다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
한 상태에 입자가 몇 개든 들어갈 수 있는 보손은 같은 계산에서 $$\mathcal{Z}$$가 등비급수가 되고, 평균 점유수는 분모의 부호만 바뀐 $$1/(e^{(E-\mu)/k_BT} - 1)$$(Bose-Einstein 분포)이다. 광자처럼 $$\mu = 0$$인 경우가 Planck 법칙의 점유수다(NOTE 46-05-03의 3.A.6). 이 식도 $$E - \mu \gg k_BT$$에서 같은 Boltzmann 인자로 넘어간다.
</div>

### C. 자유 전자 기체의 Fermi 에너지

1. 한 변이 $$L$$인 상자($$V = L^3$$)에 주기 경계 조건을 두면 허용되는 파수 벡터는 $$\mathbf k$$ 공간에서 부피 $$(2\pi/L)^3$$마다 하나다.
2. 반지름 $$k$$인 구 안의 상태 수는 스핀 2를 곱해 다음과 같다.

$$N(k) = 2\cdot\frac{4\pi k^3/3}{(2\pi/L)^3} = \frac{Vk^3}{3\pi^2}$$

3. $$T = 0$$에서 전자 $$N$$개는 반지름 $$k_F$$인 구(Fermi 구)를 꽉 채운다. $$n = N/V$$로 쓰면 $$k_F = (3\pi^2 n)^{1/3}$$이다. 가장 높은 채워진 에너지가 Fermi 에너지다.

$$E_F = \frac{\hbar^2k_F^2}{2m_e} = \frac{\hbar^2}{2m_e}\,(3\pi^2 n)^{2/3}$$

4. $$E = \hbar^2k^2/2m_e$$로 $$N(k)$$를 $$E$$의 함수로 바꾸고 미분하면 상태 밀도가 된다.

$$g(E) = \frac{dN}{dE} = \frac{V}{2\pi^2}\left(\frac{2m_e}{\hbar^2}\right)^{3/2}\sqrt{E} = \frac{3N}{2E_F}\sqrt{\frac{E}{E_F}}$$

5. $$T = 0$$의 평균 에너지는 $$\int_0^{E_F} E\,g\,dE / N = \tfrac35 E_F$$다. 절대 영도에서도 전자의 운동 에너지가 0이 아니다.
6. 구리에 적용한다. 밀도 8.96 g/cm³, 몰질량 63.546 g/mol, 원자당 전도 전자 1개 [[8]](#ref-8)에서 $$n = 8.49\times10^{28}$$ m⁻³이다.

| 양 | 식 | 구리 |
|---|---|---|
| $$k_F$$ | $$(3\pi^2n)^{1/3}$$ | 1.36 Å⁻¹ |
| $$E_F$$ | $$\hbar^2k_F^2/2m_e$$ | 7.04 eV |
| $$T_F$$ | $$E_F/k_B$$ | $$8.17\times10^4$$ K |
| $$v_F$$ | $$\hbar k_F/m_e$$ | $$1.57\times10^6$$ m/s |

### D. 온도가 있을 때의 화학 퍼텐셜과 열용량

1. 온도 $$T$$에서 에너지 $$E$$ 근처의 전자 수는 $$g(E)f(E)\,dE$$다. 전자 수가 고정되어 있으므로 다음 식이 $$\mu(T)$$를 정한다.

$$N = \int_0^\infty g(E)\,f(E)\,dE$$

2. $$E_F$$와 $$T_F$$ 단위로 쓰면 $$\int_0^\infty \sqrt{\varepsilon}\,[e^{(\varepsilon-\mu)/t}+1]^{-1}d\varepsilon = 2/3$$이다. 이 적분은 닫힌 꼴이 없어(DLMF 식 25.12.14 [[6]](#ref-6)의 Fermi-Dirac 적분) 그림 3은 $$\mu$$를 수치로 푼다.
3. $$T \ll T_F$$에서는 $$f$$가 $$\mu$$ 둘레에서만 계단과 다르다는 점을 써서 전개한다(Sommerfeld 전개 [[3]](#ref-3)). 매끄러운 함수 $$H(E)$$에 대해 다음과 같다.

$$\int_0^\infty H(E)\,f(E)\,dE \approx \int_0^\mu H(E)\,dE + \frac{\pi^2}{6}(k_BT)^2H'(\mu)$$

4. $$H = g$$로 두면 화학 퍼텐셜이, $$H = Eg$$로 두면 내부 에너지 $$U$$가 나온다.

$$\mu \approx E_F\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right], \qquad U \approx \frac35 NE_F\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$

5. $$U$$를 $$T$$로 미분하면 전자 열용량이다.

$$C_V = \frac{\pi^2}{2}\,Nk_B\,\frac{T}{T_F}$$

6. 이 결과는 다음과 같이 읽는다. $$E_F$$ 가까이 $$k_BT$$ 폭 안의 전자만 빈 상태로 올라갈 수 있다. 그 비율은 $$T/T_F$$ 정도이고 하나가 얻는 에너지는 $$k_BT$$ 정도다. 깊이 있는 전자는 위쪽 상태가 이미 차 있어 열을 받지 못한다.
7. 고전 통계는 전자마다 $$\tfrac32 k_B$$를 준다. 300 K의 구리는 $$T/T_F = 0.00367$$이므로 $$C_V = 0.0181\,Nk_B$$로, 고전값의 1.2 %다. 금속의 열용량에 전자의 몫이 거의 보이지 않는 까닭이다.

<figure>
<div class="nv-player" data-nv="fermi-gas" aria-label="Animation: occupied states g(E) f(E) of a three-dimensional free electron gas while T rises from 0 to T_F; the sharp edge at E_F spreads into a tail, the shaded area stays constant, and the chemical potential mu moves from E_F down to zero"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 자유 전자 기체에서 \(T\)를 0에서 \(T_F\)까지 올릴 때 채워진 상태의 분포 \(g(E)f(E)\). 점선은 상태 밀도 \(g(E) \propto \sqrt{E}\)다. 음영 넓이(전자 수)가 같게 유지되도록 \(\mu\)(세로선)가 내려간다. \(T \approx T_F\)에서 \(\mu\)는 0에 닿고, 분포는 고전 기체의 꼴에 가까워진다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 수치 적분과 Sommerfeld 전개의 대조

3.D.1의 식을 SciPy로 풀어 $$\mu$$를 구하고, $$U(T)$$를 수치 미분해 $$C_V$$를 구했다. 그림 3의 JavaScript 계산은 표의 $$\mu/E_F$$와 소수 여섯째 자리까지 같다.

| $$T/T_F$$ | $$\mu/E_F$$ (수치) | $$1 - \tfrac{\pi^2}{12}(T/T_F)^2$$ | $$C_V/Nk_B$$ (수치) | $$\tfrac{\pi^2}{2}\,T/T_F$$ |
|---|---|---|---|---|
| 0.01 | 0.999918 | 0.999918 | 0.0493 | 0.0493 |
| 0.05 | 0.997936 | 0.997944 | 0.2449 | 0.2467 |
| 0.1 | 0.991641 | 0.991775 | 0.4772 | 0.4935 |
| 0.2 | 0.964576 | 0.967101 | 0.8400 | 0.9870 |
| 0.5 | 0.743112 | 0.794383 | 1.2576 | 2.4674 |
| 1.0 | −0.021461 | 0.177533 | 1.4056 | 4.9348 |

1. $$T \le 0.1\,T_F$$에서 전개식은 $$\mu$$를 $$1.4\times10^{-4}E_F$$ 안으로, $$C_V$$를 3.4 % 안으로 맞춘다. 실온의 금속($$T/T_F \sim 0.004$$)에서는 전개식으로 충분하다.
2. 온도가 오르면 $$C_V$$는 직선에서 벗어나 고전값 $$1.5\,Nk_B$$로 다가간다. $$T = T_F$$에서 1.41이다.
3. $$\mu = 0$$이 되는 온도는 $$T = 0.989\,T_F$$다.

### B. 300 K의 구리

| 양 | 값 |
|---|---|
| $$k_BT$$ | 0.02585 eV |
| $$T/T_F$$ | 0.00367 |
| 계단이 풀리는 폭 $$4.39\,k_BT$$ | 0.114 eV ($$E_F$$의 1.6 %) |
| $$(E_F - \mu)/E_F$$ | $$1.1\times10^{-5}$$ |
| $$C_V/Nk_B$$ | 0.0181 (고전값 1.5의 1.2 %) |

### C. 그림 확인

1. 그림 1에서 어느 온도에서나 곡선이 $$(\mu, 1/2)$$을 지나는지 본다.
2. 그림 2에서 가로 값 3.00일 때 비가 1.050인지 본다($$1 + e^{-3} = 1.0498$$).
3. 그림 3에서 $$T = 0.50\,T_F$$일 때 $$\mu = 0.743\,E_F$$인지 본다(4.A의 표).

### D. 실제와 다른 점

1. 실제 금속의 전자는 격자 퍼텐셜과 다른 전자의 영향을 받는다. 측정한 전자 열용량은 자유 전자 값과 물질마다 다른 비율로 어긋나며, 이 차이를 유효 질량으로 나타낸다.
2. 구리의 실제 Fermi 면은 구가 아니다. 3.C.6의 값은 자유 전자 모형의 값이다.
3. 반도체는 $$\mu$$가 띠 간격 안에 있어 전도띠에서 $$E - \mu \gg k_BT$$인 경우가 많고, 그때는 3.B의 Boltzmann 근사를 쓴다.

## 5. 종료

### A. 결과 정리

1. 페르미온의 평균 점유수는 $$f(E) = 1/(e^{(E-\mu)/k_BT}+1)$$이고, 한 상태에 하나까지만 들어간다는 조건 하나에서 나온다.
2. $$f$$는 $$\mu$$ 둘레 몇 $$k_BT$$ 안에서만 계단과 다르고, $$\mu$$보다 한참 위에서는 Boltzmann 인자와 같다.
3. 금속의 전도 전자는 $$T_F$$가 수만 K여서 실온에서도 거의 $$T = 0$$의 계단에 가깝고, 열용량은 $$T/T_F$$에 비례하는 작은 값이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Fermi | Fermi, E. (1926). Zur Quantelung des idealen einatomigen Gases. *Z. Physik* 36, 902–912. doi:10.1007/BF01400221 |
| <span id="ref-2">[2]</span> | Dirac | Dirac, P. A. M. (1926). On the theory of quantum mechanics. *Proc. R. Soc. Lond. A* 112, 661–677. doi:10.1098/rspa.1926.0133 |
| <span id="ref-3">[3]</span> | Sommerfeld | Sommerfeld, A. (1928). Zur Elektronentheorie der Metalle auf Grund der Fermischen Statistik. *Z. Physik* 47, 1–32. doi:10.1007/BF01391052. 금속 전자에 대한 적용과 저온 전개 |
| <span id="ref-4">[4]</span> | Kittel | Kittel, C. *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), 6장 Free Electron Fermi Gas: Fermi 에너지, 상태 밀도, 전자 열용량 <span class="ref-unverified">(절·표 번호 미확인)</span> |
| <span id="ref-5">[5]</span> | Ashcroft & Mermin | Ashcroft, N. W. & Mermin, N. D. *Solid State Physics* (Holt, Rinehart and Winston, 1976), 2장 The Sommerfeld Theory of Metals <span class="ref-unverified">(장 번호 미확인)</span> |
| <span id="ref-6">[6]</span> | DLMF 25.12 | NIST Digital Library of Mathematical Functions, §25.12(iii) Fermi–Dirac and Bose–Einstein Integrals, 식 25.12.14(Fermi-Dirac 적분의 정의). dlmf.nist.gov/25.12 |
| <span id="ref-7">[7]</span> | CODATA | 2022 권장값: $$\hbar = 1.054\,571\,817\times10^{-34}$$ J·s, $$m_e = 9.109\,383\,7139\times10^{-31}$$ kg, $$k_B = 1.380\,649\times10^{-23}$$ J/K, $$N_A = 6.022\,140\,76\times10^{23}$$ mol⁻¹. $$\hbar^2/2m_e = 3.810$$ eV·Å² |
| <span id="ref-8">[8]</span> | 구리 | 밀도 8.96 g/cm³, 몰질량 63.546 g/mol, 원자당 전도 전자 1개 <span class="ref-unverified">(밀도 값의 출처·측정 온도 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). 고전 기체의 속력 분포 |
| NOTE 45-10-01 | [Bloch 정리]({{ '/notes/bloch-theorem/' | relative_url }}). 결정 속 전자의 상태 $$E_n(k)$$, 띠 하나의 상태 수 $$2N$$ |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). $$\mu = 0$$인 Bose 입자(광자)의 점유수와 흑체 스펙트럼 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-solid.js' | relative_url }}"></script>
