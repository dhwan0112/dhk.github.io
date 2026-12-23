---
note: "36-20-02"
subject: Chemistry
order: 69
date: 2026-12-23
title: "전하 이동 전이"
tags: [Chemistry, Inorganic Chemistry, Electronic Spectra, Charge Transfer, LMCT, MLCT, Intervalence Charge Transfer, Mixed Valence, TD-DFT, PySCF, JavaScript, Simulation, Lean]
description: "과망가니즈산 이온은 d 전자가 없는데도 짙은 보라색이다. 색은 산소의 전자가 금속의 빈 d 궤도로 옮겨 가는 리간드-금속 전하 이동(LMCT)에서 나온다. 반대로 금속의 d 전자가 리간드의 빈 π* 궤도로 가면 금속-리간드 전하 이동(MLCT)이고, 산화수만 다른 두 금속 사이로 가면 원자가 사이 전하 이동(IVCT)이다. 이 전이들은 g ↔ u여서 Laporte 규칙에 걸리지 않고 몰 흡광 계수가 10³ ~ 10⁴에 이른다. TD-DFT로 계산한 O → M 전이는 VO₄³⁻ 38 270, CrO₄²⁻ 30 510, MnO₄⁻ 22 650 cm⁻¹로 산화수가 오를수록 내려간다. 대칭인 혼합 원자가 쌍의 두 상태 모형에서 띠의 에너지는 재배열 에너지 λ이고, 결합 2H가 λ를 넘으면 전자가 두 금속에 고르게 퍼진다."
prerequisites: [d-d-transitions, ligand-field-theory]
related: [crystal-field-theory, relativistic-effects-in-chemistry, eigenvalues-and-eigenvectors]
---

NOTE 36-20-02 · 전하 이동 전이
{: .amm-id}

과망가니즈산 이온 MnO₄⁻의 망가니즈는 +7가이고 d 전자가 하나도 없다. d 궤도 사이를 오갈 전자가 없는데도 이 이온은 묽은 용액에서조차 짙은 보라색이다. 색은 어디서 오는가? 전자가 금속 안에서 움직이는 것이 아니라 리간드와 금속 사이를 건너가는 전이가 있다. 이 노트는 그 전이를 전자가 떠나는 곳과 도착하는 곳에 따라 셋으로 나누고, 각각이 어떤 금속과 리간드에서 나타나는지, 띠의 위치가 무엇으로 정해지는지를 차례로 다룬다.

## 1. 일반 사항

### A. 목적

1. d-d 전이로 설명되지 않는 색을 가려낸다.
2. 전하 이동 전이를 리간드에서 금속으로(LMCT), 금속에서 리간드로(MLCT), 금속에서 금속으로(IVCT) 가는 세 종류로 나눈다.
3. 전하 이동 띠가 d-d 띠보다 100배 넘게 센 이유를 선택 규칙으로 설명한다.
4. LMCT 띠의 위치가 금속의 산화수와 리간드에 따라 움직이는 방향을 정하고, $$d^0$$ 사산화 음이온 세 개를 TD-DFT로 계산해 확인한다.
5. [Ru(bpy)₃]²⁺의 MLCT 띠의 에너지를 산화 전위와 환원 전위의 차와 비교한다.
6. 대칭인 혼합 원자가 쌍의 두 상태 모형에서 IVCT 띠의 에너지와 폭, Robin-Day 분류의 경계를 유도한다.

$$h\nu = \lambda \quad (2H < \lambda), \qquad h\nu = 2H \quad (2H \ge \lambda)$$

### B. 적용 범위

1. 금속 하나에 리간드가 붙은 착물과, 금속 둘이 다리 리간드로 이어진 대칭 쌍을 다룬다. 고체의 띠 사이 전이와 유기 분자 사이의 전하 이동 착물은 다루지 않는다.
2. 리간드 안에서 일어나는 전이(π → π*)와 리간드에서 다른 리간드로 가는 전이는 이름만 적는다.
3. 계산은 기체 상태의 고립된 이온에 대한 것이다. 용매와 짝이온은 넣지 않았다.
4. 두 상태 모형은 두 금속이 같은 대칭 쌍, 높은 온도의 고전 극한에 대한 것이다. 진동의 양자 효과와 비대칭 쌍은 다루지 않는다.
5. 들뜬 상태가 일으키는 광화학 반응은 다루지 않는다.
6. 선택 규칙과 몰 흡광 계수는 NOTE 36-20-01의 것을, 분자 궤도의 이름은 NOTE 36-10-02의 것을 그대로 쓴다.

### C. 결과 요약

1. $$d^0$$와 $$d^{10}$$ 이온에는 d-d 전이가 없다. 그런데도 MnO₄⁻, Cr₂O₇²⁻, TiBr₄, Cu(I)의 페난트롤린 착물은 색이 있다.
2. LMCT는 리간드의 찬 궤도에서 금속의 d 궤도로, MLCT는 금속의 d 궤도에서 리간드의 빈 π* 궤도로 전자가 가는 전이다. 들뜬 상태는 금속이 한 단계 환원되거나 산화된 상태에 해당한다(그림 1).
3. 이 전이들은 스핀 허용이고 Laporte 허용이다. $$\varepsilon$$은 10³ ~ 10⁴ L mol⁻¹ cm⁻¹ 수준이다.
4. LMCT는 금속이 환원되기 쉽고 리간드가 산화되기 쉬울수록 낮은 에너지에 놓인다. TD-DFT로 계산한 $$t_1 \to e$$ 전이는 VO₄³⁻ 38 270, CrO₄²⁻ 30 510, MnO₄⁻ 22 650 cm⁻¹다(그림 3).
5. MnO₄⁻에서 전자가 떠나는 $$t_1$$ 궤도는 100 % 산소이고 도착하는 $$e$$ 궤도는 53 %가 Mn 3d다. 궤도 그림에서 옮겨 가는 전하는 전자 반 개 정도다(그림 2).
6. MLCT는 금속이 산화되기 쉽고 리간드의 π*가 낮을수록 낮은 에너지에 놓인다. [Ru(bpy)₃]²⁺의 띠 452 nm(2.74 eV)는 산화 전위와 환원 전위의 차 2.62 V보다 0.12 eV 높다(그림 4).
7. 대칭인 혼합 원자가 쌍에서 결합 $$H$$가 $$\lambda/2$$보다 작으면 전자는 한쪽 금속에 머물고 IVCT 띠의 에너지는 $$\lambda$$다. $$\lambda/2$$ 이상이면 전자는 두 금속에 고르게 퍼지고 띠의 에너지는 $$2H$$다(그림 5).
8. 전자가 한쪽에 머무는 경우 띠의 반치폭은 $$\sqrt{16\ln2\,k_BT\,\tilde\nu_{\max}}$$다. 6369 cm⁻¹의 띠라면 298 K에서 3825 cm⁻¹다.

## 2. 준비 정보

### A. 필요한 개념

