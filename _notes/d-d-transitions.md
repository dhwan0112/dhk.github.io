---
note: "36-20-01"
subject: Chemistry
order: 68
date: 2026-12-23
title: "d-d 전이"
tags: [Chemistry, Inorganic Chemistry, Electronic Spectra, d-d Transitions, Selection Rules, Laporte Rule, Orgel Diagram, Tanabe-Sugano Diagram, Racah Parameters, Python, JavaScript, Simulation, Lean]
description: "전이 금속 착물의 옅은 색은 d 전자가 t₂g에서 e_g로 올라가는 d-d 전이에서 나온다. 반전 중심이 있는 착물에서 이 전이는 짝수 대칭끼리의 전이여서 Laporte 규칙으로 금지되고, 몰 흡광 계수는 5~200 L mol⁻¹ cm⁻¹에 그친다. 스핀까지 바뀌면 1 이하로 내려간다. d 전자가 둘 이상이면 전자 사이 반발이 항을 만들고, 띠의 수와 위치는 Δo와 Racah 변수 B가 함께 정한다. d³와 d⁸ 정팔면체 착물에서는 첫 띠가 Δo이고 B = (ν₂ + ν₃ − 3ν₁)/15다. d² ~ d⁸ 배치를 직접 대각화해 그린 Tanabe-Sugano 도표에서 d⁶의 스핀 교차는 Δo/B = 18.9에 있다."
prerequisites: [crystal-field-theory, ligand-field-theory]
related: [charge-transfer-transitions, jahn-teller-effect, eigenvalues-and-eigenvectors, schrodinger-equation]
---

NOTE 36-20-01 · d-d 전이
{: .amm-id}

[Ti(H₂O)₆]³⁺ 수용액은 보라색이지만 색이 옅다. 같은 농도의 과망가니즈산 칼륨 용액은 그보다 수백 배 진하다. 왜 d 궤도 사이의 전이는 이렇게 약한가? 그리고 d 전자가 하나뿐인 Ti³⁺는 흡수 띠가 하나인데, 전자가 여덟인 Ni²⁺는 왜 셋인가? 이 노트는 흡수 띠의 세기를 정하는 선택 규칙에서 출발해, 금지된 전이가 약하게나마 보이는 이유를 다루고, 전자가 둘 이상일 때 띠의 수와 위치를 Orgel 도표와 Tanabe-Sugano 도표로 구한다.

## 1. 일반 사항

### A. 목적

1. 착물의 색을 흡수 띠의 위치(파수)와 세기(몰 흡광 계수)로 나타낸다.
2. 전이 쌍극자 모멘트에서 스핀 선택 규칙과 Laporte 규칙을 얻고, d-d 전이가 약한 이유를 설명한다.
3. 금지된 전이가 관측되는 세 가지 경로(진동과의 결합, 반전 중심이 없는 구조, 스핀-궤도 결합)를 구분한다.
4. $$d^n$$ 배치의 항이 정팔면체 장에서 갈라지는 방식을 정하고, 스핀 허용 띠의 수를 센다.
5. $$d^3$$, $$d^8$$ 정팔면체 착물의 세 띠에서 $$\Delta_o$$와 Racah 변수 $$B$$를 구한다.

$$\tilde\nu_1 = \Delta_o, \qquad B = \frac{\tilde\nu_2 + \tilde\nu_3 - 3\tilde\nu_1}{15}$$

6. $$d^2$$ ~ $$d^8$$ 배치의 Hamiltonian을 대각화해 Tanabe-Sugano 도표를 직접 그린다.

### B. 적용 범위

1. 정팔면체 착물을 중심으로 다룬다. 정사면체는 반전 중심이 없다는 점과 세기만 다룬다.
2. 금속의 d 궤도 안에서 일어나는 전이만 다룬다. 금속과 리간드 사이로 전자가 옮겨 가는 전하 이동 전이는 NOTE 36-20-02에서 다룬다.
3. 스핀-궤도 결합은 스핀 금지 전이가 보이는 이유로만 언급하고 준위 계산에는 넣지 않는다.
4. 띠의 모양(폭, 진동 구조)과 온도 의존성은 다루지 않는다.
5. Tanabe-Sugano 도표는 $$C = 4.5B$$로 고정해 계산했다. 교과서의 도표는 배치마다 조금씩 다른 $$C/B$$를 쓰므로 교차점의 위치가 조금 다르다.
6. $$t_{2g}$$, $$e_g$$, $$\Delta_o$$, $$Dq$$는 NOTE 36-10-01과 NOTE 36-10-02의 것을 그대로 쓴다.

### C. 결과 요약

1. 흡수 띠가 가시광선 영역에 있으면 그 빛이 빠지고 남은 빛의 색이 보인다. [Ti(H₂O)₆]³⁺는 20 300 cm⁻¹(493 nm)의 청록색 빛을 흡수한다(그림 1).
2. 전이의 세기는 전이 쌍극자 모멘트의 제곱에 비례한다. 스핀이 바뀌는 전이와, 반전 중심이 있는 분자에서 반전 대칭이 같은 상태 사이의 전이는 이 적분이 0이다(그림 2).
3. d 궤도는 모두 짝수(g) 대칭이므로 정팔면체 착물의 d-d 전이는 Laporte 금지다. 홀수 대칭의 진동이 반전 중심을 잠깐 없애는 동안에만 약하게 허용된다.
4. 몰 흡광 계수는 스핀 금지 d-d 전이가 1 이하, 정팔면체의 스핀 허용 d-d 전이가 5~200, 정사면체가 수백, 전하 이동 전이가 10³~10⁴ L mol⁻¹ cm⁻¹ 수준이다(그림 3).
5. $$d^2$$ 배치의 미시 상태 45개는 $$^3F$$, $$^3P$$, $$^1G$$, $$^1D$$, $$^1S$$ 다섯 항으로 묶인다. 정팔면체 장에서 $$F$$ 항은 $$A_{2g} + T_{1g} + T_{2g}$$로 갈라지고 $$P$$ 항은 $$T_{1g}$$로 남는다.
6. 높은 스핀 정팔면체 착물의 스핀 허용 띠는 $$d^1$$, $$d^4$$, $$d^6$$, $$d^9$$에서 하나, $$d^2$$, $$d^3$$, $$d^7$$, $$d^8$$에서 셋, $$d^5$$에서 0개다(그림 4).
7. [Ni(H₂O)₆]²⁺의 세 띠 8500, 13 800, 25 300 cm⁻¹에서 $$\Delta_o = 8500$$ cm⁻¹, $$B = 907$$ cm⁻¹가 나온다. 이 두 값으로 되짚은 둘째와 셋째 띠는 14 110, 24 990 cm⁻¹로 측정값과 310 cm⁻¹씩 다르다.
8. 직접 계산한 Tanabe-Sugano 도표에서 스핀 교차는 $$d^4$$가 $$\Delta_o/B = 26.8$$, $$d^5$$가 28.4, $$d^6$$가 18.9, $$d^7$$이 21.2에 있다(그림 5).

