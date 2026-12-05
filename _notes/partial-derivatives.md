---
note: "11-60-01"
subject: Math
order: 40
date: 2026-12-02
title: "편미분"
tags: [Math, Calculus, Multivariable Calculus, Partial Derivatives]
prerequisites: [derivative-definition, epsilon-delta-limit-definition, coordinate-plane-and-graph-sketching]
related: [nabla-operator, polar-coordinates, maxwell-equations-fdtd]
description: "편미분은 여러 변수 가운데 하나만 움직이고 나머지를 고정했을 때의 변화율이다. 곡면 z = 3 − x² − y²/2 를 평면으로 잘라 ∂f/∂x 와 ∂f/∂y 를 단면 곡선의 기울기로 확인하고, 접평면, 전미분, 연쇄 법칙, 혼합 편도함수의 순서 교환 조건까지 유도한다."
---

NOTE 11-60-01 · 편미분
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 변수가 둘 이상인 함수의 편미분(partial derivative)을 정의하고 계산 규칙을 정한다.
2. 편미분에서 접평면, 전미분, 연쇄 법칙을 유도한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
편미분 계산은 일변수 미분과 같다. 새로 필요한 것은 "어느 변수를 고정했는가"를 끝까지 추적하는 일이다. 이 노트의 경고는 대부분 고정한 변수를 놓쳤을 때 생기는 오류다.
</div>

### B. 적용 범위

1. 실숫값 이변수 함수 $$f(x, y)$$를 중심으로 다룬다. 변수가 셋 이상이어도 같은 규칙을 적용한다.
2. 그림과 수치 예는 $$f(x, y) = 3 - x^2 - \tfrac{1}{2}y^2$$과 점 $$(1, 1)$$을 쓴다.
3. 방향 미분과 gradient는 [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }})에서 다룬다.
4. 극값 판정, Lagrange 승수법, 다중 적분은 다루지 않는다.

### C. 결과 요약

