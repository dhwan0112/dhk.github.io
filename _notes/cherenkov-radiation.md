---
note: "41-40-01"
subject: Physics
order: 26
date: 2026-12-02
title: "Cherenkov 복사"
tags: [Physics, Electromagnetism, Cherenkov Radiation, Particle Detection, JavaScript, Simulation]
description: "굴절률 n인 매질에서 전하가 빛의 위상 속도 c/n보다 빠르게 움직이면, 궤적의 각 점에서 나온 파면이 원뿔 위에서 겹쳐 cos θc = 1/βn 방향으로 빛이 나간다. 물에서 β → 1이면 θc = 41.4°이고, 400–700 nm 광자가 1 cm마다 약 215개 나온다. 길이 L인 궤적에서 원뿔의 각 폭은 0.886 λ/(L sin θc)이고, 문턱 운동 에너지는 전자 0.262 MeV, 뮤온 54.1 MeV, 양성자 481 MeV다."
prerequisites: [maxwell-equations-fdtd]
related: [powder-x-ray-diffraction, special-relativity, doppler-effect]
---

NOTE 41-40-01 · Cherenkov 복사
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 투명한 매질 속을 등속으로 움직이는 전하가 빛을 내는 조건 $$\beta n > 1$$과 방출각을 유도한다(Cherenkov 복사 [[1]](#ref-1)).

$$\cos\theta_c = \frac{1}{\beta n}, \qquad \beta = \frac{v}{c}$$

2. 같은 조건을 Maxwell 방정식의 평면파 해(NOTE 41-30-01)에서 다시 얻는다.
3. 궤적 길이가 원뿔의 날카로움을 정하는 관계와, 방출 광자 수를 주는 Frank–Tamm 식을 다룬다.
4. 물에서의 방출각, 광자 수, 입자별 문턱 에너지를 계산한다.

### B. 적용 범위

1. 전하는 직선 위를 일정한 속력으로 움직인다. 복사로 잃는 에너지와 매질 속 산란은 무시한다.
2. 매질은 균일하고 투명하며 자성이 없다($$\mu_r = 1$$). 3.A–3.C에서는 굴절률 $$n$$을 상수로 두고, 3.D에서 $$n(\omega)$$를 허용한다.
3. 수치는 물 $$n = 1.333$$으로 계산한다. 20 °C, 589 nm에서의 측정값은 1.33335다(Daimon & Masumura [[6]](#ref-6)).
4. 진공에서 전하가 $$c$$를 넘는 경우는 다루지 않는다. 넘는 것은 매질 속 빛의 위상 속도 $$c/n$$이다.

### C. 결과 요약

1. 전하가 지나간 각 점에서 나온 구면파는 반지름이 $$(c/n)\,\Delta t$$, 전하까지의 거리가 $$v\,\Delta t$$다. 둘의 비 $$1/\beta n$$이 1보다 작을 때만 구면파들이 공통 접면(원뿔)을 가진다(그림 1, 그림 2).
2. 파면의 진행 방향은 궤적과 $$\theta_c = \arccos(1/\beta n)$$을 이룬다. 물에서 $$\beta \to 1$$이면 41.4°다.
3. 길이 $$L$$인 궤적이 내는 빛의 각 분포는 $$\theta_c$$에 봉우리를 가진 $$\mathrm{sinc}^2$$ 꼴이고, 반치폭은 $$0.886\,\lambda/(L\sin\theta_c)$$다. $$L = 100\lambda$$에서 0.77°다(그림 3, 4.C).
4. 단위 길이·단위 파장당 광자 수는 $$2\pi\alpha z^2\sin^2\theta_c/\lambda^2$$이다(Frank–Tamm [[2]](#ref-2)). 물에서 $$\beta = 1$$인 단위 전하는 400–700 nm 광자를 1 cm마다 약 215개 낸다(4.B).
5. 문턱은 속력 $$\beta_t = 1/n$$으로 정해지므로 문턱 운동 에너지는 정지 질량에 비례한다. 물에서 전자 0.262 MeV, 뮤온 54.1 MeV, 양성자 481 MeV다(그림 5).

## 2. 준비 정보

### A. 필요한 개념

1. 매질 속 전자기파의 위상 속도 $$c/n$$(NOTE 41-30-01).
2. Huygens 원리, 평면파의 파수 벡터.
3. 특수상대성이론의 $$\gamma = 1/\sqrt{1-\beta^2}$$, 운동 에너지 $$T = (\gamma - 1)mc^2$$(NOTE 48-10-01, 3.D–3.E).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 파면, 각 분포, 방출각 곡선을 페이지를 열 때 계산해 SVG로 그린다 |
| Python (NumPy, SciPy) | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-cherenkov.js`]({{ '/assets/js/notesviz-cherenkov.js' | relative_url }}) | `cherenkov-wavefronts`, `cherenkov-threshold`, `cherenkov-track-length`, `cherenkov-particles` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. Huygens 작도와 방출각

1. 전하가 $$x$$축을 따라 속력 $$v$$로 움직인다. 전하가 지나가면 그 자리의 매질이 순간적으로 편극되었다가 돌아오고, 이때 그 점에서 구면파가 나온다.
2. 시각 $$t'$$에 전하가 있던 점에서 나온 구면파는 시각 $$t$$에 반지름이 $$(c/n)(t - t')$$이다. 같은 시간 동안 전하는 $$v(t - t')$$만큼 앞으로 갔다.
3. 두 길이의 비는 방출 시각 $$t'$$과 무관하다.

$$\frac{\text{구면파의 반지름}}{\text{중심에서 전하까지의 거리}} = \frac{c/n}{v} = \frac{1}{\beta n}$$

4. $$\beta n < 1$$이면 전하는 자기가 낸 모든 구면파의 안쪽에 있다. 구면파들은 서로 만나지 않고, 공통 파면이 생기지 않는다.
5. $$\beta n > 1$$이면 전하가 모든 구면파의 바깥에 있다. 전하에서 각 구에 그은 접선은 3의 비가 같으므로 모두 같은 직선이다. 구면파들은 전하를 꼭짓점으로 하는 원뿔에 접하고, 원뿔의 반꼭지각 $$\eta$$는 $$\sin\eta = 1/\beta n$$이다.
6. 빛은 이 원뿔면에 수직으로 나아간다. 진행 방향이 궤적과 이루는 각 $$\theta_c = 90° - \eta$$가 Cherenkov 각이다.

$$\cos\theta_c = \frac{1}{\beta n}$$

<figure>
<div class="nv-player" data-nv="cherenkov-wavefronts" aria-label="Animation: a charge moves to the right at the speed c in water (beta n = 1.333); each point of its track sends out a circular wavelet at the speed c/n, and the wavelets are all tangent to two straight lines that meet at the charge; the wave normal makes 41.4 degrees with the track"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 물속에서 \(\beta = 1\)로 움직이는 전하(\(\beta n = 1.333\))와, 궤적의 점들에서 같은 시간 간격으로 나온 구면파의 단면. 붉은 선은 구면파들의 공통 접선이고, 화살표는 접선에 수직인 빛의 진행 방향이다.</figcaption>
</figure>

<figure>
<div class="nv-player" data-nv="cherenkov-threshold" aria-label="Animation: the same wavelets at one instant while beta n goes from 0.6 to 1.5; below 1 the circles are nested around the charge and do not meet, at 1 they touch at the charge, and above 1 they share two tangent lines whose opening narrows as beta n grows"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 같은 순간의 구면파를 \(\beta n\)만 0.6에서 1.5까지 바꿔 그린 것. \(\beta n < 1\)에서는 원들이 겹치지 않는다. \(\beta n = 1\)에서 전하 위치에 모이고, 그보다 크면 공통 접선이 생긴다.</figcaption>
</figure>

### B. 파수 벡터로 본 같은 조건

1. 등속 전하의 전하 밀도는 $$\rho = ze\,\delta(x - vt)\,\delta(y)\,\delta(z)$$로, $$x - vt$$만의 함수다. 각진동수 $$\omega$$ 성분을 뽑으면 $$x$$ 방향 의존성은 $$e^{i\omega x/v}$$ 하나뿐이다. 전하가 만드는 장의 $$x$$ 방향 파수는 다음으로 고정된다.

$$k_x = \frac{\omega}{v}$$

2. 매질 속에서 전하와 떨어진 곳의 장은 파동 방정식을 만족하므로 파수의 크기가 $$\lvert\mathbf k\rvert = n\omega/c$$다(NOTE 41-30-01, 3.A.3).
3. 궤적에 수직인 방향의 파수는 둘의 차로 정해진다.

$$k_\perp^2 = \frac{n^2\omega^2}{c^2} - \frac{\omega^2}{v^2} = \frac{\omega^2}{v^2}\left(\beta^2n^2 - 1\right)$$

4. $$\beta n < 1$$이면 $$k_\perp$$가 허수다. 장은 궤적에서 멀어질수록 지수적으로 줄고, 전하에 붙어 함께 움직일 뿐 에너지를 밖으로 실어 가지 않는다.
5. $$\beta n > 1$$이면 $$k_\perp$$가 실수다. 장은 궤적 밖으로 퍼지는 파동이 되고, 그 방향은 3.A.6과 같다.

$$\cos\theta = \frac{k_x}{\lvert\mathbf k\rvert} = \frac{\omega/v}{n\omega/c} = \frac{1}{\beta n}$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
진공($$n = 1$$)에서는 $$\beta < 1$$이므로 등속 전하가 복사하지 않는다. 진공에서 전하가 빛을 내려면 가속이 필요하다. Cherenkov 복사는 전하가 가속하지 않아도 나오는 복사다.
</div>

### C. 궤적 길이와 원뿔의 날카로움

1. 궤적이 $$0 \le x \le L$$로 유한하다고 둔다. 먼 곳의 방향 $$\theta$$에서 보면, 위치 $$x$$에서 나온 파는 방출 시각에서 오는 위상 $$\omega x/v$$와 경로차에서 오는 위상 $$-kx\cos\theta$$를 가진다($$k = n\omega/c = 2\pi/\lambda$$, $$\lambda$$는 매질 속 파장).
2. 궤적 전체를 더한 진폭은 다음과 같다.

$$\int_0^L e^{i(\omega/v - k\cos\theta)x}\,dx = L\,e^{iX}\,\frac{\sin X}{X}, \qquad X = \frac{\pi L}{\lambda}\left(\frac{1}{\beta n} - \cos\theta\right)$$

3. 전류가 $$x$$ 방향이므로 복사장에는 $$\sin\theta$$가 곱해진다. 세기의 각 분포는 다음 꼴이다.

$$I(\theta) \propto L^2\sin^2\theta\left(\frac{\sin X}{X}\right)^2$$

4. 봉우리는 $$X = 0$$, 곧 $$\cos\theta = 1/\beta n$$에 있다. $$\mathrm{sinc}^2$$의 반치폭은 $$\Delta X = 2.783$$이므로 각으로 옮기면 다음과 같다.

$$\Delta\theta_{\mathrm{FWHM}} \approx 0.886\,\frac{\lambda}{L\sin\theta_c}$$

5. 상수 0.886은 결정 크기와 회절 봉우리 폭을 잇는 Scherrer 상수(NOTE 44-20-01)와 같은 수다. 두 경우 모두 길이 $$L$$ 구간에서 균일하게 더한 파의 $$\mathrm{sinc}^2$$ 폭이기 때문이다.
6. 모든 방향으로 적분한 에너지는 $$\beta n > 1$$일 때 $$L$$이 길어지면 $$L\sin^2\theta_c$$에 비례한다. $$\beta n < 1$$일 때는 $$L$$과 무관한 값에 머문다(4.C). 이 값은 궤적의 시작과 끝에서 오는 것이고, 단위 길이당 복사는 0으로 간다.

<figure>
<div class="nv-player" data-nv="cherenkov-track-length" aria-label="Animation: angular distribution of the light from a track of length L in water with beta = 1, normalised to its peak, while L grows from 1 to 100 wavelengths; the peak moves onto the Cherenkov angle 41.4 degrees and its full width at half maximum shrinks in proportion to 1/L"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 물속 \(\beta = 1\) 전하의 궤적 길이 \(L\)을 매질 속 파장의 1배에서 100배까지 늘릴 때의 각 분포 \(I(\theta)\)(봉우리 높이로 나눈 값). 점선은 \(\theta_c = 41.4°\)다. 봉우리 폭은 \(1/L\)에 비례해 줄어든다.</figcaption>
</figure>

### D. Frank–Tamm 식과 광자 수

1. 전하 $$ze$$가 단위 길이를 지나며 단위 각진동수당 내는 에너지는 다음과 같다(Frank & Tamm [[2]](#ref-2)). 적분은 $$\beta n(\omega) > 1$$인 진동수 범위에서만 한다.

$$\frac{d^2E}{dx\,d\omega} = \frac{z^2e^2}{4\pi\varepsilon_0c^2}\,\omega\left(1 - \frac{1}{\beta^2n^2(\omega)}\right)$$

2. 괄호 안은 $$\sin^2\theta_c$$다. 3.C.6의 $$L\sin^2\theta_c$$와 같은 인자다.
3. 광자 하나의 에너지 $$\hbar\omega$$로 나누고 미세 구조 상수 $$\alpha = e^2/4\pi\varepsilon_0\hbar c$$를 쓰면 광자 수가 된다. 광자 에너지 $$E_\gamma = \hbar\omega$$ 또는 진공 파장 $$\lambda_0 = 2\pi c/\omega$$로 쓴 꼴은 PDG 식 (34.43) [[4]](#ref-4), (34.44)와 같다.

$$\frac{d^2N}{dx\,dE_\gamma} = \frac{\alpha z^2}{\hbar c}\sin^2\theta_c, \qquad \frac{d^2N}{dx\,d\lambda_0} = \frac{2\pi\alpha z^2}{\lambda_0^2}\sin^2\theta_c$$

4. 단위 파장당 광자 수가 $$1/\lambda_0^2$$에 비례한다. $$n$$이 같다면 400 nm 근처의 광자는 700 nm 근처보다 $$(700/400)^2 = 3.06$$배 많다. 물속 Cherenkov 빛이 푸르게 보이는 까닭이다.
<figure>
<img src="{{ '/images/notes/cherenkov-reed-research-reactor.jpg' | relative_url }}" alt="Photograph from above of a research reactor core under water, surrounded by a blue glow" width="800" height="1013" loading="lazy" style="max-width: 420px; width: 100%;">
<figcaption>그림 4. 물에 잠긴 Reed Research Reactor(미국 Oregon주 Reed College) 노심 둘레의 Cherenkov 빛. 사진: United States Nuclear Regulatory Commission, 퍼블릭 도메인(미국 연방 정부 저작물), <a href="https://commons.wikimedia.org/wiki/File:Cerenkov_Effect.jpg">Wikimedia Commons</a>.</figcaption>
</figure>

5. $$n$$을 상수로 두고 $$\lambda_1$$에서 $$\lambda_2$$까지 적분하면 단위 길이당 광자 수가 된다.

$$\frac{dN}{dx} = 2\pi\alpha z^2\sin^2\theta_c\left(\frac{1}{\lambda_1} - \frac{1}{\lambda_2}\right)$$

6. 물 $$n = 1.333$$, $$\beta = 1$$, $$z = 1$$, 400–700 nm에서 $$dN/dx = 0.04585 \times 0.4372 \times 10\,714\ \mathrm{cm^{-1}} = 215\ \mathrm{cm^{-1}}$$이다.
7. $$1/\lambda_0^2$$ 스펙트럼은 짧은 파장 쪽으로 끝없이 커지지 않는다. 진동수가 매질의 흡수대를 넘으면 $$n(\omega)$$가 1 아래로 내려가 $$\beta n > 1$$을 만족할 수 없다. 그래서 방출되는 전체 에너지는 유한하다.

### E. 문턱 에너지

1. 문턱 속력은 $$\beta_t = 1/n$$이다. 이때 $$\gamma_t = 1/\sqrt{1 - 1/n^2}$$이고, 물에서 $$\gamma_t = 1.5123$$이다.
2. 문턱 운동 에너지는 $$T_t = (\gamma_t - 1)\,mc^2$$로, 정지 질량에 비례한다.

| 입자 | $$mc^2$$ (MeV) | 물에서의 $$T_t$$ (MeV) |
|---|---|---|
| 전자 | 0.511 | 0.262 |
| 뮤온 | 105.66 | 54.1 |
| 양성자 | 938.27 | 480.7 |

3. 운동 에너지가 같아도 가벼운 입자일수록 $$\beta$$가 크다. 방출각을 재면 $$\beta$$를 알 수 있고, 운동량을 따로 알면 질량을 구별할 수 있다.
4. 에너지가 충분히 크면 어떤 입자든 $$\beta \to 1$$이 되어 방출각이 $$\arccos(1/n)$$에 다가간다. 물에서 41.4°다.

<figure>
<div class="nv-player" data-nv="cherenkov-particles" aria-label="Animation: Cherenkov angle in water against kinetic energy from 0.1 MeV to 10 GeV for the electron, the muon and the proton; each curve starts at its threshold, 0.262, 54.1 and 481 MeV, and rises to the same limit 41.4 degrees; a cursor sweeps the energy axis and the readout lists the three angles"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 물(\(n = 1.333\))에서 전자, 뮤온, 양성자의 운동 에너지에 따른 \(\theta_c\). 곡선이 가로축과 만나는 곳이 문턱 에너지다. 세 곡선 모두 \(\beta \to 1\)의 극한 41.4°(점선)로 모인다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 상수의 대조

1. CODATA [[9]](#ref-9) 값으로 계산한 $$\alpha/\hbar c$$는 $$369.8\ \mathrm{eV^{-1}cm^{-1}}$$이다. PDG 식 (34.43) [[4]](#ref-4)의 $$370\sin^2\theta_c\ \mathrm{eV^{-1}cm^{-1}}$$와 같다.
2. $$n = 1.333$$에서 $$\arccos(1/n) = 41.39°$$, $$\sin^2\theta_c = 0.4372$$다.

### B. 물에서의 방출각과 광자 수

전자의 운동 에너지 $$T$$에 따른 값이다. 광자 수는 3.D.5의 식($$n = 1.333$$, 400–700 nm)으로 계산했다.

| $$T$$ (MeV) | $$\beta$$ | $$\theta_c$$ | $$dN/dx$$ (cm⁻¹) |
|---|---|---|---|
| 0.5 | 0.8629 | 29.6° | 120 |
| 1 | 0.9411 | 37.1° | 179 |
| 2 | 0.9791 | 40.0° | 203 |
| 10 | 0.9988 | 41.3° | 214 |
| $$\beta = 1$$ | 1 | 41.4° | 215 |

1. 굴절률의 파장 의존성을 넣어 식 (34.44)를 수치 적분하면 $$\beta = 1$$에서 216 cm⁻¹이다(Daimon & Masumura의 20 °C 분산식, $$n$$은 400 nm에서 1.3436, 700 nm에서 1.3305). 상수 $$n$$으로 구한 값과 0.7 % 차이다.
2. 같은 조건에서 이 광자들이 실어 가는 에너지는 527 eV/cm다.

### C. 유한한 궤적의 각 분포

1. 그림 3과 같은 식으로 구한 봉우리 위치와 반치폭을 3.C.4의 근사식과 비교했다($$\beta n = 1.333$$).

| $$L/\lambda$$ | 봉우리 위치 | 반치폭(수치) | $$0.886\,\lambda/(L\sin\theta_c)$$ |
|---|---|---|---|
| 3 | 45.3° | 22.0° | 25.6° |
| 10 | 41.8° | 7.55° | 7.68° |
| 30 | 41.4° | 2.55° | 2.56° |
| 100 | 41.4° | 0.768° | 0.768° |

2. $$J(L) = \int L^2\sin^2\theta\,(\sin X/X)^2\,d\Omega$$를 수치 적분해 3.C.6을 확인했다. $$\beta n > 1$$에서 $$L \to \infty$$의 극한은 $$2\pi\lambda L\sin^2\theta_c$$다.

| $$L/\lambda$$ | $$J/\lambda^2$$ ($$\beta n = 1.333$$) | 극한값과의 비 | $$J/\lambda^2$$ ($$\beta n = 0.9$$) |
|---|---|---|---|
| 2 | 5.12 | 0.932 | 0.930 |
| 10 | 27.1 | 0.987 | 0.821 |
| 50 | 137.0 | 0.997 | 0.809 |
| 200 | 549.1 | 0.999 | 0.810 |

3. 문턱 위에서는 $$J$$가 $$L$$에 비례해 커지고, 문턱 아래에서는 $$L$$을 100배 늘려도 0.81 근처에 머문다.

### D. 그림 확인

1. 그림 1의 읽음 줄이 4.A.2의 41.4°와 같은지 본다.
2. 그림 2에서 공통 접선이 $$\beta n = 1$$을 넘는 순간부터 나타나는지 본다.
3. 그림 5에서 200 MeV일 때 전자 41.4°, 뮤온 36.9°, 양성자는 문턱 아래인지 본다. 1 GeV에서 양성자는 31.0°다.

### E. 실제와 다른 점

1. 실제 매질은 분산이 있다. 물에서 $$\beta = 1$$일 때 $$\theta_c$$는 700 nm에서 41.27°, 400 nm에서 41.90°로 0.6° 넓게 퍼진다. 3.C의 회절 폭은 궤적 1 cm, 진공 파장 500 nm에서 0.003°이므로, 눈에 보이는 궤적에서는 분산이 폭을 정한다.
2. 전자는 물속에서 여러 번 산란해 궤적이 휘고, 에너지를 잃으며 느려진다. 고리의 가장자리가 흐려지고, 문턱 근처에서는 방출이 곧 멈춘다.
3. Cherenkov 복사로 잃는 에너지는 이온화로 잃는 에너지에 비해 작아 에너지 손실에서는 중요하지 않다(PDG §34.7 [[4]](#ref-4)).
4. 자외선 쪽에서는 물의 흡수가 커진다. 검출되는 광자 수는 매질의 투과율과 검출기의 감도를 3.D.3의 식에 곱해 적분해야 한다.

## 5. 종료

### A. 결과 정리

1. 매질 속에서 전하의 속력이 빛의 위상 속도 $$c/n$$을 넘으면, 궤적의 각 점에서 나온 파가 $$\cos\theta_c = 1/\beta n$$ 방향에서만 같은 위상으로 더해져 빛이 나간다.
2. 같은 조건은 전하가 정하는 $$k_x = \omega/v$$와 매질이 정하는 $$\lvert\mathbf k\rvert = n\omega/c$$가 실수 $$k_\perp$$로 이어질 조건이다.
3. 원뿔의 각 폭은 궤적 길이에 반비례하고, 광자 수는 궤적 길이와 $$\sin^2\theta_c$$에 비례하며 단위 파장당 $$1/\lambda_0^2$$로 분포한다.
4. 문턱 운동 에너지는 정지 질량에 비례하므로, 문턱과 방출각으로 입자의 속력과 종류를 가려낼 수 있다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Cherenkov | Čerenkov, P. A. (1937). Visible Radiation Produced by Electrons Moving in a Medium with Velocities Exceeding that of Light. *Phys. Rev.* 52, 378–379. doi:10.1103/PhysRev.52.378 |
| <span id="ref-2">[2]</span> | Frank & Tamm | Frank, I. M. & Tamm, I. E. (1937). Coherent Visible Radiation of Fast Electrons Passing Through Matter. 재수록: Tamm, I. E. *Selected Papers* (Springer, 1991), pp. 29–35. doi:10.1007/978-3-642-74626-0_2. 원 게재지 *C. R. Acad. Sci. URSS* 14, 109 <span class="ref-unverified">(원 게재지 권·쪽 미확인)</span> |
| <span id="ref-3">[3]</span> | Tamm | Tamm, I. (1939). *J. Phys. U.S.S.R.* 1, 439. 분산 매질과 유한한 궤적에서의 복사 <span class="ref-unverified">(제목과 유한 궤적 식의 수록 여부 미확인, 서지는 PDG 참고 문헌 [82]에서 확인)</span> |
| <span id="ref-4">[4]</span> | PDG | Navas, S. et al. (Particle Data Group) (2024). Review of Particle Physics. *Phys. Rev. D* 110, 030001. 34장 Passage of Particles Through Matter, §34.7.1 Optical Cherenkov radiation: 식 (34.41) 방출각, (34.43)–(34.44) 광자 수. pdg.lbl.gov |
| <span id="ref-5">[5]</span> | Jackson | Jackson, J. D. *Classical Electrodynamics*, 3rd ed. (Wiley, 1998), §13.4 Cherenkov Radiation <span class="ref-unverified">(절 번호 미확인)</span> |
| <span id="ref-6">[6]</span> | Daimon & Masumura | Daimon, M. & Masumura, A. (2007). Measurement of the refractive index of distilled water from the near-infrared region to the ultraviolet region. *Appl. Opt.* 46, 3811–3820. doi:10.1364/AO.46.003811. 20.0 °C 분산식 계수는 refractiveindex.info 데이터베이스에 실린 값을 썼다 |
| <span id="ref-7">[7]</span> | NRC 사진 | United States Nuclear Regulatory Commission. Cerenkov Effect(Reed Research Reactor 노심). Wikimedia Commons, File:Cerenkov_Effect.jpg, 퍼블릭 도메인(PD-USGov). 그림 4 |
| <span id="ref-8">[8]</span> | Nobel | The Nobel Prize in Physics 1958. Cherenkov, Frank, Tamm, "for the discovery and the interpretation of the Cherenkov effect". nobelprize.org/prizes/physics/1958/summary |
| <span id="ref-9">[9]</span> | CODATA | $$\alpha^{-1} = 137.035\,999$$, $$\hbar c = 197.326\,980$$ MeV·fm, $$m_ec^2 = 0.510\,998\,95$$ MeV, $$m_\mu c^2 = 105.658\,376$$ MeV, $$m_pc^2 = 938.272\,088$$ MeV (NIST CODATA 권장값) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 굴절률 $$n$$인 판 안에서 펄스가 $$c/n$$으로 진행함을 수치로 확인 |
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). Lorentz 인자와 운동 에너지 |
| NOTE 44-20-01 | [분말 X선 회절]({{ '/notes/powder-x-ray-diffraction/' | relative_url }}). 유한한 크기에서 오는 봉우리 폭과 상수 0.886(Scherrer 식) |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cherenkov.js' | relative_url }}"></script>
