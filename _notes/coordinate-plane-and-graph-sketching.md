---
note: "12-05-01"
subject: Math
order: 34
date: 2026-12-02
title: "좌표평면과 그래프 작도"
tags: [Math, Functions, Coordinates, Graphing, JavaScript]
description: "방정식의 그래프는 그 식을 만족하는 점 (x, y) 전체의 집합이다. 좌표평면에 점을 찍는 규칙에서 출발해 절편, 대칭, 정의역과 치역을 식에서 먼저 구하고, 그 결과로 찍을 점의 수를 줄이는 작도 절차를 다룬다. y = x² − 2x − 3, y = x/(x² + 1)을 예로 쓰고, 두 축의 눈금 길이가 다르면 원이 타원으로, 기울기 1인 직선이 45°가 아닌 각으로 그려짐을 확인한다."
related: [plane-transformations-and-rotation, function-transformations-and-inverses, polynomial-rational-function-graphing]
---

NOTE 12-05-01 · 좌표평면과 그래프 작도
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 좌표평면에 점을 찍는 규칙과, 방정식의 그래프를 손으로 그리는 일반 절차를 다룬다.
2. 절편, 대칭, 정의역과 치역을 식에서 직접 구하고, 그 결과를 그래프 위에서 확인한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
그래프는 식을 만족하는 점의 집합이다. 점은 무한히 많으므로 전부 찍을 수는 없다. 작도 절차의 목적은 식에서 먼저 알아낼 수 있는 성질로 그래프의 모양을 정해 두고, 점은 그 모양을 고정하는 데 필요한 만큼만 찍는 것이다.
</div>

### B. 적용 범위

1. 직교하는 두 축을 쓰는 평면 좌표, 곧 Cartesian 좌표에 적용한다.
2. $$y = f(x)$$ 꼴의 실함수와 $$F(x, y) = 0$$ 꼴의 방정식에 적용한다.
3. 미분은 쓰지 않는다. 극값은 완전제곱식과 부등식으로 구할 수 있는 경우만 다룬다.
4. 도형의 평행이동, 대칭이동, 회전은 NOTE 12-05-02 에서 다룬다.

### C. 결과 요약

1. 점 $$(a, b)$$는 원점에서 가로로 $$a$$, 세로로 $$b$$만큼 옮긴 자리다. 두 수의 순서를 바꾸면 다른 점이다.
2. 방정식의 그래프는 그 식을 참으로 만드는 순서쌍 전체의 집합이다.
3. x절편은 $$y = 0$$, y절편은 $$x = 0$$을 대입해 구한다.
4. 정의역은 그래프를 x축에, 치역은 y축에 수직으로 내린 그림자다.
5. 작도는 정의역, 절편, 대칭, 먼 곳에서의 경향, 점 몇 개, 연결의 순서로 한다.
6. 두 축의 단위 길이 비가 $$k$$이면 기울기 $$m$$인 직선은 $$\arctan(km)$$의 각으로 그려진다.

## 2. 준비 정보

### A. 필요한 개념

