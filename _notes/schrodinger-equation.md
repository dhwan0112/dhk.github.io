---
note: "46-07-01"
subject: Physics
order: 42
date: 2026-12-02
title: "Schrödinger 방정식"
tags: [Physics, Quantum Mechanics, Schrödinger Equation, Matter Wave, de Broglie, Wave Function, JavaScript, Simulation]
description: "자유 입자의 평면파 e^{i(kx − ωt)}에 de Broglie 관계 p = ħk와 Planck-Einstein 관계 E = ħω를 넣으면, 시간 미분은 에너지를, 공간 미분은 운동량을 꺼내는 연산이 된다. 이 대응을 E = p²/2m + V에 넣은 것이 시간 의존 Schrödinger 방정식이고, 변수 분리로 시간 비의존 방정식이 나온다. 이 과정은 방정식이 그럴듯함을 보이는 논증이며 더 기본적인 원리에서 끌어낸 유도가 아니다. 자유 Gaussian 파동 묶음과 무한 우물에서 식을 수치로 확인한다."
prerequisites: [planck-constant, partial-derivatives, trigonometric-functions, exponential-function]
related: [nabla-operator, derivative-definition, cylindrical-and-spherical-coordinates, bloch-theorem, fermi-dirac-distribution, bell-inequality, relativistic-effects-in-chemistry, bohr-model]
---

NOTE 46-07-01 · Schrödinger 방정식
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 자유 입자를 나타내는 평면파에 de Broglie 관계와 Planck-Einstein 관계를 넣어, 시간 의존 Schrödinger 방정식에 이르는 논증을 단계별로 적는다.

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi$$

2. 변수 분리로 시간 비의존 Schrödinger 방정식을 얻고, 정상 상태의 뜻을 밝힌다.

$$-\frac{\hbar^2}{2m}\,\frac{d^2\varphi}{dx^2} + V(x)\,\varphi = E\,\varphi$$

3. 논증의 각 단계에서 가정으로 넣은 것과 계산으로 따라 나온 것을 구분한다.

### B. 적용 범위

1. 이 노트의 과정은 유도(derivation)가 아니다. Schrödinger 방정식은 양자역학의 기본 가정이고, 고전역학이나 그보다 앞선 원리에서 논리적으로 끌어낼 수 없다. 여기서 보이는 것은 두 실험 관계식과 고전 에너지 식을 함께 만족하는 가장 단순한 선형 파동 방정식이 이 식이라는 점이다. 가정은 3.C.4와 4.C에 모아 적는다.
2. 빛의 속력보다 훨씬 느린 입자 하나를 다룬다. 스핀과 상대론적 방정식(Klein-Gordon, Dirac)은 다루지 않는다.
3. 3.A~3.D와 3.F~3.H는 1차원에서 쓰고, 3차원 꼴은 3.E에 적는다.
4. $$\lvert\psi\rvert^2$$를 확률 밀도로 읽는 Born 해석은 3.F에서 받아들여 쓴다. 측정, 불확정성 원리, 수소 원자의 풀이는 다루지 않는다.
5. Schrödinger 자신이 1926년에 택한 길은 이 노트의 논증과 다르다. 3.I에 따로 적는다.

### C. 결과 요약

1. 평면파 $$\psi = Ae^{i(kx - \omega t)}$$에서 $$i\hbar\,\partial\psi/\partial t = \hbar\omega\,\psi = E\psi$$, $$-i\hbar\,\partial\psi/\partial x = \hbar k\,\psi = p\psi$$다. 미분 한 번이 $$\psi$$를 복소평면에서 4분의 1바퀴 돌리고, 여기에 $$\pm i\hbar$$를 곱하면 실수 $$E$$, $$p$$가 남는다(그림 1).
2. $$E = p^2/2m$$에 넣으면 자유 입자의 방정식이 되고, 같은 대응을 $$E = p^2/2m + V$$에 적용한 것이 Schrödinger 방정식이다. 뒤의 확장은 가정이다.
3. 자유 입자의 분산 관계는 $$\omega = \hbar k^2/2m$$이다. 위상 속도 $$\omega/k = \hbar k/2m$$은 입자 속도의 절반이고, 군속도 $$d\omega/dk = \hbar k/m$$이 입자의 속도다(그림 2). 전자에서 $$k = 10$$ nm⁻¹이면 $$\lambda = 0.628$$ nm, $$E = 3.810$$ eV, 군속도 $$1.158\times10^6$$ m/s다.
4. 폭 $$\sigma_0 = 0.5$$ nm인 전자의 Gaussian 파동 묶음은 군속도로 움직이며 퍼진다. 8 fs 뒤 중심은 9.26 nm, 폭은 1.052 nm이고 $$\int\lvert\psi\rvert^2dx$$는 1로 유지된다(그림 3).
5. 변수 분리 해 $$\psi = \varphi(x)e^{-iEt/\hbar}$$는 $$\lvert\psi\rvert^2$$가 시간에 따라 변하지 않는다. 폭 1 nm인 무한 우물의 전자는 $$E_1 = 0.376$$ eV, $$E_2 = 1.504$$ eV이고, 두 상태를 겹치면 $$\lvert\psi\rvert^2$$가 주기 $$h/(E_2 - E_1) = 3.67$$ fs로 좌우로 흔들린다(그림 4).
6. 수치 확인: 해석해를 방정식에 넣은 잔차는 항 크기의 $$9\times10^{-6}$$, Crank-Nicolson 적분과 해석해의 차이는 8 fs에서 중심 0.10 %, 폭 0.24 %다(4.A).

