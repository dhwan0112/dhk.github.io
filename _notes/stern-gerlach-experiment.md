---
note: "46-08-01"
subject: Physics
order: 64
date: 2026-12-19
title: "Stern-Gerlach 실험"
tags: [Physics, Quantum Mechanics, Stern-Gerlach, Spin, Magnetic Moment, Space Quantization, Atomic Beam, JavaScript, Simulation]
description: "은 원자 빔을 불균일한 자기장에 통과시키면 자기 모멘트의 자기장 방향 성분에 비례하는 힘을 받아 휜다. 고전적으로는 모멘트의 방향이 고르게 퍼져 있어 판 위에 가운데가 가장 진한 띠가 생겨야 하지만, 1922년 Gerlach와 Stern이 본 것은 가운데가 빈 두 갈래였다. 1922년 장치의 치수로 휨을 계산해 관측된 갈라짐과 비교하고, 판 위의 무늬, 갈래 수와 각운동량의 관계, 분석기를 이어 놓거나 기울였을 때의 확률을 시뮬레이션으로 확인한다."
prerequisites: [current-loop-magnetic-dipole, bohr-model, nabla-operator, matrix, trigonometric-functions]
related: [bell-inequality, schrodinger-equation, eigenvalues-and-eigenvectors, maxwell-boltzmann-distribution-from-collisions, relativistic-effects-in-chemistry, planck-constant]
---

NOTE 46-08-01 · Stern-Gerlach 실험
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 불균일한 자기장을 지나는 원자가 받는 힘에서, 자석 끝에서의 휨을 구한다. $$\mu_z$$는 자기 모멘트의 자기장 방향 성분, $$L$$은 자석의 길이, $$v$$는 원자의 속력이다.

$$z = \frac{\mu_z}{2m}\,\frac{\partial B_z}{\partial z}\,\frac{L^2}{v^2}$$

2. 고전역학이 예측하는 판 위의 분포와, $$\mu_z$$가 두 값만 가질 때의 분포를 같은 빔에 대해 계산해 비교한다.
3. Gerlach와 Stern의 1922년 장치의 치수를 넣어 갈라짐의 크기를 계산하고 보고된 값과 견준다.
4. 갈래 수가 각운동량 양자수로 정해지는 규칙과, 스핀 1/2 상태를 분석기 여러 개에 차례로 통과시켰을 때의 확률을 정리한다.

### B. 적용 범위

1. 원자는 고전적인 궤적을 따라 움직인다고 보고, 자기 모멘트의 방향만 양자역학으로 다룬다. 원자의 파동 묶음이 자석 안에서 둘로 갈라지는 과정을 Schrödinger 방정식으로 풀지는 않는다.
2. 3.B~3.D는 자기장 기울기가 빔 단면에서 일정하다고 놓는다. 실제 자석에서는 일정하지 않으며, 그 영향은 3.E에서 단순한 모형으로 본다.
3. 판은 자석 끝에 붙어 있다고 놓는다. 자석을 나온 뒤 자유롭게 날아가는 구간은 넣지 않는다.
4. 3.G와 3.H의 분석기 연결은 교과서의 사고 실험이다. 실제로 자석 여러 개를 이은 실험은 1930년대에 이루어졌다(3.I.6).
5. 핵스핀과 초미세 구조는 다루지 않는다.

### C. 결과 요약

1. 은 원자(1000 °C, 자석 길이 3.5 cm, 기울기 10 T/cm)에서 $$\mu_z = \pm\mu_B$$이면 기준 휨은 $$z_0 = \mu_B(\partial B/\partial z)L^2/4kT = 0.162$$ mm다. 빔 속 원자의 속력이 퍼져 있어 각 갈래의 가장 진한 곳은 $$\pm z_0/3 = \pm0.054$$ mm에 오고, 두 봉우리 사이는 0.108 mm다(그림 3). 보고된 갈라짐은 0.1~0.2 mm다(4.B).
2. 고전적으로는 모멘트가 자기장 둘레를 세차할 뿐 기울어진 각이 변하지 않는다. 0.1 T에서 세차 진동수는 2.80 GHz이고 원자가 자석을 지나는 59 μs 동안 $$1.7\times10^5$$바퀴 돈다(그림 2). 각이 고르게 퍼져 있으므로 판 위의 분포는 가운데가 가장 진하다.
3. 같은 빔에서 가운데 $$\lvert z\rvert < 0.02$$ mm에 떨어지는 원자는 고전 예측으로 24.7 %, 두 값 모형으로 0.28 %다. 1922년의 판에는 휘지 않은 원자의 자국이 없었다.
4. 칼날 모양 자극을 선 자극으로 놓은 모형에서, 칼날 쪽으로 끌린 갈래는 가운데가 뾰족하게 솟고 반대쪽 갈래는 낮고 넓게 퍼진다(그림 4). 1922년 논문이 적은 무늬의 비대칭과 같은 방향이다.
5. 갈래 수는 $$2J + 1$$이고 간격은 $$g_J$$에 비례한다(그림 5). 은의 바닥 상태는 $$^2S_{1/2}$$로 궤도 각운동량이 없고, 두 갈래는 전자 스핀에서 온다. 1922년에는 스핀이 알려지지 않았다.
6. $$+z$$ 갈래만 골라 $$x$$ 방향 분석기에 넣으면 반씩 갈리고, 그중 한 갈래를 다시 $$z$$ 분석기에 넣으면 또 반씩 갈린다(그림 6). 각 $$\theta$$만큼 기울인 분석기에서 확률은 $$\cos^2(\theta/2)$$와 $$\sin^2(\theta/2)$$다(그림 7).

## 2. 준비 정보

### A. 필요한 개념

1. 자기 쌍극자 모멘트. 넓이 $$A$$인 고리에 전류 $$I$$가 흐르면 $$\mu = IA$$이고, 멀리서 본 자기장은 쌍극자 장이다(NOTE 41-10-02의 3.C).
2. Bohr 모형에서 궤도 각운동량은 $$\hbar$$의 정수배다(NOTE 31-10-03의 3.B). 전하 $$-e$$, 질량 $$m_e$$인 전자가 각운동량 $$L$$로 원운동하면 자기 모멘트의 크기는 $$(e/2m_e)L$$이다. $$L = \hbar$$일 때의 값이 Bohr magneton이다.

$$\mu_B = \frac{e\hbar}{2m_e} = 9.274\times10^{-24}\ \text{J/T} = 5.788\times10^{-5}\ \text{eV/T}$$