1. 정팔면체 착물의 분자 궤도. 리간드의 σ 궤도에서 온 결합 궤도가 아래에, 금속 성분이 큰 $$t_{2g}$$와 $$e_g^*$$가 가운데에, 리간드의 빈 π* 궤도가 위에 있다(NOTE 36-10-02의 3.D, 3.E).
2. 선택 규칙. 스핀이 바뀌는 전이와, 반전 중심이 있는 분자에서 g → g 또는 u → u인 전이는 금지된다. d-d 전이는 뒤의 경우여서 $$\varepsilon$$이 200을 넘지 않는다(NOTE 36-20-01의 3.B, 3.C).
3. 파수와 에너지. $$\tilde\nu = 10^7/\lambda(\text{nm})$$ cm⁻¹, $$E(\text{eV}) = 1239.84/\lambda(\text{nm})$$이고 1 eV는 8065.5 cm⁻¹다.
4. 산화 환원 전위. 전위가 높은 짝일수록 산화된 쪽이 전자를 잘 받는다. 전위차 1 V는 전자 하나에 1 eV다.
5. 2×2 대칭 행렬의 고유값. 대각 원소가 $$E_a$$, $$E_b$$이고 비대각 원소가 $$H$$이면 고유값은 $$\tfrac12(E_a + E_b) \pm \tfrac12\sqrt{(E_a - E_b)^2 + 4H^2}$$다(NOTE 13-20-01, NOTE 36-10-02의 3.B).
6. Boltzmann 분포. 에너지 $$E(x)$$인 좌표 $$x$$의 열적 분포는 $$e^{-E(x)/k_BT}$$에 비례한다. 298 K에서 $$k_BT = 207.1$$ cm⁻¹다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| PySCF 2.15.1 | VO₄³⁻, CrO₄²⁻, MnO₄⁻의 RKS와 TD-DFT 계산. 범함수 B3LYP, 기저 def2-TZVP, 일중항 들뜬 상태 24개. 궤도마다 Mulliken 분석으로 금속 3d 함수의 몫을 구했다 |
| Python 3.13, NumPy 2.5.3 | 구조 생성, 축퇴된 궤도 묶기, 들뜸의 궤도 성분 분석 |
| 브라우저 JavaScript | 준위 도표와 두 상태 모형의 곡선을 SVG로 그린다 |
| Lean 4, Mathlib | 본문의 식과 수치 확인 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`oxo_lmct.py`]({{ '/files/blog/charge-transfer-transitions/oxo_lmct.py' | relative_url }}) | 세 이온의 구조, RKS, TD-DFT, 궤도와 들뜸의 성분 분석 |
| [`VO4_lmct.json`]({{ '/files/blog/charge-transfer-transitions/VO4_lmct.json' | relative_url }}), [`CrO4_lmct.json`]({{ '/files/blog/charge-transfer-transitions/CrO4_lmct.json' | relative_url }}), [`MnO4_lmct.json`]({{ '/files/blog/charge-transfer-transitions/MnO4_lmct.json' | relative_url }}) | 위 스크립트의 출력 |
| [`notesviz-ct.js`]({{ '/assets/js/notesviz-ct.js' | relative_url }}) | `ct-types`, `ct-oxo`, `ct-mno4`, `ct-mlct`, `ct-ivct` 장면 |
| [`ChargeTransferNotes.lean`]({{ '/assets/lean/ChargeTransferNotes.lean' | relative_url }}) | 4.A의 Lean 4 확인 |

## 3. 절차

### A. d-d 전이로 설명되지 않는 색

