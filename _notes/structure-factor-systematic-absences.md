---
note: "44-10-03"
subject: Chemistry
order: 19
date: 2026-11-30
title: "구조 인자와 소멸 규칙"
tags: [Chemistry, Crystallography, X-ray Diffraction, Structure Factor, JavaScript, Simulation]
description: "단위 세포 안 원자들의 산란파를 위상을 붙여 더한 것이 구조 인자 F이고, 반사 세기는 |F|²에 비례한다. BCC는 h+k+l이 홀수인 반사가, FCC는 지수가 홀짝 섞인 반사가 정확히 0이 된다. NaCl의 (111)은 4(f_Na − f_Cl)로 약하게 남고, 전자 수가 같은 K⁺와 Cl⁻로 된 KCl에서는 거의 사라진다. 계산 세기를 NBS 실측 분말 패턴과 비교한다."
prerequisites: [bragg-law, reciprocal-lattice-ewald-sphere]
related: [rutherford-scattering-nuclear-vs-plum-pudding]
---

NOTE 44-10-03 · 구조 인자와 소멸 규칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 Bragg 조건을 만족하는 반사 가운데 어떤 반사가 실제로 보이고 얼마나 센지를 단위 세포 안의 원자 배치로 계산한다.

$$F_{hkl} = \sum_j f_j \exp\!\left[2\pi i\,(hx_j + ky_j + lz_j)\right]$$

$$I_{hkl} \propto \lvert F_{hkl}\rvert^2$$

2. 체심 입방(BCC)과 면심 입방(FCC)의 소멸 규칙을 구조 인자에서 유도한다.
3. 같은 암염 구조인 NaCl과 KCl의 분말 패턴이 왜 다른지를 이온의 원자 산란 인자로 설명하고, 실측 패턴과 비교한다.

### B. 적용 범위

