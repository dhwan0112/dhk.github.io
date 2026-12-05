---
note: "12-05-02"
subject: Math
order: 35
date: 2026-12-02
title: "도형의 이동과 회전"
tags: [Math, Coordinates, Transformations, Rotation, JavaScript]
description: "점 (x, y)를 원점 둘레로 θ만큼 돌리면 (x cos θ − y sin θ, x sin θ + y cos θ)가 된다. 방정식 F(x, y) = 0으로 주어진 도형을 옮기면 새 방정식은 역변환을 대입한 식이다. 이 원리로 x² − y² = 2를 45° 돌린 도형이 xy = 1임을 보이고, y = x²은 0°와 180°가 아닌 어떤 각으로 돌려도 함수의 그래프가 아니게 됨을 판별식으로 확인한다. 한 점 둘레의 회전과 축의 회전도 같은 식으로 다룬다."
prerequisites: [coordinate-plane-and-graph-sketching]
related: [function-transformations-and-inverses, trigonometric-functions, polar-coordinates, lorentz-transformation]
---

NOTE 12-05-02 · 도형의 이동과 회전
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 점의 평행이동, 대칭이동, 회전을 좌표의 식으로 쓴다.
2. 방정식으로 주어진 도형을 옮겼을 때 새 도형의 방정식을 구하는 규칙을 세우고, 회전에 적용한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
점을 옮기는 식과 방정식을 고치는 식은 서로 역이다. 도형을 오른쪽으로 3 옮기면 점의 좌표에는 3을 더하지만 방정식에는 $$x - 3$$을 넣는다. NOTE 12-10-01 의 "괄호 안의 연산은 그래프에 역연산으로 작용한다"는 규칙은 이 원리를 가로 방향 이동과 신축에 적용한 것이다. 회전에서도 같은 규칙이 성립한다.
</div>

### B. 적용 범위

1. 두 축의 단위 길이가 같은 Cartesian 좌표평면에 적용한다. 단위 길이가 다르면 회전한 도형이 그림에서 일그러진다(NOTE 12-05-01, 3.H).
2. 평행이동, 축과 원점과 직선 $$y = x$$에 대한 대칭이동, 원점 또는 임의의 점 둘레의 회전을 다룬다.
3. 각은 반시계 방향을 양으로 한다.
4. 회전을 행렬로 쓰는 방법과 3차원 회전은 다루지 않는다.

### C. 결과 요약

1. 점 $$(x, y)$$를 원점 둘레로 $$\theta$$만큼 돌린 점은 다음과 같다.

$$
x' = x\cos\theta - y\sin\theta, \qquad y' = x\sin\theta + y\cos\theta
$$

2. 도형 $$F(x, y) = 0$$을 변환 $$T$$로 옮긴 도형의 방정식은 $$F\bigl(T^{-1}(x, y)\bigr) = 0$$이다.
3. $$x^2 - y^2 = 2$$를 45° 돌린 도형은 $$xy = 1$$이다.
4. 함수의 그래프를 돌린 도형은 함수의 그래프가 아닐 수 있다. $$y = x^2$$은 0°와 180° 회전에서만 함수의 그래프로 남는다.
5. 점 $$C$$ 둘레의 회전은 $$C$$를 원점으로 옮기는 평행이동, 원점 둘레의 회전, 되돌리는 평행이동의 합성이다.
6. 평행이동, 대칭이동, 회전은 두 점 사이의 거리를 바꾸지 않는다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표평면, 거리 공식, 방정식의 그래프의 정의(NOTE 12-05-01).
2. 일반각에 대한 $$\sin$$, $$\cos$$의 정의(NOTE 12-40-01, 3.B). 원점에서 거리 $$r$$, x축 양의 방향에서 잰 각 $$\varphi$$인 점의 좌표는 $$(r\cos\varphi,\ r\sin\varphi)$$다.
3. 삼각함수의 덧셈정리(NOTE 12-40-01, 3.G).