1. $$\partial f/\partial x$$는 y를 고정하고 x만 움직였을 때의 변화율이다. 곡면을 평면 $$y = b$$로 자른 단면 곡선의 기울기다.
2. 계산할 때는 고정한 변수를 상수로 취급하고 일변수 미분 규칙을 그대로 쓴다.
3. 혼합 편도함수 $$f_{xy}$$와 $$f_{yx}$$는 둘 다 연속이면 같다(Clairaut 정리).
4. 접평면은 $$z = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$$이다.
5. 전미분은 $$df = f_x\,dx + f_y\,dy$$이다. 실제 변화량과의 차이는 이동 거리보다 빠르게 0으로 간다.
6. 연쇄 법칙은 $$\dfrac{dz}{dt} = f_x\dfrac{dx}{dt} + f_y\dfrac{dy}{dt}$$이다.
7. 편도함수는 분수가 아니다. $$\left(\dfrac{\partial P}{\partial V}\right)_T\left(\dfrac{\partial V}{\partial T}\right)_P\left(\dfrac{\partial T}{\partial P}\right)_V = -1$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 일변수 함수의 극한과 미분 계수의 정의를 알아야 한다. 미분 계수는 [미분의 정의]({{ '/notes/derivative-definition/' | relative_url }}), 극한의 정의는 [극한의 ε-δ 정의]({{ '/notes/epsilon-delta-limit-definition/' | relative_url }})에 있다.
2. 일변수 미분 규칙(곱, 몫, 합성 함수)을 쓸 수 있어야 한다.
3. 좌표평면에 점을 찍고 그래프를 읽을 수 있어야 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-multivar.js`]({{ '/assets/js/notesviz-multivar.js' | relative_url }}) | 애니메이션 코드. `partial-slice`, `tangent-plane`, `total-differential` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 정의

1. 이변수 함수 $$f(x, y)$$의 점 $$(a, b)$$에서 x에 대한 편미분 계수를 다음 극한으로 정의한다.

$$
\frac{\partial f}{\partial x}(a, b) = \lim_{h \to 0}\frac{f(a + h,\ b) - f(a, b)}{h}
$$

2. y에 대한 편미분 계수를 같은 방식으로 정의한다.

$$
\frac{\partial f}{\partial y}(a, b) = \lim_{h \to 0}\frac{f(a,\ b + h) - f(a, b)}{h}
$$

3. 두 정의의 차이를 확인한다. 첫 식에서는 y가 b로 고정되고, 둘째 식에서는 x가 a로 고정된다.
4. 점 $$(a, b)$$를 움직이면 편도함수(partial derivative function) $$\partial f/\partial x$$, $$\partial f/\partial y$$를 얻는다. 이들도 x, y의 이변수 함수다.
5. 표기를 정한다. 다음은 모두 같은 뜻이다.

$$
\frac{\partial f}{\partial x} = f_x = \partial_x f = \left(\frac{\partial f}{\partial x}\right)_{y}
$$

6. 마지막 표기의 아래 첨자는 고정한 변수다. 열역학처럼 독립 변수를 바꿔 가며 쓰는 분야에서는 반드시 적는다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
기호 ∂는 d의 변형이며 "변수가 여럿인데 그중 하나만 움직였다"는 표시다. 변수가 하나뿐이면 $$\partial f/\partial x$$와 $$df/dx$$는 같다.
</div>

### B. 기하학적 의미

1. $$z = f(x, y)$$의 그래프는 3차원 공간의 곡면이다.
2. 평면 $$y = b$$로 곡면을 자른다. 단면은 x만의 함수 $$g(x) = f(x, b)$$의 그래프다.
3. A.1 의 극한은 $$g'(a)$$의 정의와 같다. 따라서 $$f_x(a, b)$$는 단면 곡선의 $$x = a$$에서의 기울기다.
4. 평면 $$x = a$$로 자르면 $$k(y) = f(a, y)$$의 그래프가 나오고, $$f_y(a, b) = k'(b)$$이다.
5. $$f(x, y) = 3 - x^2 - \tfrac{1}{2}y^2$$, $$(a, b) = (1, 1)$$에 적용한다.
   1. $$g(x) = f(x, 1) = 2.5 - x^2$$이므로 $$f_x(1, 1) = g'(1) = -2$$이다.
   2. $$k(y) = f(1, y) = 2 - \tfrac{1}{2}y^2$$이므로 $$f_y(1, 1) = k'(1) = -1$$이다.

<figure>
<div class="nv-player" data-nv="partial-slice" aria-label="Animation: the surface z equals 3 minus x squared minus y squared over 2 is cut by the plane y equals 1, and a point slides along the cut curve with its tangent line while a lower graph shows the same curve and slope; then the plane x equals 1 cuts the surface and the slope with respect to y is shown"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>전반부: 평면 y = 1 로 자른 단면 곡선 위에서 점이 움직인다. 접선의 기울기가 ∂f/∂x = −2x 이다. 후반부: 같은 곡면을 평면 x = 1 로 자르면 다른 곡선이 나오고, 그 기울기가 ∂f/∂y = −y 이다. 점 (1, 1) 에서 두 기울기는 −2 와 −1 로 서로 다르다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
한 점을 지나는 방향은 무수히 많고, 방향마다 기울기가 다르다. 편미분은 그 가운데 좌표축에 평행한 두 방향만 잰 값이다. 나머지 방향의 기울기는 이 두 값으로 정해지며, 그 조건이 3.E 의 미분 가능성이다.
</div>

### C. 계산 규칙

1. x로 편미분할 때는 x가 아닌 변수를 모두 상수로 취급한다.
2. 그 상태에서 일변수 미분 규칙(합, 곱, 몫, 합성 함수)을 그대로 적용한다.
3. $$g(x, y) = x^2y^3 + e^{xy}$$에 적용한다.
   1. x로 편미분한다. $$y^3$$은 상수 계수이고, $$e^{xy}$$의 지수를 x로 미분하면 y다.

   $$
   g_x = 2xy^3 + y\,e^{xy}
   $$

   2. y로 편미분한다. $$x^2$$은 상수 계수이고, 지수를 y로 미분하면 x다.

   $$
   g_y = 3x^2y^2 + x\,e^{xy}
   $$

4. 변수가 셋 이상이어도 같다. 이상 기체의 압력 $$P(n, T, V) = nRT/V$$에 적용한다.

$$
\left(\frac{\partial P}{\partial T}\right)_{V} = \frac{nR}{V}, \qquad \left(\frac{\partial P}{\partial V}\right)_{T} = -\frac{nRT}{V^2}
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
"상수로 취급한다"는 그 변수가 독립 변수일 때만 옳다. y가 x에 따라 변하는 관계 $$y = y(x)$$가 있으면 $$\dfrac{d}{dx}f(x, y(x)) = f_x + f_y\,y'(x)$$이며 $$f_x$$와 다르다. 3.G 의 연쇄 법칙이 이 차이를 계산한다.
</div>

### D. 고계 편도함수

1. 편도함수를 다시 편미분하면 2계 편도함수 네 개를 얻는다.

$$
f_{xx} = \frac{\partial^2 f}{\partial x^2}, \qquad f_{yy} = \frac{\partial^2 f}{\partial y^2}, \qquad f_{xy} = \frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial x}\right) = \frac{\partial^2 f}{\partial y\,\partial x}, \qquad f_{yx} = \frac{\partial^2 f}{\partial x\,\partial y}
$$

2. 표기 순서를 확인한다. $$f_{xy}$$는 x로 먼저, y로 나중에 미분한다. 분수 표기에서는 나중에 미분한 변수가 왼쪽에 온다.
3. C.3 의 g에 적용한다.

$$
g_{xy} = \frac{\partial}{\partial y}\bigl(2xy^3 + y\,e^{xy}\bigr) = 6xy^2 + (1 + xy)\,e^{xy}
$$

$$
g_{yx} = \frac{\partial}{\partial x}\bigl(3x^2y^2 + x\,e^{xy}\bigr) = 6xy^2 + (1 + xy)\,e^{xy}
$$

4. 두 결과가 같다. 이를 보장하는 것이 Clairaut 정리다.
   1. 조건: $$f_{xy}$$와 $$f_{yx}$$가 점 $$(a, b)$$를 포함하는 원판에서 정의되고 둘 다 연속이다.
   2. 결론: $$f_{xy}(a, b) = f_{yx}(a, b)$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
연속 조건이 없으면 순서를 바꿀 수 없다. $$f(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$$, $$f(0, 0) = 0$$에서 $$f_x(0, y) = -y$$, $$f_y(x, 0) = x$$이므로 $$f_{xy}(0, 0) = -1$$, $$f_{yx}(0, 0) = 1$$이다. 이 함수의 혼합 편도함수는 원점에서 불연속이다.
</div>

### E. 접평면과 선형 근사

1. 점 $$P = (a, b, f(a, b))$$를 지나는 두 단면 곡선의 접선 방향 벡터를 적는다.
   1. 평면 $$y = b$$ 안의 접선: $$(1,\ 0,\ f_x)$$.
   2. 평면 $$x = a$$ 안의 접선: $$(0,\ 1,\ f_y)$$.
2. 두 접선을 모두 포함하는 평면이 접평면(tangent plane)이다. 식은 다음과 같다.

$$
z = f(a, b) + f_x(a, b)\,(x - a) + f_y(a, b)\,(y - b)
$$

3. 확인한다. $$y = b$$를 넣으면 기울기 $$f_x$$인 직선, $$x = a$$를 넣으면 기울기 $$f_y$$인 직선이 된다.
4. 우변을 $$L(x, y)$$로 두고 f의 선형 근사(linear approximation)라 한다.
5. 미분 가능성을 정의한다. 다음이 성립하면 f는 $$(a, b)$$에서 미분 가능하다.

$$
\lim_{(x, y) \to (a, b)}\frac{f(x, y) - L(x, y)}{\sqrt{(x - a)^2 + (y - b)^2}} = 0
$$

6. 이 조건의 뜻은 "오차가 거리보다 빠르게 0으로 간다"이다. 접근 방향에 제한이 없다.
7. 충분조건을 적는다. $$f_x$$와 $$f_y$$가 $$(a, b)$$ 근방에서 존재하고 $$(a, b)$$에서 연속이면 f는 그 점에서 미분 가능하다.
8. $$f = 3 - x^2 - \tfrac{1}{2}y^2$$, $$(a, b) = (1, 1)$$에 적용한다.

$$
L(x, y) = 1.5 - 2(x - 1) - (y - 1)
$$

9. 오차를 직접 계산한다. $$\Delta x = x - 1$$, $$\Delta y = y - 1$$로 두면 다음과 같다.

$$
L - f = (\Delta x)^2 + \tfrac{1}{2}(\Delta y)^2
$$

10. 거리 $$r = \sqrt{(\Delta x)^2 + (\Delta y)^2}$$에 대해 $$\tfrac{1}{2}r^2 \le L - f \le r^2$$이다. 오차를 r로 나눈 값이 r 이하이므로 E.5 의 극한이 0이다.

<figure>
<div class="nv-player" data-nv="tangent-plane" aria-label="Animation: at the point (1, 1, 1.5) of the surface the tangent line of the cut y equals 1 and the tangent line of the cut x equals 1 appear and span the tangent plane; a probe then spirals away from the point and the vertical gap between plane and surface is plotted against distance, staying between r squared over 2 and r squared"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>점 P (1, 1, 1.5) 에서 두 단면 곡선의 접선이 접평면을 만든다. 이후 탐침이 P 에서 나선을 그리며 멀어지고, 접평면과 곡면의 높이 차이를 아래 그래프에 거리 r 에 대해 그린다. 차이는 방향에 따라 r²/2 와 r² 사이에서 움직인다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
편미분 계수가 존재해도 미분 가능하지 않을 수 있다. $$f(x, y) = \dfrac{xy}{x^2 + y^2}$$, $$f(0, 0) = 0$$은 두 좌표축 위에서 값이 0이므로 $$f_x(0, 0) = f_y(0, 0) = 0$$이다. 그러나 직선 $$y = x$$ 위에서는 값이 1/2이므로 원점에서 연속조차 아니다. 편미분은 축 방향 두 개만 보기 때문이다.
</div>

### F. 전미분

1. 독립 변수의 변화량을 $$dx$$, $$dy$$로 적는다.
2. 전미분(total differential)을 접평면 위에서의 높이 변화로 정의한다.

$$
df = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy
$$

3. 실제 변화량 $$\Delta f = f(a + dx,\ b + dy) - f(a, b)$$와 구분한다. $$\Delta f$$는 곡면 위에서의 높이 변화다.
4. f가 미분 가능하면 $$\Delta f - df$$는 이동 거리 $$h = \sqrt{dx^2 + dy^2}$$보다 빠르게 0으로 간다.
5. $$(1, 1)$$에서 $$(dx, dy) = h\,(0.8,\ -0.6)$$으로 이동한 경우를 계산한다.
   1. x 방향 기여: $$f_x\,dx = (-2)(0.8h) = -1.6h$$.
   2. y 방향 기여: $$f_y\,dy = (-1)(-0.6h) = +0.6h$$.
   3. 전미분: $$df = -h$$.
   4. 실제 변화량: $$\Delta f = -h - 0.82h^2$$.
6. 양변을 h로 나눈다. $$\Delta f/h = -1 - 0.82h$$이고 $$h \to 0$$에서 $$df/h = -1$$에 수렴한다.

<figure>
<div class="nv-player" data-nv="total-differential" aria-label="Animation: on a contour map of f around the point (1, 1) a step is split into a leg along x and a leg along y; as the step shrinks from 0.8 to 0.05 the view zooms in so the contours become straight and evenly spaced, while bars show the two partial contributions, their sum df and the actual change, each divided by the step length"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>등고선 지도에서 P (1, 1) 을 떠나는 이동을 x 방향과 y 방향 두 구간으로 나눈다. 이동 거리 h 를 0.8 에서 0.05 까지 줄이면서 같은 비율로 확대하면 등고선이 평행한 등간격 직선이 된다. 아래 막대는 각 변화량을 h 로 나눈 값이며, 실제 변화량 Δf/h 가 전미분 df/h = −1 에 다가간다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
전미분은 오차 전파에 그대로 쓰인다. 측정값 x, y의 오차가 $$dx$$, $$dy$$이면 계산값 f의 오차는 1차까지 $$f_x\,dx + f_y\,dy$$이다. 편미분 계수가 큰 변수의 오차가 결과에 크게 반영된다.
</div>

### G. 연쇄 법칙

1. x와 y가 매개변수 t의 함수인 경우를 다룬다. $$z(t) = f\bigl(x(t),\ y(t)\bigr)$$이다.
2. F.2 의 전미분을 $$dt$$로 나눈다. f가 미분 가능하고 $$x(t)$$, $$y(t)$$가 미분 가능하면 다음이 성립한다.

$$
\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}
$$

3. 좌변은 d, 우변의 f에는 ∂를 쓴다. z는 t만의 함수이고 f는 x, y 두 변수의 함수이기 때문이다.
4. x와 y가 두 변수 $$(s, t)$$의 함수이면 변수마다 같은 식을 쓴다.

$$
\frac{\partial z}{\partial s} = \frac{\partial f}{\partial x}\frac{\partial x}{\partial s} + \frac{\partial f}{\partial y}\frac{\partial y}{\partial s}, \qquad \frac{\partial z}{\partial t} = \frac{\partial f}{\partial x}\frac{\partial x}{\partial t} + \frac{\partial f}{\partial y}\frac{\partial y}{\partial t}
$$

5. 극좌표 $$x = r\cos\theta$$, $$y = r\sin\theta$$에 적용한다.

$$
\frac{\partial f}{\partial r} = f_x\cos\theta + f_y\sin\theta, \qquad \frac{\partial f}{\partial \theta} = -f_x\,r\sin\theta + f_y\,r\cos\theta
$$

6. $$f = 3 - x^2 - \tfrac{1}{2}y^2$$으로 확인한다.
   1. 연쇄 법칙: $$\partial f/\partial r = (-2r\cos\theta)\cos\theta + (-r\sin\theta)\sin\theta = -2r\cos^2\theta - r\sin^2\theta$$.
   2. 직접 대입: $$f = 3 - r^2\cos^2\theta - \tfrac{1}{2}r^2\sin^2\theta$$를 r로 미분하면 같은 식이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
편도함수를 분수처럼 약분하는 것은 주요 오개념이다. 세 변수가 관계식 하나로 묶여 있을 때 $$\left(\dfrac{\partial x}{\partial y}\right)_z\left(\dfrac{\partial y}{\partial z}\right)_x\left(\dfrac{\partial z}{\partial x}\right)_y$$는 1이 아니라 −1이다. 세 인수에서 고정한 변수가 모두 다르므로 약분할 수 없다. 4.D 에서 이상 기체로 확인한다.
</div>

## 4. 시험 및 검사

### A. 차분 몫의 수렴

1. $$g(x, y) = x^2y^3 + e^{xy}$$의 $$g_x(1, 2)$$를 3.C 의 식으로 계산한다. $$2\cdot 1\cdot 8 + 2e^2 = 30.778112$$이다.
2. y를 2로 고정하고 정의의 차분 몫 $$\bigl[g(1 + h, 2) - g(1, 2)\bigr]/h$$를 계산한다.

| h | 0.1 | 0.01 | 0.001 | 0.0001 |
|---|---|---|---|---|
| 차분 몫 | 33.159574 | 31.006883 | 30.800900 | 30.780390 |
| 해석값과의 차이 | 2.381462 | 0.228771 | 0.022788 | 0.002278 |

3. 판정: h를 1/10로 줄일 때마다 차이가 약 1/10로 줄어 해석값에 수렴하므로 합격이다.

### B. 혼합 편도함수

1. 3.D 의 식에 $$(1, 2)$$를 넣는다. $$g_{xy} = g_{yx} = 6\cdot 1\cdot 4 + 3e^2 = 46.167168$$이다.
2. 미분 순서와 무관한 수치 근사를 계산한다. $$h = 0.01$$로 네 점의 값을 조합한다.

$$
\frac{g(1 + h,\ 2 + h) - g(1 + h,\ 2 - h) - g(1 - h,\ 2 + h) + g(1 - h,\ 2 - h)}{4h^2} = 46.170447
$$

3. 판정: 해석값과 유효 숫자 네 자리까지 일치하므로 합격이다.

### C. 선형 근사의 오차

1. 3.E 의 $$L$$과 f를 두 점에서 계산한다.

| 점 | f | L | L − f | 거리 r |
|---|---|---|---|---|
| (1.1, 0.9) | 1.38500 | 1.40000 | 0.01500 | 0.14142 |
| (1.01, 0.99) | 1.48985 | 1.49000 | 0.00015 | 0.01414 |

2. 거리가 1/10이 될 때 오차는 1/100이 된다.
3. 판정: 오차가 $$r^2$$에 비례하고 3.E.9 의 식 $$(\Delta x)^2 + \tfrac{1}{2}(\Delta y)^2$$과 일치하므로 합격이다.

### D. 세 편도함수의 곱

1. 이상 기체 $$PV = nRT$$에서 세 편도함수를 계산한다.

$$
\left(\frac{\partial P}{\partial V}\right)_T = -\frac{nRT}{V^2}, \qquad \left(\frac{\partial V}{\partial T}\right)_P = \frac{nR}{P}, \qquad \left(\frac{\partial T}{\partial P}\right)_V = \frac{V}{nR}
$$

2. 세 식을 곱하고 $$PV = nRT$$를 넣는다.

$$
-\frac{nRT}{V^2}\cdot\frac{nR}{P}\cdot\frac{V}{nR} = -\frac{nRT}{PV} = -1
$$

3. 판정: 곱이 −1이므로 3.G 의 경고와 일치한다.

## 5. 종료

### A. 결과 정리

1. 편미분은 나머지 변수를 고정한 일변수 미분이며, 곡면의 단면 곡선의 기울기다.
2. 두 편미분 계수가 접평면을 정하고, 접평면 위의 높이 변화가 전미분이다.
3. 미분 가능성은 편미분 계수의 존재보다 강한 조건이다. 모든 방향에서 오차가 거리보다 빠르게 줄어야 한다.
4. 연쇄 법칙과 혼합 편도함수의 순서 교환에는 각각 미분 가능성과 연속성 조건이 붙는다.
5. 좌표축 방향이 아닌 방향의 변화율과 벡터장의 미분은 [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }})에서 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §4.3 | Strang, G. & Herman, E. *Calculus Volume 3*, OpenStax, [4.3 Partial Derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives). |
| <span id="ref-2">[2]</span> | OpenStax §4.4 | 같은 책, [4.4 Tangent Planes and Linear Approximations](https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations). |
| <span id="ref-3">[3]</span> | OpenStax §4.5 | 같은 책, [4.5 The Chain Rule](https://openstax.org/books/calculus-volume-3/pages/4-5-the-chain-rule). |
| <span id="ref-4">[4]</span> | DLMF §1.5 | NIST Digital Library of Mathematical Functions, [§1.5 Calculus of Two or More Variables](https://dlmf.nist.gov/1.5), (i) Partial Derivatives. |
| <span id="ref-5">[5]</span> | Stewart | Stewart, J. *Calculus: Early Transcendentals*, 8판, 14장 (Partial Derivatives). <span class="ref-unverified">절 번호 14.3–14.5 는 원문 미확인</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-multivar.js' | relative_url }}"></script>