1. 운동학적 근사(한 번만 산란)를 쓴다. 다중 산란과 소광(extinction)은 다루지 않는다.
2. 원자 산란 인자는 Waasmaier–Kirfel(1995) [[4]](#ref-4)의 자유 이온 근사식을 쓰고, 이상 분산 보정($$f', f''$$)은 넣지 않는다.
3. 열진동은 두 이온에 같은 등방성 $$B$$ 하나로 넣는다. KCl은 문헌의 실측값 2.15 Å²(298 K)를 쓴다. NaCl은 문헌값을 확인하지 못해 실측 세기에 맞춘 값을 쓴다(4.B).

### C. 결과 요약

1. BCC: $$F = f\,[1 + (-1)^{h+k+l}]$$. $$h+k+l$$이 홀수면 $$F = 0$$이다.
2. FCC: 지수가 모두 짝수이거나 모두 홀수면 $$F = 4f$$, 섞여 있으면 $$F = 0$$이다.
3. NaCl의 (111)은 $$\lvert F\rvert = 4\lvert f_{\mathrm{Na^+}} - f_{\mathrm{Cl^-}}\rvert = 18.5$$로 약하게 남는다. KCl의 (111)은 5.8로, (200)의 113.7에 비해 거의 0이다. 실측 KCl 패턴에도 (111) 선이 없다.
4. 열진동을 넣은 계산 세기는 NBS 실측값과 (200) = 100 기준으로 KCl은 6 이내, NaCl은 5 이내에서 맞는다(4.B).

## 2. 준비 정보

### A. 필요한 개념

1. Bragg 법칙(NOTE 44-10-01)과 역격자, Laue 조건(NOTE 44-10-02).
2. 복소수 지수 $$e^{i\phi} = \cos\phi + i\sin\phi$$와 복소평면의 벡터 합(페이저).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 구조 인자와 분말 패턴을 페이지를 열 때 계산해 SVG로 그린다 |
| Python 3, xraydb 4.6.2 | Waasmaier–Kirfel 계수를 읽고, 그림과 별도로 같은 세기를 계산해 확인했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-xrd.js`]({{ '/assets/js/notesviz-xrd.js' | relative_url }}) | `structure-factor-phasors`, `nacl-kcl-patterns` 장면이 이 노트의 계산이다. 이온 3종의 계수와 NBS 실측 세기가 파일 앞부분에 있다. |

## 3. 절차

### A. 구조 인자

1. 단위 세포의 원자 $$j$$가 분율 좌표 $$(x_j, y_j, z_j)$$에 있다고 둔다.
2. 원점의 원자와 비교한 원자 $$j$$의 산란파 위상차는 $$(\mathbf k - \mathbf k_0)\cdot\mathbf r_j = \mathbf G_{hkl}\cdot\mathbf r_j$$에 $$2\pi$$를 곱한 값이다. 역격자의 정의($$\mathbf a^*\cdot\mathbf a = 1$$ 등)를 쓰면 다음과 같다.

$$\phi_j = 2\pi\,(hx_j + ky_j + lz_j)$$

3. 원자 하나의 산란 진폭은 원자 산란 인자 $$f_j$$다. 전자 수에 가까운 값에서 시작해 $$\sin\theta/\lambda$$가 커질수록 줄어든다. 전자구름이 퍼져 있어 큰 각도에서는 전자들의 산란파끼리 어긋나기 때문이다.
4. 단위 세포 전체의 진폭은 원자들의 페이저 합, 곧 1.A의 $$F_{hkl}$$이다. 세기는 $$\lvert F\rvert^2$$에 비례한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
X선은 원자의 전자에 산란되므로 $$f$$는 전자 수에 비례한다. 수소처럼 전자가 적은 원자는 X선으로 잘 보이지 않는다. 같은 산란이지만 Rutherford 실험의 알파 입자는 핵의 전하에 산란된다(NOTE 31-10-01).
</div>

### B. 부호 세기로 본 소멸 규칙

<figure>
<div class="nv-player" data-nv="structure-factor-phasors" aria-label="Animation: for body-centred cubic, face-centred cubic and NaCl unit cells, the atoms of the cell are sorted by phase for three reflections; phase 0 adds +f and phase π adds −f, the two columns are summed to the structure factor F, and a bar chart of |F|² for the reflections 100 to 220 builds up below"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 왼쪽 위: 단위 세포. 진한 원자가 세포에 속하는 원자다. 오른쪽 위: 원자마다 위상 \(2\pi(hx+ky+lz)\)가 0이면 \(+f\) 칸, π이면 \(-f\) 칸에 놓고, 두 칸을 더한 값이 \(F\)다. 이 세 격자에서는 위상이 0과 π뿐이라 덧셈이 부호 세기가 된다. 아래: 계산한 반사의 \(\lvert F\rvert^2\). ×는 \(F\)가 정확히 0인 반사다. BCC와 FCC는 \(f = 1\), NaCl은 이온마다 그 반사의 \(\sin\theta/\lambda\)에서 계산한 \(f\)를 쓴다.</figcaption>
</figure>

1. BCC: 원자가 $$(0,0,0)$$과 $$(\tfrac12,\tfrac12,\tfrac12)$$에 있다.

$$F = f\left[1 + e^{\pi i(h+k+l)}\right]$$

   $$e^{\pi i n} = (-1)^n$$이므로 $$F = f\,[1 + (-1)^{h+k+l}]$$이다.

2. $$h+k+l$$이 짝수면 $$F = 2f$$, 홀수면 두 원자가 $$+f$$와 $$-f$$로 갈려 $$F = 0$$이다. 그림 1의 (100), (111), (210)이 0이다.
3. FCC: 원자가 $$(0,0,0)$$, $$(\tfrac12,\tfrac12,0)$$, $$(\tfrac12,0,\tfrac12)$$, $$(0,\tfrac12,\tfrac12)$$에 있다.

$$\frac{F}{f} = 1 + (-1)^{h+k} + (-1)^{h+l} + (-1)^{k+l}$$

4. 지수가 모두 짝수이거나 모두 홀수면 괄호 안이 4다. 섞여 있으면 두 항은 $$+1$$, 두 항은 $$-1$$이라 0이다. 그림 1에서 (111), (200), (220)만 남는다.
5. 이렇게 격자 중심화(I, F 등)나 대칭 요소 때문에 특정 지수의 반사가 언제나 0이 되는 것을 계통적 소멸(systematic absence)이라 한다. 관측된 반사의 지수 패턴으로 격자 형태를 판별하는 근거다.

### C. NaCl과 KCl

1. 암염 구조는 양이온이 FCC 자리에, 음이온이 그 자리를 $$(\tfrac12, 0, 0)$$만큼 옮긴 자리에 있다. 음이온 위치의 위상 인자는 $$e^{\pi i h}$$다(FCC 반사에서는 $$h, k, l$$ 홀짝이 같아 어느 지수로 써도 같다).

$$F = \begin{cases} 4(f_+ + f_-), & h,k,l \text{ 모두 짝수} \\ 4(f_+ - f_-), & h,k,l \text{ 모두 홀수} \\ 0, & \text{섞임} \end{cases}$$

2. NaCl에서 Na⁺는 전자 10개, Cl⁻는 18개다. (111)에서 $$\sin\theta/\lambda = 0.154$$ Å⁻¹일 때 $$f_{\mathrm{Na^+}} = 8.98$$, $$f_{\mathrm{Cl^-}} = 13.61$$이라 $$\lvert F_{111}\rvert = 18.5$$로 작지만 0은 아니다.
3. KCl에서 K⁺와 Cl⁻는 둘 다 전자 18개다. (111)에서 $$f_{\mathrm{K^+}} = 15.66$$, $$f_{\mathrm{Cl^-}} = 14.22$$라 $$\lvert F_{111}\rvert = 5.8$$이고, (200)의 113.7과 비교하면 $$\lvert F\rvert^2$$ 비가 0.3 %도 안 된다.
4. 그래서 KCl의 분말 패턴은 홀수 반사가 사라진 채 짝수 반사만 남아, 격자 상수가 $$a/2$$인 단순 입방처럼 보인다.

<figure>
<div class="nv-player" data-nv="nacl-kcl-patterns" aria-label="Animation: atomic form factors of Na+, Cl− and K+ against sin(theta)/lambda with a moving cursor; below, computed powder patterns of NaCl and KCl fill in as the cursor passes each reflection, with the observed NBS intensities as open circles; the KCl 111 reflection is almost zero"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 위: Na⁺, Cl⁻, K⁺의 원자 산란 인자(점선이 K⁺). 세로선이 지나가는 반사부터 아래 패턴에 막대가 생긴다. 아래 두 그래프: Cu Kα1에서 계산한 NaCl, KCl 분말 패턴(막대)과 NBS 실측 세기(빨간 원). 같은 2θ에 겹친 (511)·(333)은 막대가 겹쳐 그려진다.</figcaption>
</figure>

### D. 분말 세기

1. 분말 패턴의 상대 세기는 다음으로 계산한다. $$m$$은 다중도(같은 $$d$$를 갖는 면의 수, 예: {200}은 6, {111}은 8), LP는 Lorentz-편광 인자다. 유래는 NOTE 44-20-01에서 다룬다.

$$I_{hkl} \propto m\,\lvert F_{hkl}\rvert^2\,\mathrm{LP}(\theta)\,e^{-2B s^2}$$

$$\mathrm{LP}(\theta) = \frac{1 + \cos^2 2\theta}{\sin^2\theta\cos\theta}, \qquad s = \frac{\sin\theta}{\lambda}$$

2. 마지막 항은 열진동으로 원자가 평균 위치에서 흔들려 큰 각도의 반사가 약해지는 것(Debye–Waller 인자)이다.

## 4. 시험 및 검사

### A. 소멸 규칙 (그림 1)

1. BCC에서 (100), (111), (210)의 $$\lvert F\rvert$$가 0인지 확인한다.
2. FCC에서 (111), (200), (220)만 $$\lvert F\rvert = 4$$이고 나머지는 0인지 확인한다.
3. NaCl에서 (111)이 18.5, (200)이 85.7, 섞인 지수가 0인지 확인한다.

### B. 실측 패턴과 비교 (그림 2)

1. $$B = 0$$으로 계산하면 고각 반사가 실측보다 크게 나온다. 예: NaCl (420)은 계산 24.6, 실측 11.
2. KCl에는 단결정 X선 측정으로 구한 $$B_{\mathrm K} = B_{\mathrm{Cl}} = 2.15 \pm 0.07$$ Å²(298 K, Jayalakshmi & Viswamitra 1970) [[7]](#ref-7)를 넣는다.
3. NaCl에는 문헌값을 확인하지 못했다. 대신 두 이온에 같은 $$B$$ 하나를 넣고, 실측 세기와의 로그 차이 제곱합이 가장 작은 값을 0.1 Å² 간격으로 찾는다. 2.2 Å²다.

| NaCl hkl | 111 | 200 | 220 | 311 | 222 | 400 | 331 | 420 | 422 |
|---|---|---|---|---|---|---|---|---|---|
| 계산, $$B = 0$$ | 8.5 | 100 | 65.2 | 1.9 | 21.0 | 9.2 | 1.0 | 24.6 | 18.3 |
| 계산, $$B = 2.2$$ Å² (맞춘 값) | 8.8 | 100 | 56.8 | 1.5 | 15.9 | 6.1 | 0.6 | 14.1 | 9.1 |
| NBS 실측 | 13 | 100 | 55 | 2 | 15 | 6 | 1 | 11 | 7 |

| KCl hkl | 111 | 200 | 220 | 311 | 222 | 400 | 420 | 422 |
|---|---|---|---|---|---|---|---|---|
| 계산, $$B = 0$$ | 0.5 | 100 | 66.9 | 0.4 | 21.8 | 9.6 | 25.6 | 18.6 |
| 계산, $$B = 2.15$$ Å² (문헌) | 0.5 | 100 | 60.0 | 0.3 | 17.6 | 7.0 | 16.6 | 10.8 |
| NBS 실측 | 없음 | 100 | 59 | 없음 | 23 | 8 | 20 | 13 |

4. KCl 실측 표에는 (111)과 (311)이 없다. 계산 세기 0.5와 0.3은 실측 장비로 잡기 어려운 수준이라 맞는다.
5. KCl은 문헌 $$B$$로 계산했을 때 (222)가 계산 17.6, 실측 23으로 차이가 가장 크다. NaCl은 (111)이 계산 8.8, 실측 13으로 가장 크다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
NaCl의 $$B$$ 2.2 Å²는 이 비교를 위해 맞춘 값이며 문헌값이 아니다. NaCl 실온 열진동 매개변수를 측정한 논문(예: Merisalo & Paakkari 1967)은 원문을 열람하지 못해 값을 확인하지 못했다. KCl의 2.15 Å²는 Jayalakshmi & Viswamitra (1970) [[7]](#ref-7)의 초록에 실린 값이며, 같은 저자들의 앞선 보고(*Phys. Lett. A* 31, 70–71)는 2.38 ± 0.07 Å²로 보정 방식에 따라 값이 다르다. 4.B.5의 차이 원인(우선 배향, 소광, 1953년 측정의 세기 정밀도 등)은 확인하지 않았다.
</div>

### C. 실제와 다른 점

1. 이상 분산 보정($$f'$$, $$f''$$)을 넣지 않았다. Cu Kα 에너지에서 Cl, K의 $$f'$$는 전자 수에 비해 작지만 0은 아니다.
2. 실측 세기는 시료의 결정 크기, 우선 배향, 흡수의 영향을 받는다. 계산은 이를 넣지 않았다.

## 5. 종료

### A. 결과 정리

1. 반사 세기는 단위 세포 안 원자들의 산란파를 위상과 함께 더한 $$\lvert F\rvert^2$$에 비례한다.
2. BCC는 $$h+k+l$$ 홀수, FCC는 홀짝이 섞인 반사가 계통적으로 사라진다.
3. 암염 구조의 홀수 반사는 두 이온의 산란 인자 차이에 비례하므로, 전자 수가 같은 K⁺와 Cl⁻의 KCl에서는 거의 보이지 않는다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 원자 산란 인자 | $$f(s) = c + \sum_{i=1}^{5} a_i e^{-b_i s^2}$$, $$s = \sin\theta/\lambda$$. Na⁺, Cl⁻, K⁺ 계수는 Waasmaier & Kirfel (1995) |
| <span id="ref-2">[2]</span> | NaCl, KCl 격자 상수 | 5.6402 Å (26 °C), 6.2931 Å (25 °C). NBS Circular 539 |
| <span id="ref-3">[3]</span> | Cullity & Stock | Cullity, B. D. & Stock, S. R. *Elements of X-Ray Diffraction*, 3rd ed. (Prentice Hall, 2001), 4장 Diffraction II: Intensities. |
| <span id="ref-4">[4]</span> | Waasmaier & Kirfel | Waasmaier, D. & Kirfel, A. (1995). New analytical scattering-factor functions for free atoms and ions. *Acta Cryst.* A51, 416–431. doi:10.1107/S0108767394013292 |
| <span id="ref-5">[5]</span> | Swanson & Fuyat | Swanson, H. E. & Fuyat, R. K. (1953). *Standard X-ray Diffraction Powder Patterns*, NBS Circular 539, Vol. II, pp. 41–43 (Sodium chloride). |
| <span id="ref-6">[6]</span> | Swanson & Tatge | Swanson, H. E. & Tatge, E. (1953). *Standard X-ray Diffraction Powder Patterns*, NBS Circular 539, Vol. I, p. 65 (Potassium chloride). |
| <span id="ref-7">[7]</span> | Jayalakshmi & Viswamitra | Jayalakshmi, K. & Viswamitra, M. A. (1970). Debye-Waller factors of potassium chloride. *Phys. Lett. A* 32, 83–84. doi:10.1016/0375-9601(70)90100-3 (초록의 값 사용) |
| <span id="ref-8">[8]</span> | Newville | Newville, M. *xraydb* 4.6.2 (Python 패키지). Waasmaier–Kirfel 계수를 읽는 데 사용. |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-10-02 | [역격자와 Ewald 구]({{ '/notes/reciprocal-lattice-ewald-sphere/' | relative_url }}). $$\mathbf G_{hkl}$$, $$\lvert\mathbf G\rvert = 1/d = 2\sin\theta/\lambda$$ |
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). 알파 입자는 핵에, X선은 전자에 산란된다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-xrd.js' | relative_url }}"></script>