$$
\cos(\varphi + \theta) = \cos\varphi\cos\theta - \sin\varphi\sin\theta, \qquad \sin(\varphi + \theta) = \sin\varphi\cos\theta + \cos\varphi\sin\theta
$$

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-graph.js`]({{ '/assets/js/notesviz-graph.js' | relative_url }}) | 애니메이션 코드. `rotate-point`, `rotate-hyperbola`, `rotate-parabola`, `rotate-about-point` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 점의 평행이동과 대칭이동

1. 변환을 정의한다. 평면의 점마다 점 하나를 대응시키는 규칙 $$T : (x, y) \mapsto (x', y')$$이다.
2. 평행이동과 대칭이동의 식을 적는다.

| 변환 | 점 $$(x, y)$$가 가는 자리 | $$(3, 1)$$의 경우 |
|---|---|---|
| 가로 $$p$$, 세로 $$q$$ 평행이동 | $$(x + p,\ y + q)$$ | $$p = -2,\ q = 4$$이면 $$(1, 5)$$ |
| x축 대칭 | $$(x,\ -y)$$ | $$(3, -1)$$ |
| y축 대칭 | $$(-x,\ y)$$ | $$(-3, 1)$$ |
| 원점 대칭 | $$(-x,\ -y)$$ | $$(-3, -1)$$ |
| 직선 $$y = x$$ 대칭 | $$(y,\ x)$$ | $$(1, 3)$$ |

3. 역변환을 적는다. 평행이동 $$(p, q)$$의 역은 평행이동 $$(-p, -q)$$다. 대칭이동은 두 번 하면 제자리이므로 자기 자신이 역이다.
4. x축 대칭 뒤에 y축 대칭을 하면 $$(x, y) \to (x, -y) \to (-x, -y)$$로 원점 대칭이 된다.

### B. 점의 회전

1. 점 $$P(x, y)$$를 원점에서의 거리 $$r$$과 각 $$\varphi$$로 쓴다.

$$
x = r\cos\varphi, \qquad y = r\sin\varphi
$$

2. 원점 둘레로 $$\theta$$만큼 돌린다. 거리 $$r$$은 그대로이고 각만 $$\varphi + \theta$$가 된다.

$$
x' = r\cos(\varphi + \theta), \qquad y' = r\sin(\varphi + \theta)
$$

3. 덧셈정리로 전개하고 $$r\cos\varphi = x$$, $$r\sin\varphi = y$$를 넣는다.

$$
x' = x\cos\theta - y\sin\theta, \qquad y' = x\sin\theta + y\cos\theta
$$

4. 식을 두 부분으로 나누어 쓴다.

$$
(x', y') = x\,(\cos\theta,\ \sin\theta) + y\,(-\sin\theta,\ \cos\theta)
$$

5. 두 괄호의 뜻을 확인한다. $$(\cos\theta, \sin\theta)$$는 $$(1, 0)$$을 돌린 점이고 $$(-\sin\theta, \cos\theta)$$는 $$(0, 1)$$을 돌린 점이다. 가로 $$x$$, 세로 $$y$$인 직사각형이 통째로 돌아가므로 돌린 점은 돌아간 두 변을 차례로 따라간 자리다.
6. $$P(3, 1)$$을 30° 돌린다.

$$
x' = 3\cdot\frac{\sqrt3}{2} - 1\cdot\frac12 = 2.098, \qquad y' = 3\cdot\frac12 + 1\cdot\frac{\sqrt3}{2} = 2.366
$$

7. 자주 쓰는 각의 결과를 적는다.

| 회전각 | $$(x, y)$$가 가는 자리 | $$(3, 1)$$의 경우 |
|---|---|---|
| 90° | $$(-y,\ x)$$ | $$(-1, 3)$$ |
| 180° | $$(-x,\ -y)$$ | $$(-3, -1)$$ |
| 270° (= −90°) | $$(y,\ -x)$$ | $$(1, -3)$$ |

<figure>
<div class="nv-player" data-nv="rotate-point" aria-label="Animation: the point 3, 1 turns about the origin through 90, 180 and 360 degrees; the rectangle with sides 3 and 1 turns with it, its sides becoming 3 times cos theta, sin theta and 1 times minus sin theta, cos theta, and the distance from the origin stays the square root of 10"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 점 P(3, 1) 의 회전. 가로 3, 세로 1 인 직사각형이 함께 돌고, 돌아간 가로변 3(cos θ, sin θ) 와 세로변 1(−sin θ, cos θ) 를 이어 붙인 끝이 P′ 이다. 원점까지의 거리는 √10 으로 일정하다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
90° 회전 $$(-y, x)$$와 직선 $$y = x$$ 대칭 $$(y, x)$$는 다르다. 둘 다 좌표의 자리를 바꾸지만 회전은 부호 하나가 바뀐다. $$(3, 1)$$은 회전으로 $$(-1, 3)$$, 대칭으로 $$(1, 3)$$에 간다. 대칭이동은 도형을 뒤집고 회전은 뒤집지 않는다.
</div>

8. $$-\theta$$ 회전의 식을 적는다. $$\cos(-\theta) = \cos\theta$$, $$\sin(-\theta) = -\sin\theta$$이므로 다음과 같다. 이것이 $$\theta$$ 회전의 역변환이다.

$$
(x, y) \mapsto (x\cos\theta + y\sin\theta,\ -x\sin\theta + y\cos\theta)
$$

### C. 옮긴 도형의 방정식

1. 도형 $$G$$가 방정식 $$F(x, y) = 0$$으로 주어져 있다. $$G$$의 모든 점을 변환 $$T$$로 옮긴 도형을 $$G'$$이라 한다.
2. 점 $$(x, y)$$가 $$G'$$ 위에 있을 조건을 쓴다. $$T$$로 옮겨 $$(x, y)$$가 되는 원래 점 $$T^{-1}(x, y)$$가 $$G$$ 위에 있어야 한다.
3. 따라서 $$G'$$의 방정식은 다음과 같다.

$$
F\bigl(T^{-1}(x, y)\bigr) = 0
$$

4. 변환별로 대입할 식을 적는다.

| 도형을 옮기는 변환 | 방정식에 대입하는 것 |
|---|---|
| 가로 $$p$$, 세로 $$q$$ 평행이동 | $$x \to x - p,\quad y \to y - q$$ |
| x축 대칭 | $$y \to -y$$ |
| y축 대칭 | $$x \to -x$$ |
| 원점 대칭 | $$x \to -x,\quad y \to -y$$ |
| 직선 $$y = x$$ 대칭 | $$x \to y,\quad y \to x$$ |
| 원점 둘레 $$\theta$$ 회전 | $$x \to x\cos\theta + y\sin\theta,\quad y \to -x\sin\theta + y\cos\theta$$ |

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
방정식에는 점이 가는 식이 아니라 그 역을 대입한다. 원 $$x^2 + y^2 = 4$$를 오른쪽으로 3, 아래로 1 옮긴 도형은 $$(x - 3)^2 + (y + 1)^2 = 4$$다. $$(x + 3)^2 + (y - 1)^2 = 4$$는 반대쪽으로 옮긴 원이다. 중심 $$(3, -1)$$을 대입해 좌변이 0이 되는지로 확인한다.
</div>

5. 함수의 그래프에 적용한다. $$y = f(x)$$를 $$(p, q)$$만큼 평행이동하면 $$y - q = f(x - p)$$다.
6. 직선 $$y = x$$ 대칭에 적용한다. $$y = f(x)$$에서 문자를 맞바꾸면 $$x = f(y)$$이고, 이를 y에 대해 푼 것이 역함수다(NOTE 12-10-01, 3.I).

### D. 쌍곡선 x² − y² = 2 의 회전

1. $$x^2 - y^2 = 2$$를 원점 둘레로 $$\theta$$만큼 돌린 도형의 방정식을 구한다. 3.C 의 표에 따라 대입한다.

$$
(x\cos\theta + y\sin\theta)^2 - (-x\sin\theta + y\cos\theta)^2 = 2
$$

2. 전개해 $$x^2$$, $$y^2$$, $$xy$$ 항으로 모은다.

$$
(\cos^2\theta - \sin^2\theta)(x^2 - y^2) + 4\sin\theta\cos\theta\; xy = 2
$$

3. 배각 공식으로 줄인다.

$$
\cos 2\theta\,(x^2 - y^2) + 2\sin 2\theta\; xy = 2
$$

4. $$\theta = 45°$$를 넣는다. $$\cos 90° = 0$$, $$\sin 90° = 1$$이므로 $$2xy = 2$$다.

$$
xy = 1
$$

5. 꼭짓점으로 확인한다. $$(\sqrt2, 0)$$을 45° 돌리면 $$(\sqrt2\cos 45°,\ \sqrt2\sin 45°) = (1, 1)$$이고, $$1\cdot 1 = 1$$을 만족한다.
6. 점근선으로 확인한다. $$x^2 - y^2 = 2$$의 점근선 $$y = x$$와 $$y = -x$$는 45° 돌리면 y축과 x축이 된다. $$y = 1/x$$의 두 점근선과 일치한다.

<figure>
<div class="nv-player" data-nv="rotate-hyperbola" aria-label="Animation: the hyperbola x squared minus y squared equals 2 turns about the origin from 0 to 45 degrees; the equation changes as cos 2 theta times x squared minus y squared plus 2 sin 2 theta times xy equals 2 and ends as xy equals 1, with the vertex moving from root 2, 0 to 1, 1"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. x² − y² = 2(회색 점선)를 원점 둘레로 45° 까지 돌린다. 방정식의 계수 cos 2θ 와 2 sin 2θ 가 함께 바뀌어 45° 에서 xy = 1 이 된다. 꼭짓점은 (√2, 0) 에서 (1, 1) 로, 점근선(파란 점선)은 두 좌표축으로 간다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
반비례 그래프 $$y = 1/x$$와 $$x^2 - y^2 = 2$$는 놓인 방향만 다른 같은 곡선이다. $$xy$$항은 곡선의 종류가 아니라 좌표축에 대해 기울어져 있음을 나타낸다.
</div>

### E. 함수 그래프의 회전

1. $$y = x^2$$을 원점 둘레로 $$\theta$$만큼 돌린 도형의 방정식을 3.C 의 표로 쓴다.

$$
-x\sin\theta + y\cos\theta = (x\cos\theta + y\sin\theta)^2
$$

2. $$\theta = 90°$$를 넣는다. $$-x = y^2$$, 곧 $$x = -y^2$$이다. 왼쪽으로 열린 포물선이고, $$x = -1$$에 $$y = 1$$과 $$y = -1$$ 둘이 대응한다.
3. 일반 각에서 수직선 검사를 한다(NOTE 12-05-01, 3.F). 원래 포물선의 점 $$(t, t^2)$$는 돌린 뒤 x좌표가 $$t\cos\theta - t^2\sin\theta$$다.
4. 이 점이 수직선 $$x = c$$ 위에 놓일 조건을 t에 대한 방정식으로 쓴다.

$$
\sin\theta\; t^2 - \cos\theta\; t + c = 0
$$

5. $$\sin\theta = 0$$이면 일차방정식이므로 해가 하나다. $$\theta = 0°$$(원래 그래프)와 $$\theta = 180°$$($$y = -x^2$$)가 이 경우다.
6. $$\sin\theta \neq 0$$이면 이차방정식이다. 판별식을 구한다.

$$
D = \cos^2\theta - 4c\sin\theta
$$

7. $$D > 0$$인 c가 항상 존재함을 확인한다. $$\sin\theta > 0$$이면 $$c < \dfrac{\cos^2\theta}{4\sin\theta}$$인 모든 c, $$\sin\theta < 0$$이면 $$c > \dfrac{\cos^2\theta}{4\sin\theta}$$인 모든 c에서 수직선이 곡선과 두 점에서 만난다.
8. 결론을 적는다. $$y = x^2$$을 돌린 도형은 $$\theta$$가 0°와 180°일 때만 함수의 그래프다.

<figure>
<div class="nv-player" data-nv="rotate-parabola" aria-label="Animation: the parabola y equals x squared turns about the origin from 0 to 90 degrees; the vertical line x equals minus 1 meets it once at 0 degrees and twice at every other angle, ending at y equals 1 and y equals minus 1 for x equals minus y squared"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. y = x² 을 0° 에서 90° 까지 돌리며 수직선 x = −1 과 만나는 점을 센다. 0° 에서는 (−1, 1) 한 점이고, 그 밖의 각에서는 두 점이다. 각이 작을 때 둘째 점은 그림 위쪽 바깥에 있다. 90° 에서는 x = −y² 이 되어 (−1, 1) 과 (−1, −1) 에서 만난다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
아주 작은 각으로 돌려도 함수의 그래프가 아니게 되는 이유는 포물선이 멀리 갈수록 한없이 가팔라지기 때문이다. 충분히 먼 곳의 가지는 조금만 돌려도 수직선을 넘어 반대쪽으로 넘어간다. 기울기가 일정한 직선은 수직이 되는 각 하나만 빼면 돌려도 함수의 그래프다.
</div>

### F. 한 점 둘레의 회전

1. 점 $$C(a, b)$$ 둘레로 $$\theta$$만큼 돌리는 변환을 세 단계로 만든다.
   1. $$(-a, -b)$$만큼 평행이동한다. $$C$$가 원점에 온다.
   2. 원점 둘레로 $$\theta$$만큼 돌린다.
   3. $$(a, b)$$만큼 평행이동해 되돌린다.
2. 세 단계를 차례로 적용한 식을 적는다.

$$
x' = a + (x - a)\cos\theta - (y - b)\sin\theta, \qquad y' = b + (x - a)\sin\theta + (y - b)\cos\theta
$$

3. $$C(2, 1)$$, $$\theta = 90°$$에 적용한다.

$$
(x, y) \mapsto \bigl(2 - (y - 1),\ 1 + (x - 2)\bigr) = (3 - y,\ x - 1)
$$

4. 꼭짓점이 $$(3, 1)$$, $$(5, 1)$$, $$(3, 2)$$인 삼각형을 옮긴다. 차례로 $$(2, 2)$$, $$(2, 4)$$, $$(1, 2)$$가 된다.

<figure>
<div class="nv-player" data-nv="rotate-about-point" aria-label="Animation: a triangle is turned 90 degrees about the point C at 2, 1 in three steps: shift by minus 2, minus 1 so that C is at the origin, turn 90 degrees about the origin, shift back by 2, 1; the corner at 5, 1 goes to 3, 0, then 0, 3, then 2, 4"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. C(2, 1) 둘레의 90° 회전을 평행이동, 원점 둘레 회전, 평행이동으로 나눈 것. 꼭짓점 (5, 1) 은 (3, 0), (0, 3) 을 거쳐 (2, 4) 에 닿는다. 붉은 점선은 C 둘레로 곧바로 돌렸을 때의 경로와 도착 위치다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
평행이동과 회전은 순서를 바꾸면 결과가 달라진다. 점 $$(5, 1)$$을 원점 둘레로 90° 돌린 뒤 $$(2, 0)$$만큼 옮기면 $$(-1, 5) \to (1, 5)$$다. 먼저 $$(2, 0)$$만큼 옮기고 돌리면 $$(7, 1) \to (-1, 7)$$이다.
</div>

### G. 축의 회전

1. 도형은 그대로 두고 좌표축을 원점 둘레로 $$\theta$$만큼 돌린 새 축 $$X$$, $$Y$$를 잡는다.
2. 같은 점의 새 좌표 $$(X, Y)$$를 구한다. 축을 $$\theta$$ 돌리는 것은 축을 고정하고 점을 $$-\theta$$ 돌리는 것과 같다. 3.B 의 8번 식을 쓴다.

$$
X = x\cos\theta + y\sin\theta, \qquad Y = -x\sin\theta + y\cos\theta
$$

3. 거꾸로 푼 식을 적는다.

$$
x = X\cos\theta - Y\sin\theta, \qquad y = X\sin\theta + Y\cos\theta
$$

4. $$x^2 + xy + y^2 = 3$$에 $$\theta = 45°$$를 적용한다. $$x = (X - Y)/\sqrt2$$, $$y = (X + Y)/\sqrt2$$를 넣는다.

$$
x^2 + y^2 = X^2 + Y^2, \qquad xy = \frac{X^2 - Y^2}{2}
$$

5. 대입해 정리한다.

$$
\frac32 X^2 + \frac12 Y^2 = 3 \quad\Longrightarrow\quad \frac{X^2}{2} + \frac{Y^2}{6} = 1
$$

6. 결과를 해석한다. 이 도형은 45° 기울어진 타원이다. 직선 $$y = x$$ 방향의 반지름이 $$\sqrt2$$, 직선 $$y = -x$$ 방향의 반지름이 $$\sqrt6$$이다.
7. 일반식 $$Ax^2 + Bxy + Cy^2 + \cdots = 0$$에서 $$XY$$항의 계수를 구한다. 3번 식을 대입해 모으면 다음과 같다.

$$
B' = B\cos 2\theta - (A - C)\sin 2\theta
$$

8. $$B' = 0$$이 되는 각을 구한다.

$$
\cot 2\theta = \frac{A - C}{B}
$$

9. 위 예는 $$A = C = 1$$이므로 $$\cot 2\theta = 0$$, $$\theta = 45°$$다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
도형을 돌리는 것과 축을 돌리는 것은 각의 부호만 반대인 같은 계산이다. 3.C 의 표에서 회전에 대입하는 식이 2번 식과 같은 꼴인 이유다. 도형을 $$\theta$$ 돌린 뒤의 방정식은, 축을 $$-\theta$$ 돌려 본 원래 도형의 방정식과 같다.
</div>

## 4. 시험 및 검사

### A. 거리의 보존

1. 3.B 의 회전 식에서 $$x'^2 + y'^2$$을 계산한다.

$$
(x\cos\theta - y\sin\theta)^2 + (x\sin\theta + y\cos\theta)^2 = (x^2 + y^2)(\cos^2\theta + \sin^2\theta) = x^2 + y^2
$$

2. 3.B 의 수치 예로 확인한다. $$x' = (3\sqrt3 - 1)/2$$, $$y' = (3 + \sqrt3)/2$$이다.

$$
x'^2 + y'^2 = \frac{28 - 6\sqrt3}{4} + \frac{12 + 6\sqrt3}{4} = 10 = 3^2 + 1^2
$$

3. 판정: 원점까지의 거리가 $$\sqrt{10}$$으로 같으므로 합격이다.

### B. 회전의 합성

1. 90° 회전을 두 번 적용한다. $$(x, y) \to (-y, x) \to (-x, -y)$$다.
2. 판정: 180° 회전의 식과 일치하므로 합격이다.
3. 90° 회전과 270° 회전을 이어 적용한다. $$(x, y) \to (-y, x) \to (x, y)$$로 제자리에 돌아온다.

### C. xy = 1 위의 점

1. $$x^2 - y^2 = 2$$ 위의 점 $$(2, \sqrt2)$$를 고른다. $$4 - 2 = 2$$이므로 곡선 위에 있다.
2. 45° 돌린다.

$$
x' = \frac{2 - \sqrt2}{\sqrt2} = \sqrt2 - 1, \qquad y' = \frac{2 + \sqrt2}{\sqrt2} = \sqrt2 + 1
$$

3. 곱을 구한다. $$(\sqrt2 - 1)(\sqrt2 + 1) = 2 - 1 = 1$$이다.
4. 판정: $$xy = 1$$을 만족하므로 합격이다.

### D. 기울어진 타원의 반지름

1. $$x^2 + xy + y^2 = 3$$에 직선 $$y = x$$ 위의 점을 넣는다. $$3x^2 = 3$$에서 $$(1, 1)$$이고 원점까지의 거리는 $$\sqrt2$$다.
2. 직선 $$y = -x$$ 위의 점을 넣는다. $$x^2 = 3$$에서 $$(\sqrt3, -\sqrt3)$$이고 원점까지의 거리는 $$\sqrt6$$이다.
3. 판정: 3.G 에서 구한 두 반지름 $$\sqrt2$$, $$\sqrt6$$과 일치하므로 합격이다.

### E. 회전 중심

1. 3.F 의 식 $$(x, y) \mapsto (3 - y,\ x - 1)$$에 중심 $$(2, 1)$$을 넣는다. $$(3 - 1,\ 2 - 1) = (2, 1)$$로 움직이지 않는다.
2. 중심에서 꼭짓점까지의 거리를 비교한다. $$(5, 1)$$까지 3, 옮긴 점 $$(2, 4)$$까지도 3이다.
3. 판정: 중심이 고정되고 거리가 같으므로 합격이다.

## 5. 종료

### A. 결과 정리

1. 점을 옮기는 식과 방정식에 대입하는 식은 서로 역변환이다. 평행이동, 대칭이동, 회전에 모두 같은 규칙이 적용된다.
2. 회전 식은 $$(1, 0)$$과 $$(0, 1)$$이 가는 자리 $$(\cos\theta, \sin\theta)$$, $$(-\sin\theta, \cos\theta)$$로 정해진다.
3. 회전은 거리와 도형의 모양을 보존하지만, 함수의 그래프라는 성질은 보존하지 않는다.
4. 방정식의 $$xy$$항은 도형이 좌표축에 대해 기울어져 있음을 나타내고, 축을 알맞은 각으로 돌리면 없어진다.

### B. 후속 작업

1. 극좌표로 옮기면 회전은 각에 상수를 더하는 것이 된다. [극좌표계]({{ '/notes/polar-coordinates/' | relative_url }}) 3.F 에서 다룬다.
2. 회전 식을 행렬과 벡터로 쓰는 방법은 [행렬]({{ '/notes/matrix/' | relative_url }})에서 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Abramson 10.4 | Abramson, J. 외. *Precalculus 2e*, OpenStax, 10.4절 "Rotation of Axes". 축의 회전 식과 xy항을 없애는 각 $$\cot 2\theta = (A - C)/B$$. [openstax.org](https://openstax.org/books/precalculus-2e/pages/10-4-rotation-of-axes) |
| <span id="ref-2">[2]</span> | Abramson 1.5 | 같은 책 1.5절 "Transformation of Functions". 함수 그래프의 평행이동, 대칭이동, 신축. [openstax.org](https://openstax.org/books/precalculus-2e/pages/1-5-transformation-of-functions) |
| <span id="ref-3">[3]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 원뿔곡선 장의 "Rotation of Axes" 절. <span class="ref-unverified">(장·절 번호 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 단위원에 의한 $$\sin$$, $$\cos$$의 정의와 덧셈정리의 유도 |
| NOTE 12-10-01 | [함수의 변환과 역함수]({{ '/notes/function-transformations-and-inverses/' | relative_url }}). $$y = f(bx + k)$$에서 안쪽 연산이 역연산으로 작용하는 이유, $$y = x$$ 대칭 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-graph.js' | relative_url }}"></script>