## 2. 준비 정보

### A. 필요한 개념

1. 정팔면체 장의 갈라짐. d 준위는 $$t_{2g}$$(셋)와 $$e_g$$(둘)로 갈라지고 간격이 $$\Delta_o = 10Dq$$다. $$t_{2g}$$는 $$-4Dq$$, $$e_g$$는 $$+6Dq$$에 있다(NOTE 36-10-01의 3.C).
2. 높은 스핀과 낮은 스핀. $$d^4$$ ~ $$d^7$$에서는 $$\Delta_o$$와 전자쌍을 만드는 에너지의 크기에 따라 전자 배치가 달라진다(NOTE 36-10-01).
3. 파수. $$\tilde\nu = 1/\lambda$$이고 단위는 cm⁻¹다. 광자의 에너지는 $$E = hc\tilde\nu$$이고 1 eV는 8065.5 cm⁻¹에 해당한다.
4. 항 기호. 전자 여럿의 궤도 각운동량 합 $$L$$과 스핀 합 $$S$$로 상태를 묶어 $$^{2S+1}L$$로 쓴다. $$L = 0, 1, 2, 3, 4$$가 $$S, P, D, F, G$$다. 항 하나에는 상태가 $$(2S+1)(2L+1)$$개 들어 있다.
5. 반전 대칭. 반전 중심에 대해 $$\mathbf{r} \to -\mathbf{r}$$로 옮겼을 때 부호가 그대로인 함수를 짝수(g, gerade), 바뀌는 함수를 홀수(u, ungerade)라 한다. s와 d 궤도는 g, p 궤도는 u다.
6. 홀함수의 적분. $$f(-x) = -f(x)$$이면 $$\int_{-a}^{a}f(x)\,dx = 0$$이다.
7. 2×2 대칭 행렬의 고유값. 두 고유값의 합은 대각합, 곱은 행렬식이다(NOTE 13-20-01).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| Python 3.13, NumPy 2.5.3 | $$d^n$$ 배치의 Slater 행렬식 기저에서 리간드장과 전자 반발 Hamiltonian을 만들고 대각화 |
| 브라우저 JavaScript | 흡수 띠, 전이 모멘트 적분, Orgel 도표, Tanabe-Sugano 도표를 SVG로 그린다 |
| Lean 4, Mathlib | 본문의 식과 수치 확인 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`tanabe_sugano.py`]({{ '/files/blog/d-d-transitions/tanabe_sugano.py' | relative_url }}) | $$d^2$$ ~ $$d^8$$ 정팔면체 배치의 준위 계산과 자체 검산 |
| [`tanabe_sugano.json`]({{ '/files/blog/d-d-transitions/tanabe_sugano.json' | relative_url }}) | 위 스크립트의 출력. $$\Delta_o/B$$ 0 ~ 40에서 바닥 항 기준 준위 $$E/B$$ |
| [`notesviz-dd.js`]({{ '/assets/js/notesviz-dd.js' | relative_url }}) | `dd-colour`, `dd-parity`, `dd-intensity`, `dd-orgel`, `dd-ts` 장면 |
| [`DDTransitionNotes.lean`]({{ '/assets/lean/DDTransitionNotes.lean' | relative_url }}) | 4.A의 Lean 4 확인 |

## 3. 절차

### A. 색과 흡수 띠

착물의 색을 수로 적으려면 무엇을 재야 하는가? 용액에 빛을 통과시키고 파장마다 빛이 얼마나 줄었는지를 잰다. 들어간 빛의 세기를 $$I_0$$, 나온 빛의 세기를 $$I$$라 하면 흡광도는 농도 $$c$$와 빛이 지난 길이 $$l$$에 비례한다. Beer-Lambert 법칙이다.

$$\displaystyle A = \log_{10}\frac{I_0}{I} = \varepsilon\,c\,l \tag{1}$$

비례 상수 $$\varepsilon$$이 몰 흡광 계수이고 단위는 L mol⁻¹ cm⁻¹다. 농도와 길이를 떼어 낸 값이므로 물질과 파장만의 성질이다. 흡수 띠 하나는 두 수로 요약된다. 봉우리의 위치 $$\tilde\nu_{\max}$$는 두 상태의 에너지 차를 알려 주고, 봉우리의 높이 $$\varepsilon_{\max}$$는 그 전이가 얼마나 잘 일어나는지를 알려 준다.