3. Gradient. 스칼라 함수가 가장 빨리 커지는 방향과 그 변화율을 주는 벡터다(NOTE 11-60-02의 3.B).
4. 2×2 행렬의 곱과 고유벡터(NOTE 13-10-02, NOTE 13-20-01의 3.A). 3.G와 3.H에서만 쓴다.
5. 반각의 삼각함수 $$\cos\theta = \cos^2(\theta/2) - \sin^2(\theta/2)$$(NOTE 12-40-01의 덧셈정리).
6. 온도 $$T$$인 기체의 속력 분포(NOTE 31-20-01). 작은 구멍으로 새어 나온 빔의 분포는 3.D.1에 적는다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 빔의 속력과 모멘트 방향을 고정된 seed의 난수로 뽑아 판 위의 분포와 무늬를 계산하고 SVG로 그린다 |
| Node.js | 같은 JavaScript 함수를 불러 4.A의 수치를 계산. 노트 작성 때 한 번 실행 |
| Lean 4 (Mathlib) | 4.D의 관계식을 정리로 증명 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-sterngerlach.js`]({{ '/assets/js/notesviz-sterngerlach.js' | relative_url }}) | `sg-apparatus`, `sg-precession`, `sg-profile`, `sg-plate`, `sg-multiplet`, `sg-sequential`, `sg-angle` 장면 |
| [`SternGerlachNotes.lean`]({{ '/assets/lean/SternGerlachNotes.lean' | relative_url }}) | `deflection_formula`, `deflection_at_alpha`, `beam_density_max`, `lande_spin_only`, `mean_outcome`, `pauli_commutator` 등 정리 15개 |

## 3. 절차

### A. 장치

1. 가열한 오븐의 작은 구멍에서 은 원자가 새어 나온다. 구멍과 슬릿 두 개를 지나며 가는 빔이 되고, 자석의 두 자극 사이를 스치듯 지나 유리판에 쌓인다. 전체가 진공 안에 있어 원자는 도중에 다른 분자와 부딪히지 않는다.
2. 자극 하나는 칼날처럼 뾰족하고 맞은편 자극에는 홈이 파여 있다. 자기력선이 칼날 끝에 몰려, 칼날에 가까울수록 자기장이 세다. 빔은 칼날 끝과 나란히, 칼날 가까이를 지난다.
3. 1922년 논문 [[1]](#ref-1)과 Friedrich와 Herschbach의 글 [[5]](#ref-5)에서 읽은 치수다. 논문의 값은 영어 번역본 [[7]](#ref-7)에서 읽었다.

| 항목 | 값 | 출처 |
|---|---|---|
| 오븐 구멍 | 넓이 1 mm² | [[7]](#ref-7) |
| 첫째 조리개 | 거의 원형, 넓이 $$3\times10^{-3}$$ mm², 오븐에서 2.5 cm | [[7]](#ref-7) |
| 슬릿 | 길이 0.8 mm, 폭 0.03~0.04 mm, 첫째 조리개에서 3.3 cm | [[7]](#ref-7) |
| 칼날 자극의 길이 | 3.5 cm | [[7]](#ref-7) |
| 진공 | $$10^{-5}$$ mmHg | [[7]](#ref-7) |
| 노출 시간 | 자기장 없이 4.5시간, 자기장을 걸고 8시간 | [[7]](#ref-7) |
| 오븐 온도 | 1000 °C | [[5]](#ref-5) |
| 자기장과 기울기 | 약 0.1 T, 10 T/cm | [[5]](#ref-5) |

4. 슬릿의 폭 0.03~0.04 mm가 휨을 재는 방향($$z$$)이고, 길이 0.8 mm가 칼날과 수직인 가로 방향($$y$$)이다. 빔이 날아가는 방향을 $$x$$로 둔다.
5. 이 노트의 계산은 위 표의 값 가운데 $$T = 1273$$ K, $$L = 3.5$$ cm, $$\partial B/\partial z = 1000$$ T/m, 슬릿 폭 0.035 mm를 쓴다. 은 원자의 질량은 $$m = 107.87\ \text{u} = 1.791\times10^{-25}$$ kg이다.

<figure>
<div class="nv-player" data-nv="sg-apparatus" aria-label="Animation, side view: atoms leave an oven at the left, pass an aperture and a slit, fly between a knife-edge pole above and a grooved pole below, 3.5 centimetres long, and land on a plate at the right, where a bar chart of the deposit grows; with the field off all atoms fly straight and make one line; after the field is switched on, arrows appear between the poles and each atom curves either up towards the knife edge or down away from it, faster atoms bending less, and the deposit splits into two groups with a gap in the middle; the readout counts the atoms in each group"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 옆에서 본 장치. 자기장을 끄면 원자가 곧게 날아 판에 한 줄로 쌓이고, 켜면 원자마다 칼날 쪽이나 그 반대쪽으로 휘어 두 무리로 쌓인다. 느린 원자일수록 자석 안에 오래 머물러 더 많이 휜다. 세로 방향은 크게 과장했다. 실제 휨은 3.5 cm를 날아가는 동안 0.1 mm 안팎이다.</figcaption>
</figure>

### B. 불균일한 자기장이 주는 힘

1. 자기 모멘트 $$\boldsymbol\mu$$가 자기장 $$\mathbf{B}$$ 안에 있을 때의 에너지와 힘은 다음과 같다.

$$U = -\boldsymbol\mu\cdot\mathbf{B}, \qquad \mathbf{F} = -\nabla U = \nabla(\boldsymbol\mu\cdot\mathbf{B})$$

2. 자기장이 균일하면 $$\nabla(\boldsymbol\mu\cdot\mathbf{B}) = 0$$이어서 힘이 없고, 모멘트를 돌리는 돌림힘 $$\boldsymbol\mu\times\mathbf{B}$$만 남는다. 원자를 옆으로 밀려면 자기장이 위치에 따라 달라야 한다. Stern의 제안 [[3]](#ref-3)이 불균일한 자기장을 쓴 까닭이다.
3. 빔이 지나는 곳에서 자기장이 거의 $$z$$ 방향이고 그 세기가 $$z$$에 따라 변하면, 힘의 $$z$$ 성분은 다음과 같다.

$$F_z = \mu_z\,\frac{\partial B_z}{\partial z}$$

$$\nabla\cdot\mathbf{B} = 0$$이므로 $$B_z$$가 $$z$$에 따라 변하면 다른 성분도 함께 변해야 하고, 그 성분도 힘을 준다. 그러나 모멘트의 가로 성분은 3.C.2의 세차 때문에 빠르게 돌아 그 힘의 평균이 0이 된다. 남는 것은 위 식이다.

4. 원자가 속력 $$v$$로 길이 $$L$$인 자석을 지나는 시간은 $$t = L/v$$다. 그동안 일정한 가속도 $$F_z/m$$를 받으므로 자석 끝에서의 휨은 다음과 같다.

$$z = \frac{1}{2}\,\frac{F_z}{m}\left(\frac{L}{v}\right)^2 = \frac{\mu_z}{2m}\,\frac{\partial B_z}{\partial z}\,\frac{L^2}{v^2}$$

5. 휨은 운동 에너지에 반비례한다. 속력의 기준을 $$\alpha = \sqrt{2kT/m}$$로 잡고, $$\mu_z = \mu_B$$인 원자가 그 속력으로 지날 때의 휨을 $$z_0$$이라 한다.

$$z_0 = \frac{\mu_B}{4kT}\,\frac{\partial B_z}{\partial z}\,L^2$$

$$z_0$$에는 원자의 질량이 들어 있지 않다. 무거운 원자는 가속도가 작지만 같은 온도에서 그만큼 느려 자석 안에 오래 머문다.

6. 3.A.5의 값을 넣는다.

| 양 | 값 |
|---|---|
| 힘 $$\mu_B\,\partial B_z/\partial z$$ | $$9.27\times10^{-21}$$ N |
| 가속도 | $$5.18\times10^{4}$$ m/s² |
| $$\alpha = \sqrt{2kT/m}$$ | 443 m/s |
| 빔의 평균 속력 $$(3\sqrt\pi/4)\,\alpha$$ | 589 m/s |
| 평균 속력으로 자석을 지나는 시간 | 59.4 μs |
| $$z_0$$ | 0.162 mm |
| 평균 속력인 원자의 휨 | 0.091 mm |

7. 두 방향의 에너지 차이 $$2\mu_BB$$는 0.1 T에서 $$1.16\times10^{-5}$$ eV이고, $$kT$$는 1273 K에서 0.110 eV다. 비가 $$10^{-4}$$이므로 오븐을 나올 때 두 방향의 원자 수는 사실상 같다. 두 갈래의 진하기가 같은 까닭이다.

### C. 고전 예측

1. 고전적인 원자 자석은 어느 방향이든 가리킬 수 있다. 오븐에서 나온 원자들의 모멘트는 모든 방향에 고르게 퍼져 있다.
2. 자기장 안에서 모멘트는 자기장 쪽으로 눕지 않는다. 모멘트는 각운동량에 비례하므로($$\boldsymbol\mu = \gamma\mathbf{J}$$), 돌림힘은 각운동량의 방향만 돌린다.

$$\frac{d\boldsymbol\mu}{dt} = \gamma\,\boldsymbol\mu\times\mathbf{B}$$

모멘트는 자기장과 이루는 각 $$\theta$$를 유지한 채 자기장 둘레를 각진동수 $$\omega_L = \lvert\gamma\rvert B$$로 돈다. 이것이 Larmor 세차다. 팽이가 쓰러지지 않고 연직선 둘레를 도는 것과 같다.

3. 따라서 $$\mu_z = \mu\cos\theta$$는 자석을 지나는 동안 변하지 않고, 원자마다 처음 각에 따라 $$-\mu$$와 $$+\mu$$ 사이의 값을 가진다. 전자 스핀의 $$\gamma$$로 계산하면 0.1 T에서 세차 진동수는 2.80 GHz이고, 59.4 μs 동안 $$1.67\times10^5$$바퀴다.

<figure>
<div class="nv-player" data-nv="sg-precession" aria-label="Animation: three arrows from one point represent magnetic moments tilted 35, 90 and 145 degrees from a vertical field axis; each sweeps around the axis on its own dashed circle at the same rate, keeping its tilt; on a vertical scale at the right, three fixed dots mark cos theta equal to 0.82, 0.00 and minus 0.82, with a force arrow up for the first, none for the second and down for the third; the text gives the Larmor frequency at 0.1 tesla, 2.80 gigahertz, and the number of turns during the 59 microseconds in the magnet, 1.7 times 10 to the 5"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 자기장 둘레를 세차하는 세 모멘트. 기울어진 각이 달라도 도는 빠르기는 같고, 도는 동안 \(\cos\theta\)는 변하지 않는다. 힘 \(F_z = \mu\cos\theta\,\partial B_z/\partial z\)는 각마다 다른 값으로 고정된다.</figcaption>
</figure>

4. 방향이 구면 위에 고르게 퍼져 있으면 $$\cos\theta$$는 $$-1$$과 $$1$$ 사이에 고르게 분포한다. 구면에서 높이 $$\cos\theta$$와 $$\cos\theta + d(\cos\theta)$$ 사이의 띠는 높이에 관계없이 넓이가 같기 때문이다.
5. 그러므로 속력이 같은 원자들의 휨은 $$-z_\text{max}$$와 $$+z_\text{max}$$ 사이에 고르게 퍼진다. 속력의 분포(3.D.1)까지 넣으면 판 위의 분포는 다음과 같다. $$s = z/z_0$$, $$w = 1/\lvert s\rvert$$이다.

$$h(s) = \frac{1}{2}\left[2 - e^{-w}\left(w^2 + 2w + 2\right)\right]$$

$$s = 0$$에서 최댓값 1을 가지고 양쪽으로 단조롭게 줄어든다. 고전 예측은 가운데가 가장 진한 한 줄의 띠다.

### D. 관측된 두 갈래

1. 작은 구멍으로 새어 나오는 원자는 빠를수록 구멍에 더 자주 닿으므로, 빔의 속력 분포는 오븐 안의 분포에 $$v$$를 한 번 더 곱한 꼴이다. $$u = v/\alpha$$로 쓰면 다음과 같다.

$$f(u) = 2u^3e^{-u^2}$$

3.B.4에서 휨은 $$1/v^2$$에 비례하므로 $$\mu_z = \pm\mu_B$$인 원자의 휨은 $$z = \pm z_0/u^2$$다.

2. $$\mu_z$$가 $$+\mu_B$$와 $$-\mu_B$$ 두 값만 가진다고 하자. $$s = z/z_0 = 1/u^2$$로 변수를 바꾸면 한 갈래의 분포는 다음과 같다.

$$g(s) = \frac{e^{-1/s}}{s^3} \quad (s > 0)$$

3. $$g$$는 $$s \to 0$$에서 0으로 가고 $$s = 1/3$$에서 최댓값 $$27e^{-3} = 1.344$$를 가진다. 가운데($$z = 0$$)에 닿으려면 속력이 무한히 커야 하므로 가운데는 비고, 가장 진한 곳은 $$z = \pm z_0/3$$이다.
4. 3.A.5의 값으로는 봉우리가 $$\pm0.054$$ mm, 봉우리 사이가 0.108 mm다. 각 갈래의 원자 절반은 $$\lvert z\rvert < 0.096$$ mm에 떨어진다. 폭 0.035 mm인 슬릿으로 흐려지면 봉우리는 $$\pm0.058$$ mm로 조금 밀린다.

<figure>
<div class="nv-player" data-nv="sg-profile" aria-label="Animation: two histograms of where 8000 simulated silver atoms land along z, from minus 0.4 to 0.4 millimetres, fill up together; the upper one, for classical moments with every orientation, is a single peak centred on zero; the lower one, for moments of plus or minus one Bohr magneton, has two peaks near plus and minus 0.054 millimetres with an empty gap at zero and long tails outward; dashed curves are the analytic densities and dotted vertical lines mark plus and minus one third of z0; the readout gives the number of atoms and z0 equal to 0.162 millimetres"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 같은 빔 8000개 원자가 판에 쌓이는 분포. 위는 모멘트의 방향이 고르게 퍼진 고전 예측, 아래는 \(\mu_z = \pm\mu_B\) 두 값만 있는 경우다. 파선은 3.C.5와 3.D.2의 식을 슬릿 폭 0.035 mm로 흐린 곡선, 세로 점선은 \(\pm z_0/3\)이다.</figcaption>
</figure>

5. 두 예측은 가운데에서 갈린다. $$\lvert z\rvert < 0.02$$ mm에 떨어지는 원자의 비율은 고전 예측이 24.7 %, 두 값 모형이 0.28 %다(슬릿 폭을 넣지 않은 값). 1922년 논문은 자기장을 걸었을 때 휘지 않은 원자의 흔적이 없다고 적었다 [[7]](#ref-7).

### E. 유리판의 무늬

1. 판을 빔 쪽에서 보면 자기장이 없을 때의 자국은 슬릿 모양의 가는 선이다. 논문의 그림 2는 길이 1.1 mm, 폭 0.06~0.10 mm다 [[7]](#ref-7).
2. 자기장을 걸면 선의 가운데 부분이 위아래로 벌어져 입술 모양이 된다. 양 끝에서는 벌어지지 않는다. 칼날에서 가로로 멀어질수록 자기장 기울기가 작아지기 때문이다.
3. 이 모양을 보기 위해 칼날을 선 자극으로 놓는다. 칼날 끝에서 거리 $$r$$인 곳의 자기장 세기를 $$\lvert\mathbf{B}\rvert = C/r$$로 두면 그 gradient는 칼날을 향하고 크기는 $$C/r^2$$이다. 세차하는 모멘트는 자기장 방향 성분만 남으므로(3.B.3) 힘은 다음과 같다. 부호 $$\sigma = +1$$은 칼날 쪽으로 끌리는 원자, $$-1$$은 밀려나는 원자다.

$$\mathbf{F} = \sigma\,\mu_B\,\nabla\lvert\mathbf{B}\rvert$$

4. 빔 중심에서 칼날까지의 거리를 $$d = 0.5$$ mm로 두고, 빔 중심에서의 기울기가 1000 T/m가 되도록 $$C$$를 정했다. $$d$$는 무늬의 모양을 보려고 고른 값이며 1922년 장치에서 잰 값이 아니다. 원자 3200개의 궤적을 적분해 판에 닿는 곳을 찍는다. 칼날에 닿을 만큼 휜 원자와 그림 밖으로 나간 원자(135개)는 뺐다.

<figure>
<div class="nv-player" data-nv="sg-plate" aria-label="Animation, the plate seen along the beam: the left frame, field off, fills with 3200 dots forming a thin horizontal line 1.1 millimetres long; then the right frame, field on, fills with dots under a knife edge drawn above it; dots of atoms pulled towards the knife edge form a mound pointed at the centre, dots of atoms pushed away form a lower, wider band below, and the two join at the left and right ends; a bar marks 0.2 millimetres and the readout counts the atoms on each side"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 빔 쪽에서 본 판 위의 자국(선 자극 모형). 왼쪽은 자기장이 없을 때, 오른쪽은 자기장을 걸었을 때다. 칼날은 그림 위쪽에 있다. 칼날 쪽으로 끌린 원자는 기울기가 더 큰 곳으로 들어가며 가운데로 모이고, 밀려난 원자는 기울기가 작은 곳으로 나가며 옆으로 퍼진다.</figcaption>
</figure>

5. 가운데($$\lvert y\rvert < 0.1$$ mm)에서 휨의 중앙값은 칼날 쪽이 0.106 mm, 반대쪽이 0.082 mm다. 양 끝($$\lvert y\rvert > 0.45$$ mm)에서는 0.027 mm와 0.045 mm로 줄어든다. 논문은 끌리는 쪽이 밀리는 쪽보다 조금 더 세고, 끌린 쪽 자국이 칼날을 향해 뾰족하다고 적었다 [[7]](#ref-7). 모형의 비대칭이 같은 방향이다.
6. 이 무늬가 실험의 판정에 쓰였다. 가운데가 벌어져 빈 곳이 생긴 것은 $$\mu_z$$가 0 근처의 값을 가지지 않는다는 뜻이다.

### F. 갈래 수와 각운동량

1. 각운동량 양자수가 $$J$$인 원자에서 각운동량의 $$z$$ 성분은 $$m_J\hbar$$이고, $$m_J$$는 $$-J$$부터 $$J$$까지 1씩 커지는 $$2J + 1$$개의 값만 가진다.
2. 자기 모멘트의 $$z$$ 성분은 $$m_J$$에 비례한다. 전자의 전하가 음이어서 모멘트는 각운동량과 반대 방향이다.

$$\mu_z = -g_J\,m_J\,\mu_B$$

따라서 빔은 $$2J + 1$$갈래로 갈라지고, 갈래 사이의 간격은 $$g_J$$에 비례한다.

3. $$g_J$$는 Landé 인자다. 전체 궤도 각운동량 $$L$$, 전체 스핀 $$S$$가 합쳐져 $$J$$가 되는 원자에서, 전자 스핀의 $$g$$를 2로 놓으면 다음과 같다.

$$g_J = 1 + \frac{J(J+1) + S(S+1) - L(L+1)}{2J(J+1)}$$

궤도 각운동량이 없으면($$L = 0$$, $$J = S$$) $$g_J = 2$$이고, 스핀이 없으면($$S = 0$$, $$J = L$$) $$g_J = 1$$이다.

4. 바닥 상태의 항 기호에서 계산한 예다.

| 원자 | 바닥 상태 | $$J$$ | $$g_J$$ | 갈래 수 | $$g_Jm_J$$ |
|---|---|---|---|---|---|
| Hg | $$^1S_0$$ | 0 | – | 1 | 휘지 않음 |
| Ag | $$^2S_{1/2}$$ | 1/2 | 2 | 2 | $$\pm1$$ |
| Tl | $$^2P_{1/2}$$ | 1/2 | 2/3 | 2 | $$\pm1/3$$ |
| N | $$^4S_{3/2}$$ | 3/2 | 2 | 4 | $$\pm1,\ \pm3$$ |
| O | $$^3P_2$$ | 2 | 3/2 | 5 | $$0,\ \pm3/2,\ \pm3$$ |

<figure>
<div class="nv-player" data-nv="sg-multiplet" aria-label="Animation: five rows, for mercury, silver, thallium, nitrogen and oxygen atoms in their ground states, each with a strip on which lines start together at zero and slide apart to the positions g J times m J in Bohr magnetons; mercury keeps one line at zero, silver gets two at plus and minus 1, thallium two at plus and minus one third, nitrogen four at plus and minus 1 and 3, oxygen five at 0, plus and minus 1.5 and 3; the readout gives 2J plus 1 and the positions"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 바닥 상태의 \(J\)와 \(g_J\)로 정해지는 갈래 수와 간격. 가로축은 휨에 비례하는 \(g_Jm_J\)다. 은과 탈륨은 둘 다 두 갈래지만 간격이 세 배 다르다. 속력 분포에 의한 퍼짐은 그리지 않았다.</figcaption>
</figure>

5. $$J$$가 정수이면 갈래 수가 홀수이고 가운데에 휘지 않는 갈래($$m_J = 0$$)가 있다. 두 갈래는 $$J = 1/2$$에서만 나온다. 은 원자의 바깥 전자는 5s 궤도에 있어 궤도 각운동량이 0이고, 안쪽 껍질은 모두 채워져 각운동량과 모멘트가 상쇄된다. 은의 두 갈래는 전자 하나의 스핀 $$s = 1/2$$에서 온다.
6. 전자 스핀의 모멘트는 $$\mu_z = \mp(g_e/2)\,\mu_B$$, $$g_e/2 = 1.001\,16$$이다 [[13]](#ref-13). 스핀 각운동량은 $$\hbar/2$$인데 모멘트는 $$\mu_B$$에 가까워, 궤도 운동에서 기대되는 비율의 두 배다. 1922년의 실험이 "모멘트가 Bohr magneton 하나"라는 당시 이론의 값과 맞은 것은 이 2와 1/2이 곱해진 결과다.

### G. 스핀 1/2 상태와 이어 놓은 분석기

1. $$z$$ 방향 자석에서 위쪽 갈래로 나온 원자의 스핀 상태를 $$\lvert{+z}\rangle$$, 아래쪽을 $$\lvert{-z}\rangle$$로 쓴다. 두 상태를 기저로 잡으면 스핀 상태는 복소수 두 개의 열벡터다.

$$\lvert{+z}\rangle = \begin{pmatrix}1\\0\end{pmatrix}, \qquad \lvert{-z}\rangle = \begin{pmatrix}0\\1\end{pmatrix}$$

2. 스핀의 세 성분은 $$\hat{S}_i = (\hbar/2)\,\sigma_i$$이고, $$\sigma_i$$는 Pauli 행렬이다.

$$\sigma_x = \begin{pmatrix}0&1\\1&0\end{pmatrix}, \qquad \sigma_y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}, \qquad \sigma_z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

세 행렬 모두 제곱하면 단위 행렬이어서 고유값이 $$\pm1$$이다. 어느 방향으로 재도 결과는 $$\pm\hbar/2$$ 둘뿐이다. 서로 다른 성분은 교환하지 않는다.

$$\sigma_x\sigma_y - \sigma_y\sigma_x = 2i\,\sigma_z, \qquad \sigma_x\sigma_z = -\sigma_z\sigma_x$$

3. $$\sigma_x$$의 고유벡터는 $$\lvert{\pm z}\rangle$$를 같은 비중으로 겹친 것이다.

$$\lvert{\pm x}\rangle = \frac{1}{\sqrt2}\left(\lvert{+z}\rangle \pm \lvert{-z}\rangle\right)$$

4. 상태 $$\lvert\psi\rangle$$를 어떤 방향의 분석기에 넣었을 때 $$+$$ 갈래로 나올 확률은 $$\lvert\langle{+}\mid\psi\rangle\rvert^2$$이다. 세 가지 연결을 본다. 첫 분석기의 $$-z$$ 갈래는 막아 둔다.

| 연결 | 마지막 분석기에 들어가는 상태 | 확률 |
|---|---|---|
| (a) $$z$$, 다시 $$z$$ | $$\lvert{+z}\rangle$$ | $$+z$$ 1, $$-z$$ 0 |
| (b) $$z$$, 다음에 $$x$$ | $$\lvert{+z}\rangle$$ | $$+x$$ 1/2, $$-x$$ 1/2 |
| (c) $$z$$, $$x$$($$-x$$를 막음), 다시 $$z$$ | $$\lvert{+x}\rangle$$ | $$+z$$ 1/2, $$-z$$ 1/2 |

5. (a)는 같은 측정을 되풀이하면 같은 결과가 나온다는 것이다. (c)가 고전적인 직관과 어긋난다. 첫 분석기에서 $$-z$$를 모두 걸러 냈는데도 셋째 분석기에서 $$-z$$가 절반 나온다. $$x$$ 분석기를 지나 $$+x$$로 나온 원자의 상태는 $$\lvert{+x}\rangle$$이고, 여기에는 앞서 $$+z$$였다는 정보가 남아 있지 않다. $$\sigma_x$$와 $$\sigma_z$$가 교환하지 않아 두 성분이 동시에 정해진 상태가 없기 때문이다.

<figure>
<div class="nv-player" data-nv="sg-sequential" aria-label="Animation: three rows of boxes labelled SG z or SG x, each box with a plus output above and a minus output below; 90 atoms per row enter from the left; in every row the minus z output of the first box is blocked; row a sends the plus z atoms into a second z box and all 43 leave by plus z; row b sends them into an x box and 24 leave by plus x and 24 by minus x; row c blocks minus x after the x box and sends plus x into a third z box, from which 10 leave by plus z and 12 by minus z"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 6. 분석기를 이어 놓은 세 가지 연결. 줄마다 원자 90개를 넣었고, 검은 막대는 그 갈래를 막은 것이다. 오른쪽 숫자는 마지막 분석기의 두 출구로 나온 원자 수다. (c)에서는 처음에 걸러 낸 \(-z\)가 다시 나타난다.</figcaption>
</figure>

6. 그림 6의 수는 난수로 뽑은 한 번의 결과다. 90개 중 첫 분석기를 $$+z$$로 통과한 것이 (a) 43개, (b) 48개, (c) 42개이고, 마지막 출구의 수는 (a) 43/0, (b) 24/24, (c) 10/12다. (c)는 둘째 분석기에서 다시 절반이 막혀 22개만 끝까지 간다.

### H. 기울인 분석기

1. $$z$$축에서 $$xz$$ 평면 안으로 각 $$\theta$$만큼 기울어진 방향 $$\mathbf{n} = (\sin\theta, 0, \cos\theta)$$로 재는 스핀 성분의 행렬과, 고유값 $$+1$$인 고유벡터는 다음과 같다.

$$\mathbf{n}\cdot\boldsymbol\sigma = \begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}, \qquad \lvert{+n}\rangle = \begin{pmatrix}\cos(\theta/2)\\\sin(\theta/2)\end{pmatrix}$$

벡터에는 $$\theta$$가 아니라 $$\theta/2$$가 들어간다. $$\theta = 180^\circ$$에서 $$\lvert{+n}\rangle = \lvert{-z}\rangle$$가 되어 $$\lvert{+z}\rangle$$와 직교한다.

2. $$\lvert{+z}\rangle$$인 원자를 이 분석기에 넣었을 때의 확률은 다음과 같다.

$$P(+n) = \cos^2\frac{\theta}{2}, \qquad P(-n) = \sin^2\frac{\theta}{2}, \qquad P(+n) + P(-n) = 1$$

3. 결과 $$\pm\hbar/2$$의 평균은 고전적인 벡터를 $$\mathbf{n}$$ 방향으로 사영한 값과 같다.

$$\langle S_n\rangle = \frac{\hbar}{2}\left(\cos^2\frac{\theta}{2} - \sin^2\frac{\theta}{2}\right) = \frac{\hbar}{2}\cos\theta$$

평균은 고전적인 값이지만 원자 하나하나의 결과는 언제나 $$+\hbar/2$$ 아니면 $$-\hbar/2$$다. 중간값 $$(\hbar/2)\cos\theta$$가 나오는 원자는 없다.

<figure>
<div class="nv-player" data-nv="sg-angle" aria-label="Animation: on the left, a fixed arrow marks a spin prepared along plus z and a dashed arrow, the analyser axis n, turns from 0 to 180 degrees away from it; on the right, the probabilities cosine squared of half the angle and sine squared of half the angle are drawn against the angle, crossing at 90 degrees, and every 15 degrees a pair of dots appears giving the fractions found for 400 sampled atoms, which lie close to the curves; the readout gives the angle, the two probabilities and the sampled counts"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 7. \(\lvert{+z}\rangle\)로 준비한 원자를 각 \(\theta\)만큼 기울인 분석기에 넣을 때의 확률. 곡선은 \(\cos^2(\theta/2)\)와 \(\sin^2(\theta/2)\), 점은 15°마다 원자 400개를 뽑아 센 비율이다.</figcaption>
</figure>

4. $$\theta = 90^\circ$$에서 두 확률이 1/2이다. 3.G.4의 (b)가 이 경우다.
5. 스핀 두 개가 singlet 상태로 얽혀 있을 때, 두 분석기가 이루는 각이 $$\theta$$이면 결과의 상관은 $$-\cos\theta$$다. 이 식에서 Bell 부등식의 위반이 나온다(NOTE 46-10-01의 3.A).

### I. 역사

1. Stern은 1921년에 불균일한 자기장으로 "방향 양자화"를 시험하는 방법을 제안했다 [[3]](#ref-3). 방향 양자화는 Bohr-Sommerfeld 이론에서 궤도 각운동량이 자기장에 대해 정해진 각으로만 놓인다는 가설이다.
2. 1921년 11월 Gerlach는 자기장을 걸었을 때 은 자국이 넓어지는 것을 처음 보았다. 분해능이 낮아 갈라짐은 보이지 않았지만 모멘트가 대략 Bohr magneton 하나 크기임은 알 수 있었다 [[2]](#ref-2), [[6]](#ref-6).
3. 원형 조리개 하나를 직사각형 슬릿으로 바꾼 뒤, 1922년 2월 7일에서 8일로 넘어가는 밤에 두 갈래가 관측되었다 [[6]](#ref-6). Gerlach는 2월 8일 Bohr에게 사진을 붙인 엽서를 보내 이론이 확인되었다고 알렸다 [[5]](#ref-5).
4. 당시의 양자론은 두 갈래와 세 갈래 사이에서 의견이 갈렸다. Sommerfeld의 가설대로 평행, 수직, 반평행이 모두 가능하면 휘지 않는 가운데 갈래가 있는 세 갈래가 되고, Bohr는 수직 방향이 역학적으로 불가능하다고 보아 두 갈래를 예측했다 [[6]](#ref-6). 관측은 Bohr의 예측과 맞았지만, 그 설명(궤도 각운동량 $$\hbar$$의 두 방향)은 옳지 않았다. 은의 바닥 상태에는 궤도 각운동량이 없다(3.F.5).
5. 실험을 다듬은 뒤 Gerlach와 Stern은 은 원자의 모멘트가 약 10 % 안에서 Bohr magneton 하나임을 확인했다 [[4]](#ref-4), [[5]](#ref-5).
6. 전자 스핀은 1925년에 Uhlenbeck과 Goudsmit이 분광학의 근거에서 제안했다 [[8]](#ref-8), [[9]](#ref-9). Friedrich와 Herschbach가 찾은 범위에서, 이 실험의 갈라짐을 스핀으로 돌린 가장 이른 글은 1927년 Fraser의 논문이다 [[5]](#ref-5), [[10]](#ref-10). 같은 해 Phipps와 Taylor는 수소 원자 빔으로 실험했다 [[11]](#ref-11) <span class="ref-unverified">(논문의 결과는 원문 미확인)</span>. 자석 여러 개를 이은 실험은 Phipps와 Stern(1932), Frisch와 Segrè(1933)가 했다 [[6]](#ref-6).

## 4. 시험 및 검사

### A. 수치 대조

| 항목 | 계산 | 기준 |
|---|---|---|
| $$\int_0^\infty g(s)\,ds$$ (수치 적분, $$s \le 100$$) | 0.999 95 | 1 |
| $$\int_{-\infty}^{\infty} h(s)\,ds$$ (수치 적분, $$\lvert s\rvert \le 100$$) | 0.999 88 | 1 |
| 표본 8000개에서 $$\lvert z\rvert$$의 중앙값(두 값 모형) | 0.0973 mm | $$z_0/1.678 = 0.0963$$ mm |
| 표본에서 $$\lvert z\rvert < 0.02$$ mm인 비율(고전) | 24.4 % | 24.7 % (3.C.5의 적분) |
| 표본에서 $$z > 0$$인 원자 수(두 값 모형) | 4049 | $$4000 \pm 45$$ |
| 흐린 곡선의 봉우리 | 0.0575 mm | $$z_0/3 = 0.0539$$ mm (슬릿 폭 0) |
| 선 자극 모형, $$y = 0$$, 균일한 기울기에서 0.0539 mm 휘는 원자 | 칼날 쪽 0.0560 mm, 반대쪽 0.0521 mm | 0.0539 mm |

1. 중앙값의 기준은 $$\int_0^s g = (1 + 1/s)\,e^{-1/s} = 1/2$$의 해 $$1/s = 1.678$$이다.
2. 표본의 $$\lvert z\rvert$$에는 슬릿 폭이 들어 있어 기준보다 조금 크다. 두 값 모형에서 $$\lvert z\rvert < 0.02$$ mm인 표본의 비율은 1.4 %로, 슬릿 폭이 없을 때의 0.28 %보다 크다. 가운데의 빈 곳은 슬릿이 좁을수록 뚜렷하다.
3. 선 자극 모형에서 가운데 줄의 원자는 휘는 동안 칼날과의 거리가 달라져 균일한 기울기일 때와 4 % 안팎 차이가 난다. 칼날 쪽이 더 크고 반대쪽이 더 작다.

### B. 실험과의 대조

| 항목 | 이 노트의 계산 | 보고된 값 |
|---|---|---|
| 두 갈래 사이 | 봉우리 사이 0.108 mm, 중앙값 사이 0.193 mm | 0.2 mm [[5]](#ref-5), 약 0.1 mm [[6]](#ref-6) |
| 평균 휨 | 평균 속력인 원자 0.091 mm | 0.1 mm [[6]](#ref-6) |
| 자기장을 걸었을 때 자국의 폭 | – | 0.11 mm와 0.20 mm (논문 그림 5의 두 곳) [[7]](#ref-7) |

1. 계산은 3.A.5의 어림값(기울기 10 T/cm, 1000 °C)과 균일한 기울기를 가정했다. 자릿수와 대략의 크기가 맞는 것까지만 확인할 수 있다. 1922년 논문은 자기장 기울기를 정밀하게 잰 뒤에 모멘트의 크기를 내겠다고 적었고 [[7]](#ref-7), 그 값은 뒤의 논문 [[4]](#ref-4)에 있다 <span class="ref-unverified">(1924년 논문의 수치는 원문 미확인)</span>.
2. 다른 문헌은 오븐 온도와 기울기를 다르게 적기도 한다. 온도가 1300 °C이면 $$z_0$$은 0.131 mm로 줄어든다.

### C. 이 설명이 가정한 것

1. 3.C의 고전 예측은 모멘트의 방향이 자석 안에서 다시 정렬되지 않는다고 놓았다. 충돌이 없는 진공에서는 정렬시킬 과정이 없다. 이 점이 1922년에도 문제였다. 방향 양자화가 사실이라면 원자가 자석에 들어서며 어떻게 두 방향 중 하나로 정해지는지 설명할 수 없었다 [[6]](#ref-6).
2. 양자역학에서는 원자가 자석에 들어설 때 방향이 정해지는 것이 아니다. 스핀 상태는 두 성분의 겹침으로 남아 있고, 자석은 두 성분에 서로 반대 방향의 운동량을 준다. 판에 닿아 위치가 정해질 때 둘 중 하나의 결과가 나온다.
3. 3.B.3에서 가로 성분의 힘을 버린 것은 세차가 통과 시간보다 훨씬 빠르기 때문이다($$1.7\times10^5$$바퀴). 자기장이 아주 약하면 이 근사가 깨진다.
4. 자유 전자로는 이 실험을 할 수 없다. 전하를 띤 입자는 Lorentz 힘으로 휘고, 빔의 폭 때문에 생기는 그 힘의 퍼짐이 스핀에 의한 갈라짐을 덮는다. 중성 원자를 쓰는 까닭이다.

### D. 형식 검증

다음 관계를 Lean 4(Mathlib)에서 정리로 증명했다. 2.C의 파일에 있고, 오류와 경고 없이 통과한다.

| 정리 | 내용 |
|---|---|
| `deflection_formula` | $$\tfrac12(F/m)(L/v)^2 = FL^2/(2mv^2)$$ (3.B.4) |
| `deflection_at_alpha` | $$v^2 = 2kT/m$$이면 휨은 $$\mu(\partial B/\partial z)L^2/4kT$$ (3.B.5) |
| `deflection_scaling` | 속력이 $$u\alpha$$이면 휨은 $$1/u^2$$배 (3.D.1) |
| `beam_density_max` | $$w \ge 0$$에서 $$w^3e^{-w} \le 27e^{-3}$$. $$w = 1/s$$로 쓴 $$g(s)$$의 최댓값 (3.D.3) |
| `lande_spin_only` | $$L = 0$$, $$J = S > 0$$이면 $$g_J = 2$$ (3.F.3) |
| `lande_Tl`, `lande_O` | $$g_J(\tfrac12, 1, \tfrac12) = \tfrac23$$, $$g_J(2, 1, 1) = \tfrac32$$ (3.F.4) |
| `pauli_sq` | $$\sigma_x^2 = \sigma_y^2 = \sigma_z^2 = 1$$ (3.G.2) |
| `pauli_commutator`, `pauli_xz_anticommute` | $$\sigma_x\sigma_y - \sigma_y\sigma_x = 2i\sigma_z$$, $$\sigma_x\sigma_z = -\sigma_z\sigma_x$$ (3.G.2) |
| `prob_right_angle` | $$\cos^2(\pi/4) = 1/2$$ (3.G.4, 3.H.4) |
| `spin_up_along_n_fst`, `spin_up_along_n_snd` | $$(\cos\tfrac\theta2, \sin\tfrac\theta2)$$가 $$\mathbf{n}\cdot\boldsymbol\sigma$$의 고유값 1인 고유벡터 (3.H.1) |
| `prob_sum` | $$\cos^2(\theta/2) + \sin^2(\theta/2) = 1$$ (3.H.2) |
| `mean_outcome` | $$\cos^2(\theta/2) - \sin^2(\theta/2) = \cos\theta$$ (3.H.3) |

3.C.5의 $$h(s)$$와 3.D.2의 $$g(s)$$를 얻는 변수 변환과 적분은 형식화하지 않았다. 4.A의 수치 적분으로만 확인했다.

### E. 주요 오개념

1. "자기장이 원자 자석을 위나 아래로 정렬시킨다." 균일한 자기장은 모멘트를 세차시킬 뿐 눕히지 않는다(3.C.2). 두 갈래는 정렬의 결과가 아니다.
2. "이 실험이 전자 스핀을 발견했다." 실험은 1922년이고 스핀의 제안은 1925년이다. 당시에는 궤도 각운동량의 방향 양자화로 해석했다(3.I.4).
3. "빔은 언제나 둘로 갈라진다." 갈래 수는 $$2J + 1$$이다. 수은은 갈라지지 않고 산소는 다섯 갈래다(3.F.4).
4. "균일한 자기장으로도 갈라진다." 힘은 자기장의 기울기에 비례한다(3.B.2).
5. "$$+z$$로 걸러 낸 원자는 이후에도 $$-z$$로 나오지 않는다." 사이에 $$x$$ 분석기를 두고 한 갈래를 고르면 $$-z$$가 절반 나온다(3.G.5).
6. "스핀 위 상태의 원자가 자기장이 센 쪽으로 끌린다." 전자의 모멘트는 스핀과 반대 방향이다(3.F.2). 어느 쪽으로 가는지는 $$\mu_z$$의 부호와 기울기의 부호로 정해진다.

## 5. 종료

### A. 결과 정리

1. 불균일한 자기장은 $$F_z = \mu_z\,\partial B_z/\partial z$$의 힘을 주고, 자석 끝에서의 휨은 $$\mu_z(\partial B_z/\partial z)L^2/2mv^2$$이다.
2. 고전적으로는 $$\mu_z = \mu\cos\theta$$가 연속 값을 가져 가운데가 가장 진한 띠가 예측된다. 관측된 것은 가운데가 빈 두 갈래다.
3. 1922년 장치의 어림값으로 $$z_0 = 0.162$$ mm, 봉우리 사이 0.108 mm이고, 보고된 갈라짐 0.1~0.2 mm와 크기가 맞는다.
4. 갈래 수는 $$2J + 1$$이다. 은의 두 갈래는 궤도 각운동량이 아니라 전자 스핀 1/2에서 온다.
5. 스핀 성분은 어느 방향으로 재도 $$\pm\hbar/2$$이고, 각 $$\theta$$만큼 기울인 분석기에서 확률은 $$\cos^2(\theta/2)$$, $$\sin^2(\theta/2)$$다. 서로 다른 방향의 성분은 교환하지 않아, 한 성분을 재면 다른 성분의 정보가 지워진다.

### B. 후속 작업

1. 각운동량의 일반 이론. 교환 관계에서 $$2J + 1$$개의 $$m_J$$와 반정수 $$J$$가 나오는 과정.
2. 스핀-궤도 결합과 Landé 인자의 유도, Zeeman 효과.
3. 자석 안에서 파동 묶음이 갈라지는 과정을 Schrödinger 방정식으로 푸는 계산.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Gerlach & Stern 1922 | Gerlach, W. & Stern, O. (1922). Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld. *Z. Phys.* 9, 349–352. doi:10.1007/BF01326983. 서지는 Crossref에서 확인. 본문은 번역본 [7]로 읽었다 |
| <span id="ref-2">[2]</span> | Gerlach & Stern 1921 | Gerlach, W. & Stern, O. Der experimentelle Nachweis des magnetischen Moments des Silberatoms. *Z. Phys.* 8, 110–111. doi:10.1007/BF01329580. 서지는 Crossref에서 확인(Crossref의 발행 연도는 1922) <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Stern 1921 | Stern, O. (1921). Ein Weg zur experimentellen Prüfung der Richtungsquantelung im Magnetfeld. *Z. Phys.* 7, 249–253. doi:10.1007/BF01332793. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Gerlach & Stern 1924 | Gerlach, W. & Stern, O. (1924). Über die Richtungsquantelung im Magnetfeld. *Ann. Phys.* 379(16), 673–699. doi:10.1002/andp.19243791602. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 10 %라는 값은 [5]에서 읽었고, [5]는 이 논문을 특정해 적지 않았다)</span> |
| <span id="ref-5">[5]</span> | Friedrich & Herschbach | Friedrich, B. & Herschbach, D. (2003). Stern and Gerlach: How a Bad Cigar Helped Reorient Atomic Physics. *Physics Today* 56(12), 53–59. doi:10.1063/1.1650229. 오븐 1000 °C, 자석 3.5 cm, 약 0.1 T, 10 T/cm, 갈라짐 0.2 mm, 1922년 2월 8일자 엽서, 모멘트 10 %, Fraser 1927. physicstoday.aip.org에서 읽었다 |
| <span id="ref-6">[6]</span> | Schmidt-Böcking et al. | Schmidt-Böcking, H., Schmidt, L., Lüdde, H. J., Trageser, W., Templeton, A. & Sauer, T. (2016). The Stern-Gerlach experiment revisited. *Eur. Phys. J. H* 41, 327–364. doi:10.1140/epjh/e2016-70053-2. arXiv:1609.09311 판으로 읽었다. 1921년 11월의 관측, 2월 7~8일 밤, Bohr와 Sommerfeld의 예측, 약 0.1 mm, 다단 실험 |
| <span id="ref-7">[7]</span> | 번역본 | Gerlach, W. & Stern, O. The Stern-Gerlach Experiment. [1]의 영어 번역(M. Bauer). arXiv:2301.11343. 3.A.3의 치수, 자국의 크기, 무늬에 대한 서술 |
| <span id="ref-8">[8]</span> | Uhlenbeck & Goudsmit 1925 | Uhlenbeck, G. E. & Goudsmit, S. (1925). Ersetzung der Hypothese vom unmechanischen Zwang durch eine Forderung bezüglich des inneren Verhaltens jedes einzelnen Elektrons. *Naturwissenschaften* 13, 953–954. doi:10.1007/BF01558878. 제목, 권, 쪽은 Crossref에서 확인 <span class="ref-unverified">(Crossref 기록의 저자란은 Ehrenfest로 되어 있다. 저자와 본문은 원문 미확인)</span> |
| <span id="ref-9">[9]</span> | Uhlenbeck & Goudsmit 1926 | Uhlenbeck, G. E. & Goudsmit, S. (1926). Spinning Electrons and the Structure of Spectra. *Nature* 117, 264–265. doi:10.1038/117264a0. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-10">[10]</span> | Fraser | Fraser, R. G. J. (1927). The effective cross section of the oriented hydrogen atom. *Proc. R. Soc. Lond. A* 114, 212–221. doi:10.1098/rspa.1927.0036. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-11">[11]</span> | Phipps & Taylor | Phipps, T. E. & Taylor, J. B. (1927). The Magnetic Moment of the Hydrogen Atom. *Phys. Rev.* 29, 309–320. doi:10.1103/PhysRev.29.309. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-12">[12]</span> | OpenStax | Ling, S. J., Sanny, J. & Moebs, W. *University Physics Volume 3* (OpenStax, 2016). 8.3 Electron Spin. 은 원자 빔이 두 띠로 갈라지는 실험으로 스핀을 소개하는 절임을 openstax.org에서 확인 |
| <span id="ref-13">[13]</span> | CODATA 2022 | $$\mu_B = 9.274\,010\,0657(29)\times10^{-24}$$ J/T, 전자 $$g$$ 인자 $$-2.002\,319\,304\,360\,92(36)$$. NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다. $$k$$, $$h$$, u는 같은 목록의 값 |
| <span id="ref-14">[14]</span> | 원자 자료 | 은의 표준 원자량 107.8682, 바닥 상태 항 기호 Hg $$^1S_0$$, Ag $$^2S_{1/2}$$, Tl $$^2P_{1/2}$$, N $$^4S_{3/2}$$, O $$^3P_2$$ <span class="ref-unverified">(NIST Atomic Spectra Database에서 대조하지 않음)</span> |
| <span id="ref-15">[15]</span> | Sakurai | Sakurai, J. J. & Napolitano, J. *Modern Quantum Mechanics*. 1장의 Stern-Gerlach 실험과 이어 놓은 분석기 <span class="ref-unverified">(장 구성 미확인)</span> |
| <span id="ref-16">[16]</span> | Feynman | Feynman, R. P., Leighton, R. B. & Sands, M. *The Feynman Lectures on Physics*, Vol. II 35장, Vol. III 5~6장 <span class="ref-unverified">(장 번호 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 41-10-02 | [원형 전류 고리와 자기 쌍극자]({{ '/notes/current-loop-magnetic-dipole/' | relative_url }}). 자기 모멘트 $$\mu = IA$$와 쌍극자 장 |
| NOTE 31-10-03 | [Bohr 모형]({{ '/notes/bohr-model/' | relative_url }}). 궤도 각운동량의 양자화 |
| NOTE 11-60-02 | [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }}). gradient와 divergence |
| NOTE 13-10-01 | [행렬]({{ '/notes/matrix/' | relative_url }}). 행렬의 표기와 곱 |
| NOTE 13-20-01 | [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }}). Pauli 행렬의 고유값 $$\pm1$$과 고유벡터 |
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 덧셈정리와 반각 |
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). 오븐 안 기체의 속력 분포 |
| NOTE 46-10-01 | [Bell 부등식]({{ '/notes/bell-inequality/' | relative_url }}). 얽힌 두 스핀을 서로 다른 각의 분석기로 잰 상관 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 스핀을 넣지 않은 파동 방정식 |
| NOTE 31-15-01 | [상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}). 스핀-궤도 갈라짐 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-sterngerlach.js' | relative_url }}"></script>
