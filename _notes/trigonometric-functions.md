---
note: "12-40-01"
subject: Math
order: 1
date: 2026-12-02
title: "삼각함수"
tags: [Math, Functions, Trigonometry, Unit Circle]
prerequisites: [coordinate-plane-and-graph-sketching, function-transformations-and-inverses]
related: [basic-trigonometric-identities, trigonometric-addition-formulas, trigonometric-product-and-sum-formulas, plane-transformations-and-rotation, polar-coordinates, exponential-function, bragg-law, cherenkov-radiation]
description: "cos θ와 sin θ는 단위원 위에서 각 θ에 놓인 점의 x좌표와 y좌표다. 이 정의 하나에서 호도법, 사분면별 부호, 대칭 공식, 주기, 그래프, tan θ의 점근선, 덧셈정리가 차례로 나온다. 단위원 위를 도는 점이 sin, cos, tan 그래프를 그려 가는 과정을 애니메이션으로 확인한다."
---

NOTE 12-40-01 · 삼각함수
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 삼각함수를 단위원 위 점의 좌표로 정의한다.
2. 이 정의에서 부호, 대칭, 주기, 그래프, 항등식을 유도한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
직각삼각형의 변의 비로 정의한 삼각비는 예각에서만 뜻이 있다. 단위원 정의는 모든 실수 각에 값을 주며, 예각에서는 삼각비와 일치한다. 공식을 따로 외울 필요 없이 원의 대칭에서 대부분의 공식을 다시 얻을 수 있다.
</div>

### B. 적용 범위

1. 실수 각 θ에 대한 sin θ, cos θ, tan θ에 적용한다.
2. 역수 함수 sec θ, csc θ, cot θ는 정의만 적는다. 여섯 함수 사이의 항등식은 NOTE 12-40-02 에서 다룬다.
3. 항등식은 3.G 에서 덧셈정리와 배각 공식까지만 유도한다. 항등식 45개 전체의 증명은 NOTE 12-40-02, 12-40-03, 12-40-04 에 있다.
4. 역삼각함수, 삼각함수의 미분과 급수 전개는 다루지 않는다.

### C. 결과 요약