## 2. 준비 정보

### A. 필요한 개념

1. Planck-Einstein 관계 $$E = h\nu$$(NOTE 46-05-03의 3.A, 3.F.1).
2. 편미분. 다른 변수를 고정하고 한 변수로만 미분한다(NOTE 11-60-01의 3.A). 3차원 꼴에는 Laplacian $$\nabla^2$$을 쓴다(NOTE 11-60-02의 3.E).
3. $$\sin$$, $$\cos$$과 지수함수, 그 도함수 $$(\sin x)' = \cos x$$, $$(\cos x)' = -\sin x$$, $$(e^x)' = e^x$$(NOTE 12-40-01, NOTE 12-30-01, NOTE 11-15-01의 3.G).
4. 복소수와 Euler 공식. 위 세 노트는 실수 범위만 다루므로 여기에 적어 둔다. $$i^2 = -1$$이고

$$e^{i\theta} = \cos\theta + i\sin\theta, \qquad \frac{d}{d\theta}e^{i\theta} = i\,e^{i\theta}, \qquad \lvert e^{i\theta}\rvert = 1$$

이다. $$e^{i\theta}$$는 복소평면의 단위원 위에서 각 $$\theta$$에 있는 점이다(NOTE 12-40-01의 3.B와 같은 그림). $$i$$를 곱하는 것은 반시계 방향으로 4분의 1바퀴 돌리는 것이다.

