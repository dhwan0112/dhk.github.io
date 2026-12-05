---
note: "11-60-02"
subject: Math
order: 41
date: 2026-12-02
title: "나블라 연산자"
tags: [Math, Calculus, Vector Calculus, Gradient, Divergence, Curl, Laplacian]
prerequisites: [partial-derivatives]
related: [polar-coordinates, cylindrical-and-spherical-coordinates, maxwell-equations-fdtd, ampere-circuital-law, biot-savart-current-element]
description: "나블라 ∇ 는 편미분 연산자 셋을 성분으로 묶은 벡터 연산자다. 스칼라장에 작용하면 gradient, 벡터장과 내적하면 divergence, 외적하면 curl, 두 번 작용하면 Laplacian 이 된다. 네 연산의 뜻을 등고선의 법선, 상자를 빠져나가는 유량, 상자 둘레의 순환, 주변 평균과의 차이로 확인하고, 원통·구좌표에서 식이 달라지는 이유와 Maxwell 방정식에서의 쓰임을 정리한다."
---

NOTE 11-60-02 · 나블라 연산자
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 나블라(nabla, del) 연산자 ∇를 정의하고, 이것으로 만드는 네 연산 gradient, divergence, curl, Laplacian의 식과 뜻을 정한다.
2. Cartesian 좌표가 아닌 좌표계에서 식의 모양이 달라지는 이유를 유도한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
네 연산은 식으로 외우면 서로 구분이 되지 않는다. 각각이 재는 양이 다르다. gradient는 가장 가파른 방향, divergence는 한 점에서 솟아나는 양, curl은 한 점 둘레의 회전, Laplacian은 주변 평균과 그 점의 차이다.
</div>

### B. 적용 범위

1. 3차원 공간의 스칼라장 $$f(x, y, z)$$와 벡터장 $$\mathbf{F} = (F_x, F_y, F_z)$$에 적용한다.
2. 그림은 평면 위의 장으로 그린다. 평면 벡터장의 curl은 z 성분만 남는다.
3. 원통좌표와 구좌표의 식은 결과를 표로 싣고, 평면 극좌표에서만 유도한다.
4. 적분 정리(발산 정리, Stokes 정리)는 서술만 하고 증명하지 않는다.

### C. 결과 요약

1. $$\nabla = \hat{\mathbf{x}}\,\partial_x + \hat{\mathbf{y}}\,\partial_y + \hat{\mathbf{z}}\,\partial_z$$이다. 벡터처럼 쓰지만 오른쪽에 놓인 함수에 작용하는 연산자다.
2. gradient $$\nabla f$$는 등위면에 수직이고 f가 가장 빨리 증가하는 방향을 가리킨다. 크기는 그 방향의 변화율이다.
3. 방향 미분은 $$D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}$$이다.
4. divergence $$\nabla\cdot\mathbf{F}$$는 작은 닫힌 면을 빠져나가는 유량을 부피로 나눈 값이다.
5. curl $$\nabla\times\mathbf{F}$$의 한 성분은 그 축에 수직인 작은 닫힌 경로의 순환을 넓이로 나눈 값이다.
6. Laplacian $$\nabla^2 f = \nabla\cdot(\nabla f)$$는 주변 평균이 그 점의 값보다 큰 정도를 잰다.
7. $$\nabla\times(\nabla f) = \mathbf{0}$$, $$\nabla\cdot(\nabla\times\mathbf{F}) = 0$$이 항상 성립한다.
8. 곡선 좌표에서는 단위벡터가 위치에 따라 변하므로 식에 $$1/r$$ 같은 인수가 붙는다.

## 2. 준비 정보

### A. 필요한 개념