위치부터 보자. $$d^1$$인 [Ti(H₂O)₆]³⁺에서는 $$t_{2g}$$의 전자 하나가 $$e_g$$로 올라가는 전이 하나뿐이고, 그 에너지가 곧 $$\Delta_o$$다. 측정된 띠의 봉우리는 20 300 cm⁻¹에 있다[[7]](#ref-7). 파장으로 바꾸면 $$10^7/20\,300 = 492.6$$ nm로 청록색이다. 백색광에서 이 부근이 빠지면 양 끝의 빨강과 보라가 남고, 용액은 붉은 보라색으로 보인다. 보이는 색은 흡수한 색이 아니라 남은 색이다.

$$\Delta_o$$가 달라지면 띠가 옮겨 가고 색이 바뀐다. 리간드를 분광화학 계열의 위쪽 것으로 바꾸면 띠는 파수가 큰 쪽, 곧 파란 쪽으로 간다.

<figure>
<div class="nv-player" data-nv="dd-colour" aria-label="Animation: a graph of absorbance against wavenumber from 13000 to 26000 reciprocal centimetres with one bell-shaped absorption band, and above it a strip showing the colours of the visible spectrum on the same axis; the part of the strip under the band is blanked out; the band maximum moves from 14000 to 20300 reciprocal centimetres, so the blanked region moves from the red end through orange and green to blue-green at 493 nanometres, the position for the hexaaquatitanium three plus ion, where red and violet remain"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 흡수 띠의 위치와 남는 빛. 위의 띠는 가시광선의 색을 파수 축에 맞춰 놓은 것이고, 흡수된 만큼 지워진다. 마지막 위치는 [Ti(H₂O)₆]³⁺의 20 300 cm⁻¹다. 띠의 모양은 반치폭 4000 cm⁻¹, 봉우리 흡광도 1인 Gauss 함수로 둔 모형이고 측정한 스펙트럼이 아니다.</figcaption>
</figure>

### B. 전이 쌍극자 모멘트와 선택 규칙

위치는 $$\Delta_o$$가 정한다. 그러면 높이는 무엇이 정하는가? 빛의 전기장은 분자의 전기 쌍극자 $$\hat{\boldsymbol\mu} = -e\sum_k\mathbf{r}_k$$를 통해 전자를 흔든다. 처음 상태 $$\psi_i$$에서 나중 상태 $$\psi_f$$로 가는 전이의 세기는 다음 적분의 크기의 제곱에 비례한다. 전이 쌍극자 모멘트다.

$$\displaystyle \boldsymbol\mu_{fi} = \int\psi_f^{*}\,\hat{\boldsymbol\mu}\,\psi_i\,d\tau \tag{2}$$

이 적분이 대칭 때문에 정확히 0이 되는 경우가 둘 있다. 각각이 선택 규칙 하나다[[5]](#ref-5).

첫째는 스핀이다. $$\hat{\boldsymbol\mu}$$에는 전자의 위치만 들어 있고 스핀은 들어 있지 않다. 그래서 식 (2)는 공간 부분의 적분과 스핀 부분의 겹침으로 나뉘는데, 전체 스핀 $$S$$가 다른 두 상태는 스핀 부분이 직교한다. 스핀이 바뀌는 전이는 금지된다. $$\Delta S = 0$$이어야 한다.

둘째는 반전 대칭이다. 분자에 반전 중심이 있으면 모든 상태는 g이거나 u다. $$\mathbf{r}$$은 반전하면 부호가 바뀌므로 u다. 처음과 나중 상태가 둘 다 g이면 피적분 함수는 g × u × g = u, 곧 홀함수가 되고, 반전 중심의 양쪽이 정확히 상쇄되어 적분이 0이다. 둘 다 u여도 같다. 허용되는 것은 g ↔ u뿐이다. Laporte 규칙이다[[1]](#ref-1) <span class="ref-unverified">(원문 미확인)</span>.

d 궤도는 모두 g다. 정팔면체 착물에는 금속 자리에 반전 중심이 있으므로 $$t_{2g}$$도 $$e_g$$도 g이고, 그 사이의 전이는 Laporte 금지다. d-d 전이가 약한 이유가 여기에 있다.

일차원에서 이 상쇄를 직접 볼 수 있다. 조화 진동자의 고유함수 $$\phi_0$$, $$\phi_2$$는 짝함수이고 $$\phi_1$$은 홀함수다. $$\phi_2\,x\,\phi_0$$는 홀함수여서 적분이 0이고, $$\phi_1\,x\,\phi_0$$는 짝함수여서 $$1/\sqrt2 = 0.707$$이 남는다.

<figure>
<div class="nv-player" data-nv="dd-parity" aria-label="Animation: two stacked graphs on an axis with the centre of inversion at zero; the upper graph shows the initial state, an even bell-shaped function, and the final state; the lower graph shows the product of final state, x and initial state with positive and negative areas shaded; first the final state is even, the integrand is odd and its two areas cancel to an integral of 0.000; then the final state is odd, the integrand is even and the integral is 0.707; last a small amount of the odd function is mixed into the even final state, the two areas become unequal and the integral follows the mixing coefficient, giving an intensity of a few percent of the allowed transition"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 전이 쌍극자 모멘트의 피적분 함수. 처음 상태는 짝함수 \(\phi_0\)다. 나중 상태가 짝함수 \(\phi_2\)이면 양의 넓이와 음의 넓이가 같아 적분이 0이고, 홀함수 \(\phi_1\)이면 0.707이다. 셋째 장면은 \(\phi_2\)에 \(\phi_1\)을 계수 \(\eta\)만큼 섞은 경우로, 적분은 \(0.707\,\eta\)다.</figcaption>
</figure>

### C. 금지된 전이가 보이는 이유

규칙대로라면 d-d 띠는 아예 없어야 한다. 그런데 [Ti(H₂O)₆]³⁺는 분명히 색이 있다. 금지된 전이는 어떻게 보이는가? 규칙이 기대고 있는 대칭이 실제로는 조금씩 깨져 있기 때문이고, 경로는 셋이다[[5]](#ref-5).

첫째는 진동이다. 착물은 정지한 정팔면체가 아니다. 홀수 대칭의 진동, 이를테면 금속이 한쪽 리간드 쪽으로 치우치는 진동이 일어나는 순간에는 반전 중심이 없다. 그 순간의 전자 상태에는 u 성분이 조금 섞이고, 섞인 만큼 전이가 허용된다. 진동과 전자 운동의 결합(vibronic coupling)이다. 그림 2의 셋째 장면이 이 경우다. g 상태에 u 상태가 계수 $$\eta$$로 섞이면 전이 모멘트는 허용 전이의 $$\eta$$배이고 세기는 $$\eta^2$$배다. $$\eta = 0.1$$이면 세기는 허용 전이의 1 %다.

둘째는 구조다. 정사면체에는 반전 중심이 없다. g와 u의 구분 자체가 없으므로 Laporte 규칙이 엄밀하게 적용되지 않고, 금속의 d 궤도에 p 궤도가 섞일 수 있다. 같은 Co²⁺인데도 정팔면체 [Co(H₂O)₆]²⁺는 $$\varepsilon \approx 10$$의 옅은 분홍색이고 정사면체 [CoCl₄]²⁻는 $$\varepsilon \approx 600$$의 짙은 파란색이다[[6]](#ref-6).

셋째는 스핀-궤도 결합이다. 이 결합은 스핀이 다른 상태를 조금 섞어서 스핀 금지 전이에 약한 세기를 준다. 무거운 금속일수록 효과가 크다. $$d^5$$ 높은 스핀인 [Mn(H₂O)₆]²⁺는 바닥 상태와 스핀이 같은 들뜬 상태가 하나도 없어서(3.E) 모든 띠가 스핀 금지이면서 Laporte 금지다. 이 이온의 수용액이 거의 무색에 가까운 옅은 분홍색인 이유다.

규칙이 하나씩 풀릴 때마다 $$\varepsilon$$은 10배에서 100배씩 커진다.

| 전이의 종류 | 스핀 | 반전 대칭 | $$\varepsilon$$ (L mol⁻¹ cm⁻¹) | 예 |
|---|---|---|---|---|
| 스핀 금지 d-d | 금지 | 금지 | 1 이하[[5]](#ref-5) | [Mn(H₂O)₆]²⁺, 0.03 <span class="ref-unverified">(기억에 따른 값)</span> |
| 스핀 허용 d-d, 정팔면체 | 허용 | 금지 | 5 ~ 200[[6]](#ref-6) | [Co(H₂O)₆]²⁺, 약 10[[6]](#ref-6) |
| 스핀 허용 d-d, 정사면체 | 허용 | 반전 중심 없음 | 100 ~ 1000 <span class="ref-unverified">(범위는 미확인)</span> | [CoCl₄]²⁻, 약 600[[6]](#ref-6) |
| 전하 이동 | 허용 | 허용 | 10³ ~ 5×10⁴ | [Ru(bpy)₃]²⁺, 14 600[[10]](#ref-10) |

$$\varepsilon$$의 차이가 실험에서 뜻하는 바는 식 (1)에 넣어 보면 드러난다. 1 cm 셀에서 흡광도 1을 얻으려면 $$\varepsilon = 10$$인 착물은 0.1 mol/L가 필요하고, $$\varepsilon = 14\,600$$인 착물은 $$6.8\times10^{-5}$$ mol/L면 된다. 농도로 1460배 차이다.

띠 전체의 세기는 봉우리의 높이가 아니라 넓이로 잰다. 진동자 세기 $$f$$는 띠의 넓이에 비례하는 차원 없는 수이고, 완전히 허용된 전이에서 1에 가깝다. Gauss 모양의 띠에서는 넓이가 $$1.0645\,\varepsilon_{\max}\,\Delta\tilde\nu_{1/2}$$다.

$$\displaystyle f = 4.32\times10^{-9}\int\varepsilon(\tilde\nu)\,d\tilde\nu \tag{3}$$

$$\varepsilon_{\max} = 10$$, 반치폭 3000 cm⁻¹인 d-d 띠는 $$f = 1.4\times10^{-4}$$이고, $$\varepsilon_{\max} = 14\,600$$, 반치폭 4000 cm⁻¹인 띠는 $$f = 0.27$$이다. 두 반치폭은 크기를 가늠하려고 둔 값이다.

<figure>
<div class="nv-player" data-nv="dd-intensity" aria-label="Animation: a horizontal logarithmic axis of molar absorptivity from 0.01 to 100000 litres per mole per centimetre; four bars appear one at a time from left to right: spin-forbidden d-d transitions from 0.01 to 1 with the hexaaquamanganese two plus ion near 0.03, spin-allowed d-d transitions of octahedral complexes from 5 to 200 with the hexaaquacobalt two plus ion near 10, spin-allowed d-d transitions of tetrahedral complexes from 100 to 1000 with the tetrachlorocobaltate ion near 600, and charge-transfer transitions from 1000 to 50000 with the tris bipyridine ruthenium two plus ion at 14600"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 전이의 종류에 따른 몰 흡광 계수. 가로축은 로그 눈금이다. 막대는 대략의 범위, 점은 예로 든 착물의 값이다. [Mn(H₂O)₆]²⁺의 0.03과 정사면체의 범위는 문헌에서 확인하지 못한 값이다(위 표).</figcaption>
</figure>

### D. 전자가 둘 이상일 때의 항

지금까지는 전자 하나가 $$t_{2g}$$에서 $$e_g$$로 올라가는 그림이었다. 이 그림대로면 어떤 착물이든 띠가 하나여야 한다. 그런데 [Ni(H₂O)₆]²⁺에는 셋이 있다. 무엇이 빠졌는가? d 전자 사이의 반발이다. 전자가 둘 이상이면 같은 $$d^n$$ 배치 안에서도 전자들이 서로 어떻게 놓이느냐에 따라 에너지가 다르다.

$$d^2$$ 자유 이온으로 세어 보자. d 궤도 다섯 개에 스핀 두 방향이므로 전자 하나가 들어갈 자리는 10개다. 두 전자를 놓는 방법은 $$\binom{10}{2} = 45$$가지다. 이 45개의 미시 상태는 전자 반발 때문에 에너지가 다른 다섯 묶음, 곧 항으로 나뉜다.

| 항 | $$^3F$$ | $$^3P$$ | $$^1G$$ | $$^1D$$ | $$^1S$$ | 합 |
|---|---|---|---|---|---|---|
| 상태 수 $$(2S+1)(2L+1)$$ | 21 | 9 | 9 | 5 | 1 | 45 |
| 에너지 ($$^3F$$ 기준) | 0 | $$15B$$ | $$12B + 2C$$ | $$5B + 2C$$ | $$22B + 7C$$ | |

$$B$$와 $$C$$는 d 전자 사이 반발의 크기를 나타내는 Racah 변수다. 스핀이 가장 큰 항 가운데 $$L$$이 가장 큰 $$^3F$$가 바닥 항이다(Hund 규칙). 바닥 항과 스핀이 같은 항은 $$^3P$$ 하나이고 간격이 $$15B$$다. 스핀 허용 전이만 보면 $$C$$는 필요 없다.

이제 이 이온을 정팔면체 장에 넣는다. 한 전자의 d 준위가 $$t_{2g}$$와 $$e_g$$로 갈라졌듯이 항도 갈라진다. 갈라지는 방식은 $$L$$만으로 정해진다[[9]](#ref-9).

| 자유 이온의 항 | 정팔면체 장에서 | 궤도 축퇴도 |
|---|---|---|
| $$S$$ | $$A_{1g}$$ | 1 = 1 |
| $$P$$ | $$T_{1g}$$ | 3 = 3 |
| $$D$$ | $$E_g + T_{2g}$$ | 5 = 2 + 3 |
| $$F$$ | $$A_{2g} + T_{1g} + T_{2g}$$ | 7 = 1 + 3 + 3 |
| $$G$$ | $$A_{1g} + E_g + T_{1g} + T_{2g}$$ | 9 = 1 + 2 + 3 + 3 |

$$D$$ 항이 $$E_g + T_{2g}$$로 갈라지는 것은 d 궤도 하나가 $$e_g + t_{2g}$$로 갈라지는 것과 같은 수학이다. $$d^1$$의 바닥 항이 $$^2D$$이므로 당연한 일치다.

각 배치의 바닥 항과 띠의 수가 여기서 나온다. 바닥 항이 $$D$$인 배치($$d^1$$, $$d^4$$, $$d^6$$, $$d^9$$)는 같은 스핀의 준위가 둘뿐이라 스핀 허용 띠가 하나다. 바닥 항이 $$F$$인 배치($$d^2$$, $$d^3$$, $$d^7$$, $$d^8$$)는 $$F$$에서 나온 셋과 같은 스핀의 $$P$$에서 나온 하나, 모두 네 준위가 있어 띠가 셋이다. $$d^5$$의 바닥 항 $$^6S$$는 갈라지지 않고 다른 육중항도 없어 스핀 허용 띠가 없다. $$d^4$$ ~ $$d^7$$은 높은 스핀일 때의 이야기다.

| 배치 | $$d^1$$ | $$d^2$$ | $$d^3$$ | $$d^4$$ | $$d^5$$ | $$d^6$$ | $$d^7$$ | $$d^8$$ | $$d^9$$ |
|---|---|---|---|---|---|---|---|---|---|
| 미시 상태 수 $$\binom{10}{n}$$ | 10 | 45 | 120 | 210 | 252 | 210 | 120 | 45 | 10 |
| 자유 이온의 바닥 항 | $$^2D$$ | $$^3F$$ | $$^4F$$ | $$^5D$$ | $$^6S$$ | $$^5D$$ | $$^4F$$ | $$^3F$$ | $$^2D$$ |
| 정팔면체의 바닥 항 (높은 스핀) | $$^2T_{2g}$$ | $$^3T_{1g}$$ | $$^4A_{2g}$$ | $$^5E_g$$ | $$^6A_{1g}$$ | $$^5T_{2g}$$ | $$^4T_{1g}$$ | $$^3A_{2g}$$ | $$^2E_g$$ |
| 스핀 허용 띠의 수 | 1 | 3 | 3 | 1 | 0 | 1 | 3 | 3 | 1 |

표는 좌우가 닮았다. $$d^n$$과 $$d^{10-n}$$은 미시 상태 수가 같고 바닥 항이 같다. 전자 $$10 - n$$개는 꽉 찬 껍질에 구멍 $$n$$개가 난 것으로 볼 수 있기 때문이다. 다만 구멍은 양전하처럼 움직이므로 리간드장에서 갈라지는 순서가 뒤집힌다. $$d^1$$에서 아래에 있던 $$T_{2g}$$가 $$d^9$$에서는 위로 간다.

### E. Orgel 도표

띠가 셋이라는 것은 알았다. 그 셋은 어디에 있는가? 바닥 항이 $$F$$인 배치에서 $$F$$ 항과 $$P$$ 항의 준위를 $$\Delta_o$$에 대해 그린 것이 Orgel 도표다[[3]](#ref-3) <span class="ref-unverified">(원문 미확인)</span>.

$$d^3$$와 $$d^8$$의 정팔면체 착물부터 본다. $$F$$ 항의 중심을 0으로 두면, 섞임을 무시한 일차 근사에서 $$A_{2g}$$는 $$-12Dq$$, $$T_{2g}$$는 $$-2Dq$$, $$T_{1g}(F)$$는 $$+6Dq$$에 놓이고 $$T_{1g}(P)$$는 $$15B$$에 그대로 있다. 축퇴도를 곱해 더하면 $$1\times(-12) + 3\times(-2) + 3\times6 = 0$$으로 중심이 보존된다.

바닥 항은 $$A_{2g}$$다. 첫 띠는 $$T_{2g}$$로 가는 전이이고 간격이 $$-2Dq - (-12Dq) = 10Dq$$다.

$$\displaystyle \tilde\nu_1 = \Delta_o \tag{4}$$

나머지 둘은 간단하지 않다. $$T_{1g}(F)$$와 $$T_{1g}(P)$$는 대칭이 같아서 리간드장이 둘을 섞는다. 섞는 행렬 원소는 $$4Dq$$다. 바닥 항 $$A_{2g}$$를 기준으로 두 준위의 에너지를 적으면 대각 원소가 $$18Dq$$와 $$15B + 12Dq$$인 2×2 행렬이 된다. $$Dq = \Delta_o/10$$으로 바꿔 쓰면 다음과 같다.

$$\begin{pmatrix} 1.8\Delta_o & 0.4\Delta_o \\ 0.4\Delta_o & 15B + 1.2\Delta_o \end{pmatrix}$$

둘째와 셋째 띠는 이 행렬의 두 고유값이다.

$$\displaystyle \tilde\nu_{2,3} = \frac{15B + 3\Delta_o}{2} \mp \frac12\sqrt{(15B - 0.6\Delta_o)^2 + 0.64\Delta_o^2} \tag{5}$$

근호를 풀지 않아도 쓸모 있는 관계가 둘 나온다. 고유값의 합은 대각합이고 곱은 행렬식이다.

$$\displaystyle \tilde\nu_2 + \tilde\nu_3 = 15B + 3\Delta_o, \qquad \tilde\nu_2\,\tilde\nu_3 = 27B\Delta_o + 2\Delta_o^2 \tag{6}$$

섞임이 없다면 두 준위는 직선 $$1.8\Delta_o$$와 $$15B + 1.2\Delta_o$$를 따라가다 $$\Delta_o = 25B$$에서 만났을 것이다. 섞임 때문에 두 곡선은 만나지 않고 서로 밀어낸다. 대칭이 같은 두 준위는 교차하지 않는다.

$$d^2$$와 $$d^7$$의 정팔면체 착물은 $$Dq$$의 부호를 뒤집은 경우다. $$F$$ 항의 갈라짐이 거꾸로 되어 $$T_{1g}(F)$$가 바닥 항이 된다. 이번에는 바닥 항이 섞임에 참여하므로 $$\Delta_o$$와 정확히 같은 띠가 없다. 대신 $$T_{2g}$$로 가는 띠와 $$A_{2g}$$로 가는 띠의 간격이 $$12Dq - 2Dq = \Delta_o$$다.

<figure>
<div class="nv-player" data-nv="dd-orgel" aria-label="Animation: an Orgel diagram with energy over B on the vertical axis and the octahedral splitting over B on the horizontal axis, increasing to the right for d3 and d8 octahedral complexes and to the left for d2 and d7; four curves fan out from the F term at zero and the P term at 15: A2g, T2g, T1g of F and T1g of P, with dashed straight lines showing where the two T1g levels would run without mixing; a vertical marker moves to the right with three arrows from the ground level A2g to the three upper levels and stops at the value for the hexaaquanickel two plus ion, 9.37, where the bands are at 9.37 B, 15.56 B and 27.57 B; the marker then moves to the left side where the ground level is T1g of F"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. \(F\) 항과 \(P\) 항의 Orgel 도표. 오른쪽 절반은 \(d^3\), \(d^8\), 왼쪽 절반은 \(d^2\), \(d^7\)의 정팔면체 착물이다. 화살표 셋이 스핀 허용 띠다. 점선은 두 \(T_{1g}\) 준위가 섞이지 않는다고 했을 때의 직선이다. 오른쪽에서 멈추는 위치는 [Ni(H₂O)₆]²⁺의 \(\Delta_o/B = 9.37\)이다.</figcaption>
</figure>

### F. 스펙트럼에서 구하는 B

식 (6)의 첫째 관계를 뒤집으면 띠 셋에서 $$B$$가 바로 나온다.

$$\displaystyle B = \frac{\tilde\nu_2 + \tilde\nu_3 - 3\tilde\nu_1}{15} \tag{7}$$

[Ni(H₂O)₆]²⁺($$d^8$$)로 해 보자. 띠는 8500, 13 800, 25 300 cm⁻¹에 있다(Lever [[11]](#ref-11)) <span class="ref-unverified">(8500 cm⁻¹는 여러 자료에서 확인했다. 13 800과 25 300 cm⁻¹는 기억에 따른 값이다)</span>. 식 (4)에서 $$\Delta_o = 8500$$ cm⁻¹이고, 식 (7)에서 $$B = (13\,800 + 25\,300 - 25\,500)/15 = 907$$ cm⁻¹다.

미지수는 둘인데 띠는 셋이므로 하나가 남는다. 남은 하나로 모형을 시험할 수 있다. 구한 $$\Delta_o$$와 $$B$$를 식 (5)에 넣으면 $$\tilde\nu_2 = 14\,110$$, $$\tilde\nu_3 = 24\,990$$ cm⁻¹가 나온다. 측정값과 각각 +310, −310 cm⁻¹ 다르다. 합은 식 (7)에서 맞춰 두었으므로 어긋남이 크기는 같고 부호만 반대다. 띠의 위치가 2 % 안에서 두 변수로 설명된다.

Ni²⁺ 자유 이온의 $$B$$는 1041 cm⁻¹다 <span class="ref-unverified">(기억에 따른 값. 자료에 따라 1030 ~ 1080 cm⁻¹로 다르게 적는다)</span>. 착물에서의 값은 그 87 %다. 착물이 되면 d 전자가 리간드 쪽으로 퍼져 서로 멀어지고, 반발이 줄어든다. 구름 팽창 효과(nephelauxetic effect)다. $$B$$가 줄어드는 정도는 리간드에 따라 다르고, 결합의 공유성이 클수록 많이 줄어든다[[8]](#ref-8).

$$\mathrm{F^- > H_2O > NH_3 > en \approx C_2O_4^{2-} > NCS^- > Cl^- \approx CN^- > Br^- > S^{2-} \approx I^-}$$

왼쪽이 $$B$$가 덜 줄어드는 쪽이다. 분광화학 계열과 순서가 다르다는 점이 눈에 띈다. CN⁻는 $$\Delta_o$$를 가장 크게 만드는 리간드에 속하지만 $$B$$도 많이 줄인다. 두 계열이 재는 것이 다르기 때문이다. 분광화학 계열은 궤도 겹침이 준위를 얼마나 벌리는지를, 구름 팽창 계열은 전자가 얼마나 퍼지는지를 잰다. 점전하 모형이 설명하지 못하는 겹침의 증거이기도 하다(NOTE 36-10-02의 3.H).

### G. Tanabe-Sugano 도표

Orgel 도표는 스핀 허용 띠만 다루고 높은 스핀 착물에만 쓸 수 있다. 스핀 금지 띠나 낮은 스핀 착물은 어떻게 다루는가? 바닥 항과 스핀이 다른 항까지 모두 그리면 된다. Tanabe와 Sugano[[2]](#ref-2)가 1954년에 그린 도표가 그것이다 <span class="ref-unverified">(원문 미확인)</span>. 가로축은 $$\Delta_o/B$$, 세로축은 바닥 항을 0으로 둔 $$E/B$$다. 두 축을 모두 $$B$$로 나누었으므로 금속과 리간드에 상관없이 $$d^n$$ 배치마다 도표 하나를 쓴다.

이 도표를 직접 계산했다. 방법은 단순하다. $$d^n$$ 배치의 미시 상태 전부를 기저로 삼는다. 3.D의 표에서 보았듯 많아야 252개다. 이 기저에서 Hamiltonian 행렬을 만든다. 한 전자 부분은 정팔면체 리간드장이고, 두 전자 부분은 $$B$$와 $$C$$로 쓴 전자 반발이다. 행렬을 대각화하면 준위 전부가 한꺼번에 나온다. 섭동 근사는 쓰지 않았다. 고유 상태마다 $$S^2$$의 값에서 스핀을, 축퇴도와 4회 회전의 지표에서 대칭 이름을 붙였다. $$C = 4.5B$$로 두었다.

계산이 맞는지는 답을 아는 경우로 확인했다. $$\Delta_o = 0$$에서 $$d^2$$의 준위는 3.D의 표와 같은 0, $$5B + 2C$$, $$15B$$, $$12B + 2C$$, $$22B + 7C$$로 나온다. $$d^8$$에서 스핀 허용 띠 셋은 식 (4), (5)와 소수 여섯째 자리까지 같다(4.B).

도표에서 읽을 것은 세 가지다.

첫째는 스핀 교차다. $$d^4$$ ~ $$d^7$$의 도표에는 바닥 항이 바뀌는 지점이 있고, 거기서 모든 곡선이 꺾인다. 꺾임의 왼쪽이 높은 스핀, 오른쪽이 낮은 스핀이다. 계산한 교차점은 다음과 같다.

| 배치 | 높은 스핀 바닥 항 | 낮은 스핀 바닥 항 | 교차점 $$\Delta_o/B$$ |
|---|---|---|---|
| $$d^4$$ | $$^5E_g$$ | $$^3T_{1g}$$ | 26.8 |
| $$d^5$$ | $$^6A_{1g}$$ | $$^2T_{2g}$$ | 28.4 |
| $$d^6$$ | $$^5T_{2g}$$ | $$^1A_{1g}$$ | 18.9 |
| $$d^7$$ | $$^4T_{1g}$$ | $$^2E_g$$ | 21.2 |

$$d^6$$가 가장 낮다. 같은 리간드에서 $$d^6$$ 이온이 가장 쉽게 낮은 스핀이 된다는 뜻이고, Co³⁺ 착물 대부분이 낮은 스핀인 사실과 맞는다. $$d^7$$의 21.2는 $$Dq/B = 2.1$$로, 문헌의 값[[9]](#ref-9)과 같다.

둘째는 낮은 스핀 $$d^6$$의 띠다. 교차점 오른쪽에서 바닥 항은 $$^1A_{1g}$$이고 같은 스핀의 들뜬 항 $$^1T_{1g}$$, $$^1T_{2g}$$로 가는 띠 둘이 스핀 허용이다. $$\Delta_o/B = 25$$에서 각각 $$22.3B$$, $$34.5B$$에 있다.

셋째는 $$d^5$$의 수평선이다. 높은 스핀 $$d^5$$에서 $$^4A_{1g}$$와 $$^4E_g$$ 준위는 $$\Delta_o$$와 상관없이 $$10B + 5C$$에 있다. 계산에서도 $$\Delta_o/B$$의 모든 값에서 $$32.5B$$로 나왔다. 진동으로 리간드가 드나들어 $$\Delta_o$$가 흔들려도 이 전이의 에너지는 변하지 않으므로 띠가 좁다. Mn²⁺ 착물의 스펙트럼에 유독 날카로운 띠가 있는 이유다(Orgel [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인)</span>.

<figure>
<div class="nv-player" data-nv="dd-ts" aria-label="Animation: Tanabe-Sugano diagrams computed for five configurations shown one after another, with energy over B above the ground term on the vertical axis from 0 to 70 and the octahedral splitting over B on the horizontal axis from 0 to 40; thick lines are levels with the same spin as the ground term and thin lines the others; d2 with ground term triplet T1g and three thick curves, d3 with ground term quartet A2g, d5 with a sextet ground term and no other thick line up to a spin crossover at 28.4, d6 with a crossover at 18.9 from quintet T2g to singlet A1g, and d8 with ground term triplet A2g"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 직접 계산한 Tanabe-Sugano 도표(\(d^2\), \(d^3\), \(d^5\), \(d^6\), \(d^8\), \(C = 4.5B\)). 굵은 선은 바닥 항과 스핀이 같은 준위이고, 바닥 항에서 이 선들까지의 높이가 스핀 허용 띠의 위치다. 점선은 스핀 교차점이다. 오른쪽 끝의 이름은 겹치지 않는 것만 적었다.</figcaption>
</figure>

### H. 설명되지 않는 색

d-d 전이로 설명할 수 있는 색은 옅은 색까지다. $$\varepsilon$$이 200을 넘지 않기 때문이다. 그런데 과망가니즈산 이온 MnO₄⁻는 짙은 보라색이다. 게다가 이 이온의 망가니즈는 +7가, $$d^0$$여서 d-d 전이를 할 전자가 하나도 없다. 색이 d 궤도 안에서 나올 수 없는 경우다. 전자가 리간드에서 금속으로, 또는 금속에서 리간드로 옮겨 가는 전이가 따로 있고, 그 전이는 g ↔ u이므로 Laporte 규칙에 걸리지 않는다. NOTE 36-20-02에서 다룬다.

## 4. 시험 및 검사

### A. 식과 수치의 확인

아래 항목은 Lean 4(Mathlib)로 확인했다. 파일은 2.C에 있다.

| 항목 | 내용 | 결과 |
|---|---|---|
| 홀함수의 적분 | $$f(-x) = -f(x)$$이면 $$\int_{-a}^{a}f = 0$$ | 증명 |
| 피적분 함수의 대칭 | $$g_1$$, $$g_2$$가 짝함수이면 $$g_1(x)\,x\,g_2(x)$$는 홀함수 | 증명 |
| 20 300 cm⁻¹의 파장 | $$492.6 < 10^7/20\,300 < 492.7$$ | 증명 |
| 흡광도 1에 필요한 농도 | $$1/14\,600$$이 $$6.8\times10^{-5}$$과 $$6.9\times10^{-5}$$ 사이, 비 $$0.1 \times 14\,600 = 1460$$ | 증명 |
| $$d^2$$의 미시 상태 | $$\binom{10}{2} = 45 = 21 + 9 + 9 + 5 + 1$$ | 증명 |
| $$\binom{10}{n}$$ | 10, 45, 120, 210, 252 | 증명 |
| $$F$$ 항의 중심 | $$1\times(-12) + 3\times(-2) + 3\times6 = 0$$ | 증명 |
| 식 (6) | 2×2 행렬의 대각합 $$15B + 3\Delta_o$$, 행렬식 $$27B\Delta_o + 2\Delta_o^2$$ | 증명 |
| 식 (5) | 두 근의 합과 곱이 식 (6)과 같다 | 증명 |
| 직선의 교점 | $$1.8\Delta_o = 15B + 1.2\Delta_o$$이면 $$\Delta_o = 25B$$ | 증명 |
| 식 (7)의 값 | $$(13\,800 + 25\,300 - 3\times8500)/15 = 2720/3$$, 906과 907 사이 | 증명 |
| 되짚은 $$\tilde\nu_2$$ | $$\tilde\nu^2 - 39\,100\tilde\nu + 352\,580\,000$$의 부호가 14 107과 14 108 사이에서 바뀐다 | 증명 |
| 되짚은 $$\tilde\nu_3$$ | 같은 식의 부호가 24 992와 24 993 사이에서 바뀐다 | 증명 |
| 섞임과 세기 | $$0.1^2 = 0.01$$ | 증명 |
| 진동자 세기의 값 | $$4.32\times10^{-9}\times1.0645\times10\times3000$$이 $$1.3\times10^{-4}$$과 $$1.4\times10^{-4}$$ 사이, $$4.32\times10^{-9}\times1.0645\times14\,600\times4000$$이 0.26과 0.27 사이 | 증명 |

식 (3)의 상수 $$4.32\times10^{-9}$$는 $$4\ln10\,\varepsilon_0 m_ec^2/(N_Ae^2)$$에 단위 환산을 곱한 값이다. CODATA 값을 넣어 $$4.32\times10^{-9}$$ mol L⁻¹ cm²임을 수치로 확인했다. Lean으로는 확인하지 않았다.

### B. 계산의 점검

1. $$d^2$$ 자유 이온. $$B = 1$$, $$C = 4.5$$에서 대각화한 준위는 0, 14.0, 15.0, 21.0, 53.5다. 3.D의 식 $$5B + 2C$$, $$15B$$, $$12B + 2C$$, $$22B + 7C$$와 같다.
2. $$d^8$$ 정팔면체. $$\Delta_o/B = 5, 10, 20$$에서 삼중항 준위는 (5, 8.6754, 21.3246), (10, 16.4792, 28.5208), (20, 29.3606, 45.6394)다. 식 (4), (5)의 값과 $$10^{-6}$$ 안에서 같다. 2×2 행렬의 원소 $$4Dq$$를 따로 유도하지 않았지만 이 일치가 그 값을 확인해 준다.
3. $$d^2$$ 정팔면체. $$\Delta_o/B = 10$$에서 $$^3T_{2g}$$와 $$^3A_{2g}$$는 8.736, 18.736으로 간격이 정확히 10이다. 3.E의 마지막 문단과 맞는다.
4. $$d^n$$과 $$d^{10-n}$$. $$n > 5$$는 구멍 $$10 - n$$개로 계산하고 $$Dq$$의 부호를 뒤집었다. 3.D의 대응 관계를 쓴 것이고, 따로 확인하지는 않았다.
5. 그림 4는 식 (5)를, 그림 5는 스크립트의 출력을 쓴다. 그림 5에서 $$d^8$$의 굵은 선 셋은 그림 4의 오른쪽 절반과 같은 곡선이다.

### C. 한계

1. 측정된 띠의 위치와 $$\varepsilon$$ 가운데 문헌에서 직접 확인하지 못한 값은 본문과 6.A에 표시했다. [Ni(H₂O)₆]²⁺의 둘째 띠는 실제로는 두 봉우리로 갈라져 있다고 알려져 있다. 여기서는 하나의 값으로 다루었다.
2. $$C/B$$를 4.5로 고정했다. 3.G의 교차점은 이 값에 따라 달라진다. 스핀 허용 띠만 쓰는 식 (4) ~ (7)은 $$C$$와 무관하다.
3. 스핀-궤도 결합과 정팔면체에서 벗어난 일그러짐은 넣지 않았다. [Ti(H₂O)₆]³⁺의 띠가 대칭이 아니고 어깨를 갖는 것은 들뜬 상태의 Jahn-Teller 효과 때문이다(NOTE 36-10-03).
4. 그림 1과 3.C의 띠 모양은 Gauss 함수로 둔 모형이다.

## 5. 종료

### A. 결과 정리

1. 흡수 띠의 위치는 두 상태의 에너지 차를, 높이 $$\varepsilon$$은 전이 쌍극자 모멘트의 크기를 알려 준다.
2. 스핀이 바뀌는 전이와, 반전 중심이 있는 분자에서 g → g 또는 u → u인 전이는 금지된다. d-d 전이는 뒤의 경우다.
3. 금지된 전이는 홀수 대칭의 진동, 반전 중심이 없는 구조, 스핀-궤도 결합을 통해 약하게 나타난다. $$\varepsilon$$은 규칙이 하나 풀릴 때마다 10 ~ 100배 커진다.
4. 띠의 수는 바닥 항이 정한다. 높은 스핀 정팔면체에서 $$D$$ 항이면 하나, $$F$$ 항이면 셋, $$S$$ 항이면 0개다.
5. $$d^3$$, $$d^8$$ 정팔면체에서 $$\tilde\nu_1 = \Delta_o$$, $$B = (\tilde\nu_2 + \tilde\nu_3 - 3\tilde\nu_1)/15$$다. [Ni(H₂O)₆]²⁺에서 $$\Delta_o = 8500$$ cm⁻¹, $$B = 907$$ cm⁻¹다.
6. 착물의 $$B$$는 자유 이온의 값보다 작고, 줄어드는 정도가 구름 팽창 계열을 만든다.
7. Tanabe-Sugano 도표는 $$d^n$$ 배치의 Hamiltonian을 대각화해 얻는다. $$C = 4.5B$$에서 스핀 교차는 $$d^6$$가 $$\Delta_o/B = 18.9$$로 가장 낮다.

### B. 후속 작업

1. 전하 이동 전이(NOTE 36-20-02). d-d 전이로 설명되지 않는 짙은 색.
2. 띠의 폭과 진동 구조. Franck-Condon 원리와 온도 의존성.
3. 정사면체 착물의 도표. $$d^n$$ 정사면체는 $$d^{10-n}$$ 정팔면체와 같은 도표를 쓴다.
4. 스핀-궤도 결합을 넣은 준위 계산과 4d, 5d 금속 착물.
5. 스핀 교차 착물의 온도에 따른 자기 모멘트 변화.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Laporte & Meggers | Laporte, O. & Meggers, W. F. (1925). Some Rules of Spectral Structure. *J. Opt. Soc. Am.* 11(5), 459. doi:10.1364/josa.11.000459. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Tanabe & Sugano | Tanabe, Y. & Sugano, S. (1954). On the Absorption Spectra of Complex Ions. I. *J. Phys. Soc. Jpn.* 9(5), 753–766. doi:10.1143/jpsj.9.753. 둘째 논문은 같은 호 766–779. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 3.G의 도표는 이 노트에서 직접 계산했다)</span> |
| <span id="ref-3">[3]</span> | Orgel | Orgel, L. E. (1955). Spectra of Transition-Metal Complexes. *J. Chem. Phys.* 23(6), 1004–1014. doi:10.1063/1.1742182. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Orgel | Orgel, L. E. (1955). Band Widths in the Spectra of Manganous and Other Transition-Metal Complexes. *J. Chem. Phys.* 23(10), 1824–1826. doi:10.1063/1.1740585. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Haas | Haas, K. "11.3.1: Selection Rules", *Inorganic Chemistry (LibreTexts)*, CC BY. 스핀 선택 규칙과 Laporte 규칙의 진술, 규칙이 풀리는 세 경로, 진동 결합 d-d 띠의 $$\varepsilon \le 100$$, 스핀 금지 띠의 $$\varepsilon \le 1$$. 2026-12-23에 읽었다 |
| <span id="ref-6">[6]</span> | Wikipedia | "Laporte rule", *Wikipedia*. 정팔면체 d-d 띠의 $$\varepsilon$$ 5 ~ 200, [Co(H₂O)₆]²⁺ 약 10, [CoCl₄]²⁻ 약 600. 2026-12-23에 읽었다 <span class="ref-unverified">(1차 문헌 미확인)</span> |
| <span id="ref-7">[7]</span> | LibreTexts | "Introduction to Crystal Field Theory", *Chemistry LibreTexts*. 표 1의 [Ti(H₂O)₆]³⁺ 20 300 cm⁻¹. 표는 출처를 Shriver, Atkins & Langford, *Inorganic Chemistry*, 2nd ed. (1994)로 적었다 <span class="ref-unverified">(1차 문헌 미확인)</span> |
| <span id="ref-8">[8]</span> | Lancashire | Lancashire, R. J. "20.9A: The Nephelauxetic Effect", *Chemistry LibreTexts*, CC BY-NC-SA 4.0. 구름 팽창 계열의 순서. 2026-12-23에 읽었다 |
| <span id="ref-9">[9]</span> | Wikipedia | "Tanabe–Sugano diagram", *Wikipedia*. 자유 이온의 항이 정팔면체 장에서 갈라지는 표, $$d^7$$의 교차점 $$Dq/B \approx 2.1$$. 2026-12-23에 읽었다 |
| <span id="ref-10">[10]</span> | Kalyanasundaram | Kalyanasundaram, K. (1982). Photophysics, photochemistry and solar energy conversion with tris(bipyridyl)ruthenium(II) and its analogues. *Coord. Chem. Rev.* 46, 159–244. doi:10.1016/0010-8545(82)85003-0. [Ru(bpy)₃]²⁺의 452 nm, 14 600 L mol⁻¹ cm⁻¹. 서지는 Crossref에서 확인 <span class="ref-unverified">(값은 Wikipedia "Tris(bipyridine)ruthenium(II) chloride"가 이 문헌을 인용한 것을 읽었다. 원문 미확인)</span> |
| <span id="ref-11">[11]</span> | Lever | Lever, A. B. P. (1984). *Inorganic Electronic Spectroscopy*, 2nd ed. Elsevier <span class="ref-unverified">(본문 미확인. [Ni(H₂O)₆]²⁺의 띠 위치와 식 (5)의 출처로 기억하는 책이다. 식 (5)는 4.B의 대각화로 따로 확인했다)</span> |
| <span id="ref-12">[12]</span> | Figgis & Hitchman | Figgis, B. N. & Hitchman, M. A. (2000). *Ligand Field Theory and Its Applications*. Wiley-VCH <span class="ref-unverified">(본문 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 36-10-01 | [결정장 이론]({{ '/notes/crystal-field-theory/' | relative_url }}). $$t_{2g}$$와 $$e_g$$의 갈라짐, $$Dq$$, 높은 스핀과 낮은 스핀, 측정된 $$\Delta_o$$ |
| NOTE 36-10-02 | [리간드장 이론]({{ '/notes/ligand-field-theory/' | relative_url }}). $$\Delta_o$$가 궤도 겹침에서 나오는 과정, 분광화학 계열, 구름 팽창 효과(3.H) |
| NOTE 36-10-03 | [Jahn-Teller 효과]({{ '/notes/jahn-teller-effect/' | relative_url }}). [Ti(H₂O)₆]³⁺의 띠가 어깨를 갖는 이유 |
| NOTE 36-20-02 | [전하 이동 전이]({{ '/notes/charge-transfer-transitions/' | relative_url }}). d-d 전이보다 100배 넘게 센 띠 |
| NOTE 13-20-01 | [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }}). 2×2 대칭 행렬의 고유값, 대각합과 행렬식 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cft.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-dd.js' | relative_url }}"></script>