5. 고전역학의 에너지 $$E = p^2/2m + V$$, 운동량 $$p = mv$$.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 평면파, 분산 관계, Gaussian 파동 묶음의 해석해, 무한 우물의 상태를 페이지를 열 때 계산해 SVG로 그린다 |
| Python, NumPy, SciPy | 4.A의 대조 계산(Crank-Nicolson 적분, 유한 차분 고유값). 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-schrodinger.js`]({{ '/assets/js/notesviz-schrodinger.js' | relative_url }}) | `se-plane-wave`, `se-dispersion`, `se-packet`, `se-stationary` 장면 |

## 3. 절차

### A. 두 관계식

1. Planck-Einstein 관계는 진동수 $$\nu$$인 빛이 에너지 $$h\nu$$의 덩어리로 주고받아진다는 것이다(NOTE 46-05-03의 3.F.1). 각진동수 $$\omega = 2\pi\nu$$와 $$\hbar = h/2\pi$$로 쓴다.

$$E = h\nu = \hbar\omega$$

2. de Broglie 관계는 운동량 $$p$$인 입자에 파장 $$\lambda$$인 파동이 따른다는 것이다(de Broglie [[1]](#ref-1)). 파수 $$k = 2\pi/\lambda$$로 쓴다.

$$p = \frac{h}{\lambda} = \hbar k$$

3. 빛에서는 $$E = pc$$와 $$\lambda\nu = c$$ 때문에 두 식이 하나에서 다른 하나가 나온다. de Broglie의 제안은 두 식이 전자 같은 물질 입자에도 함께 성립한다는 것이다. 이 노트에서는 둘 다 실험으로 뒷받침되는 출발점으로 받아들인다(4.B).
4. 따라서 에너지 $$E$$, 운동량 $$p$$가 정해진 자유 입자에는 $$\omega = E/\hbar$$, $$k = p/\hbar$$인 파동이 대응한다.

### B. 평면파의 미분

1. $$+x$$ 방향으로 나아가는 파동을 복소 평면파로 쓴다. 왜 실수 $$\cos$$이 아니라 복소수인지는 3.C.5에서 다룬다.

$$\psi(x, t) = A\,e^{i(kx - \omega t)} = A\left[\cos(kx - \omega t) + i\sin(kx - \omega t)\right]$$

2. $$t$$로 편미분하면 $$-i\omega$$가, $$x$$로 편미분하면 $$ik$$가 앞에 나온다(2.A.4).

$$\frac{\partial\psi}{\partial t} = -i\omega\,\psi, \qquad \frac{\partial\psi}{\partial x} = ik\,\psi, \qquad \frac{\partial^2\psi}{\partial x^2} = -k^2\,\psi$$

3. 3.A의 두 관계식으로 $$\omega$$, $$k$$를 $$E$$, $$p$$로 바꾼다.

$$i\hbar\,\frac{\partial\psi}{\partial t} = \hbar\omega\,\psi = E\,\psi, \qquad -i\hbar\,\frac{\partial\psi}{\partial x} = \hbar k\,\psi = p\,\psi, \qquad -\hbar^2\,\frac{\partial^2\psi}{\partial x^2} = p^2\,\psi$$

4. 평면파에 작용할 때 미분 연산이 그 파의 에너지와 운동량을 숫자로 꺼낸다. 이 대응을 연산자로 적는다.

$$E \;\longrightarrow\; i\hbar\,\frac{\partial}{\partial t}, \qquad p \;\longrightarrow\; -i\hbar\,\frac{\partial}{\partial x}$$

5. 한 점 $$x_0$$에서 $$\psi$$는 복소평면의 원 위를 시계 방향으로 각속도 $$\omega$$로 돈다. $$\partial\psi/\partial t = -i\omega\psi$$는 $$\psi$$를 시계 방향으로 4분의 1바퀴 돌리고 $$\omega$$배 한 것, 곧 원 위를 도는 점의 속도다. 여기에 $$i\hbar$$를 곱하면 다시 $$\psi$$ 방향으로 돌아와 $$\hbar\omega\,\psi$$가 된다.

<figure>
<div class="nv-player" data-nv="se-plane-wave" aria-label="Animation: the upper graph shows the real part (solid) and the imaginary part (dashed) of a plane wave over three wavelengths, both moving to the right, the imaginary part shifted by a quarter wavelength; a dashed vertical line marks the point x0; below, an arrow for the value of the wave at x0 turns clockwise on the unit circle of the complex plane, its projections on the two axes giving the real and imaginary parts, and a dashed arrow at its tip, tangent to the circle, shows the time derivative, which is the value turned a quarter turn clockwise; the readout gives omega t and the two parts"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 평면파 \(e^{i(kx - \omega t)}\)의 실수부(실선)와 허수부(파선), 그리고 점 \(x_0\)에서의 값이 복소평면에서 도는 모습. 원 위 화살표의 두 축 위 그림자가 실수부와 허수부다. 화살표 끝의 파선 화살표는 \(\partial\psi/\partial t = -i\omega\psi\)의 방향으로, 언제나 \(\psi\)에서 시계 방향으로 4분의 1바퀴 돌아가 있다.</figcaption>
</figure>

### C. 에너지 식에서 방정식으로

1. 자유 입자의 고전 에너지는 $$E = p^2/2m$$이다. 양변에 $$\psi$$를 곱하고 3.B.3으로 바꾸면 평면파가 만족하는 미분방정식이 된다.

$$E\,\psi = \frac{p^2}{2m}\,\psi \quad\Longrightarrow\quad i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}$$

2. 이 식의 계수에는 $$\hbar$$와 $$m$$만 있고 특정한 파의 $$k$$나 $$\omega$$가 없다. 그래서 $$E = p^2/2m$$을 만족하는 평면파는 $$k$$가 무엇이든 모두 이 식 하나를 만족한다. 식이 $$\psi$$에 대해 1차(선형)이므로 그런 평면파를 여러 개 더한 것도 해다. 한곳에 모인 파동 묶음을 만들 수 있는 것은 이 때문이다(3.D.5).
3. 퍼텐셜 에너지 $$V(x)$$ 안에 있는 입자의 고전 에너지는 $$E = p^2/2m + V(x)$$다. 같은 대응을 그대로 적용한다.

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi$$

이것이 시간 의존 Schrödinger 방정식이다.

4. 여기까지 넣은 가정을 구분한다.

| 단계 | 성격 |
|---|---|
| $$E = \hbar\omega$$, $$p = \hbar k$$ | 실험 관계식을 물질 입자에 받아들임 |
| 자유 입자에 평면파가 대응한다 | 가정 |
| 방정식이 $$\psi$$에 대해 선형이다 | 가정. 파동의 겹침과 간섭을 허용하려는 요구 |
| 계수가 $$k$$, $$\omega$$에 의존하지 않는다 | 요구. 모든 평면파가 한 식의 해여야 한다 |
| 3.C.1의 자유 입자 방정식 | 위 네 가지에서 계산으로 나옴 |
| $$V(x)$$가 있을 때도 $$E \to i\hbar\,\partial_t$$, $$p \to -i\hbar\,\partial_x$$를 쓴다 | 가정. $$V$$가 위치에 따라 변하면 평면파는 더 이상 해가 아니므로 3.B의 계산이 이 단계를 보증하지 못한다 |

마지막 단계가 옳은지는 식이 내놓는 예측을 실험과 맞춰 보아야 안다. 수소 원자의 에너지 준위가 그 첫 확인이었다(3.I.2).

5. 실수 파동 $$\cos(kx - \omega t)$$로는 이 식을 만들 수 없다. 시간으로 한 번 미분하면 $$\omega\sin(kx - \omega t)$$, 공간으로 두 번 미분하면 $$-k^2\cos(kx - \omega t)$$가 되어 두 결과가 서로의 상수배가 아니다. 복소 평면파에서는 미분이 모두 $$\psi$$ 자신의 상수배이고, 그 상수가 $$E$$와 $$p$$다. 실수부와 허수부로 나눠 쓰면 방정식은 두 실수 함수가 서로의 변화율을 정하는 연립 방정식이다.

$$\psi = u + iv: \qquad \hbar\,\frac{\partial u}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2 v}{\partial x^2} + Vv, \qquad \hbar\,\frac{\partial v}{\partial t} = \frac{\hbar^2}{2m}\,\frac{\partial^2 u}{\partial x^2} - Vu$$

6. 시간에 대해 1계이므로 한 시각의 $$\psi(x, 0)$$만 알면 그 뒤가 정해진다. 줄의 파동 방정식 $$\partial^2y/\partial t^2 = c^2\,\partial^2y/\partial x^2$$은 2계여서 처음 모양과 처음 속도를 함께 주어야 한다.

### D. 분산 관계와 두 속도

1. 3.C.1에 평면파를 넣으면 $$\omega$$와 $$k$$의 관계(분산 관계)가 나온다. $$E = p^2/2m$$을 파동의 말로 쓴 것이다.

$$\hbar\omega = \frac{\hbar^2k^2}{2m}, \qquad \omega(k) = \frac{\hbar k^2}{2m}$$

2. 줄의 파동 방정식에서는 $$\omega = ck$$여서 모든 파장이 같은 속력 $$c$$로 간다. 물질파는 $$\omega \propto k^2$$이므로 파장에 따라 속력이 다르다.
3. 마루 하나가 움직이는 속도인 위상 속도는 입자 속도 $$v = p/m$$의 절반이다.

$$v_\text{ph} = \frac{\omega}{k} = \frac{\hbar k}{2m} = \frac{v}{2}$$

4. $$k$$가 조금씩 다른 평면파를 더해 만든 묶음의 중심이 움직이는 속도인 군속도는 입자 속도와 같다.

$$v_\text{g} = \frac{d\omega}{dk} = \frac{\hbar k}{m} = \frac{p}{m} = v$$

입자의 위치에 대응하는 것은 마루가 아니라 묶음이다. 전자의 값을 적는다. $$\hbar^2/2m_e = 0.038\,100$$ eV·nm², $$\hbar/m_e = 0.115\,768$$ nm²/fs다.

| $$k$$ (nm⁻¹) | $$\lambda$$ (nm) | $$E$$ (eV) | $$v_\text{ph}$$ (10⁶ m/s) | $$v_\text{g}$$ (10⁶ m/s) |
|---|---|---|---|---|
| 1.5 | 4.189 | 0.086 | 0.087 | 0.174 |
| 5.123 | 1.226 | 1.000 | 0.297 | 0.593 |
| 10 | 0.628 | 3.810 | 0.579 | 1.158 |

<figure>
<div class="nv-player" data-nv="se-dispersion" aria-label="Animation: the energy of a free electron in electronvolts against wavenumber in inverse nanometres is a parabola; a point slides up the parabola from 1.5 to 11.5 inverse nanometres, with a dashed chord from the origin through the point and a solid tangent line at the point; the tangent is always twice as steep as the chord and meets the horizontal axis at half the wavenumber; the readout gives the wavenumber, wavelength, energy, phase velocity and group velocity"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 자유 전자의 분산 관계 \(E = \hbar^2k^2/2m\). 원점에서 그은 현(파선)의 기울기는 위상 속도 \(\omega/k\)에, 접선(실선)의 기울기는 군속도 \(d\omega/dk\)에 비례한다. 포물선에서는 접선이 언제나 현보다 두 배 가파르다.</figcaption>
</figure>

5. 평면파를 Gaussian 가중치로 더하면 3.C.1의 정확한 해가 닫힌 꼴로 나온다. $$t = 0$$에서 폭 $$\sigma_0$$, 중심 파수 $$k_0$$인 묶음은 다음과 같다. $$v = \hbar k_0/m$$, $$\tau = \hbar t/2m\sigma_0^2$$이다.

$$\psi(x, t) = \frac{1}{(2\pi\sigma_0^2)^{1/4}\sqrt{1 + i\tau}}\,\exp\!\left[-\frac{(x - vt)^2}{4\sigma_0^2(1 + i\tau)}\right]\exp\!\left[ik_0\!\left(x - \frac{vt}{2}\right)\right]$$

6. 이 해의 $$\lvert\psi\rvert^2$$는 중심이 $$vt$$에 있고 폭이 다음과 같이 늘어나는 Gaussian이다.

$$\lvert\psi\rvert^2 = \frac{1}{\sqrt{2\pi}\,\sigma(t)}\,\exp\!\left[-\frac{(x - vt)^2}{2\sigma(t)^2}\right], \qquad \sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m\sigma_0^2}\right)^2}$$

7. 묶음이 퍼지는 것은 묶음을 이루는 평면파들의 군속도가 서로 다르기 때문이다. 좁은 묶음일수록 넓은 범위의 $$k$$가 필요해 더 빨리 퍼진다. 전자에서 $$\sigma_0 = 0.5$$ nm이면 폭이 $$\sqrt2$$배가 되는 시간은 $$2m\sigma_0^2/\hbar = 4.32$$ fs다. $$k_0 = 10$$ nm⁻¹로 두고 계산한 값은 다음과 같다.

| $$t$$ (fs) | 중심 $$vt$$ (nm) | $$\sigma$$ (nm) | $$\int\lvert\psi\rvert^2dx$$ |
|---|---|---|---|
| 0 | 0 | 0.500 | 1.0000 |
| 2 | 2.315 | 0.551 | 1.0000 |
| 4 | 4.631 | 0.681 | 1.0000 |
| 8 | 9.261 | 1.052 | 1.0000 |

<figure>
<div class="nv-player" data-nv="se-packet" aria-label="Animation: a Gaussian wave packet of a free electron, initial width 0.5 nanometres and mean wavenumber 10 inverse nanometres, moves to the right over 8 femtoseconds; the thin oscillating line is the real part of the wave function and the filled curve is the probability density; a dotted vertical line follows the centre at the group velocity and a bar marks twice the width, which grows from 1.0 to 2.1 nanometres while the peak of the density falls to about half; the dashed outline is the density at time zero; the readout gives the time, the centre, the width and the integral of the density, which stays at 1"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 자유 전자의 Gaussian 파동 묶음(\(\sigma_0 = 0.5\) nm, \(k_0 = 10\) nm⁻¹). 가는 선은 \(\mathrm{Re}\,\psi\), 채운 곡선은 \(\lvert\psi\rvert^2\), 파선은 \(t = 0\)의 \(\lvert\psi\rvert^2\)다. 세로 점선은 \((\hbar k_0/m)t\)의 위치, 가로 막대는 \(2\sigma(t)\)다. 묶음 안의 마루는 묶음의 절반 속도로 움직여 뒤쪽으로 밀려난다.</figcaption>
</figure>

### E. 3차원과 Hamiltonian

1. 3차원에서는 평면파가 $$e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$$이고 $$\mathbf{p} = \hbar\mathbf{k}$$다. 운동량의 각 성분에 3.B.4를 적용하면 gradient가 된다(NOTE 11-60-02의 3.B).

$$\mathbf{p} \;\longrightarrow\; -i\hbar\nabla, \qquad p^2 = \mathbf{p}\cdot\mathbf{p} \;\longrightarrow\; -\hbar^2\nabla^2$$

2. $$E = p^2/2m + V(\mathbf{r})$$에 넣는다. $$\nabla^2 = \partial^2/\partial x^2 + \partial^2/\partial y^2 + \partial^2/\partial z^2$$는 Laplacian이다(NOTE 11-60-02의 3.E).

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\nabla^2\psi + V(\mathbf{r})\,\psi$$

3. 우변에서 $$\psi$$에 작용하는 연산자를 Hamiltonian이라 한다. 고전 에너지 식에서 $$\mathbf{p}$$를 연산자로 바꾼 것이다.

$$\hat{H} = -\frac{\hbar^2}{2m}\,\nabla^2 + V(\mathbf{r}), \qquad i\hbar\,\frac{\partial\psi}{\partial t} = \hat{H}\psi$$

4. $$V$$가 중심에서의 거리 $$r$$에만 의존하면(수소 원자의 Coulomb 퍼텐셜) $$\nabla^2$$을 구좌표로 쓴다. 식은 NOTE 11-60-02의 3.H.7, 좌표의 정의는 NOTE 12-50-02의 3.C에 있다.

### F. 확률 밀도의 보존

1. Born 해석은 $$\lvert\psi(x, t)\rvert^2dx$$를 시각 $$t$$에 입자를 $$x$$와 $$x + dx$$ 사이에서 발견할 확률로 읽는다(Born [[5]](#ref-5)). 그러려면 전체 확률 $$\int\lvert\psi\rvert^2dx = 1$$이 시간이 지나도 유지되어야 한다.
2. $$\rho = \lvert\psi\rvert^2 = \psi^*\psi$$를 시간으로 미분하고, $$\partial\psi/\partial t$$에 3.C.3을, $$\partial\psi^*/\partial t$$에 그 켤레를 넣는다. $$V$$가 실수이면 $$V$$가 든 항이 서로 지워진다.

$$\frac{\partial\rho}{\partial t} = \psi^*\frac{\partial\psi}{\partial t} + \frac{\partial\psi^*}{\partial t}\psi = \frac{i\hbar}{2m}\left(\psi^*\frac{\partial^2\psi}{\partial x^2} - \frac{\partial^2\psi^*}{\partial x^2}\psi\right)$$

3. 우변은 한 함수의 $$x$$ 미분으로 묶인다. 연속 방정식이다.

$$\frac{\partial\rho}{\partial t} + \frac{\partial j}{\partial x} = 0, \qquad j = \frac{\hbar}{2mi}\left(\psi^*\frac{\partial\psi}{\partial x} - \frac{\partial\psi^*}{\partial x}\psi\right) = \frac{\hbar}{m}\,\mathrm{Im}\!\left(\psi^*\frac{\partial\psi}{\partial x}\right)$$

4. $$\psi$$가 먼 곳에서 0으로 가면 $$x$$ 전체에 대해 적분했을 때 $$j$$의 항이 사라지므로 $$\int\rho\,dx$$는 변하지 않는다. 3.D.7의 표 마지막 열이 이것이다.
5. 평면파에서는 $$j = \lvert A\rvert^2\hbar k/m = \rho\,v_\text{g}$$다. 확률이 흐르는 속도도 군속도다.
6. 이 결과는 방정식이 시간에 대해 1계이고 $$i$$가 붙어 있으며 $$V$$가 실수라는 데서 나온다. 3.C에서 방정식을 세울 때 확률 보존을 요구하지 않았는데도 따라 나온 성질이다.

### G. 변수 분리와 시간 비의존 방정식

1. $$V$$가 시간에 의존하지 않을 때, 위치만의 함수와 시간만의 함수의 곱으로 된 해를 찾는다.

$$\psi(x, t) = \varphi(x)\,T(t)$$

2. 3.C.3에 넣고 양변을 $$\varphi T$$로 나눈다.

$$i\hbar\,\frac{1}{T}\frac{dT}{dt} = \frac{1}{\varphi}\left[-\frac{\hbar^2}{2m}\frac{d^2\varphi}{dx^2} + V(x)\,\varphi\right]$$

3. 좌변은 $$t$$만의 함수, 우변은 $$x$$만의 함수다. 모든 $$x$$, $$t$$에서 같으려면 양변이 같은 상수여야 한다. 그 상수를 $$E$$라 둔다.
4. 시간 부분은 바로 풀린다.

$$i\hbar\,\frac{dT}{dt} = E\,T \quad\Longrightarrow\quad T(t) = e^{-iEt/\hbar}$$

3.B.3과 비교하면 분리 상수 $$E$$는 각진동수 $$\omega = E/\hbar$$에 대응하는 에너지다.

5. 공간 부분이 시간 비의존 Schrödinger 방정식이다. $$\hat{H}\varphi = E\varphi$$ 꼴의 고유값 문제다.

$$-\frac{\hbar^2}{2m}\,\frac{d^2\varphi}{dx^2} + V(x)\,\varphi = E\,\varphi$$

6. 분리된 해 $$\psi = \varphi(x)e^{-iEt/\hbar}$$에서는 시간 인자의 크기가 1이어서 확률 밀도가 변하지 않는다. 이런 상태를 정상 상태라 한다.

$$\lvert\psi(x, t)\rvert^2 = \lvert\varphi(x)\rvert^2$$

7. 방정식이 선형이므로 정상 상태를 더한 것도 해다. 일반해는 다음 꼴이고, 계수 $$c_n$$은 $$\psi(x, 0)$$에서 정해진다.

$$\psi(x, t) = \sum_n c_n\,\varphi_n(x)\,e^{-iE_nt/\hbar}$$

에너지가 다른 항끼리는 도는 빠르기가 달라 상대 위상이 변하므로, 겹친 상태의 $$\lvert\psi\rvert^2$$는 시간에 따라 변한다.

### H. 무한 우물

1. $$0 < x < L$$에서 $$V = 0$$이고 그 밖에서 $$V = \infty$$인 상자를 푼다. 안쪽에서 3.G.5는 $$\varphi'' = -k^2\varphi$$, $$k^2 = 2mE/\hbar^2$$이고, 해는 $$\sin kx$$와 $$\cos kx$$의 조합이다.
2. 벽에서 $$\varphi(0) = \varphi(L) = 0$$이어야 한다. $$\cos$$ 항이 없어지고 $$\sin kL = 0$$에서 $$k$$가 띄엄띄엄한 값만 가진다.

$$k_n = \frac{n\pi}{L}, \qquad n = 1, 2, 3, \ldots$$

3. 에너지와 규격화된 파동함수는 다음과 같다.

$$E_n = \frac{\hbar^2k_n^2}{2m} = \frac{n^2\pi^2\hbar^2}{2mL^2} = \frac{n^2h^2}{8mL^2}, \qquad \varphi_n(x) = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}$$

4. 에너지가 띄엄띄엄한 것은 방정식에 따로 넣은 가정이 아니다. 파동이 양 끝에서 0이어야 한다는 경계 조건에서 나온다. 양 끝이 고정된 줄이 정해진 진동수로만 떨리는 것과 같은 수학이다.
5. $$L = 1$$ nm에 갇힌 전자의 값이다.

| $$n$$ | $$E_n$$ (eV) | 주기 $$h/E_n$$ (fs) |
|---|---|---|
| 1 | 0.376 | 11.00 |
| 2 | 1.504 | 2.75 |
| 3 | 3.384 | 1.22 |

6. $$n = 1$$과 $$n = 2$$를 같은 비중으로 겹친 상태를 본다.

$$\psi = \frac{1}{\sqrt2}\left[\varphi_1e^{-iE_1t/\hbar} + \varphi_2e^{-iE_2t/\hbar}\right], \qquad \lvert\psi\rvert^2 = \frac{1}{2}\left[\varphi_1^2 + \varphi_2^2\right] + \varphi_1\varphi_2\cos\frac{(E_2 - E_1)t}{\hbar}$$

교차항이 주기 $$h/(E_2 - E_1) = 3.67$$ fs로 부호를 바꾼다. 위치의 평균은 다음과 같이 우물의 왼쪽과 오른쪽을 오간다.

$$\langle x\rangle = \frac{L}{2} - \frac{16L}{9\pi^2}\cos\frac{(E_2 - E_1)t}{\hbar}, \qquad 0.320\,L \le \langle x\rangle \le 0.680\,L$$

<figure>
<div class="nv-player" data-nv="se-stationary" aria-label="Animation in three stages for an electron in an infinite well 1 nanometre wide; the upper graph shows the real part (solid) and imaginary part (dashed) of the wave function, the lower graph the probability density; in the first stage the state n equals 1 turns through one period of 11 femtoseconds, the real and imaginary parts trading places while the density stays fixed; in the second stage the state n equals 2 turns four times faster, again with a fixed density that has a node at the centre; in the third stage the equal superposition of the two has a density that moves from the left half to the right half and back with a period of 3.67 femtoseconds, the dotted line marking the mean position between 0.32 and 0.68 of the width"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 폭 1 nm 무한 우물 속 전자. 위는 \(\mathrm{Re}\,\psi\)(실선)와 \(\mathrm{Im}\,\psi\)(파선), 아래는 \(\lvert\psi\rvert^2\)다. 차례로 \(n = 1\), \(n = 2\), 두 상태를 같은 비중으로 겹친 상태다. 정상 상태에서는 \(\psi\)가 돌아도 \(\lvert\psi\rvert^2\)가 그대로이고, 겹친 상태에서는 \(\lvert\psi\rvert^2\)가 좌우로 오간다. 세로 점선은 \(\langle x\rangle\)다.</figcaption>
</figure>

### I. Schrödinger의 1926년 경로

1. de Broglie의 학위 논문은 1924년에 제출되어 1925년에 실렸다(de Broglie [[1]](#ref-1)).
2. Schrödinger는 1926년에 "고유값 문제로서의 양자화"라는 제목의 논문 네 편을 냈다. 첫 논문은 시간 비의존 방정식을 먼저 세우고 수소 원자의 에너지 준위를 고유값으로 얻었다(Schrödinger I [[2]](#ref-2)). Bohr 모형이 가정에서 얻은 준위 식과 같다(NOTE 31-10-03의 3.D.4). 출발점은 이 노트의 평면파 논증이 아니라 고전역학의 Hamilton-Jacobi 방정식과 변분 원리였다 <span class="ref-unverified">(원문 미확인)</span>.
3. 시간 의존 방정식은 같은 해의 넷째 논문에 나온다(Schrödinger IV [[3]](#ref-3)) <span class="ref-unverified">(원문 미확인)</span>. 이 노트의 순서(시간 의존 방정식에서 변수 분리로 비의존 방정식)는 역사의 순서와 반대다.
4. 3.A~3.C의 평면파 논증은 그 뒤 교과서가 정리한 길이다. 어느 길로 가든 마지막에 방정식을 받아들이는 근거는 실험과의 일치다.

## 4. 시험 및 검사

### A. 수치 대조

| 항목 | 계산 | 기준 |
|---|---|---|
| $$\hbar^2/2m_e$$ | 0.038 099 8 eV·nm² | 3.810 eV·Å² (NOTE 45-10-01의 6.A) |
| 3.D.5의 해를 3.C.1에 넣은 잔차 | 항 크기의 $$9.1\times10^{-6}$$ 이하 | 0 |
| $$\int\lvert\psi\rvert^2dx$$, $$t = 0, 2, 4, 8$$ fs | $$1 \pm 10^{-15}$$ | 1 |
| Crank-Nicolson, 8 fs의 중심 | 9.252 nm | 9.261 nm (3.D.6) |
| Crank-Nicolson, 8 fs의 폭 | 1.0500 nm | 1.0525 nm (3.D.6) |
| Crank-Nicolson, 8 fs의 $$\int\lvert\psi\rvert^2dx$$ | 1.000 000 | 1 |
| 유한 차분 고유값 $$E_1$$ | 0.376 030 08 eV | 0.376 030 16 eV (3.H.3) |
| 유한 차분 고유값 $$E_4$$ | 6.016 463 eV | 6.016 483 eV (3.H.3) |

1. 잔차는 $$t = 0, 1, 4, 8$$ fs, $$-2 \le x \le 14$$ nm에서 중앙 차분($$\Delta t = 10^{-4}$$ fs, $$\Delta x = 10^{-3}$$ nm)으로 $$i\hbar\,\partial_t\psi + (\hbar^2/2m)\,\partial_x^2\psi$$를 계산해 $$(\hbar^2/2m)\lvert\partial_x^2\psi\rvert$$의 최댓값으로 나눈 값이다. 남은 크기는 차분 오차 수준이다. 그림 3이 쓰는 JavaScript 함수로 계산했다.
2. Crank-Nicolson 적분은 해석해를 쓰지 않고 3.C.1을 격자($$\Delta x = 0.0075$$ nm, $$\Delta t = 0.002$$ fs, $$-20 \le x \le 40$$ nm)에서 직접 푼 것이다. 처음 상태만 3.D.5의 $$t = 0$$ 꼴로 주었다. 중심의 차이 −0.10 %와 폭의 차이 −0.24 %는 격자에서 분산 관계가 조금 달라지는 데서 온다.
3. 유한 차분 고유값은 $$L = 1$$ nm를 2000칸으로 나눈 3중 대각 행렬의 가장 낮은 고유값이다. 3.G.5를 해석적으로 풀지 않고 얻은 값이 3.H.3과 유효숫자 여섯 자리까지 같다.

### B. 실험과의 대조

1. 3.A.2에서 운동 에너지 $$K$$인 전자의 파장은 $$\lambda = h/\sqrt{2m_eK}$$다. $$K = 54$$ eV이면 0.167 nm다. Davisson과 Germer는 니켈 결정에서 반사된 54 eV 전자의 회절 봉우리에서 파장 0.165 nm를 얻었다(Davisson & Germer [[6]](#ref-6)) <span class="ref-unverified">(두 값은 원문 미확인)</span>. 결정면에서의 회절 조건은 NOTE 44-10-01의 Bragg 법칙이다.
2. 주기 퍼텐셜에서 3.G.5를 푼 결과가 고체의 에너지 띠다(NOTE 45-10-01).

### C. 이 논증이 가정한 것과 한계

1. 3.C.4의 표에서 계산으로 나온 것은 자유 입자의 방정식 하나다. 나머지는 가정이거나 요구이고, 특히 $$V$$가 있을 때의 식은 추측을 실험으로 확인한 것이다. Feynman은 강의에서 이 방정식이 이미 아는 것에서 유도될 수 없으며 Schrödinger의 머리에서 나왔다는 취지로 말했다(Feynman [[7]](#ref-7)) <span class="ref-unverified">(원문 미확인)</span>.
2. $$E = p^2/2m$$은 비상대론적 식이다. $$E^2 = p^2c^2 + m^2c^4$$에 같은 대응을 쓰면 시간에 대해 2계인 Klein-Gordon 방정식이 된다. 이 노트의 방정식은 $$v \ll c$$에서만 쓴다. 무거운 원자의 안쪽 전자에서는 이 조건이 깨지고, 그 결과가 화학적 성질에 나타난다([NOTE 31-15-01]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }})).
3. 고전 에너지 식에 $$x$$와 $$p$$의 곱이 있으면 연산자로 바꿀 때 순서가 문제가 된다. $$p^2/2m + V(x)$$에는 그런 항이 없다.
4. 방정식은 $$\psi$$가 어떻게 변하는지만 정한다. $$\lvert\psi\rvert^2$$를 확률로 읽는 것은 별도의 가정이다(3.F.1).

## 5. 종료

### A. 결과 정리

1. 평면파 $$e^{i(kx - \omega t)}$$에 $$E = \hbar\omega$$, $$p = \hbar k$$를 넣으면 $$i\hbar\,\partial_t$$가 $$E$$를, $$-i\hbar\,\partial_x$$가 $$p$$를 꺼낸다.
2. 이 대응을 $$E = p^2/2m + V$$에 넣은 것이 시간 의존 Schrödinger 방정식이다. 자유 입자 부분은 계산이고, $$V$$가 있는 경우로 넓힌 것은 실험으로 확인된 가정이다.
3. 자유 입자의 분산 관계 $$\omega = \hbar k^2/2m$$에서 군속도가 입자 속도 $$p/m$$이고, 파동 묶음은 그 속도로 움직이며 퍼진다.
4. $$V$$가 시간에 무관하면 $$\psi = \varphi(x)e^{-iEt/\hbar}$$로 분리되고, $$\varphi$$는 시간 비의존 방정식 $$\hat{H}\varphi = E\varphi$$를 만족한다. 이 상태의 $$\lvert\psi\rvert^2$$는 변하지 않는다.
5. 경계 조건이 $$E$$를 띄엄띄엄한 값으로 제한한다. 폭 1 nm 우물의 전자는 $$E_n = 0.376\,n^2$$ eV다.

### B. 후속 작업

1. 조화 진동자의 풀이. 에너지 준위 $$(n + 1/2)h\nu$$가 나오며, NOTE 46-05-03의 3.A.1이 가정으로 받아들인 $$nh\nu$$ 간격의 근거가 된다.
2. 구좌표에서의 변수 분리와 수소 원자의 에너지 준위.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | de Broglie | de Broglie, L. (1925). Recherches sur la théorie des Quanta. *Ann. Phys. (Paris)* 10(3), 22–128. doi:10.1051/anphys/192510030022. 1924년 학위 논문의 게재본. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Schrödinger I | Schrödinger, E. (1926). Quantisierung als Eigenwertproblem (Erste Mitteilung). *Ann. Phys.* 384(4), 361–376. doi:10.1002/andp.19263840404. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.I.2의 내용은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Schrödinger IV | Schrödinger, E. (1926). Quantisierung als Eigenwertproblem (Vierte Mitteilung). *Ann. Phys.* 386(18), 109–139. doi:10.1002/andp.19263861802. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.I.3의 내용은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Schrödinger PR | Schrödinger, E. (1926). An Undulatory Theory of the Mechanics of Atoms and Molecules. *Phys. Rev.* 28, 1049–1070. doi:10.1103/PhysRev.28.1049. 같은 해의 영어 요약 논문 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Born | Born, M. (1926). Zur Quantenmechanik der Stoßvorgänge. *Z. Phys.* 37, 863–867. doi:10.1007/BF01397477. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.F.1의 확률 해석이 이 논문에서 나왔다는 내용은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | Davisson & Germer | Davisson, C. & Germer, L. H. (1927). Diffraction of Electrons by a Crystal of Nickel. *Phys. Rev.* 30, 705–740. doi:10.1103/PhysRev.30.705. 서지는 Crossref에서 확인 <span class="ref-unverified">(4.B.1의 54 eV, 0.165 nm는 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Feynman | Feynman, R. P., Leighton, R. B. & Sands, M. *The Feynman Lectures on Physics*, Vol. III, 16장 The Dependence of Amplitudes on Position <span class="ref-unverified">(장 번호와 4.C.1에 옮긴 취지는 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | OpenStax | Ling, S. J., Sanny, J. & Moebs, W. *University Physics Volume 3* (OpenStax, 2016). 6.5 De Broglie's Matter Waves, 7.1 Wave Functions, 7.3 The Schrӧdinger Equation, 7.4 The Quantum Particle in a Box. 절 제목과 7.3의 변수 분리 서술을 openstax.org에서 확인 |
| <span id="ref-9">[9]</span> | Griffiths | Griffiths, D. J. & Schroeter, D. F. *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge University Press, 2018). 1장(파동함수와 확률), 2장(정상 상태, 무한 우물, 자유 입자) <span class="ref-unverified">(장 구성 미확인)</span> |
| <span id="ref-10">[10]</span> | CODATA 2022 | $$\hbar = 1.054\,571\,817\ldots\times10^{-34}$$ J·s $$= 6.582\,119\,569\ldots\times10^{-16}$$ eV·s, $$m_e = 9.109\,383\,7139\times10^{-31}$$ kg, 1 eV $$= 1.602\,176\,634\times10^{-19}$$ J. NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). $$h$$의 도입과 값, 빛의 에너지 덩어리 $$h\nu$$ |
| NOTE 11-60-01 | [편미분]({{ '/notes/partial-derivatives/' | relative_url }}). $$\partial/\partial x$$, $$\partial/\partial t$$의 정의와 계산 규칙 |
| NOTE 11-60-02 | [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }}). gradient, divergence, Laplacian과 구좌표의 식 |
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 단위원에 의한 $$\sin$$, $$\cos$$의 정의, 주기와 위상 |
| NOTE 12-30-01 | [지수함수]({{ '/notes/exponential-function/' | relative_url }}). $$e^x$$와 자연상수 $$e$$ |
| NOTE 11-15-01 | [미분의 정의]({{ '/notes/derivative-definition/' | relative_url }}). 삼각함수와 지수함수의 미분계수 |
| NOTE 12-50-02 | [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }}). 중심력 문제에 쓰는 구좌표 $$(r, \theta, \varphi)$$ |
| NOTE 45-10-01 | [Bloch 정리]({{ '/notes/bloch-theorem/' | relative_url }}). 주기 퍼텐셜에서 시간 비의존 방정식을 푼 예 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-schrodinger.js' | relative_url }}"></script>
