---
note: "48-20-01"
subject: Physics
order: 46
date: 2026-12-02
title: "일반상대성이론"
tags: [Physics, Relativity, General Relativity, Equivalence Principle, Gravitational Time Dilation, Schwarzschild Metric, JavaScript, Simulation]
description: "자유 낙하하는 좁은 실험실에서는 중력이 사라진다는 등가 원리에서, 높은 곳의 시계가 gh/c²만큼 빨리 간다는 결과가 나온다. 지상 1 m마다 1.09 × 10⁻¹⁶이고, GPS 위성의 시계는 속력으로 하루 7.2 μs 느려지고 높이로 45.7 μs 빨라져 38.5 μs 앞선다. Schwarzschild 해에서 태양 가장자리를 스치는 빛은 1.75″ 휘고, 수성의 근일점은 100년에 42.98″ 나아간다."
prerequisites: [special-relativity, length-contraction-and-time-dilation]
related: [lorentz-transformation, nabla-operator, cylindrical-and-spherical-coordinates, cosmic-microwave-background, redshift-and-blueshift]
---

NOTE 48-20-01 · 일반상대성이론
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 등가 원리를 적고, 가속하는 상자 속의 빛으로 중력이 빛과 시계에 미치는 영향을 유도한다.

$$\frac{\Delta f}{f} = -\frac{gh}{c^2}$$

2. 중력을 시공간의 곡률로 적는 Einstein 방정식과, 구대칭 질량 바깥의 Schwarzschild 해를 소개한다.
3. Schwarzschild 해에서 빛의 휨, 근일점 이동, 중력 시간 팽창의 값을 계산한다.
4. 위성 시계에서 속력과 높이의 두 효과를 더한다.

### B. 적용 범위

1. Einstein 방정식과 Schwarzschild 해는 유도하지 않고 결과를 적는다. 텐서 계산은 다루지 않는다.
2. 3.B와 3.F는 약한 중력($$GM/rc^2 \ll 1$$)과 느린 속력($$v \ll c$$)의 근사다. 지구와 태양 둘레에서 이 근사의 오차는 4.A의 값의 제곱 정도다.
3. 3.D–3.E의 질량은 구대칭이고 돌지 않으며 전하가 없다.
4. 블랙홀 내부, 중력파의 파형, 우주론은 다루지 않는다.

### C. 결과 요약

1. 위로 가속하는 상자를 가로지르는 빛은 상자 안에서 보면 아래로 휜다. 등가 원리에 따라 중력 속에서도 빛은 휜다(그림 1).
2. 높이 $$h$$만큼 위에 있는 시계는 $$gh/c^2$$만큼 빨리 간다. 지상에서 1 m에 $$1.09 \times 10^{-16}$$, 22.5 m에 $$2.46 \times 10^{-15}$$다.
3. 원 궤도의 시계는 지상 시계에 대해 $$\dfrac{GM}{c^2}\left(\dfrac1R - \dfrac{3}{2r}\right)$$의 비율로 앞선다. $$r = 1.5R$$에서 0이고, GPS 궤도에서 하루 +38.5 μs, 국제우주정거장 높이에서 하루 −24.5 μs다(그림 4).
4. Schwarzschild 반지름은 $$r_s = 2GM/c^2$$이다. 태양은 2.95 km, 지구는 8.87 mm다.
5. 충돌 변수 $$b$$로 지나가는 빛은 $$4GM/c^2b = 2r_s/b$$만큼 휜다. 태양 가장자리에서 1.75″다. $$b$$가 $$r_s$$의 몇 배 수준이면 이 식보다 많이 휘고, $$b < 2.60\,r_s$$인 빛은 빠져나오지 못한다(그림 2).
6. 궤도의 근일점은 한 바퀴에 $$6\pi GM/[c^2a(1 - e^2)]$$만큼 나아간다. 수성은 한 바퀴에 0.1035″, 100년에 42.98″다(그림 3).

## 2. 준비 정보

### A. 필요한 개념