1. 호도법의 각은 호의 길이를 반지름으로 나눈 값이다. $$\pi\ \text{rad} = 180^\circ$$이다.
2. 단위원 위에서 각 θ에 놓인 점의 좌표가 $$(\cos\theta,\ \sin\theta)$$이다.
3. $$\tan\theta$$는 직선 OP의 기울기이며, 접선 $$x = 1$$ 위에서 높이로 나타난다.
4. sin과 cos의 주기는 2π, tan의 주기는 π이다.
5. 원이 x축, y축, 직선 y = x에 대해 대칭이므로 대칭 공식이 성립한다.
6. $$\cos^2\theta + \sin^2\theta = 1$$은 점이 단위원 위에 있다는 조건 자체다. 덧셈정리는 단위원 위 두 점 사이의 거리에서 나온다.
7. $$y = a\sin\bigl(b(x - c)\bigr) + d$$의 진폭은 $$\lvert a\rvert$$, 주기는 $$2\pi/\lvert b\rvert$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표평면에서 두 점 사이의 거리와 직선의 기울기를 알아야 한다.
2. 그래프의 평행이동과 신축을 알아야 한다. 3.H 에서 사용한다.
3. Pythagoras 정리와 닮은 삼각형의 변의 비를 알아야 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-trig.js`]({{ '/assets/js/notesviz-trig.js' | relative_url }}) | 애니메이션 코드. `radian-arc`, `unit-circle-trace`, `unit-circle-symmetry`, `unit-circle-tan` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 호도법

1. 반지름 r인 원에서 길이 s인 호가 중심에서 이루는 각을 다음과 같이 정의한다.

$$
\theta = \frac{s}{r}\ \ (\text{rad})
$$

2. 이 값이 원의 크기와 무관함을 확인한다. 원을 k배 하면 s와 r이 함께 k배가 된다.
3. 호의 길이가 반지름과 같을 때의 각을 1 rad로 둔다.
4. 원 전체의 호의 길이 $$2\pi r$$를 넣어 한 바퀴의 각을 구한다.

$$
\frac{2\pi r}{r} = 2\pi\ \text{rad} = 360^\circ \quad\Longrightarrow\quad \pi\ \text{rad} = 180^\circ
$$

5. 변환 계수를 구한다.

$$
1\ \text{rad} = \frac{180^\circ}{\pi} \approx 57.2958^\circ, \qquad 1^\circ = \frac{\pi}{180}\ \text{rad} \approx 0.017453\ \text{rad}
$$

6. 호의 길이와 부채꼴의 넓이를 각으로 적는다. θ는 rad 단위여야 한다.

$$
s = r\theta, \qquad A = \tfrac{1}{2}r^2\theta
$$

<figure>
<div class="nv-player" data-nv="radian-arc" aria-label="Animation: an arc grows along a circle of radius r while its unrolled length is shown on a line marked in units of r; the angle reads 1 radian when the arc equals the radius, pi radians at half the circle and 2 pi radians at the full circle"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>호가 원을 따라 자라는 동안 아래 수직선에 같은 길이를 반지름 r 단위로 편다. 호의 길이가 r 일 때 각은 1 rad = 57.3°, 반원에서 π rad = 180°, 한 바퀴에서 2π rad = 360° 이다. 반지름 여섯 개로는 한 바퀴에 조금 못 미친다(2π ≈ 6.283).</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
rad는 길이를 길이로 나눈 값이므로 차원이 없다. 단위 표시가 없는 각은 rad로 해석한다. $$\sin 30$$은 30°가 아니라 30 rad의 sin 값이며 약 −0.988이다.
</div>

### B. 단위원에 의한 정의

1. 단위원(unit circle)은 원점이 중심이고 반지름이 1인 원 $$x^2 + y^2 = 1$$이다.
2. 점 $$(1, 0)$$에서 출발해 원을 따라 반시계 방향으로 길이 θ만큼 이동한 점을 P로 둔다. θ < 0이면 시계 방향으로 이동한다.
3. 반지름이 1이므로 3.A 의 정의에서 이동한 호의 길이 θ가 곧 각이다.
4. P의 좌표로 cos과 sin을 정의한다[[2]](#ref-2).

$$
P = (\cos\theta,\ \sin\theta)
$$

5. tan을 정의한다. $$\cos\theta = 0$$인 각에서는 정의하지 않는다.

$$
\tan\theta = \frac{\sin\theta}{\cos\theta}
$$

6. 역수 함수를 정의한다. $$\sec\theta = 1/\cos\theta$$, $$\csc\theta = 1/\sin\theta$$, $$\cot\theta = \cos\theta/\sin\theta$$이다. sec는 $$\cos\theta \neq 0$$일 때, csc와 cot은 $$\sin\theta \neq 0$$일 때만 정의한다. 여섯 함수를 선분의 길이로 나타낸 그림은 NOTE 12-40-02 3.A 에 있다.
7. 예각에서 삼각비와 일치함을 확인한다.
   1. P에서 x축에 수선을 내리면 빗변이 1인 직각삼각형이 생긴다.
   2. 밑변은 $$\cos\theta$$, 높이는 $$\sin\theta$$이다.
   3. 따라서 (높이)/(빗변) $$= \sin\theta$$, (밑변)/(빗변) $$= \cos\theta$$이다.
8. 빗변이 r인 직각삼각형은 이 삼각형을 r배 한 것이다. 변은 $$r\cos\theta$$, $$r\sin\theta$$이다.

### C. 특수각의 값

1. $$\theta = \pi/4$$를 구한다. 직선 y = x 위의 점이므로 두 좌표가 같다.

$$
x^2 + x^2 = 1 \quad\Longrightarrow\quad \cos\tfrac{\pi}{4} = \sin\tfrac{\pi}{4} = \tfrac{\sqrt{2}}{2}
$$

2. $$\theta = \pi/6$$을 구한다.
   1. P를 x축에 대해 반사한 점을 P′으로 둔다.
   2. 삼각형 OPP′은 꼭지각이 π/3이고 두 변이 1인 이등변삼각형이므로 정삼각형이다.
   3. 따라서 PP′ = 1이고 $$\sin\tfrac{\pi}{6} = \tfrac{1}{2}$$이다.
   4. $$\cos\tfrac{\pi}{6} = \sqrt{1 - \tfrac{1}{4}} = \tfrac{\sqrt{3}}{2}$$이다.
3. $$\theta = \pi/3$$은 π/6의 두 좌표를 바꾼 값이다. 근거는 3.D 의 y = x 대칭이다.
4. 결과를 표로 적는다[[3]](#ref-3).

| θ | 0 | π/6 | π/4 | π/3 | π/2 |
|---|---|---|---|---|---|
| 도 | 0° | 30° | 45° | 60° | 90° |
| $$\sin\theta$$ | 0 | $$\tfrac{1}{2}$$ | $$\tfrac{\sqrt{2}}{2}$$ | $$\tfrac{\sqrt{3}}{2}$$ | 1 |
| $$\cos\theta$$ | 1 | $$\tfrac{\sqrt{3}}{2}$$ | $$\tfrac{\sqrt{2}}{2}$$ | $$\tfrac{1}{2}$$ | 0 |
| $$\tan\theta$$ | 0 | $$\tfrac{\sqrt{3}}{3}$$ | 1 | $$\sqrt{3}$$ | 정의되지 않음 |

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
sin 값은 $$\tfrac{\sqrt{0}}{2}, \tfrac{\sqrt{1}}{2}, \tfrac{\sqrt{2}}{2}, \tfrac{\sqrt{3}}{2}, \tfrac{\sqrt{4}}{2}$$의 순서이고 cos 값은 그 역순이다.
</div>

### D. 부호와 대칭

1. 사분면별 부호를 좌표의 부호에서 정한다.

| 사분면 | θ의 범위 | $$\cos\theta$$ (x) | $$\sin\theta$$ (y) | $$\tan\theta$$ (y/x) |
|---|---|---|---|---|
| 1 | $$0 < \theta < \tfrac{\pi}{2}$$ | + | + | + |
| 2 | $$\tfrac{\pi}{2} < \theta < \pi$$ | − | + | − |
| 3 | $$\pi < \theta < \tfrac{3\pi}{2}$$ | − | − | + |
| 4 | $$\tfrac{3\pi}{2} < \theta < 2\pi$$ | + | − | − |

2. 단위원의 대칭을 좌표에 적용한다. 점 $$(x, y) = (\cos\theta, \sin\theta)$$의 대칭점은 다음과 같다.

| 대칭 | 대칭점의 각 | 대칭점의 좌표 | 공식 |
|---|---|---|---|
| x축 | $$-\theta$$ | $$(x, -y)$$ | $$\cos(-\theta) = \cos\theta$$, $$\sin(-\theta) = -\sin\theta$$ |
| y축 | $$\pi - \theta$$ | $$(-x, y)$$ | $$\cos(\pi - \theta) = -\cos\theta$$, $$\sin(\pi - \theta) = \sin\theta$$ |
| 원점 | $$\pi + \theta$$ | $$(-x, -y)$$ | $$\cos(\pi + \theta) = -\cos\theta$$, $$\sin(\pi + \theta) = -\sin\theta$$ |
| y = x | $$\tfrac{\pi}{2} - \theta$$ | $$(y, x)$$ | $$\cos(\tfrac{\pi}{2} - \theta) = \sin\theta$$, $$\sin(\tfrac{\pi}{2} - \theta) = \cos\theta$$ |

3. 첫 줄에서 cos은 짝함수(우함수), sin은 홀함수(기함수)임을 확인한다.
4. y = x 대칭의 각을 확인한다. 직선 y = x의 각은 π/4이므로 각 θ의 반사는 $$2\cdot\tfrac{\pi}{4} - \theta$$이다. 이 줄의 두 식이 여각 항등식이다.

<figure>
<div class="nv-player" data-nv="unit-circle-symmetry" aria-label="Animation: a point at angle theta on the unit circle and its mirror images at minus theta, pi minus theta and pi plus theta form a rectangle whose corner coordinates differ only in sign; then the reflection in the line y equals x gives the point at pi over 2 minus theta with the two coordinates swapped"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>각 θ, π − θ, π + θ, −θ 의 네 점은 좌표축에 평행한 직사각형을 이루고, 좌표는 부호만 다르다. 후반부에는 직선 y = x 에 대한 반사로 각 π/2 − θ 의 점을 얻는다. 이 점의 좌표는 원래 점의 두 좌표를 맞바꾼 것이다.</figcaption>
</figure>

5. 일반각의 값을 구하는 절차를 적용한다.
   1. 2π의 정수배를 더하거나 빼 $$0 \le \theta < 2\pi$$로 옮긴다.
   2. 사분면에서 부호를 정한다.
   3. x축과 이루는 예각(기준각)의 값을 3.C 의 표에서 읽는다.
6. $$\sin\tfrac{7\pi}{6}$$에 적용한다. $$\tfrac{7\pi}{6} = \pi + \tfrac{\pi}{6}$$이므로 3사분면이고 기준각은 π/6이다.

$$
\sin\tfrac{7\pi}{6} = -\sin\tfrac{\pi}{6} = -\tfrac{1}{2}
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
기준각은 y축이 아니라 x축과 이루는 각이다. y축을 기준으로 잡으면 sin과 cos이 서로 바뀐다. $$\sin(\tfrac{\pi}{2} + \theta) = \cos\theta$$가 그 예다.
</div>

### E. sin과 cos의 그래프

1. θ를 가로축에, P의 y좌표를 세로축에 놓으면 $$y = \sin\theta$$의 그래프다.
2. θ를 가로축에, P의 x좌표를 세로축에 놓으면 $$y = \cos\theta$$의 그래프다.

<figure>
<div class="nv-player" data-nv="unit-circle-trace" aria-label="Animation: a point moves once around the unit circle; its height is carried across to trace the graph of sine, and on a copy of the circle turned a quarter turn its x-coordinate is carried across to trace the graph of cosine, with the angle and both values shown"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: 단위원 위 점의 높이(y좌표)를 오른쪽으로 옮기면 sin θ 의 그래프가 된다. 아래: 같은 원을 1/4바퀴 돌려 x축이 위를 향하게 하면 점의 높이가 x좌표이고, 이를 옮기면 cos θ 의 그래프가 된다. 두 값의 제곱의 합은 항상 1 이다.</figcaption>
</figure>

3. 정의역과 치역을 적는다. 정의역은 실수 전체, 치역은 $$[-1, 1]$$이다. 좌표가 단위원을 벗어나지 않기 때문이다.
4. 주기를 확인한다. 한 바퀴 돌면 같은 점으로 돌아오므로 모든 정수 k에 대해 다음이 성립한다.

$$
\sin(\theta + 2\pi k) = \sin\theta, \qquad \cos(\theta + 2\pi k) = \cos\theta
$$

5. 영점을 적는다. $$\sin\theta = 0$$은 $$\theta = k\pi$$에서, $$\cos\theta = 0$$은 $$\theta = \tfrac{\pi}{2} + k\pi$$에서 성립한다.
6. 최댓값 1과 최솟값 −1의 위치를 적는다.
   1. sin은 $$\tfrac{\pi}{2} + 2\pi k$$에서 1, $$\tfrac{3\pi}{2} + 2\pi k$$에서 −1이다.
   2. cos은 $$2\pi k$$에서 1, $$\pi + 2\pi k$$에서 −1이다.
7. 두 그래프의 관계를 확인한다. cos의 그래프는 sin의 그래프를 왼쪽으로 π/2 옮긴 것이다.

$$
\cos\theta = \sin\bigl(\theta + \tfrac{\pi}{2}\bigr)
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
위 그림의 아래 원이 이 식의 기하학적 의미다. 원을 1/4바퀴 돌리면 각 θ의 점이 각 θ + π/2의 자리에 오고, 그 높이가 원래 점의 x좌표다.
</div>

### F. tan과 접선

1. 단위원의 점 $$(1, 0)$$에서 접선 $$x = 1$$을 긋는다.
2. 직선 OP의 식을 적는다. 원점과 $$(\cos\theta, \sin\theta)$$를 지나므로 기울기가 $$\sin\theta/\cos\theta$$이다.

$$
y = \frac{\sin\theta}{\cos\theta}\,x = (\tan\theta)\,x
$$

3. $$x = 1$$을 넣는다. 직선 OP와 접선의 교점은 $$T = (1, \tan\theta)$$이다.
4. 따라서 $$\tan\theta$$는 직선 OP의 기울기이고, 접선 위에서 T의 높이다. tangent라는 이름이 여기서 나왔다.

<figure>
<div class="nv-player" data-nv="unit-circle-tan" aria-label="Animation: the line through the origin and a point moving on the unit circle meets the tangent line x equals 1 at height tangent theta; the height is carried across to trace the graph of tangent from minus pi over 2 to 3 pi over 2, with a vertical asymptote at pi over 2"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>직선 OP 가 접선 x = 1 과 만나는 점의 높이가 tan θ 이다. θ 가 π/2 에 가까워지면 직선 OP 가 접선과 평행해져 교점이 위로 끝없이 올라가고, π/2 를 지나면 아래쪽에서 다시 나타난다. 반 바퀴 뒤에는 같은 직선이 되므로 그래프가 π 마다 반복된다.</figcaption>
</figure>

5. 정의역을 적는다. $$\theta = \tfrac{\pi}{2} + k\pi$$에서 직선 OP가 접선과 평행하므로 교점이 없다. 이 각이 수직 점근선이다.
6. 치역을 적는다. 접선 위의 모든 높이에 교점이 놓일 수 있으므로 실수 전체다.
7. 주기를 확인한다. 각 θ와 θ + π는 같은 직선 OP를 주므로 주기가 π이다.

$$
\tan(\theta + \pi) = \frac{-\sin\theta}{-\cos\theta} = \tan\theta
$$

8. tan이 홀함수임을 확인한다. $$\tan(-\theta) = \dfrac{-\sin\theta}{\cos\theta} = -\tan\theta$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$\tan\tfrac{\pi}{2}$$를 ∞로 적는 것은 주요 오개념이다. 왼쪽에서 접근하면 +∞로, 오른쪽에서 접근하면 −∞로 발산한다. 두 방향의 극한이 다르므로 값도 극한도 없다.
</div>

### G. 항등식

1. P가 단위원 $$x^2 + y^2 = 1$$ 위에 있다는 조건을 좌표로 적는다.

$$
\cos^2\theta + \sin^2\theta = 1
$$

2. 양변을 $$\cos^2\theta$$로 나눈다. $$\cos\theta \neq 0$$일 때 성립한다.

$$
1 + \tan^2\theta = \sec^2\theta
$$

3. 양변을 $$\sin^2\theta$$로 나눈다. $$\sin\theta \neq 0$$일 때 성립한다.

$$
1 + \cot^2\theta = \csc^2\theta
$$

4. 덧셈정리를 유도한다. 단위원 위의 두 점 $$A = (\cos\alpha, \sin\alpha)$$, $$B = (\cos\beta, \sin\beta)$$를 잡는다.
   1. 두 점 사이 거리의 제곱을 계산한다.

   $$
   AB^2 = (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 = 2 - 2(\cos\alpha\,\cos\beta + \sin\alpha\,\sin\beta)
   $$

   2. 원 전체를 −β만큼 돌린다. B는 $$(1, 0)$$으로, A는 $$(\cos(\alpha - \beta), \sin(\alpha - \beta))$$로 간다.
   3. 회전은 거리를 바꾸지 않는다. 옮긴 두 점 사이 거리의 제곱을 계산한다.

   $$
   AB^2 = \bigl(\cos(\alpha - \beta) - 1\bigr)^2 + \sin^2(\alpha - \beta) = 2 - 2\cos(\alpha - \beta)
   $$

   4. 두 식을 같다고 놓는다.

   $$
   \cos(\alpha - \beta) = \cos\alpha\,\cos\beta + \sin\alpha\,\sin\beta
   $$

5. β 자리에 −β를 넣고 3.D 의 짝함수·홀함수 성질을 쓴다.

$$
\cos(\alpha + \beta) = \cos\alpha\,\cos\beta - \sin\alpha\,\sin\beta
$$

6. sin의 덧셈정리를 얻는다. 3.D 의 y = x 대칭에서 $$\sin(\alpha + \beta) = \cos\bigl((\tfrac{\pi}{2} - \alpha) - \beta\bigr)$$이다. 여기에 3.G.4 의 결과를 적용한다.

$$
\sin(\alpha + \beta) = \sin\alpha\,\cos\beta + \cos\alpha\,\sin\beta
$$

7. sin의 식을 cos의 식으로 나눈다. 분자와 분모를 $$\cos\alpha\,\cos\beta$$로 나누면 tan의 덧셈정리가 된다. $$\cos\alpha$$, $$\cos\beta$$, $$\cos(\alpha + \beta)$$가 모두 0이 아닐 때 성립한다.

$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\,\tan\beta}
$$

8. $$\beta = \alpha$$를 넣어 배각 공식을 얻는다.

$$
\sin 2\alpha = 2\sin\alpha\,\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$$는 성립하지 않는다. $$\alpha = \beta = \tfrac{\pi}{2}$$를 넣으면 좌변은 $$\sin\pi = 0$$, 우변은 2이다. sin은 선형 함수가 아니다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
3.G.4 의 각 단계를 풀어 쓴 증명과 현이 회전하는 그림은 NOTE 12-40-03 3.A 에 있다. 차의 식, 반각 공식, 그림 증명도 그 노트에서 다룬다. 곱을 합으로, 합을 곱으로 바꾸는 공식은 NOTE 12-40-04 에 있다. 항등식 45개 사이의 의존 관계는 NOTE 12-40-02 3.G 의 그림에 있다. 항등식의 목록은 DLMF [[4]](#ref-4)에 있다.
</div>

### H. 일반형 y = a sin(b(x − c)) + d

1. 표준형으로 쓴다. 가로 계수 b를 괄호 밖으로 묶어야 이동량 c가 식에 그대로 나타난다.

$$
y = a\sin\bigl(b(x - c)\bigr) + d
$$

2. 각 상수의 역할을 정한다.

| 상수 | 이름 | 그래프에 미치는 효과 |
|---|---|---|
| $$\lvert a\rvert$$ | 진폭(amplitude) | 중심선에서 최댓값까지의 거리. a < 0이면 상하 반전 |
| $$2\pi/\lvert b\rvert$$ | 주기(period) | 한 번 반복하는 가로 길이 |
| c | 위상 이동(phase shift) | 오른쪽으로 c만큼 이동 |
| d | 중심선(midline) | y = d가 진동의 중심 |

3. 주기를 유도한다. 안쪽 값 $$b(x - c)$$가 2π만큼 늘어나려면 x가 $$2\pi/\lvert b\rvert$$만큼 늘어나야 한다.
4. 치역을 적는다. $$[d - \lvert a\rvert,\ d + \lvert a\rvert]$$이다.
5. $$y = 2\sin\bigl(3(x - \tfrac{\pi}{6})\bigr) + 1$$에 적용한다.
   1. 진폭은 2, 주기는 $$2\pi/3$$, 위상 이동은 오른쪽으로 π/6, 중심선은 y = 1이다.
   2. 치역은 $$[-1, 3]$$이다.
   3. 한 주기를 4등분한 간격 π/6마다 주요 점을 찍는다.

| x | $$\tfrac{\pi}{6}$$ | $$\tfrac{\pi}{3}$$ | $$\tfrac{\pi}{2}$$ | $$\tfrac{2\pi}{3}$$ | $$\tfrac{5\pi}{6}$$ |
|---|---|---|---|---|---|
| $$3(x - \tfrac{\pi}{6})$$ | 0 | $$\tfrac{\pi}{2}$$ | π | $$\tfrac{3\pi}{2}$$ | 2π |
| y | 1 | 3 | 1 | −1 | 1 |

6. $$y = a\tan\bigl(b(x - c)\bigr) + d$$의 주기는 $$\pi/\lvert b\rvert$$이다. tan에는 진폭이 없다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
가로 변환의 순서는 [함수의 변환과 역함수]({{ '/notes/function-transformations-and-inverses/' | relative_url }}) 3.D 에서 다룬다. $$\sin(3x - \tfrac{\pi}{2})$$의 위상 이동은 π/2가 아니라 π/6이다.
</div>

## 4. 시험 및 검사

### A. 단위원 조건

1. $$\theta = 2$$ rad를 넣는다. $$\cos 2 = -0.416147$$, $$\sin 2 = 0.909297$$이다.
2. 제곱의 합을 계산한다. $$0.173178 + 0.826822 = 1.000000$$이다.
3. 판정: 합이 1이므로 합격이다.
4. 부호를 확인한다. $$\tfrac{\pi}{2} < 2 < \pi$$이므로 2사분면이고 cos < 0, sin > 0이다. 3.D 의 표와 일치한다.

### B. 덧셈정리

1. $$\sin 75^\circ$$를 $$45^\circ + 30^\circ$$로 계산한다.

$$
\sin 75^\circ = \tfrac{\sqrt{2}}{2}\cdot\tfrac{\sqrt{3}}{2} + \tfrac{\sqrt{2}}{2}\cdot\tfrac{1}{2} = \tfrac{\sqrt{6} + \sqrt{2}}{4} \approx 0.965926
$$

2. 직접 계산한 값 $$\sin(75\pi/180) = 0.965926$$과 비교한다.
3. 판정: 소수 여섯째 자리까지 일치하므로 합격이다.

### C. tan의 점근선

1. π/2 ≈ 1.570796의 양쪽에서 값을 계산한다.

| θ (rad) | 1.5 | 1.57 | 1.58 |
|---|---|---|---|
| $$\tan\theta$$ | 14.101 | 1255.77 | −108.65 |

2. 판정: π/2의 왼쪽에서 큰 양수, 오른쪽에서 큰 음수이므로 3.F 의 경고와 일치한다.

### D. 일반형의 주요 점

1. 3.H 의 표에서 $$x = \tfrac{\pi}{3}$$을 식에 넣는다. $$2\sin\bigl(3\cdot\tfrac{\pi}{6}\bigr) + 1 = 2\sin\tfrac{\pi}{2} + 1 = 3$$이다.
2. $$x = \tfrac{2\pi}{3}$$을 넣는다. $$2\sin\tfrac{3\pi}{2} + 1 = -1$$이다.
3. 판정: 최댓값 3과 최솟값 −1이 치역 $$[-1, 3]$$의 양 끝과 일치하므로 합격이다.

## 5. 종료

### A. 결과 정리

1. cos θ와 sin θ는 단위원 위 점의 좌표이고, tan θ는 그 점과 원점을 잇는 직선의 기울기다.
2. 부호, 대칭 공식, 주기는 원의 대칭에서 나온다.
3. $$\cos^2\theta + \sin^2\theta = 1$$과 덧셈정리는 단위원 위의 거리 계산에서 나온다.
4. 일반형의 진폭, 주기, 위상 이동은 기본 그래프의 신축과 평행이동이다.

### B. 후속 작업

1. 여섯 함수 사이의 기본 항등식 23개는 NOTE 12-40-02 에서 증명한다.
2. 합·차, 배각, 반각 항등식은 NOTE 12-40-03, 곱과 합의 변환은 NOTE 12-40-04 에서 증명한다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 5장 (Trigonometric Functions: Unit Circle Approach), 6장 (Trigonometric Functions: Right Triangle Approach), 7장 (Analytic Trigonometry). |
| <span id="ref-2">[2]</span> | DLMF §4.14 | NIST Digital Library of Mathematical Functions, [§4.14 Definitions and Periodicity](https://dlmf.nist.gov/4.14). |
| <span id="ref-3">[3]</span> | DLMF §4.17 | NIST Digital Library of Mathematical Functions, [§4.17 Special Values and Limits](https://dlmf.nist.gov/4.17). |
| <span id="ref-4">[4]</span> | DLMF §4.21 | NIST Digital Library of Mathematical Functions, [§4.21 Identities](https://dlmf.nist.gov/4.21). |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-02 | [삼각함수의 기본 항등식]({{ '/notes/basic-trigonometric-identities/' | relative_url }}). 몫, 역수, Pythagoras, 우함수·기함수, 여각 항등식의 증명 |
| NOTE 12-40-03 | [삼각함수의 덧셈정리]({{ '/notes/trigonometric-addition-formulas/' | relative_url }}). 합·차, 배각, 반각 항등식의 증명 |
| NOTE 12-40-04 | [삼각함수의 곱과 합 공식]({{ '/notes/trigonometric-product-and-sum-formulas/' | relative_url }}). 곱을 합으로, 합을 곱으로 |
| NOTE 12-10-01 | [함수의 변환과 역함수]({{ '/notes/function-transformations-and-inverses/' | relative_url }}). 3.H 의 평행이동과 신축 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-trig.js' | relative_url }}"></script>
