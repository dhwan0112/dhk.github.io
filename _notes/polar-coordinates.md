---
note: "12-50-01"
subject: Math
order: 36
date: 2026-12-02
title: "극좌표계"
tags: [Math, Coordinates, Polar Coordinates, Trigonometry, JavaScript]
prerequisites: [coordinate-plane-and-graph-sketching, trigonometric-functions]
related: [cylindrical-and-spherical-coordinates, plane-transformations-and-rotation]
description: "평면의 한 점을 원점까지의 거리 r과 방향각 θ로 나타낸 것이 극좌표다. Cartesian 좌표와의 변환식 x = r cos θ, y = r sin θ와 그 역변환을 유도하고, arctan(y/x)만으로는 2·3사분면의 각이 틀리는 이유를 확인한다. 한 점의 극좌표가 유일하지 않다는 점, 극방정식 r = f(θ)의 그래프, 두 점 사이 거리, 넓이 요소 r dr dθ를 다룬다."
---

NOTE 12-50-01 · 극좌표계
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 평면의 점을 Cartesian 좌표 $$(x, y)$$와 극좌표 $$(r, \theta)$$로 나타내고 두 표현을 서로 바꾸는 식을 유도한다.
2. 극좌표로 쓴 방정식의 그래프, 거리, 넓이를 구하는 방법을 정한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
Cartesian 좌표는 René Descartes의 라틴어 이름 Cartesius에서 온 말이다. 가로와 세로로 얼마나 갔는지를 적는 방식이다. 극좌표는 어느 방향으로 얼마나 멀리 갔는지를 적는 방식이다. 원이나 회전처럼 한 점을 중심으로 한 대상은 극좌표로 쓴 식이 더 짧다.
</div>

### B. 적용 범위

1. 두 축의 단위 길이가 같은 Cartesian 좌표평면에 적용한다.
2. 각은 rad로 적는다. 도(°)는 읽기 쉽도록 함께 적는다.
3. 3.H 의 넓이 계산은 정적분을 쓴다. 3.A 부터 3.G 까지는 적분 없이 읽을 수 있다.
4. 3차원의 원통좌표와 구좌표는 [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }})에서 다룬다.

### C. 결과 요약