1. 실수와 수직선의 대응, 부등식과 구간 표기 $$[a, b)$$를 알아야 한다.
2. 함수의 정의를 알아야 한다. 입력 하나에 출력이 하나만 대응하는 규칙이다.
3. 이차식의 인수분해와 완전제곱식을 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-graph.js`]({{ '/assets/js/notesviz-graph.js' | relative_url }}) | 애니메이션 코드. `plot-points`, `domain-range`, `sketch-procedure`, `axis-scale` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 좌표평면

1. 수평인 수직선 하나와 수직인 수직선 하나를 0에서 직각으로 만나게 놓는다. 수평선이 x축, 수직선이 y축, 만나는 점이 원점 $$O$$다.
2. x축은 오른쪽을, y축은 위쪽을 양의 방향으로 정한다.
3. 평면 위의 점 $$P$$에서 두 축에 수선을 내린다. x축과 만나는 자리의 수 $$a$$가 x좌표, y축과 만나는 자리의 수 $$b$$가 y좌표다.
4. 점을 순서쌍 $$P(a, b)$$로 적는다. x좌표를 먼저 쓴다.
5. 반대로 순서쌍 $$(a, b)$$가 주어지면 원점에서 가로로 $$a$$, 세로로 $$b$$만큼 옮겨 점을 찍는다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$(3, 1)$$과 $$(1, 3)$$은 다른 점이다. 두 좌표를 맞바꾼 점은 원래 점을 직선 $$y = x$$에 대해 반사한 점이다(NOTE 12-10-01, 3.H).
</div>

6. 두 축은 평면을 네 부분으로 나눈다. 이를 사분면이라 하고 좌표의 부호로 구별한다.

| 사분면 | x좌표 | y좌표 | 예 |
|---|---|---|---|
| 제1사분면 | + | + | $$(3, 1)$$ |
| 제2사분면 | − | + | $$(-3, 1)$$ |
| 제3사분면 | − | − | $$(-3, -1)$$ |
| 제4사분면 | + | − | $$(3, -1)$$ |

7. 축 위의 점은 어느 사분면에도 속하지 않는다. x축 위의 점은 $$(a, 0)$$, y축 위의 점은 $$(0, b)$$ 꼴이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 대응으로 평면의 점 하나와 실수의 순서쌍 하나가 정확히 하나씩 짝을 이룬다. 도형에 관한 문제를 수와 식에 관한 문제로 바꿀 수 있는 근거가 이 대응이다. 곡선을 두 미지수의 방정식으로 나타내는 방법은 Descartes[[1]](#ref-1)의 1637년 저작에서 시작되었고, 좌표의 이름도 여기서 왔다.
</div>

### B. 거리와 중점

1. 두 점 $$A(x_1, y_1)$$, $$B(x_2, y_2)$$를 잡는다.
2. 가로 차 $$x_2 - x_1$$과 세로 차 $$y_2 - y_1$$을 두 변으로 하는 직각삼각형을 그린다. 선분 $$AB$$가 빗변이다.
3. Pythagoras 정리로 거리를 구한다.

$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

4. 중점은 각 좌표의 평균이다.

$$
M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)
$$

5. $$A(-1, 0)$$, $$B(3, 3)$$에 적용한다. 거리는 $$\sqrt{4^2 + 3^2} = 5$$, 중점은 $$(1, 1.5)$$다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
거리 공식은 두 축의 단위 길이가 같다고 가정한다. 화면이나 종이에서 두 축의 눈금 간격을 다르게 잡으면 그림 위의 길이와 각은 이 공식의 값과 맞지 않는다(3.H).
</div>

### C. 방정식의 그래프와 점 찍기

1. 그래프를 정의한다. x와 y에 관한 방정식의 그래프는 그 식을 참으로 만드는 점 $$(x, y)$$ 전체의 집합이다.
2. 점이 그래프 위에 있는지는 좌표를 대입해 판정한다. $$y = x^2 - 2x - 3$$에서 $$(2, -3)$$은 $$4 - 4 - 3 = -3$$이므로 그래프 위에 있고, $$(2, 0)$$은 그렇지 않다.
3. 입력 x를 몇 개 골라 표를 만든다.

| $$x$$ | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| $$y = x^2 - 2x - 3$$ | 5 | 0 | −3 | −4 | −3 | 0 | 5 |

4. 표의 각 열을 점 $$(x, y)$$로 찍는다.
5. 간격을 줄여 점을 더 찍는다. 점들이 놓이는 곡선이 드러난다.
6. 점들을 매끄러운 곡선으로 잇는다.

<figure>
<div class="nv-player" data-nv="plot-points" aria-label="Animation: seven points from a table of values for y equals x squared minus 2x minus 3 are plotted one by one, then points at spacing one half and one quarter are added and joined into a parabola with intercepts at minus 1, 3 and minus 3 and lowest point at 1, minus 4"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. y = x² − 2x − 3 의 표에서 정수 x 일곱 개를 점으로 찍고, 간격을 0.5, 0.25 로 줄여 점을 더한 뒤 곡선으로 잇는다. 붉은 점은 x절편 (−1, 0), (3, 0), y절편 (0, −3), 가장 낮은 점 (1, −4) 다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
점 몇 개를 이은 선은 그래프가 아니라 추측이다. 다음 두 경우에 추측이 틀린다.

- $$y = x^3 - x$$는 $$x = -1, 0, 1$$에서 모두 0이다. 이 세 점만 찍으면 x축과 구별되지 않는다. 실제로는 $$x = 0.5$$에서 $$-0.375$$, $$x = -0.5$$에서 $$0.375$$다.
- $$y = 1/x$$의 점 $$(-1, -1)$$과 $$(1, 1)$$을 이으면 선이 원점을 지난다. $$x = 0$$은 정의역에 없으므로 그래프는 그 사이에서 끊어져 있다.

점을 잇기 전에 정의역과 식의 구조를 먼저 확인해야 하는 이유다(3.G).
</div>

### D. 절편

1. x절편은 그래프가 x축과 만나는 점이다. x축 위에서는 $$y = 0$$이므로 식에 $$y = 0$$을 넣고 x에 대해 푼다.

$$
x^2 - 2x - 3 = (x + 1)(x - 3) = 0 \quad\Longrightarrow\quad x = -1,\ 3
$$

2. y절편은 그래프가 y축과 만나는 점이다. $$x = 0$$을 넣는다.

$$
y = 0^2 - 2\cdot 0 - 3 = -3
$$

3. 절편을 점으로 적는다. x절편은 $$(-1, 0)$$과 $$(3, 0)$$, y절편은 $$(0, -3)$$이다.
4. 함수 $$y = f(x)$$의 y절편은 많아야 하나다. $$x = 0$$이 정의역에 있으면 $$f(0)$$ 하나뿐이고, 없으면 y절편이 없다.
5. x절편은 방정식 $$f(x) = 0$$의 실근이므로 없을 수도, 여러 개일 수도 있다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
"x절편을 구할 때 x에 0을 넣는다"는 주요 오개념이다. x절편은 x축 위의 점이고, x축 위의 점은 y좌표가 0이다.
</div>

### E. 대칭

1. 식의 문자를 바꿔 넣었을 때 같은 식이 나오는지로 대칭을 판정한다.

| 대칭 | 검사 | 점의 짝 | 예 |
|---|---|---|---|
| y축 대칭 | $$x \to -x$$ 로 바꿔도 식이 같다 | $$(a, b)$$와 $$(-a, b)$$ | $$y = x^2$$ |
| 원점 대칭 | $$x \to -x$$, $$y \to -y$$ 로 바꿔도 식이 같다 | $$(a, b)$$와 $$(-a, -b)$$ | $$y = x^3$$, $$y = 1/x$$ |
| x축 대칭 | $$y \to -y$$ 로 바꿔도 식이 같다 | $$(a, b)$$와 $$(a, -b)$$ | $$x = y^2$$ |

2. 함수 $$y = f(x)$$에서는 y축 대칭이 $$f(-x) = f(x)$$(짝함수), 원점 대칭이 $$f(-x) = -f(x)$$(홀함수)다.
3. 대칭이 있으면 한쪽 절반만 계산하고 나머지는 대칭으로 얻는다.
4. $$y = x^2 - 2x - 3$$에 검사를 적용한다. $$x \to -x$$로 바꾸면 $$x^2 + 2x - 3$$이 되어 식이 달라지므로 y축 대칭이 아니다.
5. 완전제곱식으로 고친다.

$$
y = (x - 1)^2 - 4
$$

6. 이 식은 $$x - 1$$의 부호를 바꿔도 같다. 따라서 그래프는 직선 $$x = 1$$에 대해 대칭이다. 3.C 의 표에서 $$x = 1$$을 중심으로 값이 5, 0, −3, −4, −3, 0, 5 로 대칭인 것이 이 때문이다.
7. $$(x - 1)^2 \geq 0$$이므로 $$y \geq -4$$이고, 등호는 $$x = 1$$에서 성립한다. 가장 낮은 점은 $$(1, -4)$$다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
x축 대칭인 그래프는 한 x에 y가 둘 대응하므로, x축 위에만 있는 경우를 빼면 함수의 그래프가 아니다. $$x = y^2$$은 $$y = \sqrt{x}$$와 $$y = -\sqrt{x}$$ 두 함수의 그래프를 합친 것이다.
</div>

### F. 정의역과 치역

1. 정의역(domain)은 함수에 넣을 수 있는 x 전체, 치역(range)은 그때 나오는 y 전체다.
2. 식만 주어지고 정의역이 따로 적혀 있지 않으면, 식이 실수 값을 갖는 x 전체를 정의역으로 본다. 다음 두 조건을 확인한다.
   1. 분모는 0이 아니어야 한다. $$y = 1/(x - 2)$$의 정의역은 $$x \neq 2$$다.
   2. 짝수 제곱근 안은 0 이상이어야 한다. $$y = \sqrt{x + 3}$$의 정의역은 $$x \geq -3$$이다.
3. 그래프에서 정의역을 구한다. 그래프의 모든 점에서 x축에 수선을 내린다. 수선의 발이 덮는 x축 위의 집합이 정의역이다.
4. 치역도 같은 방법으로 구한다. y축에 수선을 내려 덮이는 집합이 치역이다.
5. 다음 함수에 적용한다.

$$
f(x) = (x - 1)^2 - 2, \qquad -1 \leq x < 3
$$

6. 정의역은 주어진 대로 $$[-1, 3)$$이다.
7. 양 끝에서의 값을 구한다. $$f(-1) = 2$$이고, $$x \to 3$$일 때 값은 2에 가까워지지만 $$x = 3$$은 빠져 있다.
8. 가장 낮은 점을 구한다. $$(x - 1)^2 \geq 0$$이므로 $$x = 1$$에서 최솟값 $$-2$$다.
9. 치역은 $$[-2, 2]$$다.

<figure>
<div class="nv-player" data-nv="domain-range" aria-label="Animation: a point moves along y equals x minus 1 squared minus 2 from x equals minus 1 to 3; its shadow on the x axis sweeps out the domain from minus 1 to 3, open at 3, and its shadow on the y axis sweeps out the range from minus 2 to 2"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. y = (x − 1)² − 2, −1 ≤ x &lt; 3. 그래프 위의 점에서 두 축에 내린 수선의 발이 지나간 자리가 정의역(파란 띠)과 치역(붉은 띠)이다. 점이 가장 낮은 점 (1, −2) 를 지난 뒤에는 치역이 더 늘지 않는다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
치역은 양 끝값 사이의 구간이 아니다. 위 예에서 양 끝값은 둘 다 2이지만 치역은 $$[-2, 2]$$다. 또 끝점 $$(3, 2)$$가 빠져 있어도 2는 치역에 들어간다. $$x = -1$$에서 같은 값 2에 닿기 때문이다. 치역은 그래프 전체를 y축에 내려 구해야 한다.
</div>

10. 수직선 검사(vertical line test)를 적용한다. 모든 수직선 $$x = c$$가 그래프와 많아야 한 점에서 만나면 그 그래프는 함수의 그래프다.
11. 원 $$x^2 + y^2 = 4$$는 수직선 $$x = 0$$과 $$(0, 2)$$, $$(0, -2)$$ 두 점에서 만나므로 함수의 그래프가 아니다.

### G. 일반 작도 절차

1. 다음 순서로 식을 조사한다.

| 순서 | 조사 항목 | 방법 |
|---|---|---|
| 1 | 정의역 | 분모가 0이 되는 x, 근호 안이 음수가 되는 x 를 뺀다 |
| 2 | 절편 | $$y = 0$$, $$x = 0$$을 각각 대입한다(3.D) |
| 3 | 대칭 | $$x \to -x$$, $$y \to -y$$ 검사를 한다(3.E) |
| 4 | 먼 곳과 끊어진 곳에서의 경향 | $$\lvert x \rvert$$가 클 때와 정의역의 경계 근처에서 식의 크기를 본다 |
| 5 | 점 몇 개 | 1~4에서 정해지지 않은 구간에 점을 찍는다 |
| 6 | 연결 | 정의역이 이어진 구간 안에서만 매끄럽게 잇는다 |

2. $$y = \dfrac{x}{x^2 + 1}$$에 적용한다.
3. 정의역을 구한다. $$x^2 + 1 \geq 1$$이므로 분모가 0이 되지 않는다. 정의역은 실수 전체이고 그래프는 끊어지지 않는다.
4. 절편을 구한다. $$y = 0$$이면 $$x = 0$$이고, $$x = 0$$이면 $$y = 0$$이다. 절편은 원점 하나다.
5. 대칭을 검사한다.

$$
f(-x) = \frac{-x}{(-x)^2 + 1} = -f(x)
$$

6. 원점 대칭이므로 $$x > 0$$만 조사한다.
7. 먼 곳에서의 경향을 본다. x가 크면 분모의 1은 $$x^2$$에 비해 작으므로 $$y \approx x/x^2 = 1/x$$다. y는 양수인 채로 0에 가까워진다.
8. 부호를 본다. $$x > 0$$이면 분자와 분모가 모두 양수이므로 $$y > 0$$이다.
9. 점을 찍는다.

| $$x$$ | 0.5 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $$y$$ | 0.4 | 0.5 | 0.4 | 0.3 | 0.235 |

10. 원점에서 0으로 출발해 올라갔다가 다시 0으로 내려오므로 사이에 가장 높은 점이 있다. 4.C 에서 그 점이 $$(1, \tfrac12)$$임을 보인다.
11. 찍은 점을 원점에 대해 대칭이동한다. $$(1, 0.5)$$는 $$(-1, -0.5)$$로 간다.
12. 점을 매끄럽게 잇는다.

<figure>
<div class="nv-player" data-nv="sketch-procedure" aria-label="Animation: the six steps of sketching y equals x over x squared plus 1: domain all real numbers, intercept at the origin, symmetry about the origin, approach to 1 over x far from the origin, five plotted points with their mirror images, and the joined curve with highest point 1, one half and lowest point minus 1, minus one half"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. y = x/(x² + 1) 의 작도. 정의역, 절편, 원점 대칭, 먼 곳에서 y = 1/x(점선)에 가까워지는 경향을 차례로 표시한 뒤, x &gt; 0 의 점 다섯 개와 그 대칭점을 찍고 잇는다. 세로축은 가로축보다 크게 늘려 그렸다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
다항함수와 유리함수에서는 4번 항목을 더 정밀하게 다룰 수 있다. 양 끝에서의 극한, 영점의 중복도, 구멍과 수직 점근선, 부호 변화를 식에서 직접 구하는 방법은 NOTE 11-20-01 에 있다.
</div>

### H. 축의 눈금

1. 축마다 단위 길이를 정한다. 단위 길이는 좌표 1이 종이나 화면에서 차지하는 길이다.
2. 한 축 안에서는 눈금 간격을 일정하게 둔다. 간격이 일정하지 않으면 직선이 꺾여 보인다.
3. 그릴 범위는 3.G 에서 구한 절편과 가장 높은 점, 가장 낮은 점이 모두 들어가도록 잡는다.
4. 길이와 각을 그림에서 재야 하는 경우에는 두 축의 단위 길이를 같게 한다. 원, 수직, 회전, 거리가 이 경우다.
5. 두 축의 단위 길이를 다르게 잡으면 다음이 달라진다. y축의 단위 길이가 x축의 $$k$$배라고 하자.
   1. 기울기 $$m$$인 직선은 x축과 $$\arctan(km)$$의 각을 이루도록 그려진다.
   2. 원 $$x^2 + y^2 = r^2$$은 가로 대 세로가 $$1 : k$$인 타원으로 그려진다.
   3. 수직인 두 직선은 직각으로 그려지지 않는다.
6. 달라지지 않는 것을 확인한다. 절편의 좌표, 점이 그래프 위에 있는지 여부, 증가와 감소, 교점의 좌표는 눈금과 무관하다.

<figure>
<div class="nv-player" data-nv="axis-scale" aria-label="Animation: the circle x squared plus y squared equals 4 and the line y equals x drawn on axes whose y unit length shrinks to 0.4 times the x unit and then grows to 1.8 times; the circle is drawn as an ellipse and the line at 21.8 degrees and 60.9 degrees instead of 45"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 같은 원 x² + y² = 4 와 같은 직선 y = x 를, y축의 단위 길이를 x축의 0.4배에서 1.8배까지 바꾸며 그린 것. 좌표는 그대로인데 원은 타원으로, 45°는 21.8°와 60.9°로 그려진다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
그림 3처럼 한 축을 늘려 그린 그래프에서 기울기나 각을 눈으로 읽으면 틀린다. 기울기는 그림의 각이 아니라 좌표의 차 $$\Delta y / \Delta x$$로 계산한다.
</div>

## 4. 시험 및 검사

### A. 표의 값과 대칭축

1. 3.C 의 표를 완전제곱식 $$y = (x - 1)^2 - 4$$로 다시 계산한다. $$x = -2$$에서 $$(-3)^2 - 4 = 5$$, $$x = 4$$에서 $$3^2 - 4 = 5$$다.
2. 두 x절편의 중점을 구한다. $$(-1 + 3)/2 = 1$$이다.
3. 판정: 중점이 대칭축 $$x = 1$$과 일치하므로 합격이다.

### B. 거리 공식과 원

1. 원 $$x^2 + y^2 = 4$$ 위의 점 $$(\sqrt{3}, 1)$$과 원점 사이의 거리를 3.B 의 공식으로 구한다.

$$
\sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{4} = 2
$$

2. 판정: 반지름 2와 같으므로 합격이다. 원의 방정식은 거리 공식을 제곱한 식이다.

### C. y = x/(x² + 1) 의 가장 높은 점

1. $$(x - 1)^2 \geq 0$$을 전개한다.

$$
x^2 + 1 \geq 2x
$$

2. $$x > 0$$일 때 양변을 양수 $$2(x^2 + 1)$$로 나눈다.

$$
\frac{x}{x^2 + 1} \leq \frac{1}{2}
$$

3. 등호는 $$(x - 1)^2 = 0$$, 곧 $$x = 1$$에서만 성립한다.
4. 판정: 가장 높은 점은 $$(1, \tfrac12)$$이고, 3.G 의 표에서 가장 큰 값 0.5 와 일치한다. 원점 대칭으로 가장 낮은 점은 $$(-1, -\tfrac12)$$다.
5. 표의 값이 $$x = 0.5$$와 $$x = 2$$에서 같은 이유를 확인한다. $$f(1/x) = \dfrac{1/x}{1/x^2 + 1} = \dfrac{x}{1 + x^2} = f(x)$$이기 때문이다.

### D. 눈금 비와 그려지는 각

1. 3.H 의 식에 $$m = 1$$을 넣는다. $$k = 0.4$$이면 $$\arctan 0.4 = 21.8°$$, $$k = 1.8$$이면 $$\arctan 1.8 = 60.9°$$다.
2. 판정: 그림 4의 표시값과 일치한다. $$k = 1$$일 때만 45°다.

## 5. 종료

### A. 결과 정리

1. 그래프는 식을 만족하는 점의 집합이고, 점을 찍는 일은 그 집합의 일부를 확인하는 일이다.
2. 정의역, 절편, 대칭, 먼 곳에서의 경향을 식에서 먼저 구하면 찍어야 할 점이 줄고, 점 사이를 잘못 잇는 일이 없어진다.
3. 그림의 길이와 각은 두 축의 단위 길이가 같을 때만 좌표로 계산한 값과 일치한다.

### B. 후속 작업

1. 도형 전체를 옮기고 돌리는 방법은 NOTE 12-05-02 에서 다룬다.
2. 함수 $$y = a f(b(x - c)) + d$$의 그래프 변환과 역함수는 NOTE 12-10-01 에서 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Descartes | Descartes, R. *La Géométrie* (1637). *Discours de la méthode* 의 부록. 곡선을 두 미지수의 방정식으로 나타내는 방법의 출발점이다. |
| <span id="ref-2">[2]</span> | Abramson 2.1 | Abramson, J. 외. *College Algebra 2e*, OpenStax, 2.1절 "The Rectangular Coordinate Systems and Graphs". 좌표, 점 찍기, 절편, 거리와 중점 공식. [openstax.org](https://openstax.org/books/college-algebra-2e/pages/2-1-the-rectangular-coordinate-systems-and-graphs) |
| <span id="ref-3">[3]</span> | Abramson 3.2 | 같은 책 3.2절 "Domain and Range". [openstax.org](https://openstax.org/books/college-algebra-2e/pages/3-2-domain-and-range) |
| <span id="ref-4">[4]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 1장 중 좌표평면과 방정식의 그래프, 대칭 검사를 다루는 절. <span class="ref-unverified">(절 번호 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 11-20-01 | [다항함수와 유리함수의 그래프 개형]({{ '/notes/polynomial-rational-function-graphing/' | relative_url }}). 양 끝에서의 극한, 영점의 중복도, 구멍과 점근선으로 개형을 정하는 절차 |
| NOTE 12-10-01 | [함수의 변환과 역함수]({{ '/notes/function-transformations-and-inverses/' | relative_url }}). 좌표를 맞바꾼 점과 $$y = x$$ 대칭 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-graph.js' | relative_url }}"></script>