1. 편미분과 전미분을 알아야 한다. [편미분]({{ '/notes/partial-derivatives/' | relative_url }}) 3.A, 3.F 에 있다.
2. 벡터의 내적과 외적을 계산할 수 있어야 한다.
3. 선적분과 면적분의 뜻을 알아야 한다. 3.C, 3.D 에서 사용한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 유량과 순환은 상자의 네 변에서 Simpson 공식으로 적분한 값이다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-multivar.js`]({{ '/assets/js/notesviz-multivar.js' | relative_url }}) | 애니메이션 코드. `gradient-compass`, `divergence-box`, `curl-paddle`, `laplacian-mean`, `polar-unit-vectors` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 정의

1. 스칼라장(scalar field)은 공간의 각 점에 수 하나를 주는 함수다. 온도, 압력, 전위가 예다.
2. 벡터장(vector field)은 각 점에 벡터 하나를 주는 함수다. 유속, 전기장, 자기장이 예다.
3. Cartesian 좌표에서 ∇를 다음과 같이 정의한다.

$$
\nabla = \hat{\mathbf{x}}\,\frac{\partial}{\partial x} + \hat{\mathbf{y}}\,\frac{\partial}{\partial y} + \hat{\mathbf{z}}\,\frac{\partial}{\partial z}
$$

4. ∇는 그 자체로 값을 갖지 않는다. 오른쪽에 놓인 장에 작용해야 값이 생긴다.
5. 벡터에 스칼라를 곱하는 방법이 하나, 벡터끼리 곱하는 방법이 둘(내적, 외적)이므로 ∇가 작용하는 방법도 셋이다.

| 연산 | 표기 | 입력 | 출력 |
|---|---|---|---|
| gradient (기울기) | $$\nabla f$$ | 스칼라장 | 벡터장 |
| divergence (발산) | $$\nabla\cdot\mathbf{F}$$ | 벡터장 | 스칼라장 |
| curl (회전) | $$\nabla\times\mathbf{F}$$ | 벡터장 | 벡터장 |
| Laplacian | $$\nabla^2 f = \nabla\cdot(\nabla f)$$ | 스칼라장 | 스칼라장 |

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
∇는 교환되지 않는다. $$\nabla\cdot\mathbf{F}$$는 스칼라장이지만 $$\mathbf{F}\cdot\nabla = F_x\partial_x + F_y\partial_y + F_z\partial_z$$는 아직 작용할 대상을 기다리는 연산자다. 보통 벡터의 내적처럼 순서를 바꾸면 뜻이 달라진다.
</div>

### B. Gradient

1. 스칼라장 f의 gradient를 정의한다.

$$
\nabla f = \frac{\partial f}{\partial x}\,\hat{\mathbf{x}} + \frac{\partial f}{\partial y}\,\hat{\mathbf{y}} + \frac{\partial f}{\partial z}\,\hat{\mathbf{z}}
$$

2. 전미분을 내적으로 다시 쓴다. 변위 $$d\mathbf{r} = (dx, dy, dz)$$에 대해 다음이 성립한다.

$$
df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{\partial f}{\partial z}dz = \nabla f\cdot d\mathbf{r}
$$

3. 방향 미분(directional derivative)을 구한다. 단위벡터 $$\mathbf{u}$$ 방향으로 거리 $$ds$$만큼 이동하면 $$d\mathbf{r} = \mathbf{u}\,ds$$이다.

$$
D_{\mathbf{u}}f = \frac{df}{ds} = \nabla f\cdot\mathbf{u} = \lvert\nabla f\rvert\cos\alpha
$$

4. α는 $$\mathbf{u}$$와 $$\nabla f$$ 사이의 각이다. 이 식에서 gradient의 세 성질을 읽는다.
   1. $$\alpha = 0$$에서 최대다. $$\nabla f$$의 방향이 f가 가장 빨리 증가하는 방향이고, 그 변화율이 $$\lvert\nabla f\rvert$$이다.
   2. $$\alpha = \pi$$에서 최소 $$-\lvert\nabla f\rvert$$이다. 가장 빨리 감소하는 방향은 $$-\nabla f$$이다.
   3. $$\alpha = \pi/2$$에서 0이다. f가 변하지 않는 방향, 곧 등위면(등고선)에 접하는 방향은 $$\nabla f$$에 수직이다.
5. $$f = 3 - x^2 - \tfrac{1}{2}y^2$$에 적용한다. $$\nabla f = (-2x,\ -y)$$이고, 점 $$(1, 1)$$에서 $$\nabla f = (-2, -1)$$, $$\lvert\nabla f\rvert = \sqrt{5} \approx 2.236$$이다.

<figure>
<div class="nv-player" data-nv="gradient-compass" aria-label="Animation: on a contour map of f equals 3 minus x squared minus y squared over 2, a point moves around a circle and its gradient arrow stays perpendicular to the contour through the point; then at the point (1, 1) a unit vector u turns through 360 degrees and the directional derivative, the dot product of the gradient with u, is plotted against the direction angle as a cosine curve"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>전반부: 점 P 가 원을 따라 도는 동안 ∇f (파란 화살표) 는 P 를 지나는 등고선(점선은 그 접선)에 항상 수직이다. 등고선이 타원이므로 ∇f 는 꼭대기를 똑바로 가리키지 않는다. 후반부: 점 (1, 1) 에서 단위벡터 u 를 한 바퀴 돌리며 방향 미분 ∇f · u 를 아래에 그린다. 최댓값 2.236 은 u 가 ∇f 와 나란할 때(φ ≈ 206.6°), 0 은 u 가 등고선에 접할 때 나온다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
gradient는 가장 높은 지점을 가리키는 벡터가 아니다. 그 점에서 가장 가파른 방향을 가리킬 뿐이다. 위 그림의 타원 등고선에서 $$\nabla f = (-2x, -y)$$는 원점 방향 $$(-x, -y)$$와 나란하지 않다.
</div>

### C. Divergence

1. 벡터장 $$\mathbf{F}$$의 divergence를 정의한다.

$$
\nabla\cdot\mathbf{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z}
$$

2. 뜻을 유도한다. 점 $$(x, y, z)$$를 중심으로 변의 길이가 $$\Delta x$$, $$\Delta y$$, $$\Delta z$$인 작은 상자를 둔다.
   1. x축에 수직인 두 면에서 바깥으로 나가는 유량(flux)을 더한다. 오른쪽 면에서는 $$+F_x$$, 왼쪽 면에서는 $$-F_x$$가 바깥 방향 성분이다.

   $$
   \bigl[F_x(x + \tfrac{\Delta x}{2}) - F_x(x - \tfrac{\Delta x}{2})\bigr]\,\Delta y\,\Delta z \approx \frac{\partial F_x}{\partial x}\,\Delta x\,\Delta y\,\Delta z
   $$

   2. y축, z축에 수직인 면도 같은 방식으로 계산한다.
   3. 여섯 면의 합을 상자의 부피 $$\Delta V = \Delta x\,\Delta y\,\Delta z$$로 나눈다.

$$
\nabla\cdot\mathbf{F} = \lim_{\Delta V \to 0}\frac{1}{\Delta V}\oint_{\partial(\Delta V)}\mathbf{F}\cdot d\mathbf{a}
$$

3. 부호를 해석한다. 양수이면 그 점에서 장이 솟아난다(source). 음수이면 그 점으로 빨려든다(sink). 0이면 들어온 만큼 나간다.
4. 평면 장 세 개에 적용한다. 평면에서는 면이 변, 부피가 넓이가 된다.

| 장 | 식 | $$\nabla\cdot\mathbf{F}$$ | 해석 |
|---|---|---|---|
| 균일한 흐름 | $$(1,\ 0.4)$$ | 0 | 흐르지만 들어온 만큼 나간다 |
| 방사형 | $$(x,\ y)$$ | 2 | 모든 점에서 같은 세기로 솟아난다 |
| 정체점 흐름 | $$(x,\ -y)$$ | 0 | x 방향으로 늘어나는 만큼 y 방향으로 줄어든다 |

<figure>
<div class="nv-player" data-nv="divergence-box" aria-label="Animation: three plane vector fields in turn, a uniform flow, the radial field (x, y) and the stagnation flow (x, minus y), drawn as arrows with moving tracer dots; a small square box shows the outward flux through each of its four sides, their total and the total divided by the box area, which equals the divergence: 0, 2 and 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>세 장을 차례로 보인다. 붉은 점은 장을 따라 흐르는 입자다. 파란 상자의 네 변에 적힌 수는 그 변을 통해 바깥으로 나가는 유량이고(음수는 들어옴), 합을 상자의 넓이 0.49 로 나눈 값이 divergence 다. 균일한 흐름은 유량이 있어도 합이 0 이다. (x, y) 는 상자를 원점에서 떨어진 곳에 두어도 2 가 나온다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
"화살표가 퍼져 보이면 divergence가 양수"라는 판단은 틀릴 수 있다. 3차원 장 $$\mathbf{F} = \hat{\mathbf{r}}/r^2$$은 모든 화살표가 원점에서 바깥을 향하지만 원점 밖에서 $$\nabla\cdot\mathbf{F} = 0$$이다. 퍼지는 만큼 크기가 줄어들기 때문이다. 4.D 에서 계산한다.
</div>

### D. Curl

1. 벡터장 $$\mathbf{F}$$의 curl을 정의한다. 행렬식은 첫 행으로 전개한다.

$$
\nabla\times\mathbf{F} =
\begin{vmatrix}
\hat{\mathbf{x}} & \hat{\mathbf{y}} & \hat{\mathbf{z}} \\
\partial_x & \partial_y & \partial_z \\
F_x & F_y & F_z
\end{vmatrix}
= \left(\frac{\partial F_z}{\partial y} - \frac{\partial F_y}{\partial z}\right)\hat{\mathbf{x}}
+ \left(\frac{\partial F_x}{\partial z} - \frac{\partial F_z}{\partial x}\right)\hat{\mathbf{y}}
+ \left(\frac{\partial F_y}{\partial x} - \frac{\partial F_x}{\partial y}\right)\hat{\mathbf{z}}
$$

2. z 성분의 뜻을 유도한다. xy 평면에 변의 길이가 $$\Delta x$$, $$\Delta y$$인 작은 직사각형을 두고 반시계 방향으로 순환(circulation) $$\oint\mathbf{F}\cdot d\boldsymbol{\ell}$$을 계산한다.
   1. 오른쪽 변(위로 진행)과 왼쪽 변(아래로 진행)의 합: $$\bigl[F_y(x + \tfrac{\Delta x}{2}) - F_y(x - \tfrac{\Delta x}{2})\bigr]\Delta y \approx \dfrac{\partial F_y}{\partial x}\,\Delta x\,\Delta y$$.
   2. 아래 변(오른쪽으로 진행)과 위 변(왼쪽으로 진행)의 합: $$-\bigl[F_x(y + \tfrac{\Delta y}{2}) - F_x(y - \tfrac{\Delta y}{2})\bigr]\Delta x \approx -\dfrac{\partial F_x}{\partial y}\,\Delta x\,\Delta y$$.
   3. 합을 넓이 $$\Delta a = \Delta x\,\Delta y$$로 나눈다.

$$
(\nabla\times\mathbf{F})\cdot\hat{\mathbf{z}} = \lim_{\Delta a \to 0}\frac{1}{\Delta a}\oint_{\partial(\Delta a)}\mathbf{F}\cdot d\boldsymbol{\ell}
$$

3. 방향은 오른손 법칙을 따른다. 오른손의 네 손가락을 순환 방향으로 감으면 엄지가 curl의 방향이다.
4. 강체 회전에 적용한다. 각속도 $$\boldsymbol{\omega} = \omega\,\hat{\mathbf{z}}$$로 도는 물체의 속도장은 $$\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r} = \omega\,(-y,\ x,\ 0)$$이다.

$$
\nabla\times\mathbf{v} = 2\omega\,\hat{\mathbf{z}} = 2\boldsymbol{\omega}
$$

5. 따라서 유체 속에 놓은 작은 바람개비는 그 점의 curl의 절반을 각속도로 하여 돈다.
6. 평면 장 세 개에 적용한다.

| 장 | 식 | $$(\nabla\times\mathbf{F})_z$$ | 해석 |
|---|---|---|---|
| 강체 회전 | $$(-y,\ x)$$ | 2 | 어느 점에서나 같은 빠르기로 돈다 |
| 층밀림 흐름 | $$(y,\ 0)$$ | −1 | 유선은 직선이지만 위쪽이 더 빨라 시계 방향으로 돈다 |
| 자유 소용돌이 | $$(-y,\ x)/(x^2 + y^2)$$ | 0 (원점 제외) | 유선은 원이지만 바람개비는 돌지 않는다 |

<figure>
<div class="nv-player" data-nv="curl-paddle" aria-label="Animation: three plane vector fields in turn, rigid rotation (minus y, x), the shear flow (y, 0) and the free vortex (minus y, x) over r squared, with tracer dots; a small square loop shows the counterclockwise circulation along each side, the total and the total divided by the loop area, which equals the z-component of the curl: 2, minus 1 and 0, and a paddle wheel at the centre turns at half that rate"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>파란 상자의 네 변에 적힌 수는 반시계 방향으로 돌 때 그 변에서의 선적분이고, 합을 넓이 0.49 로 나눈 값이 curl 의 z 성분이다. 가운데 바람개비는 그 절반의 각속도로 돈다. 층밀림 흐름은 직선으로 흐르는데도 바람개비가 돌고, 자유 소용돌이는 원을 그리며 흐르는데도 바람개비가 돌지 않는다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
curl은 "유선이 휘었는가"가 아니라 "그 점에 놓인 작은 물체가 자전하는가"를 잰다. 자유 소용돌이에서 물체는 원점 둘레를 공전하지만 자전하지 않는다. 안쪽이 빠른 효과와 유선이 휘는 효과가 정확히 상쇄된다. 원점을 감싸는 경로의 순환은 2π로 0이 아니며, 이는 curl이 원점 한 점에 몰려 있다는 뜻이다. 직선 전류 주위의 자기장이 이 꼴이다([Ampère 법칙]({{ '/notes/ampere-circuital-law/' | relative_url }})).
</div>

### E. Laplacian

1. 스칼라장 f의 gradient에 divergence를 취한다.

$$
\nabla^2 f = \nabla\cdot(\nabla f) = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}
$$

2. 뜻을 유도한다. 평면에서 점 P를 중심으로 반지름 ρ인 작은 원을 그리고, 원 위에서 f의 평균 $$\bar{f}$$를 구한다.
   1. 원 위의 점에서 f를 2차까지 전개한다. 변위는 $$(\rho\cos\varphi,\ \rho\sin\varphi)$$이다.
   2. 1차 항과 $$f_{xy}$$ 항은 φ에 대해 평균하면 0이다. $$\cos^2\varphi$$와 $$\sin^2\varphi$$의 평균은 1/2이다.
   3. 남는 항을 정리한다.

$$
\bar{f} - f(P) \approx \frac{\rho^2}{4}\,\nabla^2 f \qquad (\text{평면})
$$

3. 부호를 해석한다. $$\nabla^2 f < 0$$이면 그 점이 주변 평균보다 높고(봉우리 근처), $$\nabla^2 f > 0$$이면 주변 평균보다 낮다(골짜기 근처).
4. $$\nabla^2 f = 0$$(Laplace 방정식)을 만족하는 함수는 모든 점에서 주변 평균과 값이 같다. 따라서 영역 내부에 극대나 극소가 없다.
5. $$f = e^{-(x^2 + y^2)}$$에 적용한다. $$r^2 = x^2 + y^2$$으로 두면 다음과 같다.

$$
\nabla^2 f = (4r^2 - 4)\,e^{-r^2}
$$

6. $$r < 1$$에서 음수, $$r = 1$$에서 0, $$r > 1$$에서 양수다.

<figure>
<div class="nv-player" data-nv="laplacian-mean" aria-label="Animation: on the contour map of a Gaussian hill a probe point moves outward from the peak carrying a small ring of sample points coloured by whether they are above or below the centre value; the lower graph shows f and its Laplacian against distance, with the estimate four times ring mean minus centre value over rho squared following the Laplacian curve from minus 4 through 0 at r equals 1 to positive values"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>Gaussian 봉우리 위에서 점 P 가 꼭대기에서 바깥으로 움직인다. 고리 위의 점은 중심값보다 높으면 파란색, 낮으면 붉은색이다. 꼭대기에서는 모든 점이 낮고, r = 1 (파란 점선) 에서는 높은 쪽과 낮은 쪽이 균형을 이루며, 바깥 비탈에서는 평균이 중심값보다 크다. 아래 그래프의 붉은 점은 고리 평균에서 구한 4(평균 − f)/ρ² 이고 파란 곡선 ∇²f 를 따라간다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
열전도 방정식 $$\partial T/\partial t = \kappa\,\nabla^2 T$$는 이 해석을 그대로 적은 식이다. 주변 평균보다 뜨거운 점은 식고, 주변 평균보다 차가운 점은 데워진다.
</div>

### F. 2계 항등식

1. gradient의 curl은 항상 영벡터다.

$$
\nabla\times(\nabla f) = \mathbf{0}
$$

2. z 성분으로 확인한다. $$\partial_x(\partial_y f) - \partial_y(\partial_x f)$$이고, 혼합 편도함수의 순서를 바꿀 수 있으므로 0이다([편미분]({{ '/notes/partial-derivatives/' | relative_url }}) 3.D).
3. curl의 divergence는 항상 0이다.

$$
\nabla\cdot(\nabla\times\mathbf{F}) = 0
$$

4. 같은 이유다. 전개하면 혼합 편도함수 여섯 개가 둘씩 상쇄된다.
5. curl의 curl은 다음과 같다. 우변의 $$\nabla^2\mathbf{F}$$는 Cartesian 성분마다 Laplacian을 취한 벡터다.

$$
\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}
$$

6. 곱의 규칙 가운데 자주 쓰는 둘을 적는다.

$$
\nabla\cdot(f\mathbf{F}) = f\,(\nabla\cdot\mathbf{F}) + \mathbf{F}\cdot\nabla f, \qquad \nabla\times(f\mathbf{F}) = f\,(\nabla\times\mathbf{F}) + \nabla f\times\mathbf{F}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
F.1 과 F.3 은 역으로도 쓰인다. 단순 연결 영역에서 $$\nabla\times\mathbf{F} = \mathbf{0}$$이면 $$\mathbf{F} = \nabla f$$인 스칼라 퍼텐셜이 있다. 정전기장의 전위가 그 예다. $$\nabla\cdot\mathbf{B} = 0$$이면 $$\mathbf{B} = \nabla\times\mathbf{A}$$인 벡터 퍼텐셜이 있다.
</div>

### G. 적분 정리

1. 세 미분 연산에는 각각 "내부의 미분을 모두 더하면 경계의 값만 남는다"는 정리가 대응한다.

| 연산 | 정리 | 식 |
|---|---|---|
| gradient | 선적분의 기본 정리 | $$\displaystyle\int_{\mathbf{a}}^{\mathbf{b}}\nabla f\cdot d\boldsymbol{\ell} = f(\mathbf{b}) - f(\mathbf{a})$$ |
| divergence | 발산 정리 (Gauss 정리) | $$\displaystyle\int_V(\nabla\cdot\mathbf{F})\,dV = \oint_{\partial V}\mathbf{F}\cdot d\mathbf{a}$$ |
| curl | Stokes 정리 | $$\displaystyle\int_S(\nabla\times\mathbf{F})\cdot d\mathbf{a} = \oint_{\partial S}\mathbf{F}\cdot d\boldsymbol{\ell}$$ |

2. 3.C.2 와 3.D.2 의 극한 정의가 이 정리의 작은 상자 하나에 해당한다. 이웃한 상자가 맞닿은 면(변)의 기여는 부호가 반대라 상쇄되고 바깥 경계만 남는다.

### H. 다른 좌표계에서의 ∇

1. 평면 극좌표 $$(r, \theta)$$의 단위벡터를 Cartesian 성분으로 적는다. 좌표 변환은 [극좌표계]({{ '/notes/polar-coordinates/' | relative_url }})에 있다.

$$
\hat{\mathbf{r}} = (\cos\theta,\ \sin\theta), \qquad \hat{\boldsymbol{\theta}} = (-\sin\theta,\ \cos\theta)
$$

2. 이 단위벡터는 위치에 따라 방향이 바뀐다. θ로 미분하면 다음과 같다.

$$
\frac{\partial\hat{\mathbf{r}}}{\partial\theta} = \hat{\boldsymbol{\theta}}, \qquad \frac{\partial\hat{\boldsymbol{\theta}}}{\partial\theta} = -\hat{\mathbf{r}}
$$

3. gradient를 유도한다.
   1. 좌표가 $$dr$$, $$d\theta$$만큼 변할 때의 변위를 적는다. θ가 $$d\theta$$만큼 변하면 점은 길이 $$r\,d\theta$$만큼 움직인다.

   $$
   d\mathbf{r} = dr\,\hat{\mathbf{r}} + r\,d\theta\,\hat{\boldsymbol{\theta}}
   $$

   2. 전미분 $$df = \dfrac{\partial f}{\partial r}dr + \dfrac{\partial f}{\partial\theta}d\theta$$가 $$\nabla f\cdot d\mathbf{r}$$과 같아야 한다.
   3. 성분을 비교한다.

$$
\nabla f = \frac{\partial f}{\partial r}\,\hat{\mathbf{r}} + \frac{1}{r}\frac{\partial f}{\partial\theta}\,\hat{\boldsymbol{\theta}}
$$

4. 따라서 극좌표의 연산자는 $$\nabla = \hat{\mathbf{r}}\,\partial_r + \hat{\boldsymbol{\theta}}\,\dfrac{1}{r}\partial_\theta$$이다.

<figure>
<div class="nv-player" data-nv="polar-unit-vectors" aria-label="Animation: a point moves around a circle in polar coordinates carrying the unit vectors r-hat and theta-hat, which turn with the point while the Cartesian unit vectors in the corner stay fixed; then for one fixed angle step of 0.3 radian the arc is shown at radius 1 and radius 2, and its length r times d-theta grows from 0.3 to 0.6 as the point moves outward"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>전반부: 점이 원을 따라 도는 동안 r̂ (파랑) 과 θ̂ (빨강) 은 점과 함께 방향이 바뀐다. 왼쪽 아래의 x̂, ŷ 는 어디서나 같다. 후반부: 같은 각 dθ = 0.3 rad 에 해당하는 호의 길이는 r = 1 에서 0.30, r = 2 에서 0.60 이다. θ 가 변할 때 실제로 움직인 거리가 r dθ 이므로 gradient 의 θ 성분에 1/r 이 붙는다.</figcaption>
</figure>

5. divergence를 유도한다. $$\mathbf{F} = F_r\hat{\mathbf{r}} + F_\theta\hat{\boldsymbol{\theta}}$$에 H.4 의 연산자를 내적하되, 단위벡터도 미분한다.
   1. $$\hat{\mathbf{r}}\cdot\partial_r\mathbf{F} = \partial_r F_r$$이다. 단위벡터는 r에 의존하지 않는다.
   2. $$\hat{\boldsymbol{\theta}}\cdot\dfrac{1}{r}\partial_\theta\mathbf{F} = \dfrac{1}{r}\bigl(F_r + \partial_\theta F_\theta\bigr)$$이다. $$F_r$$ 항은 H.2 의 $$\partial_\theta\hat{\mathbf{r}} = \hat{\boldsymbol{\theta}}$$에서 나온다.
   3. 두 항을 더한다.

$$
\nabla\cdot\mathbf{F} = \frac{1}{r}\frac{\partial(rF_r)}{\partial r} + \frac{1}{r}\frac{\partial F_\theta}{\partial\theta}
$$

6. 원통좌표 $$(\rho, \varphi, z)$$의 결과를 적는다. 평면 극좌표에 z를 더한 것이며, $$x = \rho\cos\varphi$$, $$y = \rho\sin\varphi$$이다.

| 연산 | 원통좌표 |
|---|---|
| $$\nabla f$$ | $$\dfrac{\partial f}{\partial\rho}\hat{\boldsymbol{\rho}} + \dfrac{1}{\rho}\dfrac{\partial f}{\partial\varphi}\hat{\boldsymbol{\varphi}} + \dfrac{\partial f}{\partial z}\hat{\mathbf{z}}$$ |
| $$\nabla\cdot\mathbf{F}$$ | $$\dfrac{1}{\rho}\dfrac{\partial(\rho F_\rho)}{\partial\rho} + \dfrac{1}{\rho}\dfrac{\partial F_\varphi}{\partial\varphi} + \dfrac{\partial F_z}{\partial z}$$ |
| $$\nabla\times\mathbf{F}$$ | $$\left(\dfrac{1}{\rho}\dfrac{\partial F_z}{\partial\varphi} - \dfrac{\partial F_\varphi}{\partial z}\right)\hat{\boldsymbol{\rho}} + \left(\dfrac{\partial F_\rho}{\partial z} - \dfrac{\partial F_z}{\partial\rho}\right)\hat{\boldsymbol{\varphi}} + \dfrac{1}{\rho}\left(\dfrac{\partial(\rho F_\varphi)}{\partial\rho} - \dfrac{\partial F_\rho}{\partial\varphi}\right)\hat{\mathbf{z}}$$ |
| $$\nabla^2 f$$ | $$\dfrac{1}{\rho}\dfrac{\partial}{\partial\rho}\!\left(\rho\dfrac{\partial f}{\partial\rho}\right) + \dfrac{1}{\rho^2}\dfrac{\partial^2 f}{\partial\varphi^2} + \dfrac{\partial^2 f}{\partial z^2}$$ |

7. 구좌표 $$(r, \theta, \varphi)$$의 결과를 적는다. θ는 z축에서 잰 극각, φ는 xy 평면의 방위각이다. $$x = r\sin\theta\cos\varphi$$, $$y = r\sin\theta\sin\varphi$$, $$z = r\cos\theta$$이다.

| 연산 | 구좌표 |
|---|---|
| $$\nabla f$$ | $$\dfrac{\partial f}{\partial r}\hat{\mathbf{r}} + \dfrac{1}{r}\dfrac{\partial f}{\partial\theta}\hat{\boldsymbol{\theta}} + \dfrac{1}{r\sin\theta}\dfrac{\partial f}{\partial\varphi}\hat{\boldsymbol{\varphi}}$$ |
| $$\nabla\cdot\mathbf{F}$$ | $$\dfrac{1}{r^2}\dfrac{\partial(r^2F_r)}{\partial r} + \dfrac{1}{r\sin\theta}\dfrac{\partial(\sin\theta\,F_\theta)}{\partial\theta} + \dfrac{1}{r\sin\theta}\dfrac{\partial F_\varphi}{\partial\varphi}$$ |
| $$\nabla\times\mathbf{F}$$ | $$\dfrac{1}{r\sin\theta}\left(\dfrac{\partial(\sin\theta\,F_\varphi)}{\partial\theta} - \dfrac{\partial F_\theta}{\partial\varphi}\right)\hat{\mathbf{r}} + \dfrac{1}{r}\left(\dfrac{1}{\sin\theta}\dfrac{\partial F_r}{\partial\varphi} - \dfrac{\partial(rF_\varphi)}{\partial r}\right)\hat{\boldsymbol{\theta}} + \dfrac{1}{r}\left(\dfrac{\partial(rF_\theta)}{\partial r} - \dfrac{\partial F_r}{\partial\theta}\right)\hat{\boldsymbol{\varphi}}$$ |
| $$\nabla^2 f$$ | $$\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial f}{\partial r}\right) + \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial f}{\partial\theta}\right) + \dfrac{1}{r^2\sin^2\theta}\dfrac{\partial^2 f}{\partial\varphi^2}$$ |

8. 인수의 출처를 확인한다. 두 좌표계의 정의와 길이·부피 요소는 [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }})에 있다. 좌표가 조금 변할 때 실제로 움직이는 길이가 원통좌표에서는 $$(d\rho,\ \rho\,d\varphi,\ dz)$$, 구좌표에서는 $$(dr,\ r\,d\theta,\ r\sin\theta\,d\varphi)$$이다. gradient의 각 성분은 편미분을 이 길이 인수로 나눈 값이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
곡선 좌표에서 divergence를 $$\partial_r F_r + \partial_\theta F_\theta + \partial_\varphi F_\varphi$$로 적는 것은 주요 오류다. 단위벡터의 미분을 빠뜨린 식이다. 구좌표에서 $$\mathbf{F} = \hat{\mathbf{r}}$$(크기 1, 바깥 방향)은 성분이 상수인데도 $$\nabla\cdot\hat{\mathbf{r}} = 2/r$$이다.
</div>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
구좌표의 θ와 φ는 책마다 뜻이 바뀐다. 물리 교재는 대개 θ를 극각으로 쓰고, 수학 교재 가운데는 θ를 방위각으로 쓰는 것이 많다. 표의 식을 옮겨 쓰기 전에 그 책의 정의를 먼저 확인한다.
</div>

### I. Maxwell 방정식에서의 쓰임

1. 전기장 $$\mathbf{E}$$와 자기장 $$\mathbf{B}$$의 Maxwell 방정식은 divergence 둘과 curl 둘로 이루어진다(SI 단위).

| 이름 | 식 | 읽는 법 |
|---|---|---|
| Gauss 법칙 | $$\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$$ | 전기장은 전하에서 솟아난다 |
| 자기장의 Gauss 법칙 | $$\nabla\cdot\mathbf{B} = 0$$ | 자기장이 솟아나는 점은 없다 |
| Faraday 법칙 | $$\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$$ | 변하는 자기장 둘레로 전기장이 돈다 |
| Ampère-Maxwell 법칙 | $$\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$$ | 전류와 변하는 전기장 둘레로 자기장이 돈다 |

2. 적분형과의 관계를 확인한다. 정상 전류에서 넷째 식의 양변을 면 S에서 적분하고 Stokes 정리를 쓰면 [Ampère 법칙]({{ '/notes/ampere-circuital-law/' | relative_url }})의 $$\oint\mathbf{B}\cdot d\boldsymbol{\ell} = \mu_0 I_{\text{enc}}$$가 된다.
3. 직선 전류 주위의 자기장은 $$\mathbf{B} = \dfrac{\mu_0 I}{2\pi\rho}\hat{\boldsymbol{\varphi}}$$이다([Biot-Savart 법칙]({{ '/notes/biot-savart-current-element/' | relative_url }})). 3.D 의 자유 소용돌이와 같은 꼴이므로 도선 밖에서 $$\nabla\times\mathbf{B} = \mathbf{0}$$이다. 전류 밀도 $$\mathbf{J}$$가 도선 밖에서 0이라는 것과 일치한다.
4. 전기장이 y 방향, 자기장이 z 방향이고 둘 다 x와 t에만 의존하는 경우에 두 curl 식을 성분으로 적는다.
   1. $$(\nabla\times\mathbf{E})_z = \partial_x E_y$$이므로 Faraday 법칙은 $$\partial_t B_z = -\partial_x E_y$$이다.
   2. $$(\nabla\times\mathbf{B})_y = -\partial_x B_z$$이므로 진공의 Ampère-Maxwell 법칙은 $$\mu_0\varepsilon_0\,\partial_t E_y = -\partial_x B_z$$이다.
   3. 이 두 식이 [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}) 3.A 에서 격자에 올려 푸는 식이다.
5. 진공에서 Faraday 법칙에 curl을 취하고 F.5 의 항등식과 $$\nabla\cdot\mathbf{E} = 0$$을 쓰면 파동 방정식이 나온다.

$$
\nabla^2\mathbf{E} = \mu_0\varepsilon_0\,\frac{\partial^2\mathbf{E}}{\partial t^2}
$$

## 4. 시험 및 검사

### A. 방향 미분

1. $$f = 3 - x^2 - \tfrac{1}{2}y^2$$, 점 $$(1, 1)$$, 방향 $$\mathbf{u} = (\cos 30^\circ,\ \sin 30^\circ)$$을 잡는다.
2. 3.B.3 으로 계산한다. $$\nabla f\cdot\mathbf{u} = -2\cos 30^\circ - \sin 30^\circ = -2.232051$$이다.
3. 정의대로 $$\bigl[f(1 + hu_x,\ 1 + hu_y) - f(1, 1)\bigr]/h$$를 계산한다.

| h | 0.1 | 0.01 | 0.001 |
|---|---|---|---|
| 차분 몫 | −2.319551 | −2.240801 | −2.232926 |

4. 판정: h가 줄어들수록 $$\nabla f\cdot\mathbf{u}$$에 수렴하므로 합격이다.

### B. 상자의 유량과 순환

1. 중심 $$(0.6,\ 0.5)$$, 한 변 0.7인 정사각형에서 네 변의 적분을 계산한다. 그림의 값과 같다.
2. $$\mathbf{F} = (x, y)$$의 바깥 방향 유량을 계산한다.

| 변 | 오른쪽 | 위 | 왼쪽 | 아래 | 합 | 합 / 넓이 |
|---|---|---|---|---|---|---|
| 유량 | +0.665 | +0.595 | −0.175 | −0.105 | 0.980 | 2.000 |

3. $$\mathbf{F} = (-y,\ x)/(x^2 + y^2)$$의 반시계 방향 순환을 계산한다.

| 변 | 오른쪽 | 위 | 왼쪽 | 아래 | 합 | 합 / 넓이 |
|---|---|---|---|---|---|---|
| 순환 | +0.57330 | +0.55485 | −0.74433 | −0.38382 | 0.00000 | 0.000 |

4. 판정: 첫 표는 $$\nabla\cdot\mathbf{F} = 2$$, 둘째 표는 $$(\nabla\times\mathbf{F})_z = 0$$과 일치하므로 합격이다.

### C. 고리 평균과 Laplacian

1. $$f = e^{-(x^2 + y^2)}$$에서 고리 반지름 ρ를 줄이며 $$4(\bar{f} - f)/\rho^2$$을 계산한다.

| 중심의 r | $$\nabla^2 f$$ | ρ = 0.4 | ρ = 0.2 | ρ = 0.1 | ρ = 0.05 |
|---|---|---|---|---|---|
| 0 | −4.0000 | −3.6964 | −3.9211 | −3.9801 | −3.9950 |
| 0.5 | −2.3364 | −2.2084 | −2.3036 | −2.3281 | −2.3343 |
| 1.0 | 0.0000 | −0.0548 | −0.0145 | −0.0037 | −0.0009 |
| 1.5 | 0.5270 | 0.4945 | 0.5188 | 0.5250 | 0.5265 |

2. 판정: ρ를 절반으로 줄일 때마다 차이가 약 1/4로 줄어 $$\nabla^2 f$$에 수렴하므로 합격이다.

### D. 구좌표의 divergence

1. $$\mathbf{F} = \hat{\mathbf{r}}/r^2$$을 3.H.7 의 식에 넣는다. $$F_r = 1/r^2$$, $$F_\theta = F_\varphi = 0$$이다.

$$
\nabla\cdot\mathbf{F} = \frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\cdot\frac{1}{r^2}\right) = \frac{1}{r^2}\frac{\partial(1)}{\partial r} = 0 \qquad (r \neq 0)
$$

2. Cartesian 좌표로 다시 계산한다. $$\mathbf{F} = (x, y, z)/r^3$$이고 $$\partial_x(x/r^3) = 1/r^3 - 3x^2/r^5$$이다. 세 성분을 더하면 $$3/r^3 - 3r^2/r^5 = 0$$이다.
3. $$\mathbf{F} = \hat{\mathbf{r}}$$을 넣는다. $$\dfrac{1}{r^2}\dfrac{\partial(r^2)}{\partial r} = \dfrac{2}{r}$$이다.
4. 판정: 두 좌표계의 결과가 같고 3.C, 3.H 의 경고와 일치하므로 합격이다.

## 5. 종료

### A. 결과 정리

1. ∇는 편미분 연산자를 성분으로 하는 벡터 연산자이며, 작용 방식에 따라 gradient, divergence, curl이 된다.
2. gradient는 등위면에 수직인 가장 가파른 방향, divergence는 단위 부피당 빠져나가는 유량, curl은 단위 넓이당 순환, Laplacian은 주변 평균과의 차이다.
3. gradient의 curl과 curl의 divergence는 항상 0이다.
4. 곡선 좌표에서는 길이 인수와 단위벡터의 미분 때문에 식의 모양이 달라진다. 뜻은 좌표계와 무관하다.
5. Maxwell 방정식은 전기장과 자기장의 divergence와 curl을 정한 네 식이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §4.6 | Strang, G. & Herman, E. *Calculus Volume 3*, OpenStax, [4.6 Directional Derivatives and the Gradient](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient). |
| <span id="ref-2">[2]</span> | OpenStax §6.5 | 같은 책, [6.5 Divergence and Curl](https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl). |
| <span id="ref-3">[3]</span> | OpenStax §6.7, §6.8 | 같은 책, [6.7 Stokes' Theorem](https://openstax.org/books/calculus-volume-3/pages/6-7-stokes-theorem), [6.8 The Divergence Theorem](https://openstax.org/books/calculus-volume-3/pages/6-8-the-divergence-theorem). |
| <span id="ref-4">[4]</span> | DLMF §1.6 | NIST Digital Library of Mathematical Functions, [§1.6 Vectors and Vector-Valued Functions](https://dlmf.nist.gov/1.6), (iii) Vector-Valued Functions. |
| <span id="ref-5">[5]</span> | DLMF §1.5 | NIST Digital Library of Mathematical Functions, [§1.5 Calculus of Two or More Variables](https://dlmf.nist.gov/1.5), (ii) Coordinate Systems. |
| <span id="ref-6">[6]</span> | Griffiths | Griffiths, D. J. *Introduction to Electrodynamics*, 4판, 1장 (Vector Analysis). <span class="ref-unverified">절 번호 1.2 (Differential Calculus), 1.4 (Curvilinear Coordinates) 는 원문 미확인</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-multivar.js' | relative_url }}"></script>