1. 극좌표 → Cartesian 좌표: $$x = r\cos\theta,\ y = r\sin\theta$$.
2. Cartesian 좌표 → 극좌표: $$r = \sqrt{x^2 + y^2}$$이고, θ는 $$\cos\theta = x/r$$와 $$\sin\theta = y/r$$를 함께 만족하는 각이다.
3. $$\arctan(y/x)$$는 $$x > 0$$일 때만 θ와 같다. $$x < 0$$이면 π를 더해야 한다.
4. 한 점의 극좌표는 무한히 많다. $$(r, \theta)$$, $$(r, \theta + 2\pi k)$$, $$(-r, \theta + \pi)$$는 같은 점이다.
5. 두 점 사이의 거리는 $$d^2 = r_1^2 + r_2^2 - 2r_1r_2\cos(\theta_2 - \theta_1)$$이다.
6. 넓이 요소는 $$dA = r\,dr\,d\theta$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표평면에서 점의 좌표와 두 점 사이의 거리를 알아야 한다([좌표평면과 그래프 작도]({{ '/notes/coordinate-plane-and-graph-sketching/' | relative_url }})).
2. 호도법과 단위원에 의한 sin, cos, tan의 정의, 덧셈정리를 알아야 한다([삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }})).
3. 3.H 에서는 정적분을 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-coord.js`]({{ '/assets/js/notesviz-coord.js' | relative_url }}) | 애니메이션 코드. `polar-point`, `polar-curve`, `polar-area-element` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 극좌표의 정의

1. 평면에 기준점 O를 잡는다. 이 점을 극(pole)이라 한다.
2. O에서 한 방향으로 반직선을 긋는다. 이 반직선을 극축(polar axis)이라 한다.
3. 점 P에 대해 두 수를 정한다.
   1. r은 O에서 P까지의 거리다.
   2. θ는 극축에서 반직선 OP까지 반시계 방향으로 잰 각이다.
4. 순서쌍 $$(r, \theta)$$를 P의 극좌표(polar coordinates)라 한다.
5. Cartesian 좌표와 함께 쓸 때는 극을 원점에, 극축을 양의 x축에 놓는다.

| 좌표계 | 좌표 | 첫째 좌표가 일정한 점들 | 둘째 좌표가 일정한 점들 |
|---|---|---|---|
| Cartesian | $$(x, y)$$ | 세로 직선 $$x = a$$ | 가로 직선 $$y = b$$ |
| 극좌표 | $$(r, \theta)$$ | 원점이 중심인 원 $$r = a$$ | 원점에서 나가는 반직선 $$\theta = \alpha$$ |

### B. 극좌표에서 Cartesian 좌표로

1. 반지름 r인 원 위에서 각 θ에 놓인 점은 단위원 위의 점 $$(\cos\theta, \sin\theta)$$를 r배 한 점이다.
2. 따라서 변환식은 다음과 같다.

$$
x = r\cos\theta, \qquad y = r\sin\theta
$$

3. 이 식은 모든 실수 r, θ에 대해 점 하나를 정한다. 사분면에 따라 경우를 나눌 필요가 없다.
4. $$(r, \theta) = (2, \tfrac{2\pi}{3})$$에 적용한다.

$$
x = 2\cos\tfrac{2\pi}{3} = -1, \qquad y = 2\sin\tfrac{2\pi}{3} = \sqrt{3}
$$

### C. Cartesian 좌표에서 극좌표로

1. 3.B 의 두 식을 제곱해 더한다. $$\cos^2\theta + \sin^2\theta = 1$$이므로 θ가 사라진다.

$$
x^2 + y^2 = r^2 \quad\Longrightarrow\quad r = \sqrt{x^2 + y^2}
$$

2. $$r > 0$$이면 θ는 다음 두 식을 함께 만족하는 각이다.

$$
\cos\theta = \frac{x}{r}, \qquad \sin\theta = \frac{y}{r}
$$

3. 두 식을 나누면 $$\tan\theta = y/x$$를 얻는다. 이 식 하나만으로는 θ가 정해지지 않는다.
   1. tan의 주기는 π이므로 θ와 θ + π가 같은 tan 값을 준다.
   2. 점 $$(x, y)$$와 점 $$(-x, -y)$$는 $$y/x$$가 같지만 방향이 반대다.
4. arctan의 값은 $$(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$$에 있다. 이 범위는 $$x > 0$$인 오른쪽 반평면의 방향만 덮는다.
5. θ를 $$0 \le \theta < 2\pi$$에서 구하는 절차를 정한다.

| 조건 | 위치 | θ |
|---|---|---|
| $$x > 0,\ y \ge 0$$ | 1사분면, 양의 x축 | $$\arctan(y/x)$$ |
| $$x < 0$$ | 2·3사분면, 음의 x축 | $$\arctan(y/x) + \pi$$ |
| $$x > 0,\ y < 0$$ | 4사분면 | $$\arctan(y/x) + 2\pi$$ |
| $$x = 0,\ y > 0$$ | 양의 y축 | $$\tfrac{\pi}{2}$$ |
| $$x = 0,\ y < 0$$ | 음의 y축 | $$\tfrac{3\pi}{2}$$ |
| $$x = 0,\ y = 0$$ | 원점 | 정해지지 않음 |

<figure>
<div class="nv-player" data-nv="polar-point" aria-label="Animation: a point moves once around the origin through all four quadrants; its Cartesian coordinates are shown as horizontal and vertical legs and its polar coordinates as a radius and an angle arc, with a readout comparing arctan of y over x with the true angle and the correction of 180 or 360 degrees needed in each quadrant"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>같은 점을 두 가지로 읽는다. 붉은 두 변이 x 와 y, 푸른 선분과 호가 r 과 θ 이다. 아래 줄은 arctan(y/x) 의 값과 실제 θ 를 비교한다. x < 0 인 2·3사분면에서는 180° 를, 4사분면에서는 360° 를 더해야 θ 가 된다.</figcaption>
</figure>

6. $$(x, y) = (-3, 4)$$에 적용한다.
   1. $$r = \sqrt{9 + 16} = 5$$이다.
   2. $$\arctan(4/(-3)) = -0.927295$$ rad $$= -53.130^\circ$$이다. 이 각은 4사분면을 가리킨다.
   3. $$x < 0$$이므로 π를 더한다. $$\theta = 2.214297$$ rad $$= 126.870^\circ$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$\theta = \arctan(y/x)$$를 그대로 쓰면 2사분면의 점이 4사분면으로, 3사분면의 점이 1사분면으로 간다. 계산기와 프로그램에서는 두 인수를 따로 받는 함수 `atan2(y, x)`를 쓴다. 이 함수는 사분면을 구분해 $$(-\pi, \pi]$$의 각을 준다. 인수의 순서가 y, x인 점에 주의한다. 스프레드시트의 `ATAN2`처럼 x, y 순서로 받는 프로그램도 있다.
</div>

### D. 표현이 유일하지 않음

1. Cartesian 좌표는 점 하나에 순서쌍 하나가 대응한다. 극좌표는 그렇지 않다.
2. 한 바퀴를 더 돌아도 같은 방향이다. 모든 정수 k에 대해 다음 두 좌표는 같은 점이다.

$$
(r, \theta) \quad\text{와}\quad (r, \theta + 2\pi k)
$$

3. 음의 r을 허용한다. $$(-r, \theta)$$는 각 θ의 반직선에서 반대 방향으로 r만큼 간 점으로 정한다.
4. 이 정의는 3.B 의 식과 일치한다. $$\cos(\theta + \pi) = -\cos\theta$$, $$\sin(\theta + \pi) = -\sin\theta$$이므로 다음이 성립한다.

$$
(-r)\cos\theta = r\cos(\theta + \pi), \qquad (-r)\sin\theta = r\sin(\theta + \pi)
$$

5. 따라서 $$(-r, \theta)$$와 $$(r, \theta + \pi)$$는 같은 점이다.
6. 원점은 $$r = 0$$이고 θ는 아무 값이나 된다.
7. 좌표를 하나로 정해야 할 때는 범위를 제한한다. 흔히 $$r > 0,\ 0 \le \theta < 2\pi$$ 또는 $$r > 0,\ -\pi < \theta \le \pi$$를 쓴다. 원점은 따로 다룬다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 성질 때문에 극방정식에서는 한 점이 방정식을 만족하는지 판정할 때 그 점의 모든 극좌표를 살펴야 한다. 좌표 $$(r, \theta) = (1, 0)$$을 $$r = 1 + 2\cos\theta$$에 넣으면 $$1 \neq 3$$이지만, 같은 점의 다른 좌표 $$(-1, \pi)$$는 식을 만족한다. 이 점은 곡선 위에 있다(3.E 의 표).
</div>

### E. 극방정식의 그래프

1. 극방정식 $$r = f(\theta)$$의 그래프는 식을 만족하는 극좌표를 하나라도 가진 점 전체의 집합이다.
2. 기본 도형의 극방정식을 적는다.

| 극방정식 | 도형 | Cartesian 방정식 |
|---|---|---|
| $$r = a$$ | 원점이 중심이고 반지름이 $$\lvert a\rvert$$인 원 | $$x^2 + y^2 = a^2$$ |
| $$\theta = \alpha$$ | 원점을 지나고 기울기가 $$\tan\alpha$$인 직선 | $$y = (\tan\alpha)\,x$$ |
| $$r\cos\theta = a$$ | 세로 직선 | $$x = a$$ |
| $$r\sin\theta = b$$ | 가로 직선 | $$y = b$$ |
| $$r = 2a\cos\theta$$ | 중심 $$(a, 0)$$, 반지름 $$\lvert a\rvert$$인 원 | $$(x - a)^2 + y^2 = a^2$$ |
| $$r = 2a\sin\theta$$ | 중심 $$(0, a)$$, 반지름 $$\lvert a\rvert$$인 원 | $$x^2 + (y - a)^2 = a^2$$ |

3. $$\theta = \alpha$$가 반직선이 아니라 직선 전체인 이유를 확인한다. r이 음수인 점이 반대쪽 반직선을 채운다.
4. $$r = 2a\cos\theta$$가 원임을 유도한다.
   1. 양변에 r을 곱한다. $$r^2 = 2a\,r\cos\theta$$이다.
   2. $$r^2 = x^2 + y^2$$, $$r\cos\theta = x$$를 넣는다. $$x^2 + y^2 = 2ax$$이다.
   3. 완전제곱식으로 고친다. $$(x - a)^2 + y^2 = a^2$$이다.
5. r을 곱하면 $$r = 0$$인 원점이 해로 추가될 수 있다. 이 예에서는 원점이 원래 식의 해($$\theta = \tfrac{\pi}{2}$$)이므로 도형이 달라지지 않는다.
6. $$r = 1 + 2\cos\theta$$의 그래프를 그린다.
   1. θ를 가로축에 놓고 r의 그래프를 먼저 그린다. 진폭 2, 중심선 $$r = 1$$인 cos 곡선이다.
   2. $$r = 0$$인 각을 구한다. $$\cos\theta = -\tfrac{1}{2}$$에서 $$\theta = \tfrac{2\pi}{3},\ \tfrac{4\pi}{3}$$이다.
   3. 두 각 사이에서 $$r < 0$$이다. 이 구간의 점은 각 θ의 반대쪽에 찍힌다.
   4. 표의 점을 평면에 찍고 θ가 커지는 순서로 잇는다.

| θ | 0 | $$\tfrac{\pi}{3}$$ | $$\tfrac{\pi}{2}$$ | $$\tfrac{2\pi}{3}$$ | π | $$\tfrac{4\pi}{3}$$ | $$\tfrac{3\pi}{2}$$ | $$\tfrac{5\pi}{3}$$ |
|---|---|---|---|---|---|---|---|---|
| r | 3 | 2 | 1 | 0 | −1 | 0 | 1 | 2 |
| $$(x, y)$$ | $$(3, 0)$$ | $$(1, \sqrt{3})$$ | $$(0, 1)$$ | $$(0, 0)$$ | $$(1, 0)$$ | $$(0, 0)$$ | $$(0, -1)$$ | $$(1, -\sqrt{3})$$ |

<figure>
<div class="nv-player" data-nv="polar-curve" aria-label="Animation: on the left the graph of r equals 1 plus 2 cosine theta is traced on rectangular axes with theta horizontal; on the right the same pairs are plotted as points in the plane, giving a limacon whose inner loop is drawn while r is negative, when the point lies on the ray opposite to the angle theta"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>왼쪽은 r = 1 + 2 cos θ 를 θ 에 대한 보통의 그래프로 그린 것이고, 오른쪽은 같은 (r, θ) 를 평면의 점으로 찍은 것이다. r 이 음수인 구간(붉은색, 2π/3 < θ < 4π/3)에서는 점이 각 θ 의 반직선이 아니라 그 반대쪽에 놓이고, 이 구간이 안쪽 고리를 만든다.</figcaption>
</figure>

7. 대칭을 식에서 판정한다. 아래 조건은 충분조건이다.

| 식의 성질 | 대칭 |
|---|---|
| θ를 −θ로 바꿔도 식이 같다 | x축 대칭 |
| θ를 π − θ로 바꿔도 식이 같다 | y축 대칭 |
| r을 −r로 바꿔도 식이 같다 | 원점 대칭 |

8. $$r = 1 + 2\cos\theta$$는 $$\cos(-\theta) = \cos\theta$$이므로 x축에 대해 대칭이다. 위 그림에서 확인한다.

<div class="amm-caution" markdown="1">
<span class="amm-label">주의</span>
대칭 판정은 충분조건일 뿐이다. 한 점의 극좌표가 여럿이므로, 판정식을 만족하지 않아도 도형이 대칭일 수 있다. $$r = \sin 2\theta$$는 θ를 −θ로 바꾸면 식이 $$r = -\sin 2\theta$$로 달라지지만, 그래프는 x축에 대해 대칭이다. $$(r, -\theta)$$와 같은 점인 $$(-r, \pi - \theta)$$를 넣으면 원래 식이 나오기 때문이다.
</div>

### F. 방정식의 변환

1. Cartesian 방정식을 극방정식으로 바꿀 때는 $$x = r\cos\theta$$, $$y = r\sin\theta$$를 넣는다.
2. 극방정식을 Cartesian 방정식으로 바꿀 때는 $$r^2 = x^2 + y^2$$, $$r\cos\theta = x$$, $$r\sin\theta = y$$의 꼴을 만들어 넣는다.
3. $$xy = 1$$을 극방정식으로 바꾼다.

$$
r^2\cos\theta\sin\theta = 1 \quad\Longrightarrow\quad r^2 = \frac{2}{\sin 2\theta}
$$

4. 우변이 양수여야 하므로 $$\sin 2\theta > 0$$이다. 곡선은 1사분면과 3사분면에만 있다.
5. $$x^2 - y^2 = 2$$를 극방정식으로 바꾼다. $$\cos^2\theta - \sin^2\theta = \cos 2\theta$$를 쓴다.

$$
r^2\cos 2\theta = 2 \quad\Longrightarrow\quad r^2 = \frac{2}{\cos 2\theta}
$$

6. 두 결과를 비교한다. $$\sin 2\theta = \cos\bigl(2(\theta - \tfrac{\pi}{4})\bigr)$$이므로 3.F.3 의 식은 3.F.5 의 식에서 θ를 $$\theta - \tfrac{\pi}{4}$$로 바꾼 것이다.
7. 극좌표에서 θ를 θ − α로 바꾸는 것은 도형을 원점 둘레로 α만큼 돌리는 것이다. 따라서 $$xy = 1$$은 $$x^2 - y^2 = 2$$를 45° 돌린 도형이다. [도형의 이동과 회전]({{ '/notes/plane-transformations-and-rotation/' | relative_url }})에서 대입으로 얻은 결과와 같다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
회전은 극좌표에서 $$(r, \theta) \mapsto (r, \theta + \alpha)$$로 적는다. 이를 Cartesian 좌표로 옮기면 덧셈정리에서 회전 식이 나온다. $$x' = r\cos(\theta + \alpha) = x\cos\alpha - y\sin\alpha$$, $$y' = r\sin(\theta + \alpha) = x\sin\alpha + y\cos\alpha$$이다.
</div>

### G. 두 점 사이의 거리

1. 두 점 $$P_1 = (r_1, \theta_1)$$, $$P_2 = (r_2, \theta_2)$$를 Cartesian 좌표로 옮겨 거리 공식에 넣는다.

$$
d^2 = (r_1\cos\theta_1 - r_2\cos\theta_2)^2 + (r_1\sin\theta_1 - r_2\sin\theta_2)^2
$$

2. 전개하고 $$\cos^2 + \sin^2 = 1$$로 정리한다.

$$
d^2 = r_1^2 + r_2^2 - 2r_1r_2(\cos\theta_1\cos\theta_2 + \sin\theta_1\sin\theta_2)
$$

3. 괄호 안은 cos의 덧셈정리다.

$$
d^2 = r_1^2 + r_2^2 - 2r_1r_2\cos(\theta_2 - \theta_1)
$$

4. 이 식은 삼각형 $$OP_1P_2$$에 적용한 코사인 법칙이다. 두 변이 $$r_1$$, $$r_2$$이고 끼인각이 $$\theta_2 - \theta_1$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
극좌표의 두 성분을 각각 빼서 $$\sqrt{(r_2 - r_1)^2 + (\theta_2 - \theta_1)^2}$$로 거리를 구하면 안 된다. r은 길이이고 θ는 각이므로 단위부터 다르다. 거리 공식 $$\sqrt{\Delta x^2 + \Delta y^2}$$는 Cartesian 좌표에서만 성립한다.
</div>

### H. 넓이 요소

1. r이 $$r_1$$에서 $$r_2$$까지, θ가 $$\theta_1$$에서 $$\theta_2$$까지인 영역을 잡는다. 두 원호와 두 반지름으로 둘러싸인 고리 조각이다.
2. 부채꼴의 넓이 $$\tfrac{1}{2}r^2\theta$$에서 큰 부채꼴과 작은 부채꼴의 차를 구한다. $$\Delta r = r_2 - r_1$$, $$\Delta\theta = \theta_2 - \theta_1$$로 둔다.

$$
\Delta A = \tfrac{1}{2}(r_2^2 - r_1^2)\,\Delta\theta = \frac{r_1 + r_2}{2}\,\Delta r\,\Delta\theta
$$

3. 이 식은 근사가 아니라 정확한 값이다. 넓이는 평균 반지름 $$\bar r = \tfrac{1}{2}(r_1 + r_2)$$에 $$\Delta r\,\Delta\theta$$를 곱한 값이다.
4. 조각을 작게 줄이면 $$\bar r \to r$$이므로 넓이 요소는 다음과 같다.

$$
dA = r\,dr\,d\theta
$$

5. 기하학적 의미를 확인한다. 조각의 두 변의 길이는 반지름 방향으로 $$dr$$, 원호 방향으로 $$r\,d\theta$$이다. 넓이는 두 변의 곱이다.

<figure>
<div class="nv-player" data-nv="polar-area-element" aria-label="Animation: a cell of fixed size in the chart with r horizontal and theta vertical slides outward in r; the corresponding patch in the plane between two arcs and two rays grows in proportion to its mean radius, and the readout shows the chart area, the true area and their ratio"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>왼쪽은 r 과 θ 를 두 축으로 놓은 표이고, 오른쪽은 실제 평면이다. 왼쪽에서 크기가 같은 칸(Δr = 0.5, Δθ = 15°)이 r 이 커지는 쪽으로 움직이면, 오른쪽의 조각은 원호 쪽 변 r Δθ 가 길어져 넓어진다. 두 넓이의 비는 조각의 평균 반지름과 같다.</figcaption>
</figure>

6. 반지름 R인 원의 넓이를 구한다.

$$
A = \int_0^{2\pi}\!\!\int_0^R r\,dr\,d\theta = 2\pi\cdot\tfrac{1}{2}R^2 = \pi R^2
$$

7. 극곡선 $$r = f(\theta)$$와 두 반직선 $$\theta = \alpha$$, $$\theta = \beta$$로 둘러싸인 영역의 넓이를 구한다. r 방향 적분을 먼저 한다.

$$
A = \int_\alpha^\beta\!\!\int_0^{f(\theta)} r\,dr\,d\theta = \int_\alpha^\beta \tfrac{1}{2}f(\theta)^2\,d\theta
$$

8. 원 $$r = 2\cos\theta$$에 적용한다. θ가 $$-\tfrac{\pi}{2}$$에서 $$\tfrac{\pi}{2}$$까지 변할 때 원을 한 번 그린다.

$$
A = \int_{-\pi/2}^{\pi/2} 2\cos^2\theta\,d\theta = \int_{-\pi/2}^{\pi/2} (1 + \cos 2\theta)\,d\theta = \pi
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
넓이 요소를 $$dr\,d\theta$$로 쓰는 것은 주요 오류다. 인수 r을 빠뜨리면 원의 넓이가 $$2\pi R$$로 나와 길이의 차원이 된다. 변수를 바꿀 때 붙는 이 인수를 Jacobian이라 한다(DLMF §1.5(vi) [[3]](#ref-3)).
</div>

## 4. 시험 및 검사

### A. 왕복 변환

1. 3.C.6 의 결과 $$(r, \theta) = (5,\ 2.214297)$$를 3.B 의 식에 넣는다.
2. $$5\cos 2.214297 = -3.000000$$, $$5\sin 2.214297 = 4.000000$$이다.
3. 판정: 처음의 $$(-3, 4)$$로 돌아오므로 합격이다.
4. 보정 없이 $$\theta = -0.927295$$를 넣는다. $$5\cos\theta = 3$$, $$5\sin\theta = -4$$이다.
5. 판정: 원점에 대해 반대쪽 점 $$(3, -4)$$가 나온다. 3.C 의 경고와 일치한다.

### B. 음의 r

1. $$(r, \theta) = (-1, \pi)$$를 3.B 의 식에 넣는다. $$x = -\cos\pi = 1$$, $$y = -\sin\pi = 0$$이다.
2. $$(r, \theta) = (1, 0)$$을 넣는다. $$x = 1$$, $$y = 0$$이다.
3. 판정: 두 좌표가 같은 점 $$(1, 0)$$이므로 3.D.5 와 일치한다. 3.E 의 표에서 θ = π의 점이 $$(1, 0)$$인 것도 이 때문이다.

### C. 원의 극방정식

1. $$r = 2\cos\theta$$에 $$\theta = \tfrac{\pi}{3}$$를 넣는다. $$r = 1$$이다.
2. Cartesian 좌표로 옮긴다. $$(x, y) = (0.5,\ 0.866025)$$이다.
3. $$(x - 1)^2 + y^2 = 0.25 + 0.75 = 1$$이다.
4. 판정: 중심 $$(1, 0)$$, 반지름 1인 원 위에 있으므로 합격이다.

### D. 거리 공식

1. $$P_1 = (2, 30^\circ)$$, $$P_2 = (3, 120^\circ)$$를 잡는다. 각의 차는 90°이다.
2. 3.G 의 식으로 계산한다. $$d^2 = 4 + 9 - 12\cos 90^\circ = 13$$, $$d = 3.605551$$이다.
3. Cartesian 좌표로 옮긴다. $$P_1 = (1.732051,\ 1)$$, $$P_2 = (-1.5,\ 2.598076)$$이다.
4. 거리 공식으로 계산한다. $$\sqrt{3.232051^2 + 1.598076^2} = 3.605551$$이다.
5. 판정: 두 값이 소수 여섯째 자리까지 일치하므로 합격이다.

### E. 넓이 요소

1. $$r_1 = 2$$, $$r_2 = 2.5$$, $$\Delta\theta = \tfrac{\pi}{12} = 0.261799$$인 조각을 잡는다.
2. 부채꼴의 차로 계산한다. $$\tfrac{1}{2}(6.25 - 4)(0.261799) = 0.294524$$이다.
3. $$\bar r\,\Delta r\,\Delta\theta$$로 계산한다. $$2.25 \times 0.5 \times 0.261799 = 0.294524$$이다.
4. 판정: 두 값이 일치한다. $$\Delta r\,\Delta\theta = 0.130900$$과의 비는 평균 반지름 2.25이다.

## 5. 종료

### A. 결과 정리

1. 극좌표는 원점까지의 거리와 방향각으로 점을 나타낸다. Cartesian 좌표와의 변환은 단위원에 의한 cos, sin의 정의에서 바로 나온다.
2. 역변환에서 각은 x와 y의 부호를 함께 보아 사분면을 정해야 한다.
3. 한 점의 극좌표는 여럿이다. 극방정식의 그래프, 교점, 대칭을 다룰 때 이 점을 고려한다.
4. 넓이에는 인수 r이 붙는다. 같은 $$dr\,d\theta$$라도 원점에서 멀수록 조각이 넓다.

### B. 후속 작업

1. 축을 하나 더한 원통좌표와, 각을 하나 더한 구좌표는 [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }})에서 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 8장 (Polar Coordinates and Parametric Equations), 8.1 Polar Coordinates, 8.2 Graphs of Polar Equations. |
| <span id="ref-2">[2]</span> | DLMF §1.5(ii) | NIST Digital Library of Mathematical Functions, [§1.5(ii) Coordinate Systems](https://dlmf.nist.gov/1.5#ii). 극좌표의 변환식은 식 1.5.10 이다. |
| <span id="ref-3">[3]</span> | DLMF §1.5(vi) | NIST Digital Library of Mathematical Functions, [§1.5(vi) Jacobians and Change of Variables](https://dlmf.nist.gov/1.5#vi). |
| <span id="ref-4">[4]</span> | DLMF §4.23 | NIST Digital Library of Mathematical Functions, [§4.23 Inverse Trigonometric Functions](https://dlmf.nist.gov/4.23). arctan의 주치 범위. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-coord.js' | relative_url }}"></script>