1. 특수상대성이론의 두 가정과 관성계(NOTE 48-10-01).
2. 시간 팽창과 고유 시간(NOTE 48-10-03, 3.A와 3.E).
3. Newton의 중력 퍼텐셜 $$\Phi = -GM/r$$, 원 궤도의 속력 $$v^2 = GM/r$$.
4. 구좌표 $$(r, \theta, \varphi)$$(NOTE 12-50-02), Laplacian(NOTE 11-60-02).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1–4. 그림 2와 그림 3은 3.D.6의 궤도 방정식을 4차 Runge–Kutta 방법으로 적분한다 |
| Python | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-relativity.js`]({{ '/assets/js/notesviz-relativity.js' | relative_url }}) | `gr-elevator`, `gr-clock-rate`, `gr-light-deflection`, `gr-perihelion` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 등가 원리

1. Newton 역학에서 질량은 두 자리에 나온다. $$F = m_ia$$의 관성 질량과 $$F = m_gg$$의 중력 질량이다. 두 질량이 같으므로 모든 물체는 같은 가속도 $$g$$로 떨어진다.
2. 그래서 자유 낙하하는 좁은 실험실 안에서는 물체들이 서로에 대해 가속하지 않는다. 실험실 안에서는 중력이 없는 관성계와 구별할 수 없다.
3. 거꾸로, 중력이 없는 곳에서 가속도 $$a$$로 가속하는 실험실은 균일한 중력 $$g = a$$ 속에 정지한 실험실과 구별할 수 없다. Einstein은 이 동등함이 역학뿐 아니라 모든 물리 법칙에 성립한다고 두었다(등가 원리).
4. 폭 $$w$$인 상자가 위로 가속한다. 빛이 한쪽 벽에서 수평으로 들어온다. 바깥의 관성계에서 빛은 직선으로 가고, 건너가는 $$T = w/c$$ 동안 상자의 바닥은 $$aT^2/2$$만큼 올라온다.
5. 상자 안에서 보면 빛이 $$aT^2/2$$만큼 아래로 처진다. 등가 원리에 따라 중력 $$g$$ 속에 정지한 상자에서도 빛은 다음만큼 처진다.

$$\Delta y = \frac{g\,w^2}{2c^2}$$

6. 지상에서 $$w = 1$$ m이면 $$5.5 \times 10^{-17}$$ m다. 실험실에서는 보이지 않고, 별빛이 태양 곁을 지날 때 드러난다(3.E).

<figure>
<div class="nv-player" data-nv="gr-elevator" aria-label="Animation in two panels: on the left a box accelerates upward while a light pulse crosses it along a straight horizontal line, so the floor rises toward the light; on the right the same motion drawn in the frame of the box, where the light follows a parabola that drops by the same amount, as it would in a box at rest in a gravitational field g equal to a"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위로 가속하는 상자를 가로지르는 빛. 왼쪽은 바깥의 관성계에서 본 것이고(점선은 처음 위치), 오른쪽은 상자 안에서 본 것이다. 상자 안에서 본 경로는 중력 \(g = a\) 속에 정지한 상자에서의 경로와 같다. 처지는 양은 실제보다 크게 그렸다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
등가 원리는 좁은 영역에서만 성립한다. 넓은 실험실에서는 양쪽 끝의 물체가 지구 중심을 향해 조금씩 다른 방향으로 떨어지고, 위아래의 물체는 다른 가속도로 떨어진다. 이 조석 효과는 자유 낙하로 없앨 수 없고, 3.C의 곡률에 해당한다.
</div>

### B. 중력 시간 팽창

1. 높이 $$h$$인 상자가 위로 $$a$$로 가속한다. 바닥의 광원이 진동수 $$f$$의 빛을 위로 보낸다.
2. 빛이 천장에 닿는 데 $$h/c$$가 걸린다. 그동안 천장의 속력은 빛이 떠날 때의 바닥보다 $$\Delta v = ah/c$$만큼 커졌다.
3. 천장은 광원에서 멀어지는 관측자와 같다. $$\Delta v \ll c$$일 때 Doppler 효과로 진동수가 다음만큼 낮아진다.

$$\frac{\Delta f}{f} = -\frac{\Delta v}{c} = -\frac{ah}{c^2}$$

4. 등가 원리에 따라 중력 $$g$$ 속에 정지한 상자에서도 같다. 아래에서 위로 올라온 빛은 진동수가 $$gh/c^2$$만큼 낮다(중력 적색편이).
5. 바닥의 시계가 1초에 $$f$$번 신호를 보내면 천장에는 1초에 $$f(1 - gh/c^2)$$번 도착한다. 두 시계는 서로 정지해 있으므로 신호가 쌓이거나 사라지지 않는다. 천장의 시계가 바닥의 시계보다 빨리 가는 것이다.

$$\frac{d\tau_{\text{위}}}{d\tau_{\text{아래}}} = 1 + \frac{gh}{c^2}$$

6. 중력이 균일하지 않으면 $$gh$$ 자리에 중력 퍼텐셜의 차 $$\Delta\Phi$$가 온다. 질량 $$M$$에서 먼 곳의 시계가 재는 시간을 $$t$$라 하면, 거리 $$r$$에 정지한 시계는 다음과 같이 간다.

$$\frac{d\tau}{dt} = 1 + \frac{\Phi}{c^2} = 1 - \frac{GM}{rc^2}$$

7. 지상에서 $$g/c^2 = 1.09 \times 10^{-16}\ \mathrm{m^{-1}}$$이다. 높이 차에 따른 값은 다음과 같다.

| 높이 차 | $$gh/c^2$$ | 비고 |
|---|---|---|
| 1 m | $$1.09 \times 10^{-16}$$ | 광학 원자시계로 1 m 이하의 높이 차에서 측정(Chou 외 [[8]](#ref-8)) |
| 22.5 m | $$2.46 \times 10^{-15}$$ | Pound & Rebka의 탑 |
| 8848 m | $$9.65 \times 10^{-13}$$ | 1년에 30 μs |

### C. 휜 시공간과 Einstein 방정식

1. 특수상대성이론에서 두 사건 사이의 간격은 $$ds^2 = -c^2dt^2 + dx^2 + dy^2 + dz^2$$이고, 힘을 받지 않는 물체의 세계선은 직선이다(NOTE 48-10-02, 3.B. 여기서는 부호를 반대로 적는다).
2. 중력이 있으면 자유 낙하하는 관성계를 좁은 영역마다 따로 잡아야 하고, 이웃한 관성계들이 서로 가속한다. 이 상황을 휜 시공간으로 적는다. 간격은 자리마다 달라지는 계수 $$g_{\mu\nu}$$(계량)로 쓴다.

$$ds^2 = \sum_{\mu,\nu} g_{\mu\nu}\,dx^\mu dx^\nu$$

3. 중력만 받는 물체는 휜 시공간에서 가장 곧은 세계선(측지선)을 따른다. 두 사건 사이에서 고유 시간이 극값이 되는 경로다. 중력은 힘이 아니라 시공간의 기하다.
4. 계량은 물질과 에너지의 분포가 정한다. Einstein 방정식의 좌변은 계량의 2계 미분으로 만든 곡률이고, 우변의 $$T_{\mu\nu}$$는 에너지와 운동량의 밀도와 흐름이다.

$$G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}$$

5. 약한 중력과 느린 속력의 극한에서 $$g_{tt} \approx -(1 + 2\Phi/c^2)$$이고, Einstein 방정식은 Newton 중력의 Poisson 방정식으로 돌아간다. $$\nabla^2$$은 Laplacian이다(NOTE 11-60-02).

$$\nabla^2\Phi = 4\pi G\rho$$

6. 균일하게 팽창하는 우주에 같은 방정식을 적용한 결과가 [우주배경복사 노트]({{ '/notes/cosmic-microwave-background/' | relative_url }})의 3.C에서 쓴 팽창과 온도의 관계다.

### D. Schwarzschild 해

1. 질량 $$M$$인 구대칭 물체 바깥의 진공에서 Einstein 방정식($$\Lambda = 0$$)의 해는 다음과 같다(Schwarzschild [[3]](#ref-3)). 좌표는 구좌표 $$(r, \theta, \varphi)$$와 먼 곳의 시계가 재는 시간 $$t$$다.

$$ds^2 = -\left(1 - \frac{r_s}{r}\right)c^2dt^2 + \frac{dr^2}{1 - r_s/r} + r^2\left(d\theta^2 + \sin^2\theta\,d\varphi^2\right), \qquad r_s = \frac{2GM}{c^2}$$

2. $$r_s$$가 Schwarzschild 반지름이다. 태양 2.95 km, 지구 8.87 mm로, 두 천체의 실제 반지름보다 훨씬 작다. 해는 물체 바깥에서만 쓴다.
3. $$r$$에 정지한 시계는 $$dr = d\theta = d\varphi = 0$$이므로 다음과 같이 간다. $$r \gg r_s$$에서 3.B.6의 식이 된다.

$$\frac{d\tau}{dt} = \sqrt{1 - \frac{r_s}{r}} \approx 1 - \frac{GM}{rc^2}$$

4. 물체가 $$r_s$$ 안으로 수축해 있으면 $$r = r_s$$가 사건의 지평선이다. 그 안에서 나온 빛은 바깥에 닿지 못한다(블랙홀).
5. $$r \to \infty$$에서 계량은 3.C.1의 평평한 시공간이 된다.
6. 이 계량의 측지선을 한 평면에서 $$u = 1/r$$과 각 $$\varphi$$로 적으면 다음 궤도 방정식을 얻는다. $$h$$는 단위 질량의 각운동량이다.

$$\text{물체:}\quad \frac{d^2u}{d\varphi^2} + u = \frac{GM}{h^2} + \frac{3GM}{c^2}u^2, \qquad \text{빛:}\quad \frac{d^2u}{d\varphi^2} + u = \frac{3GM}{c^2}u^2$$

7. 물체의 식에서 $$3GMu^2/c^2$$ 항을 빼면 Newton 역학의 궤도 방정식이고, 해는 닫힌 타원 $$u = (GM/h^2)(1 + e\cos\varphi)$$다. 빛의 식에서 이 항을 빼면 해는 직선 $$u = \sin\varphi/b$$다.

### E. 빛의 휨과 근일점 이동

1. 빛의 식을 우변이 작다고 보고 푼다. 직선 $$u_0 = \sin\varphi/b$$를 우변에 넣으면 1차 보정까지의 해는 다음과 같다.

$$u = \frac{\sin\varphi}{b} + \frac{GM}{c^2b^2}\left(1 + \cos^2\varphi\right)$$

2. 빛이 멀리서 들어오고 나가는 방향은 $$u = 0$$인 각이다. 직선에서는 $$\varphi = 0$$과 $$\pi$$이고, 보정이 있으면 양쪽이 $$\delta/2$$씩 벌어진다. $$\varphi = -\delta/2$$를 넣고 작은 각 근사를 쓴다.

$$-\frac{\delta}{2b} + \frac{2GM}{c^2b^2} = 0 \quad\Longrightarrow\quad \delta = \frac{4GM}{c^2b} = \frac{2r_s}{b}$$

3. 태양 가장자리를 스치는 빛은 $$b = R_\odot$$에서 $$\delta = 1.75''$$다. 빛을 속력 $$c$$의 입자로 보고 Newton 역학으로 계산하면 이 값의 절반인 0.87″가 나온다. 나머지 절반은 공간의 휨에서 온다.
4. 1919년 개기 일식 때 Dyson, Eddington, Davidson이 태양 곁 별들의 위치를 재어 1.75″에 가까운 값을 얻었다 <span class="ref-unverified">(두 관측지의 측정값 1.98″ ± 0.12″, 1.61″ ± 0.30″는 원문에서 대조하지 못함)</span>.
5. $$b$$가 $$r_s$$의 몇 배이면 1차 식이 맞지 않는다. 궤도 방정식을 그대로 적분하면 $$b = 5\,r_s$$에서 33.8°로, $$2r_s/b = 22.9°$$의 1.48배다. $$b < (3\sqrt3/2)\,r_s = 2.598\,r_s$$인 빛은 질량에 붙잡힌다. 빛이 원을 그릴 수 있는 반지름은 $$1.5\,r_s$$다.

<figure>
<div class="nv-player" data-nv="gr-light-deflection" aria-label="Animation: a light ray comes in from the left past a mass drawn as a filled disc of radius rs with a dashed circle at 1.5 rs; as the impact parameter b shrinks from 12 rs to 2.8 rs the ray bends more and more, and the readout compares the integrated deflection with the weak-field value 2 rs over b: 10.9 against 9.5 degrees at 12 rs, 33.8 against 22.9 degrees at 5 rs, 131.7 against 40.9 degrees at 2.8 rs"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. Schwarzschild 해에서 충돌 변수 \(b\)로 들어오는 빛의 경로. 3.D.6의 식을 그대로 적분한 것이다. 검은 원은 \(r = r_s\), 점선 원은 \(r = 1.5\,r_s\), 가는 점선은 휘지 않았을 때의 직선이다. 읽음 줄에서 적분한 휨각과 \(2r_s/b\)를 비교한다.</figcaption>
</figure>

6. 물체의 식에서는 $$3GMu^2/c^2$$ 항이 궤도의 각진동수를 1에서 조금 낮춘다. $$\varepsilon = 3(GM/hc)^2$$이라 두면 1차까지의 해는 다음과 같다.

$$u \approx \frac{GM}{h^2}\left[1 + e\cos\big((1 - \varepsilon)\varphi\big)\right]$$

7. 근일점에서 다음 근일점까지 $$\varphi$$는 $$2\pi/(1 - \varepsilon) \approx 2\pi + 2\pi\varepsilon$$만큼 돈다. Newton 궤도에서 $$h^2/GM = a(1 - e^2)$$이므로 한 바퀴마다 근일점이 나아가는 각은 다음과 같다.

$$\Delta\varphi = 2\pi\varepsilon = \frac{6\pi GM}{c^2a\,(1 - e^2)}$$

8. 수성은 $$a = 5.7909 \times 10^{10}$$ m, $$e = 0.20563$$이다. 한 바퀴에 0.1035″, 100년 동안의 415바퀴에 42.98″다.
9. 수성의 근일점은 다른 행성의 인력으로도 움직인다. 그 몫을 Newton 역학으로 계산해 빼도 100년에 약 43″가 남는다는 사실은 19세기부터 알려져 있었다. 일반상대성이론은 이 값을 새 상수 없이 준다 <span class="ref-unverified">(관측된 초과량의 값은 원문에서 대조하지 못함)</span>.

<figure>
<div class="nv-player" data-nv="gr-perihelion" aria-label="Animation: a body orbits a central mass on a rosette; each time it returns to its closest approach a red dot marks the perihelion, and successive dots are turned by 33.8 degrees in the direction of the motion; the dashed curve is the closed Newtonian ellipse from the same starting point"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(h^2/GM = 40\,GM/c^2\)인 궤도를 3.D.6의 식으로 적분한 것. 붉은 점은 근일점이다. 점선은 같은 근일점에서 같은 각운동량으로 출발한 Newton 궤도(이심률 0.5)다. 효과가 보이도록 수성보다 약 백만 배 강한 조건을 골랐다. 이 조건에서는 한 바퀴에 33.8° 나아가 1차 식의 27.0°보다 크다(4.B).</figcaption>
</figure>

### F. 위성의 시계

1. 약한 중력 속에서 속력 $$v$$로 움직이는 시계는 높이의 효과(3.B.6)와 속력의 효과(NOTE 48-10-03, 3.A)를 함께 받는다. $$v \ll c$$에서 $$1/\gamma \approx 1 - v^2/2c^2$$이다.

$$\frac{d\tau}{dt} = 1 - \frac{GM}{rc^2} - \frac{v^2}{2c^2}$$

2. 반지름 $$r$$인 원 궤도에서 $$v^2 = GM/r$$이다.

$$\left.\frac{d\tau}{dt}\right|_{\text{궤도}} = 1 - \frac{3GM}{2rc^2}$$

3. 지상의 시계는 지구 자전을 무시하면 $$1 - GM/Rc^2$$로 간다. 위성 시계가 지상 시계보다 앞서는 비율은 다음과 같다.

$$\frac{GM}{c^2}\left(\frac{1}{R} - \frac{3}{2r}\right)$$

4. $$r = 1.5R$$(고도 3186 km)에서 두 효과가 상쇄된다. 그보다 낮으면 속력 때문에 위성 시계가 늦고, 높으면 높이 때문에 앞선다.
5. GPS 위성은 $$r = 26\,562$$ km, $$v = 3.87$$ km/s다. 속력으로 하루 7.2 μs 늦어지고 높이로 하루 45.7 μs 앞서서, 합하면 하루 38.5 μs 앞선다.
6. 이 차이를 보정하지 않으면 거리 오차가 하루에 $$38.5\ \mathrm{\mu s} \times c = 11.5$$ km씩 쌓인다. GPS 위성의 시계는 발사 전에 진동수를 $$4.4647 \times 10^{-10}$$만큼 낮춰 둔다(Ashby [[9]](#ref-9), 식 (36)).

<figure>
<div class="nv-player" data-nv="gr-clock-rate" aria-label="Animation: microseconds gained per day by a clock in a circular Earth orbit against a ground clock, plotted against orbit radius from 1 to 7 Earth radii; the speed term is negative and shrinks with radius, the height term is positive and grows, and their sum crosses zero at 1.5 radii; markers show the space station at minus 24.5, GPS at plus 38.5 and geostationary orbit at plus 46.5 microseconds per day"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 원 궤도의 시계가 지상 시계보다 하루에 앞서는 시간. 붉은 곡선은 속력의 효과, 푸른 곡선은 높이의 효과, 검은 곡선은 합이다. 세로 점선은 국제우주정거장(고도 420 km), GPS, 정지 궤도다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 근사의 크기

| 대상 | $$GM/rc^2$$ | $$r_s$$ |
|---|---|---|
| 지구 표면 | $$6.96 \times 10^{-10}$$ | 8.87 mm |
| 태양 표면 | $$2.12 \times 10^{-6}$$ | 2.95 km |
| 수성 궤도($$r = a$$) | $$2.55 \times 10^{-8}$$ | |

1. 지구 표면의 시계는 먼 곳의 시계보다 $$6.96 \times 10^{-10}$$만큼 느리다. 1년에 22 ms다.
2. 약한 중력 근사에서 버린 항은 이 값들의 제곱 정도다. 지구에서 $$10^{-19}$$ 수준이다.

### B. 궤도 방정식의 적분과 1차 식

1. 그림 2의 적분으로 구한 휨각을 $$2r_s/b$$와 비교했다. 빛은 $$2000\,r_s$$ 떨어진 곳에서 출발시켰다.

| $$b/r_s$$ | 적분한 휨각 | $$2r_s/b$$ | 비 |
|---|---|---|---|
| 100 | 1.163° | 1.146° | 1.015 |
| 20 | 6.19° | 5.73° | 1.081 |
| 12 | 10.93° | 9.55° | 1.145 |
| 5 | 33.8° | 22.9° | 1.476 |
| 3 | 98.5° | 38.2° | 2.58 |
| 2.8 | 131.7° | 40.9° | 3.22 |
| 2.59 | 붙잡힘 | | |

2. 태양 가장자리는 $$b/r_s = 2.36 \times 10^5$$이다. 1차 식과의 차이는 $$10^{-5}$$ 수준이므로 1.75″를 그대로 쓴다.
3. 그림 3의 적분으로 구한 근일점 이동을 $$6\pi GM/c^2p$$와 비교했다. $$p = h^2/GM$$이고, 출발점은 $$r = p/(1 + e)$$의 근일점이다.

| $$p$$ ($$GM/c^2$$ 단위) | $$e$$ | 적분한 이동(한 바퀴) | 1차 식 | 비 |
|---|---|---|---|---|
| 4000 | 0.2 | 0.2705° | 0.2700° | 1.002 |
| 400 | 0.5 | 2.754° | 2.700° | 1.020 |
| 40 | 0.5 | 33.8° | 27.0° | 1.252 |

4. 수성은 $$p = 3.76 \times 10^7\ GM/c^2$$이다. 1차 식의 오차는 $$10^{-7}$$ 수준이다.

### C. 위성 시계의 값

| 궤도 | $$r/R$$ | 속력의 효과 (μs/일) | 높이의 효과 (μs/일) | 합 (μs/일) |
|---|---|---|---|---|
| 국제우주정거장(고도 420 km) | 1.066 | −28.2 | +3.7 | −24.5 |
| GPS | 4.169 | −7.2 | +45.7 | +38.5 |
| 정지 궤도 | 6.618 | −4.5 | +51.1 | +46.5 |

1. GPS의 합 38.5 μs/일은 비율로 $$4.457 \times 10^{-10}$$이다. Ashby의 값 $$4.4647 \times 10^{-10}$$(38.6 μs/일)과 0.2 % 차이다.
2. 차이는 3.F.3에서 무시한 것들에서 온다. Ashby는 지상 시계의 퍼텐셜에 지구 자전과 지구의 편평도를 넣는다. 적도에서 자전 속력 465 m/s의 효과는 $$1.2 \times 10^{-12}$$이다.

### D. 실험 근거

| 실험 | 확인한 것 |
|---|---|
| Dyson, Eddington, Davidson (1920) [[4]](#ref-4) | 1919년 일식에서 태양 곁 별빛의 휨 |
| Pound & Rebka (1960) [[5]](#ref-5) | 탑의 위아래 사이에서 감마선의 중력 적색편이 |
| Shapiro (1964) [[6]](#ref-6) | 태양 곁을 지나는 레이더 신호의 시간 지연(제안) |
| Hafele & Keating (1972) | 여객기에 실은 원자시계. 속력과 높이의 효과를 합한 예측과 일치(NOTE 48-10-03, 4.C) |
| Vessot 외 (1980) [[7]](#ref-7) | 로켓에 실은 수소 메이저 시계로 중력 적색편이 측정 |
| Chou 외 (2010) [[8]](#ref-8) | 광학 원자시계로 1 m 이하의 높이 차에서 시계의 차이 측정 |
| LIGO (2016) [[11]](#ref-11) | 2015년 9월 14일, 두 블랙홀의 병합에서 나온 중력파 검출. 변형률의 최댓값 $$1.0 \times 10^{-21}$$ |

### E. 그림 확인

1. 그림 1의 두 그림에서 빛이 벽에 닿는 순간, 왼쪽에서 상자가 올라온 거리와 오른쪽에서 빛이 처진 거리가 같은지 본다.
2. 그림 2에서 $$b = 5.00\,r_s$$일 때 33.8°와 22.9°인지 본다.
3. 그림 3의 읽음 줄이 33.8°와 27.0°인지, 붉은 점이 궤도가 도는 방향으로 차례로 찍히는지 본다.
4. 그림 4에서 합의 곡선이 $$r = 1.50\,R$$에서 0을 지나는지, GPS 표시선에서 +38.5인지 본다.

### F. 주요 오개념

1. 중력 시간 팽창은 중력의 세기 $$g$$가 아니라 퍼텐셜의 차로 정해진다. 균일한 중력 속에서도 위아래의 시계는 다르게 간다(3.B.5).
2. GPS 위성의 시계는 지상보다 빨리 간다. 속력의 효과만 생각하면 부호가 틀린다(3.F.5).
3. 빛의 휨 1.75″는 등가 원리만으로는 절반만 나온다. 공간의 휨까지 넣은 Schwarzschild 해가 필요하다(3.E.3).
4. 특수상대성이론이 틀려서 일반상대성이론으로 바뀐 것이 아니다. 자유 낙하하는 좁은 실험실 안에서는 특수상대성이론이 그대로 성립한다(3.A.2).

## 5. 종료

### A. 결과 정리

1. 등가 원리에서 빛이 중력 속에서 휘고, 높은 곳의 시계가 빨리 간다는 결과가 나온다.
2. 일반상대성이론은 중력을 시공간의 곡률로 적는다. 물질이 계량을 정하고(Einstein 방정식), 물체와 빛은 그 계량의 측지선을 따른다.
3. 구대칭 질량 바깥의 Schwarzschild 해는 빛의 휨 $$4GM/c^2b$$, 근일점 이동 $$6\pi GM/c^2a(1 - e^2)$$, 시계의 비율 $$\sqrt{1 - r_s/r}$$을 준다.
4. 위성의 시계에는 속력과 높이의 효과가 반대 부호로 함께 들어가고, 궤도 반지름 $$1.5R$$에서 상쇄된다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Einstein 1915 | Einstein, A. (1915). Die Feldgleichungen der Gravitation. *Sitzungsber. K. Preuss. Akad. Wiss.*, 844–847 <span class="ref-unverified">(쪽 미확인)</span> |
| <span id="ref-2">[2]</span> | Einstein 1916 | Einstein, A. (1916). Die Grundlage der allgemeinen Relativitätstheorie. *Ann. Phys.* 354(7), 769–822. doi:10.1002/andp.19163540702 |
| <span id="ref-3">[3]</span> | Schwarzschild | Schwarzschild, K. (1916). Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie. *Sitzungsber. K. Preuss. Akad. Wiss.*, 189–196 <span class="ref-unverified">(쪽 미확인)</span> |
| <span id="ref-4">[4]</span> | Dyson 외 | Dyson, F. W., Eddington, A. S. & Davidson, C. (1920). A determination of the deflection of light by the sun's gravitational field, from observations made at the total eclipse of May 29, 1919. *Phil. Trans. R. Soc. Lond. A* 220, 291–333. doi:10.1098/rsta.1920.0009 <span class="ref-unverified">(측정값은 원문에서 대조하지 못함)</span> |
| <span id="ref-5">[5]</span> | Pound & Rebka | Pound, R. V. & Rebka, G. A. (1960). Apparent Weight of Photons. *Phys. Rev. Lett.* 4(7), 337–341. doi:10.1103/PhysRevLett.4.337 <span class="ref-unverified">(높이 22.5 m와 측정값은 원문에서 대조하지 못함)</span> |
| <span id="ref-6">[6]</span> | Shapiro | Shapiro, I. I. (1964). Fourth Test of General Relativity. *Phys. Rev. Lett.* 13(26), 789–791. doi:10.1103/PhysRevLett.13.789 |
| <span id="ref-7">[7]</span> | Vessot 외 | Vessot, R. F. C. et al. (1980). Test of Relativistic Gravitation with a Space-Borne Hydrogen Maser. *Phys. Rev. Lett.* 45(26), 2081–2084. doi:10.1103/PhysRevLett.45.2081 <span class="ref-unverified">(정밀도 값은 원문에서 대조하지 못함)</span> |
| <span id="ref-8">[8]</span> | Chou 외 | Chou, C. W., Hume, D. B., Rosenband, T. & Wineland, D. J. (2010). Optical Clocks and Relativity. *Science* 329, 1630–1633. doi:10.1126/science.1192720 |
| <span id="ref-9">[9]</span> | Ashby | Ashby, N. (2003). Relativity in the Global Positioning System. *Living Rev. Relativ.* 6, 1. doi:10.12942/lrr-2003-1. 식 (35)–(36): 위성 시계의 비율 차 $$4.4647 \times 10^{-10}$$과 주파수 보정(원문에서 확인) |
| <span id="ref-10">[10]</span> | Will | Will, C. M. (2014). The Confrontation between General Relativity and Experiment. *Living Rev. Relativ.* 17, 4. doi:10.12942/lrr-2014-4 |
| <span id="ref-11">[11]</span> | LIGO | Abbott, B. P. et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2016). Observation of Gravitational Waves from a Binary Black Hole Merger. *Phys. Rev. Lett.* 116, 061102. doi:10.1103/PhysRevLett.116.061102 |
| <span id="ref-12">[12]</span> | 상수 | $$c = 299\,792\,458$$ m/s(SI 정의값), $$GM_\oplus = 3.986\,004\,418 \times 10^{14}\ \mathrm{m^3 s^{-2}}$$, $$GM_\odot = 1.327\,124\,4 \times 10^{20}\ \mathrm{m^3 s^{-2}}$$, $$R_\oplus = 6371$$ km, $$R_\odot = 6.957 \times 10^8$$ m, 수성 $$a = 5.7909 \times 10^{10}$$ m, $$e = 0.20563$$, 공전 주기 87.969 일 <span class="ref-unverified">(천문 상수와 수성 궤도 요소는 출처 표에서 다시 대조하지 못함)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}) |
| NOTE 48-10-03 | [길이 수축과 시간 팽창]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}). 속력에 의한 시간 팽창, Hafele & Keating 실험 |
| NOTE 11-60-02 | [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }}). Laplacian |
| NOTE 12-50-02 | [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }}) |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). 팽창하는 우주에서 복사의 온도 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-relativity.js' | relative_url }}"></script>