d-d 전이가 색을 만들려면 d 궤도에 전자가 있어야 하고, 그 전자가 올라갈 빈 d 궤도도 있어야 한다. $$d^0$$ 이온은 앞의 조건이, $$d^{10}$$ 이온은 뒤의 조건이 빠진다. 그러니 둘 다 무색이어야 한다. 실제로 Zn²⁺($$d^{10}$$)의 착물은 무색이다. 그런데 예외가 많다[[1]](#ref-1).

| 화합물 | 금속 | 색 |
|---|---|---|
| MnO₄⁻ | Mn(VII), $$d^0$$ | 짙은 보라 |
| Cr₂O₇²⁻ | Cr(VI), $$d^0$$ | 주황 |
| TiF₄, TiCl₄ | Ti(IV), $$d^0$$ | 무색 |
| TiBr₄ | Ti(IV), $$d^0$$ | 주황 |
| TiI₄ | Ti(IV), $$d^0$$ | 갈색 |
| [Cu(MeCN)₄]⁺ | Cu(I), $$d^{10}$$ | 무색 |
| [Cu(phen)₂]⁺ | Cu(I), $$d^{10}$$ | 짙은 주황 (458 nm) |

표에서 두 가지가 눈에 띈다. 같은 Ti(IV)인데 리간드가 F, Cl, Br, I로 바뀌면서 무색에서 갈색으로 간다. 같은 Cu(I)인데 리간드가 아세토나이트릴이면 무색이고 페난트롤린이면 색이 짙다. 금속이 같아도 리간드에 따라 색이 생기고 없어진다. 색이 금속 혼자의 것이 아니라 금속과 리간드 사이의 일이라는 뜻이다.

### B. 전자가 건너가는 전이

그렇다면 전자는 어디에서 어디로 가는가? NOTE 36-10-02의 분자 궤도 도표로 돌아가 보자. 착물의 궤도는 성분에 따라 세 무리로 나뉜다. 리간드 성분이 큰 찬 궤도가 아래에, 금속 d 성분이 큰 $$t_{2g}$$와 $$e_g^*$$가 가운데에, 리간드의 빈 π* 궤도가 (있다면) 위에 있다. d-d 전이는 가운데 무리 안에서 일어난다. 무리 사이를 건너가는 전이가 전하 이동(charge transfer) 전이이고, 방향에 따라 이름이 붙는다[[2]](#ref-2).

리간드의 찬 궤도에서 금속의 d 궤도로 가면 리간드-금속 전하 이동(ligand-to-metal charge transfer, LMCT)이다. 들뜬 상태에서 금속은 전자를 하나 얻었고 리간드는 하나 잃었다. 형식적으로는 금속이 한 단계 환원된 상태다.

$$\mathrm{M}^{n+}\!-\!\mathrm{L} \;\xrightarrow{\;h\nu\;}\; \mathrm{M}^{(n-1)+}\!-\!\mathrm{L}^{\bullet+}$$

금속의 d 궤도에서 리간드의 빈 π* 궤도로 가면 금속-리간드 전하 이동(metal-to-ligand charge transfer, MLCT)이다. 이번에는 금속이 한 단계 산화된 상태가 된다.

$$\mathrm{M}^{n+}\!-\!\mathrm{L} \;\xrightarrow{\;h\nu\;}\; \mathrm{M}^{(n+1)+}\!-\!\mathrm{L}^{\bullet-}$$

산화수만 다른 두 금속 사이에서 전자가 옮겨 가면 원자가 사이 전하 이동(intervalence charge transfer, IVCT)이다. 그 밖에 한 리간드에서 다른 리간드로 가는 전이와, 리간드 자신의 π → π* 전이가 같은 스펙트럼에 함께 나타날 수 있다.

어느 경우든 빛이 하는 일은 분자 안에서의 산화 환원 반응이다. 그래서 전하 이동 띠의 위치는 금속과 리간드가 전자를 얼마나 쉽게 주고받는지, 곧 산화 환원 성질로 정해진다. 3.D부터 3.G까지가 이 한 문장을 종류별로 확인하는 내용이다.

<figure>
<div class="nv-player" data-nv="ct-types" aria-label="Animation: an energy level diagram with the metal t two g and e g star levels on the left and two sets of ligand levels on the right, filled sigma and pi orbitals at the bottom and empty pi star orbitals at the top; first a short vertical arrow from t two g to e g star marks the d-d transition; then a long arrow from the filled ligand orbitals up to the metal t two g level marks ligand-to-metal charge transfer, in which the metal is reduced; then an arrow from the metal t two g level up to the empty ligand pi star orbitals marks metal-to-ligand charge transfer, in which the metal is oxidised; last all three arrows are shown together"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 전자가 떠나는 궤도와 도착하는 궤도에 따른 전이의 분류. 왼쪽은 금속 d 성분이 큰 궤도, 오른쪽은 리간드 성분이 큰 궤도다. 준위의 높이는 순서만 나타낸다.</figcaption>
</figure>

### C. 세기가 큰 이유

d-d 띠의 $$\varepsilon$$은 200을 넘지 않는데 전하 이동 띠는 왜 수천에서 수만에 이르는가? d-d 전이를 약하게 만든 것은 Laporte 규칙이었다. 반전 중심이 있는 착물에서 d 궤도는 모두 g이므로 d-d 전이는 g → g다. 전하 이동 전이에는 이 제약이 없다. 정팔면체에서 리간드 궤도의 대칭 조합에는 $$t_{1u}$$, $$t_{2u}$$ 같은 u 조합이 들어 있고(NOTE 36-10-02의 3.C, 3.E), 거기서 금속의 $$t_{2g}$$나 $$e_g^*$$로 가는 전이는 u → g다. 스핀도 바꿀 필요가 없다. 두 규칙을 모두 통과하는 완전히 허용된 전이다[[1]](#ref-1).

크기를 가늠해 보자. 전이 쌍극자 모멘트의 상한은 전자 하나가 금속-리간드 거리만큼 통째로 옮겨 갈 때의 쌍극자다. 2 Å이면 $$2 \times 4.803 = 9.6$$ D다. 실제 값은 두 궤도가 겹치는 정도에 따라 이보다 작지만, 반전 대칭 때문에 0이 되는 d-d 전이와는 출발점이 다르다.

문헌의 대략적인 값은 d-d 띠가 20 ~ 200, 전하 이동 띠가 50 000 L mol⁻¹ cm⁻¹까지다[[2]](#ref-2). NOTE 36-20-01의 그림 3에 다른 종류와 함께 놓았다.

### D. 리간드에서 금속으로

LMCT가 낮은 에너지에, 곧 가시광선 영역에 오려면 무엇이 필요한가? 전자가 떠나는 리간드 궤도는 높아야 하고 도착하는 금속 d 궤도는 낮아야 한다. 화학의 말로 옮기면, 리간드는 산화되기 쉬워야 하고 금속은 환원되기 쉬워야 한다[[1]](#ref-1). 금속 쪽 조건은 높은 산화수와 빈 d 궤도다. Mn(VII), Cr(VI), Ti(IV)가 그런 금속이다. 리간드 쪽 조건은 에너지가 높은 찬 궤도, 곧 음전하를 띤 π 주개다. 산화 이온과 할로젠화 이온이 그렇다.

3.A의 표가 이 규칙으로 풀린다. Ti(IV)의 할로젠화물에서 금속은 그대로이고 리간드만 바뀐다. 할로젠화 이온은 F⁻, Cl⁻, Br⁻, I⁻의 순서로 산화되기 쉬워진다. 띠는 그 순서로 자외선에서 가시광선 쪽으로 내려오고, TiBr₄에서 처음 눈에 보이는 영역에 들어온다.

이 경향을 수로 적은 것이 Jørgensen의 광학적 전기음성도(optical electronegativity)다[[3]](#ref-3) <span class="ref-unverified">(원문 미확인)</span>. 리간드와 금속에 각각 $$\chi_{\text{opt}}$$를 주고, LMCT 띠의 파수를 두 값의 차로 쓴다.

$$\displaystyle \tilde\nu_{\text{LMCT}} \approx k\left[\chi_{\text{opt}}(\mathrm{L}) - \chi_{\text{opt}}(\mathrm{M})\right], \quad k = 30\,000\ \text{cm}^{-1} \tag{1}$$

할로젠화 이온의 값은 F⁻ 3.9, Cl⁻ 3.0, Br⁻ 2.8, I⁻ 2.5다 <span class="ref-unverified">(기억에 따른 값)</span>. 이 값대로면 같은 금속에서 Cl⁻를 Br⁻로 바꾸면 띠가 6000 cm⁻¹, Br⁻를 I⁻로 바꾸면 9000 cm⁻¹ 내려간다. 식 (1)에는 전자가 들어가는 d 궤도가 $$t_{2g}$$인지 $$e_g^*$$인지에 따른 $$\Delta_o$$와 전자쌍 에너지의 보정이 더 붙는다. 여기서는 경향만 쓴다.

도착하는 궤도가 중요하다는 것은 이리듐의 두 착물이 잘 보여 준다[[2]](#ref-2). [IrBr₆]²⁻는 Ir(IV), $$d^5$$여서 $$t_{2g}$$에 빈자리가 하나 있다. 이 착물에는 LMCT 띠가 둘 있다. 600 nm 부근의 띠는 $$t_{2g}$$의 빈자리로, 270 nm 부근의 띠는 $$e_g^*$$로 가는 전이다. 두 띠의 간격은 $$10^7/270 - 10^7/600 = 20\,370$$ cm⁻¹로, 도착하는 두 궤도의 간격인 $$\Delta_o$$의 크기다. [IrBr₆]³⁻는 Ir(III), $$d^6$$여서 $$t_{2g}$$가 꽉 찼다. 낮은 쪽 띠가 사라지고 250 nm 부근의 띠 하나만 남는다. 금속이 +3가로 내려가 환원되기 어려워졌으므로 남은 띠도 더 높은 에너지에 있다.

### E. d⁰ 사산화 음이온의 계산

금속 쪽을 바꾸면 어떻게 되는가? VO₄³⁻, CrO₄²⁻, MnO₄⁻는 리간드가 같고 모두 $$d^0$$이며 금속의 산화수만 +5, +6, +7로 다르다. 바나듐산 이온은 무색, 크로뮴산 이온은 노란색, 과망가니즈산 이온은 보라색이다. 산화수가 오를수록 금속의 d 궤도가 내려가 산소의 2p 궤도에 가까워지고, LMCT 띠가 낮은 에너지로 내려온다는 설명이 맞는지 계산으로 확인해 보았다.

세 이온을 정사면체로 두고 B3LYP/def2-TZVP로 바닥 상태를 구한 다음, TD-DFT로 일중항 들뜬 상태 24개를 구했다. 금속-산소 거리는 V–O 1.72 Å, Cr–O 1.65 Å, Mn–O 1.629 Å로 두었다 <span class="ref-unverified">(거리는 기억에 따른 값이다. 구조 최적화는 하지 않았다)</span>.

먼저 MnO₄⁻의 궤도를 본다. 정사면체에서 산소의 2p 궤도 12개는 금속과 σ, π 결합을 하는 조합과, 금속에 짝이 없는 조합으로 나뉜다. 계산된 궤도는 다음과 같다.

| 궤도 | 축퇴도 | 에너지 (eV) | $$t_1$$ 기준 (eV) | Mn 3d | O |
|---|---|---|---|---|---|
| $$t_2^*$$ (빈 궤도) | 3 | +2.79 | +5.69 | 48 % | 52 % |
| $$e^*$$ (가장 낮은 빈 궤도) | 2 | +1.01 | +3.90 | 53 % | 47 % |
| $$t_1$$ (가장 높은 찬 궤도) | 3 | −2.90 | 0 | 0 % | 100 % |
| $$t_2$$ | 3 | −4.33 | −1.43 | 2 % | 94 % |
| $$a_1$$ | 1 | −5.01 | −2.11 | 0 % | 95 % |
| $$e$$ (결합) | 2 | −6.69 | −3.79 | 51 % | 49 % |
| $$t_2$$ (결합) | 3 | −6.94 | −4.04 | 44 % | 54 % |

가장 높은 찬 궤도 $$t_1$$은 금속 d의 몫이 0이다. 정사면체에서 금속의 s, p, d 궤도에는 $$t_1$$ 대칭이 없으므로 이 조합은 금속과 섞일 짝이 없고, 산소의 고립 전자쌍으로 남는다. 가장 낮은 빈 궤도 $$e^*$$는 53 %가 Mn 3d다. 결정장 이론이 "금속의 d 궤도"라 부를 궤도인데 절반 가까이가 산소에 있다. 그 짝인 결합 궤도 $$e$$는 51 %가 금속이다. Mn(VII)의 d 궤도가 산소의 2p와 거의 같은 높이까지 내려와서 둘이 반반씩 섞인 것이다.

가장 낮은 허용 전이는 이 $$t_1$$에서 $$e^*$$로 가는 전이다. TD-DFT에서 22 650 cm⁻¹(2.81 eV), 진동자 세기 0.020으로 나오고, 성분의 88 %가 $$t_1 \to e^*$$다. 측정된 띠의 봉우리는 525 nm, 곧 19 050 cm⁻¹다[[6]](#ref-6) <span class="ref-unverified">(원문 미확인)</span>. 계산이 3600 cm⁻¹(0.45 eV) 높다. 색을 맞출 정밀도는 아니지만 전이의 성격은 분명하다. 산소에만 있던 전자가 절반이 금속인 궤도로 간다.

이름에 대해 한마디 덧붙인다. "리간드에서 금속으로 전하가 이동한다"고 하지만, 위의 몫대로면 궤도 그림에서 금속 쪽으로 넘어가는 것은 전자 0.53개다. 나머지는 산소에서 산소로 간다. LMCT는 전자가 통째로 건너간다는 뜻이 아니라 출발과 도착 궤도의 주된 성분을 가리키는 이름이다.

<figure>
<div class="nv-player" data-nv="ct-mno4" aria-label="Animation: the computed valence orbitals of the permanganate ion listed from bottom to top, each with a bar showing the share of manganese 3d functions: bonding t two at minus 4.04 electronvolts from the highest filled level with 44 percent, bonding e at minus 3.79 with 51 percent, a one at minus 2.11 with 0 percent, t two at minus 1.43 with 2 percent, the highest filled level t one with 0 percent, the empty e star at plus 3.90 with 53 percent and the empty t two star at plus 5.69 with 48 percent; an arrow then joins t one to e star, the first allowed excitation at 22650 reciprocal centimetres"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. B3LYP/def2-TZVP로 계산한 MnO₄⁻의 원자가 궤도. 왼쪽 숫자는 \(t_1\) 기준 에너지(eV), 막대의 짙은 부분은 Mn 3d 함수의 Mulliken 몫이다. 줄 사이의 간격은 에너지에 비례하지 않는다. 화살표가 가장 낮은 허용 전이다.</figcaption>
</figure>

이제 세 이온을 나란히 놓는다. 같은 $$t_1 \to e^*$$ 전이를 골라 비교했다.

| 이온 | 금속 | $$e^*$$의 금속 3d 몫 | 궤도 에너지 차 $$t_1 \to e^*$$ (eV) | TD-DFT (cm⁻¹) | 진동자 세기 | 측정 (cm⁻¹) |
|---|---|---|---|---|---|---|
| VO₄³⁻ | V(V) | 86 % | 5.98 | 38 270 | 0.071 | 36 900 <span class="ref-unverified">(기억에 따른 값)</span> |
| CrO₄²⁻ | Cr(VI) | 69 % | 4.95 | 30 510 | 0.043 | 26 800 <span class="ref-unverified">(기억에 따른 값)</span> |
| MnO₄⁻ | Mn(VII) | 53 % | 3.90 | 22 650 | 0.020 | 19 050[[6]](#ref-6) |

산화수가 하나 오를 때마다 띠가 약 7800 cm⁻¹씩 내려온다. 가시광선의 보라색 끝이 26 000 cm⁻¹ 부근이므로, 바나듐산 이온의 띠는 자외선에 있어 무색이고, 크로뮴산 이온의 띠는 자락이 보라색 끝에 걸쳐 노란색이며, 과망가니즈산 이온의 띠는 가시광선 한가운데에 있다. $$e^*$$의 금속 몫이 86 %, 69 %, 53 %로 줄어드는 것도 같은 이야기다. 금속의 d 궤도가 내려와 산소의 2p에 가까워질수록 둘이 많이 섞인다.

같은 족의 아래로 가면 반대 방향이다. 4d, 5d 금속의 사산화 음이온인 과레늄산 이온, 텅스텐산 이온, 몰리브데넘산 이온은 같은 전이가 자외선에 있어 무색이다[[2]](#ref-2). 무거운 금속일수록 높은 산화수가 안정하고, 그만큼 환원되기 어렵기 때문이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
VO₄³⁻의 계산에서 가장 낮은 들뜬 상태를 그대로 읽으면 안 된다. 전하가 −3인 이온을 기체 상태에 혼자 두면 찬 궤도의 에너지가 모두 양수가 되고(가장 높은 찬 궤도가 +9.64 eV), 가장 낮은 빈 궤도는 금속 d가 아니라 이온 바깥으로 퍼진 $$a_1$$ 궤도가 된다. 20 250 cm⁻¹와 29 890 cm⁻¹에 나오는 상태는 이 궤도로 가는 들뜸이고, 용매나 결정 속의 이온에는 없는 것이다. 표에는 성분의 93 %가 $$t_1 \to e^*$$인 38 270 cm⁻¹의 상태를 적었다. CrO₄²⁻와 MnO₄⁻에서는 가장 낮은 허용 상태가 곧 $$t_1 \to e^*$$다.
</div>

<figure>
<div class="nv-player" data-nv="ct-oxo" aria-label="Animation: a wavenumber axis from 12000 to 46000 reciprocal centimetres with a strip showing the colours of the visible range from 13000 to 26000 and the ultraviolet beyond it; three rows appear one at a time, each with a bar for the computed oxygen-to-metal band and a circle for the measured band: the vanadate ion with vanadium five at 38300 computed and 36900 measured, in the ultraviolet; the chromate ion with chromium six at 30500 computed and 26800 measured, at the violet edge; the permanganate ion with manganese seven at 22600 computed and 19050 measured, inside the visible range"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(d^0\) 사산화 음이온의 \(t_1 \to e^*\) 띠. 막대는 TD-DFT(B3LYP/def2-TZVP) 계산값, 원은 측정값이다. 측정값 가운데 VO₄³⁻와 CrO₄²⁻의 것은 문헌에서 확인하지 못했다(위 표). 위의 띠는 가시광선 영역이다.</figcaption>
</figure>

### F. 금속에서 리간드로

MLCT의 조건은 LMCT를 뒤집은 것이다. 전자가 떠나는 금속의 d 궤도가 높아야 하고, 도착하는 리간드의 빈 궤도가 낮아야 한다. 금속은 산화수가 낮고 d 전자가 많은 것, 리간드는 낮은 π* 궤도를 가진 π 받개가 맞는다[[1]](#ref-1). 바이피리딘(bpy)과 페난트롤린(phen)처럼 방향족 고리를 가진 리간드, CO, CN⁻가 그런 리간드다. 3.A의 표에서 Cu(I)이 페난트롤린과 만났을 때만 색이 짙었던 이유다. 아세토나이트릴에는 낮은 π* 궤도가 없다.

가장 잘 알려진 예는 [Ru(bpy)₃]²⁺다. Ru(II)는 낮은 스핀 $$d^6$$로 $$t_{2g}$$가 꽉 차 있다. 스펙트럼은 세 부분으로 나뉜다[[9]](#ref-9). 452 nm의 센 띠($$\varepsilon = 14\,600$$)가 MLCT이고[[7]](#ref-7), 285 nm의 띠는 바이피리딘 자신의 π → π* 전이이며, 350 nm 부근의 약한 띠가 d-d 전이다. 수용액이 주황색인 것은 452 nm의 띠 때문이다. d-d 띠는 훨씬 센 띠들 사이에 묻혀 색에 기여하지 못한다.

빛을 흡수한 뒤의 상태는 [Ruᴵᴵᴵ(bpy•⁻)(bpy)₂]²⁺로 쓸 수 있다[[2]](#ref-2). 금속은 +3가가 되었고 리간드 하나가 전자를 받아 라디칼 음이온이 되었다. 3.B에서 전하 이동 전이는 분자 안의 산화 환원 반응이라 했다. 그렇다면 띠의 에너지를 전기화학으로 잰 값과 비교할 수 있을 것이다. Ru(II)에서 전자를 떼어 내는 전위는 +1.29 V, 바이피리딘 리간드에 전자를 넣는 전위는 −1.33 V다(아세토나이트릴, 포화 칼로멜 전극 기준, Juris 외 [[8]](#ref-8)) <span class="ref-unverified">(기억에 따른 값. 원문 미확인)</span>. 두 일을 따로 하는 데 드는 에너지는 전자 하나에 $$1.29 - (-1.33) = 2.62$$ eV다.

빛은 두 일을 한 이온 안에서 한꺼번에 한다. 452 nm는 2.74 eV다. 전위차보다 0.12 eV 높을 뿐이다. 전기화학에서는 전자가 서로 다른 이온으로 갔다가 용매가 다시 자리를 잡은 뒤의 에너지를 재고, 빛의 흡수에서는 원자핵과 용매가 움직일 틈 없이 전자만 옮겨 간다. 조건이 다른 두 측정이 0.1 eV 수준에서 맞는다는 것이 MLCT라는 이름의 근거다.

들뜬 상태는 곧 스핀이 바뀐 삼중항 상태로 내려가고, 거기서 620 nm(2.00 eV)의 빛을 내며 돌아온다[[9]](#ref-9). 이 상태의 수명은 물에서 650 ns, 아세토나이트릴에서 890 ns다[[9]](#ref-9). 분자의 들뜬 상태로서는 길다. 그동안 이 이온은 전자를 줄 수 있는 리간드 라디칼과 전자를 받을 수 있는 Ru(III)를 함께 가진 상태로 다른 분자와 만날 수 있다.

<figure>
<div class="nv-player" data-nv="ct-mlct" aria-label="Animation: on the left the filled ruthenium t two g level and above it the empty bipyridine pi star level, placed by the electrode potentials plus 1.29 volts for oxidation of the metal and minus 1.33 volts for reduction of the ligand, with the gap of 2.62 volts marked; on the right the state energies above the ground state: the singlet metal-to-ligand charge-transfer state reached by absorption at 452 nanometres, 2.74 electronvolts, and the triplet state that emits at 620 nanometres, 2.00 electronvolts"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. [Ru(bpy)₃]²⁺의 MLCT 띠와 산화 환원 전위. 왼쪽은 금속의 산화 전위와 리간드의 환원 전위로 놓은 두 궤도, 오른쪽은 바닥 상태 기준의 들뜬 상태 에너지다. 두 전위는 문헌에서 확인하지 못한 값이다(본문).</figcaption>
</figure>

### G. 금속에서 금속으로

셋째 종류는 리간드가 아니라 다른 금속으로 가는 전이다. 프러시안 블루는 Fe(II)와 Fe(III)가 사이안화 이온으로 이어진 고체다. Fe(II)의 수용액도 Fe(III)의 수용액도 색이 옅은데 둘이 한 격자에 들어가면 짙은 파란색이 된다. Fe(II)에서 Fe(III)로 전자가 건너가는 전이가 680 nm(14 700 cm⁻¹) 부근의 붉은 빛을 흡수하기 때문이다[[10]](#ref-10). 산화수가 다른 같은 원소가 함께 든 화합물을 혼합 원자가(mixed valence) 화합물이라 하고, 이 전이가 IVCT다.

분자 하나로 이 현상을 볼 수 있게 한 것이 Creutz-Taube 이온 [(NH₃)₅Ru–pz–Ru(NH₃)₅]⁵⁺다(pz는 피라진)[[11]](#ref-11). 루테늄 둘의 산화수 합이 +5여서 하나는 +2, 하나는 +3이라고 적을 수 있다. 이 이온은 근적외선인 1570 nm(6369 cm⁻¹)에 센 띠를 갖는다[[16]](#ref-16). 여기서 물음이 생긴다. 여분의 전자는 정말 한쪽 루테늄에 있는가, 아니면 두 루테늄에 반씩 퍼져 있는가?

두 상태 모형으로 이 물음을 다룰 수 있다. 전자가 왼쪽 금속 A에 있는 상태와 오른쪽 금속 B에 있는 상태를 생각한다. 전자가 있는 쪽 금속은 산화수가 낮아 금속-리간드 결합이 길고, 둘레의 용매도 그에 맞게 배열되어 있다. 이 원자핵 배치를 좌표 $$x$$ 하나로 나타내 전자가 A에 있을 때의 평형 배치를 $$x = 0$$, B에 있을 때를 $$x = 1$$이라 하자. 두 상태의 에너지는 각자의 평형점에서 가장 낮은 포물선이다.

$$\displaystyle E_a(x) = \lambda x^2, \qquad E_b(x) = \lambda(x - 1)^2 \tag{2}$$

$$\lambda$$는 재배열 에너지(reorganization energy)다. 전자는 A에 둔 채로 원자핵 배치만 B에 맞는 것으로 바꾸는 데 드는 에너지, 곧 $$E_a(1)$$이다. 두 상태 사이에 전자를 섞는 결합 $$H$$가 있으면 실제 에너지 곡면은 2×2 행렬의 두 고유값이다(2.A.5). $$E_a - E_b = \lambda(2x - 1)$$이므로 다음과 같다.

$$\displaystyle E_\pm(x) = \frac{E_a + E_b}{2} \pm \frac12\sqrt{\lambda^2(2x - 1)^2 + 4H^2} \tag{3}$$

아래 곡면 $$E_-$$의 모양이 답을 정한다. 결합이 약하면 $$E_-$$에는 우물이 둘 있다. 우물의 바닥은 $$x(1 - x) = H^2/\lambda^2$$인 곳이고, 풀면 다음과 같다.

$$\displaystyle x_{\min} = \frac12\left(1 \mp \sqrt{1 - \frac{4H^2}{\lambda^2}}\right) \tag{4}$$

이 식은 $$2H < \lambda$$일 때만 서로 다른 두 실수를 준다. 그때 계는 한쪽 우물에 있고 전자는 한쪽 금속에 머문다. 빛은 $$x$$를 그대로 둔 채 전자만 위 곡면으로 올린다. 우물 바닥에서 두 곡면의 간격은 식 (3)의 근호이고, 식 (4)를 넣으면 $$\lambda^2(2x - 1)^2 + 4H^2 = \lambda^2$$이 되어 $$H$$가 사라진다. 띠의 에너지는 $$H$$와 무관하게 $$\lambda$$다. IVCT 띠의 위치는 전자가 건너가는 데 원자핵과 용매가 얼마나 다시 배열되어야 하는지를 직접 잰 값이다.

우물 사이의 장벽도 구할 수 있다. $$E_-$$는 우물 바닥에서 $$-H^2/\lambda$$, 가운데인 $$x = \tfrac12$$에서 $$\lambda/4 - H$$다.

$$\displaystyle E^{\ddagger} = \frac{\lambda}{4} - H + \frac{H^2}{\lambda} = \frac{(\lambda - 2H)^2}{4\lambda} \tag{5}$$

$$H = 0$$이면 $$\lambda/4$$로, 열적 전자 이동의 활성화 에너지에 대한 Marcus의 결과다[[17]](#ref-17). 빛으로 건너가는 데 드는 에너지가 열로 건너가는 데 드는 에너지의 4배라는 뜻이기도 하다. $$H$$가 커지면 장벽이 낮아지다가 $$2H = \lambda$$에서 0이 된다. 그 뒤로는 우물이 가운데 하나뿐이다. 전자는 두 금속에 고르게 퍼지고, 두 금속은 구별되지 않으며, 띠의 에너지는 가운데에서의 간격 $$2H$$다.

Robin과 Day[[13]](#ref-13)의 분류가 이 모형의 세 구간에 해당한다 <span class="ref-unverified">(원문 미확인)</span>.

| 분류 | 조건 | 아래 곡면 | 전자 | IVCT 띠 |
|---|---|---|---|---|
| I | $$H \approx 0$$ | 우물 둘, 섞임 없음 | 한쪽 금속에 고정 | 없음 |
| II | $$0 < 2H < \lambda$$ | 우물 둘, 장벽 $$(\lambda - 2H)^2/4\lambda$$ | 한쪽에 머물며 열로 오감 | $$h\nu = \lambda$$, 넓다 |
| III | $$2H \ge \lambda$$ | 우물 하나 | 두 금속에 고르게 퍼짐 | $$h\nu = 2H$$, 좁다 |

둘을 실험으로 어떻게 가르는가? 띠의 폭이 단서다. II에서 계는 우물 바닥 둘레에서 열적으로 흔들린다. 우물은 $$E \approx \lambda x^2$$이므로 $$x$$의 분포는 분산 $$k_BT/2\lambda$$인 Gauss 분포이고(2.A.6), 그 자리에서 두 곡면의 간격은 $$x$$에 대해 기울기 $$2\lambda$$로 변한다. 그래서 흡수 에너지의 분산은 $$(2\lambda)^2\times k_BT/2\lambda = 2\lambda k_BT$$다. Gauss 분포의 반치폭은 표준 편차의 $$\sqrt{8\ln2}$$배이고 $$\lambda = \tilde\nu_{\max}$$이므로 다음과 같다. Hush[[14]](#ref-14)의 관계식이다 <span class="ref-unverified">(원문 미확인. 유도는 이 노트의 것이다)</span>.

$$\displaystyle \Delta\tilde\nu_{1/2} = \sqrt{16\ln2\;k_BT\;\tilde\nu_{\max}} \tag{6}$$

298 K에서 $$16\ln2\,k_BT = 2297$$ cm⁻¹다. Creutz-Taube 이온이 II에 속한다면 6369 cm⁻¹의 띠는 폭이 $$\sqrt{2297\times6369} = 3825$$ cm⁻¹여야 한다. 측정된 띠는 이보다 훨씬 좁고 모양도 대칭이 아니라고 보고되어 있다 <span class="ref-unverified">(폭의 측정값은 확인하지 못했다)</span>. 이 이온은 지금 III으로 분류된다[[15]](#ref-15) <span class="ref-unverified">(원문 미확인)</span>. 여분의 전자는 두 루테늄에 반씩 있고, 산화수는 둘 다 +2.5로 적는 것이 맞다.

<figure>
<div class="nv-player" data-nv="ct-ivct" aria-label="Animation: two energy curves against a nuclear coordinate running from the electron on metal A at zero to the electron on metal B at one; dashed parabolas show the two states without coupling, crossing at one half; as the coupling H grows from zero the solid lower and upper curves separate at the crossing, the barrier between the two wells of the lower curve shrinks, and a vertical arrow at the well minimum keeps the length lambda; when H reaches half of lambda the two wells merge into one at the centre and the arrow becomes 2H, growing with H"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 대칭인 혼합 원자가 쌍의 두 상태 모형. 점선은 결합이 없을 때의 두 포물선(식 (2)), 실선은 식 (3)의 두 곡면이다. 화살표는 우물 바닥에서의 수직 전이다. \(2H < \lambda\)에서는 길이가 \(\lambda\)로 일정하고, \(2H \ge \lambda\)에서는 \(2H\)다.</figcaption>
</figure>

### H. 띠의 구별

스펙트럼에서 띠 하나를 만났을 때 d-d 띠인지 전하 이동 띠인지를 무엇으로 가르는가? 지금까지의 내용이 기준 셋을 준다.

| 기준 | d-d 띠 | 전하 이동 띠 |
|---|---|---|
| 세기 $$\varepsilon$$ (L mol⁻¹ cm⁻¹) | 200 이하 (정사면체는 수백) | 10³ ~ 10⁴ |
| 용매를 바꾸면 | 거의 그대로다 | 위치가 움직인다 |
| 위치를 정하는 것 | $$\Delta_o$$와 $$B$$ | 금속과 리간드의 산화 환원 전위 |
| 금속의 산화수를 올리면 | $$\Delta_o$$가 커져 높은 에너지로 | LMCT는 낮은 에너지로, MLCT는 높은 에너지로 |

용매 의존성은 따로 설명이 필요하다. 전하 이동 전이에서는 분자 안의 전하 분포가 크게 바뀐다. 바닥 상태에 맞춰 배열된 용매는 들뜬 상태에는 맞지 않으므로, 용매의 극성에 따라 두 상태의 에너지 차가 달라진다. 띠의 위치가 용매에 따라 움직이는 현상을 용매 변색(solvatochromism)이라 한다. d-d 전이는 전자가 금속 안에 머물러 전하 분포가 거의 바뀌지 않으므로 이 효과가 작다. 용매를 바꿔 보는 것이 두 종류를 가르는 실험 방법이 된다[[1]](#ref-1).

마지막 줄은 이 노트 전체의 요약이기도 하다. 금속의 산화수를 올리면 금속은 환원되기 쉬워지고 산화되기 어려워진다. 금속이 전자를 받는 LMCT는 쉬워지고 금속이 전자를 내놓는 MLCT는 어려워진다.

## 4. 시험 및 검사

### A. 식과 수치의 확인

아래 항목은 Lean 4(Mathlib)로 확인했다. 파일은 2.C에 있다.

| 항목 | 내용 | 결과 |
|---|---|---|
| 쌍극자의 상한 | $$9.6 < 2\times4.803 < 9.61$$ | 증명 |
| [IrBr₆]²⁻의 두 띠 | $$20\,370 < 10^7/270 - 10^7/600 < 20\,371$$ | 증명 |
| 식 (1)의 차 | $$30\,000\times0.2 = 6000$$, $$30\,000\times0.3 = 9000$$ | 증명 |
| 525 nm | $$19\,047 < 10^7/525 < 19\,048$$, 계산과의 차 $$(22\,647 - 19\,048)/8065.544$$가 0.44와 0.45 사이 | 증명 |
| [Ru(bpy)₃]²⁺ | $$1239.84/452$$가 2.74와 2.75 사이, $$1239.84/620$$이 1.99와 2.01 사이, 전위차 2.62, 차가 0.12와 0.13 사이 | 증명 |
| 680 nm, 1570 nm | $$14\,705 < 10^7/680 < 14\,706$$, $$6369 < 10^7/1570 < 6370$$ | 증명 |
| 식 (2) | $$E_b(0) - E_a(0) = \lambda$$, 두 포물선은 $$x = \tfrac12$$에서 높이 $$\lambda/4$$로 만난다 | 증명 |
| 식 (3) | $$\lambda x^2 - \lambda(x - 1)^2 = \lambda(2x - 1)$$ | 증명 |
| 우물 바닥의 간격 | $$x(1 - x) = H^2/\lambda^2$$이면 $$\lambda^2(2x - 1)^2 + 4H^2 = \lambda^2$$ | 증명 |
| 우물 바닥의 높이 | 같은 조건에서 $$\tfrac12(E_a + E_b) - \tfrac12\lambda = -H^2/\lambda$$ | 증명 |
| 가운데의 간격 | $$x = \tfrac12$$에서 $$\sqrt{4H^2} = 2H$$ ($$H \ge 0$$) | 증명 |
| 식 (5) | $$(\lambda/4 - H) + H^2/\lambda = (\lambda - 2H)^2/4\lambda$$, $$2H = \lambda$$에서 0, $$H = 0$$에서 $$\lambda/4$$ | 증명 |
| 식 (6) | $$(2\lambda)^2\times k_BT/2\lambda = 2\lambda k_BT$$, $$8\ln2\times2\lambda k_BT = 16\ln2\,\lambda k_BT$$ | 증명 |
| 식 (6)의 상수 | $$2296 < 16\ln2\times207.12 < 2298$$ | 증명 |
| Creutz-Taube 이온의 폭 | $$3824^2 < 2297\times6369 < 3826^2$$ | 증명 |

우물 바닥의 위치가 $$x(1 - x) = H^2/\lambda^2$$을 만족한다는 것(식 (3)을 미분해 0으로 놓은 결과)은 Lean으로 확인하지 않았다. $$H/\lambda = 0.1, 0.3, 0.45$$에서 식 (3)의 아래 곡면을 간격 $$10^{-5}$$의 격자에서 계산해, 가장 낮은 점이 식 (4)의 0.0101, 0.1, 0.2821이고 그 높이가 $$-H^2/\lambda$$임을 수치로 확인했다.

### B. 계산의 점검

| 항목 | VO₄³⁻ | CrO₄²⁻ | MnO₄⁻ |
|---|---|---|---|
| 전체 에너지 ($$E_h$$) | −1244.800 215 | −1345.548 180 | −1452.092 196 |
| 채워진 궤도 수 | 29 | 29 | 29 |
| 가장 높은 찬 궤도 | $$t_1$$, +9.64 eV | $$t_1$$, +3.62 eV | $$t_1$$, −2.90 eV |
| $$t_1 \to e^*$$ 상태의 성분 | 93 % | 91 % | 88 % |

1. 세 이온의 전자 수는 58로 같다. 가장 높은 찬 궤도는 모두 삼중 축퇴이고 금속 d의 몫이 0이다. $$t_1$$이라는 이름은 축퇴도와 이 성분으로 붙였다.
2. 표의 허용 상태는 모두 에너지가 같은 세 상태로 나왔다. $$T_2$$ 대칭의 상태만 쌍극자 허용이라는 정사면체의 선택 규칙과 맞는다. 진동자 세기는 세 성분의 합이다.
3. 축퇴된 궤도는 에너지 차 $$2\times10^{-4}\,E_h$$ 안에서 한 묶음으로 보았다.
4. 음이온의 궤도 에너지는 전하가 클수록 통째로 위로 옮겨 간다. 3.E의 표에서 이온끼리 비교한 것은 궤도 에너지의 차와 들뜸 에너지뿐이다.
5. TD-B3LYP가 MnO₄⁻의 첫 띠를 0.45 eV 높게 준다. 이 이온의 들뜬 상태는 계산하기 어려운 것으로 알려져 있다. 범함수와 기저를 바꿔 가며 비교하지는 않았다.
6. Mulliken 몫은 기저에 따라 달라지고 음수가 나올 수 있다(NOTE 36-10-02의 3.G). 몇 %의 차이까지 믿을 값이 아니다.

### C. 한계

1. 띠의 위치, $$\varepsilon$$, 전위 가운데 문헌에서 직접 확인하지 못한 값은 본문과 6.A에 표시했다.
2. 세 이온의 금속-산소 거리는 기억에 따른 값이고 구조 최적화를 하지 않았다. 용매와 짝이온이 없다.
3. 식 (1)은 경향을 적는 경험식이다. $$\chi_{\text{opt}}$$의 값은 원문과 대조하지 않았다.
4. 두 상태 모형은 좌표 하나, 대칭 쌍, 고전 극한에 대한 것이다. II와 III의 경계 근처에서 띠의 모양은 이 모형의 Gauss 꼴에서 벗어난다.
5. [Ru(bpy)₃]²⁺의 전위는 아세토나이트릴에서의 값이고 흡수 띠는 수용액에서의 값이다. 0.12 eV의 차는 그 정도의 불확실성을 안고 있다.

## 5. 종료

### A. 결과 정리

1. $$d^0$$와 $$d^{10}$$ 이온의 색, 그리고 $$\varepsilon$$이 수천을 넘는 띠는 d-d 전이가 아니라 전하 이동 전이에서 나온다.
2. LMCT는 리간드의 찬 궤도에서 금속으로, MLCT는 금속에서 리간드의 빈 π* 궤도로, IVCT는 산화수가 다른 금속 사이로 전자가 가는 전이다.
3. 이 전이들은 g ↔ u이고 스핀이 바뀌지 않아 완전히 허용된다.
4. LMCT는 금속의 산화수가 높고 리간드가 산화되기 쉬울수록 낮은 에너지에 있다. 계산한 $$t_1 \to e^*$$ 띠는 VO₄³⁻ 38 270, CrO₄²⁻ 30 510, MnO₄⁻ 22 650 cm⁻¹다.
5. MLCT는 금속이 산화되기 쉽고 리간드의 π*가 낮을수록 낮은 에너지에 있다. [Ru(bpy)₃]²⁺의 띠 2.74 eV는 전위차 2.62 V와 0.12 eV 안에서 맞는다.
6. 대칭 혼합 원자가 쌍에서 $$2H < \lambda$$이면 띠의 에너지는 $$\lambda$$, 장벽은 $$(\lambda - 2H)^2/4\lambda$$이고, $$2H \ge \lambda$$이면 전자가 퍼지고 띠의 에너지는 $$2H$$다.
7. 전하 이동 띠는 세기, 용매 의존성, 산화 환원 성질과의 상관으로 d-d 띠와 구별한다.

### B. 후속 작업

1. Marcus 이론. 식 (5)의 장벽에서 전자 이동 속도 상수와 역전 영역을 얻는다.
2. MLCT 들뜬 상태의 광화학. 광산화 환원 촉매와 염료 감응 태양 전지.
3. 용매를 넣은 계산(연속체 모형)으로 VO₄³⁻의 궤도 에너지가 음수로 내려오는지 확인.
4. 4d, 5d 사산화 음이온(TcO₄⁻, ReO₄⁻)의 같은 계산. 상대론적 효과(NOTE 31-15-01)가 들어간다.
5. 비대칭 혼합 원자가 쌍. 두 우물의 높이가 다르면 띠의 에너지는 $$\lambda + \Delta G^0$$가 된다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Haas | Haas, K. "11.3.7: Charge-Transfer Spectra", *Inorganic Chemistry (LibreTexts)*, CC BY (본문은 K. Landskron의 글로 적혀 있다). $$d^0$$, $$d^{10}$$ 화합물의 색, LMCT와 MLCT의 조건, [Cu(phen)₂]⁺의 458 nm, 용매 변색으로 d-d 띠와 구별하는 방법. 2026-12-23에 읽었다 |
| <span id="ref-2">[2]</span> | Wikipedia | "Charge-transfer band", *Wikipedia*. LMCT, MLCT, IVCT의 정의, $$\varepsilon$$ 약 50 000 대 20 ~ 200, [IrBr₆]²⁻의 600 nm와 270 nm, [IrBr₆]³⁻의 250 nm, 과레늄산·텅스텐산·몰리브데넘산 이온이 무색인 이유, [Ru(bpy)₃]²⁺의 들뜬 상태. 2026-12-23에 읽었다 <span class="ref-unverified">(1차 문헌 미확인)</span> |
| <span id="ref-3">[3]</span> | Jørgensen | Jørgensen, C. K. (1970). Electron Transfer Spectra. *Prog. Inorg. Chem.* 12, 101–158. doi:10.1002/9780470166130.ch2. 서지는 Crossref에서 확인 <span class="ref-unverified">(권 번호와 본문은 미확인. 식 (1)과 $$\chi_{\text{opt}}$$ 값은 기억에 따른 것이다)</span> |
| <span id="ref-4">[4]</span> | Lever | Lever, A. B. P. (1974). Charge transfer spectra of transition metal complexes. *J. Chem. Educ.* 51(9), 612. doi:10.1021/ed051p612. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Holt & Ballhausen | Holt, S. L. & Ballhausen, C. J. (1967). Low temperature absorption spectra of KMnO₄ in KClO₄. *Theor. Chim. Acta* 7(4), 313–320. doi:10.1007/bf00537508. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | McBeath 외 | McBeath, S. T., Wilkinson, D. P. & Graham, N. J. D. (2020). Analytical quantification of aqueous permanganate: Direct and indirect spectrophotometric determination for water treatment processes. *Chemosphere* 251, 126626. doi:10.1016/j.chemosphere.2020.126626. 서지는 Crossref에서 확인. 525 nm에서 $$\varepsilon = 3340$$ L mol⁻¹ cm⁻¹ <span class="ref-unverified">(값은 검색 결과의 요약으로만 보았다. 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Kalyanasundaram | Kalyanasundaram, K. (1982). Photophysics, photochemistry and solar energy conversion with tris(bipyridyl)ruthenium(II) and its analogues. *Coord. Chem. Rev.* 46, 159–244. doi:10.1016/0010-8545(82)85003-0. 서지는 Crossref에서 확인 <span class="ref-unverified">(452 nm와 14 600은 [9]가 이 문헌을 인용한 것을 읽었다. 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | Juris 외 | Juris, A., Balzani, V., Barigelletti, F., Campagna, S., Belser, P. & von Zelewsky, A. (1988). Ru(II) polypyridine complexes: photophysics, photochemistry, electrochemistry, and chemiluminescence. *Coord. Chem. Rev.* 84, 85–277. doi:10.1016/0010-8545(88)80032-8. 서지는 Crossref에서 확인 <span class="ref-unverified">(+1.29 V와 −1.33 V는 기억에 따른 값이고 원문과 대조하지 않았다)</span> |
| <span id="ref-9">[9]</span> | Wikipedia | "Tris(bipyridine)ruthenium(II) chloride", *Wikipedia*. 흡수 452 nm(MLCT), 285 nm(π → π*), 350 nm 부근(d-d), 방출 620 nm, 수명 650 ns(물)와 890 ns(아세토나이트릴). 2026-12-23에 읽었다 |
| <span id="ref-10">[10]</span> | Robin | Robin, M. B. (1962). The Color and Electronic Configurations of Prussian Blue. *Inorg. Chem.* 1(2), 337–342. doi:10.1021/ic50002a028. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 680 nm는 Wikipedia "Prussian blue"에서 읽었다)</span> |
| <span id="ref-11">[11]</span> | Creutz & Taube | Creutz, C. & Taube, H. (1969). Direct approach to measuring the Franck-Condon barrier to electron transfer between metal ions. *J. Am. Chem. Soc.* 91(14), 3988–3989. doi:10.1021/ja01042a072. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-12">[12]</span> | Creutz & Taube | Creutz, C. & Taube, H. (1973). Binuclear complexes of ruthenium ammines. *J. Am. Chem. Soc.* 95(4), 1086–1094. doi:10.1021/ja00785a016. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-13">[13]</span> | Robin & Day | Robin, M. B. & Day, P. (1967). Mixed Valence Chemistry: A Survey and Classification. *Adv. Inorg. Chem. Radiochem.* 10, 247–422. doi:10.1016/s0065-2792(08)60179-x. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-14">[14]</span> | Hush | Hush, N. S. (1967). Intervalence-Transfer Absorption. Part 2. Theoretical Considerations and Spectroscopic Data. *Prog. Inorg. Chem.* 8, 391–444. doi:10.1002/9780470166093.ch7. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-15">[15]</span> | Brunschwig 외 | Brunschwig, B. S., Creutz, C. & Sutin, N. (2002). Optical transitions of symmetrical mixed-valence systems in the Class II–III transition regime. *Chem. Soc. Rev.* 31(3), 168–184. doi:10.1039/b008034i. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-16">[16]</span> | Wikipedia | "Creutz–Taube complex"와 "Intervalence charge transfer", *Wikipedia*. 이온의 화학식, 1570 nm의 띠, 세 분류의 뜻. 2026-12-23에 읽었다 |
| <span id="ref-17">[17]</span> | Wikipedia | "Adiabatic electron transfer", *Wikipedia*. $$\Delta G^0 = 0$$일 때 활성화 에너지 $$\lambda/4$$, 전자가 퍼지는 조건 $$2H/\lambda \ge 1$$. 2026-12-23에 읽었다 |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 36-20-01 | [d-d 전이]({{ '/notes/d-d-transitions/' | relative_url }}). 선택 규칙, 종류별 몰 흡광 계수(그림 3), $$\Delta_o$$와 $$B$$로 정해지는 d-d 띠 |
| NOTE 36-10-02 | [리간드장 이론]({{ '/notes/ligand-field-theory/' | relative_url }}). 착물의 분자 궤도 도표, π 주개와 π 받개, 두 준위의 섞임(3.B) |
| NOTE 36-10-01 | [결정장 이론]({{ '/notes/crystal-field-theory/' | relative_url }}). $$\Delta_o$$와 분광화학 계열 |
| NOTE 13-20-01 | [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }}). 2×2 대칭 행렬의 고유값 |
| NOTE 31-15-01 | [상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}). 5d 금속의 궤도 에너지. 무거운 사산화 음이온의 띠가 자외선에 있는 것과 이어진다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cft.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-ct.js' | relative_url }}"></script>
