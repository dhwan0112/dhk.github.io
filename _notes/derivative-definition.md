---
note: "11-15-01"
subject: Math
order: 1
date: 2026-12-02
title: "미분의 정의"
tags: [Math, Calculus, Derivative, Limit]
prerequisites: [epsilon-delta-limit-definition, coordinate-plane-and-graph-sketching]
related: [why-lhopital-rule-works, mensuration-by-parts, definite-integral-definition, exponential-function, trigonometric-functions]
description: "미분계수 f′(a)는 두 점을 잇는 할선의 기울기 [f(a+h) − f(a)]/h가 h → 0에서 갖는 극한이다. h = 0을 대입할 수 없으므로 극한이 필요하고, 좌우 극한이 다르면 미분계수가 없다. 이 정의에서 접선의 방정식, 도함수, 미분가능하면 연속이라는 성질을 유도하고, 할선이 접선으로 가는 과정을 애니메이션과 수치로 확인한다."
---

NOTE 11-15-01 · 미분의 정의
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 미분계수(derivative at a point)를 차분몫(difference quotient)의 극한으로 정의한다.
2. 이 정의에서 접선의 방정식과 도함수(derivative function)를 유도한다.
3. 미분가능성과 연속성의 관계를 증명하고, 미분계수가 없는 경우를 분류한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
곡선 위의 한 점만으로는 기울기를 계산할 수 없다. 기울기는 두 점이 있어야 정해지기 때문이다. 미분의 정의는 두 번째 점을 첫 번째 점으로 보내면서 기울기가 가까워지는 값을 취하는 방법이다. 두 점이 실제로 겹치는 경우는 계산에 들어가지 않는다.
</div>

### B. 적용 범위

1. 실수 구간에서 정의된 일변수 실함수 $$y = f(x)$$에 적용한다.
2. 정의에서 직접 계산하는 범위만 다룬다. 곱의 미분, 합성함수의 미분 같은 미분법 공식은 다루지 않는다.
3. 다변수 함수의 편미분은 다루지 않는다.

### C. 결과 요약

1. 구간 $$[a, a+h]$$에서의 평균변화율은 두 점을 잇는 할선(secant line)의 기울기다.
2. 미분계수는 그 기울기의 극한이다.

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

3. 이 극한이 존재하면 f는 a에서 미분가능하다고 한다.
4. 접선은 점 $$(a, f(a))$$를 지나고 기울기가 $$f'(a)$$인 직선이다.
5. 도함수 $$f'$$은 각 x에 그 점의 미분계수를 대응시키는 함수다.
6. 미분가능하면 연속이다. 역은 성립하지 않는다. $$\lvert x\rvert$$는 0에서 연속이지만 미분계수가 없다.

## 2. 준비 정보

### A. 필요한 개념

1. 함수의 극한과 좌극한·우극한을 알아야 한다(NOTE 11-10-01).
2. 두 점을 지나는 직선의 기울기를 계산할 수 있어야 한다(NOTE 12-05-01).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 차분몫을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-calc.js`]({{ '/assets/js/notesviz-calc.js' | relative_url }}) | 애니메이션 코드. `difference-quotient`, `derivative-function`, `corner-quotient` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 평균변화율

1. x가 a에서 $$a + h$$로 변할 때 x의 변화량과 y의 변화량을 적는다. $$h \neq 0$$이다.

$$
\Delta x = h, \qquad \Delta y = f(a+h) - f(a)
$$

2. 두 변화량의 비를 평균변화율(average rate of change)로 정의한다. 이 식을 차분몫이라 부른다.

$$
\frac{\Delta y}{\Delta x} = \frac{f(a+h) - f(a)}{h}
$$

3. 기하학적 의미를 확인한다. 이 값은 두 점 $$(a, f(a))$$와 $$(a+h, f(a+h))$$를 잇는 할선의 기울기다.
4. h가 음수여도 같은 식을 쓴다. 이때 두 번째 점이 왼쪽에 있고, 분자와 분모의 부호가 함께 바뀐다.
5. $$f(x) = x^2$$, $$a = 1$$에 적용한다.

$$
\frac{(1+h)^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h \qquad (h \neq 0)
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
마지막 등호는 $$h \neq 0$$일 때만 성립한다. $$h = 0$$에서 차분몫은 $$0/0$$이므로 값이 없다. $$2 + h$$에 $$h = 0$$을 넣은 값 2는 차분몫의 값이 아니라 차분몫의 극한이다.
</div>

### B. 미분계수

1. h를 0으로 보낼 때 차분몫의 극한이 존재하면, 그 극한을 a에서의 미분계수로 정의한다.

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

2. 이 극한이 존재할 때 f는 a에서 미분가능(differentiable)하다고 한다.
3. $$x = a + h$$로 바꾸어 같은 정의를 다른 꼴로 적는다.

$$
f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}
$$

4. $$f(x) = x^2$$, $$a = 1$$에서 계산한다. 3.A.5 의 결과에서 $$f'(1) = \lim_{h \to 0}(2 + h) = 2$$이다.
5. 이 극한을 ε-δ 정의로 확인한다. $$\lvert (2 + h) - 2\rvert = \lvert h\rvert$$이므로 $$\delta = \varepsilon$$으로 잡으면 된다.

<figure>
<div class="nv-player" data-nv="difference-quotient" aria-label="Animation: on the parabola y equals x squared the secant through the fixed point at x equals 1 and a second point at 1 plus h turns towards the tangent as h shrinks from 1.5 to 0.01, then again from the left with negative h; a lower panel plots the difference quotient 2 plus h against h with an open circle at h equals 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: y = x² 위의 고정점 (1, 1)과 둘째 점 (1 + h, (1 + h)²)을 잇는 할선. h 가 오른쪽에서 0 으로 줄어든 뒤 왼쪽(h < 0)에서 다시 0 으로 간다. 점선은 기울기 2 인 접선이다. 아래: 차분몫을 h 의 함수로 그린 그래프. 직선 2 + h 에서 h = 0 인 점만 빠져 있고, 그 빈 점의 높이 2 가 미분계수다.</figcaption>
</figure>

6. 극한이 존재하려면 좌극한과 우극한이 같아야 한다. 두 극한을 각각 좌미분계수, 우미분계수라 부른다.

$$
f'_-(a) = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h}, \qquad f'_+(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
$$f'(a)$$는 Lagrange의 표기다. Leibniz의 표기 $$\dfrac{dy}{dx}\Big\rvert_{x=a}$$는 $$\Delta y/\Delta x$$의 극한임을 기호에 남긴 것이다. $$dy/dx$$는 극한 전체를 가리키는 하나의 기호이며, 이 정의 안에서는 두 수의 나눗셈이 아니다. Newton은 시간에 대한 미분을 $$\dot{y}$$으로 적었다.
</div>

### C. 접선

1. 곡선 $$y = f(x)$$의 점 $$(a, f(a))$$에서의 접선(tangent line)을 정의한다. 이 점을 지나고 기울기가 $$f'(a)$$인 직선이다.

$$
y = f(a) + f'(a)\,(x - a)
$$

2. $$f(x) = x^2$$, $$a = 1$$에 적용한다. 접선은 $$y = 1 + 2(x - 1) = 2x - 1$$이다.
3. 접선과 곡선의 차이를 계산한다.

$$
x^2 - (2x - 1) = (x - 1)^2
$$

4. 이 차이를 $$x - 1$$로 나눈 값 $$x - 1$$은 $$x \to 1$$에서 0으로 간다. 접선은 a 근처에서 오차가 $$x - a$$보다 빠르게 줄어드는 유일한 직선이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
"곡선과 한 점에서만 만나는 직선"은 접선의 정의가 아니다. $$y = x^3 - 3x$$의 $$x = 1$$에서의 접선 $$y = -2$$는 곡선과 $$x = -2$$에서 다시 만난다. 반대로 수직선 $$x = 1$$은 포물선 $$y = x^2$$과 한 점에서만 만나지만 접선이 아니다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
매개변수 곡선에서 할선이 접선으로 가는 과정은 [L'Hôpital 정리의 증명과 반례]({{ '/notes/why-lhopital-rule-works/' | relative_url }}) 4.A 의 그림에 있다.
</div>

### D. 도함수

1. 미분계수가 존재하는 각 x에 $$f'(x)$$를 대응시키는 함수를 f의 도함수로 정의한다.

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

2. 극한을 계산하는 동안 x는 고정된 값이고 h만 변한다.
3. $$f(x) = x^2$$의 도함수를 구한다.

$$
\frac{(x+h)^2 - x^2}{h} = 2x + h \ \longrightarrow\ 2x
$$

4. $$f(x) = x^3 - 3x$$의 도함수를 구한다.

$$
\frac{(x+h)^3 - 3(x+h) - x^3 + 3x}{h} = 3x^2 + 3xh + h^2 - 3 \ \longrightarrow\ 3x^2 - 3
$$

<figure>
<div class="nv-player" data-nv="derivative-function" aria-label="Animation: a tangent segment slides along the curve y equals x cubed minus 3x from x equals minus 2.1 to 2.1 while its slope is plotted below, tracing the parabola 3 x squared minus 3, which crosses zero where the tangent is horizontal at x equals minus 1 and 1"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: y = x³ − 3x 위를 움직이는 접선. 아래: 각 x 에서 그 접선의 기울기를 세로축에 찍은 점이 그리는 곡선이 도함수 y = 3x² − 3 이다. 접선이 수평인 x = ±1 에서 도함수의 그래프가 x축을 지나고, f 가 감소하는 구간 −1 < x < 1 에서 도함수가 음수다.</figcaption>
</figure>

5. $$f(x) = \dfrac{1}{x}$$의 도함수를 구한다. $$x \neq 0$$이다.

$$
\frac{1}{h}\left(\frac{1}{x+h} - \frac{1}{x}\right) = \frac{-1}{x(x+h)} \ \longrightarrow\ -\frac{1}{x^2}
$$

6. $$f(x) = \sqrt{x}$$의 도함수를 구한다. 분자를 유리화한다. $$x > 0$$이다.

$$
\frac{\sqrt{x+h} - \sqrt{x}}{h} = \frac{1}{\sqrt{x+h} + \sqrt{x}} \ \longrightarrow\ \frac{1}{2\sqrt{x}}
$$

7. 자연수 n에 대해 $$f(x) = x^n$$의 도함수를 구한다. 이항정리로 전개하면 h의 일차항만 남는다.

$$
\frac{(x+h)^n - x^n}{h} = n x^{n-1} + \binom{n}{2} x^{n-2} h + \cdots + h^{n-1} \ \longrightarrow\ n x^{n-1}
$$

8. 네 계산의 공통 구조를 확인한다. 분자를 변형해 h를 약분한 뒤에야 $$h \to 0$$을 적용할 수 있다.

### E. 미분가능성과 연속성

1. 정리: f가 a에서 미분가능하면 f는 a에서 연속이다.
2. 증명한다. $$h \neq 0$$일 때 다음과 같이 쓴다.

$$
f(a+h) - f(a) = \frac{f(a+h) - f(a)}{h}\cdot h
$$

3. $$h \to 0$$에서 첫 인수는 $$f'(a)$$로, 둘째 인수는 0으로 수렴한다. 곱의 극한은 $$f'(a)\cdot 0 = 0$$이다.
4. 따라서 $$\lim_{h \to 0} f(a+h) = f(a)$$이고, 이는 a에서 연속이라는 뜻이다.
5. 역이 성립하지 않음을 $$f(x) = \lvert x\rvert$$, $$a = 0$$으로 확인한다. 이 함수는 0에서 연속이다.

$$
\frac{\lvert 0 + h\rvert - \lvert 0\rvert}{h} = \frac{\lvert h\rvert}{h} = \begin{cases} +1 & (h > 0) \\ -1 & (h < 0) \end{cases}
$$

6. 우미분계수는 +1, 좌미분계수는 −1이다. 두 값이 다르므로 $$f'(0)$$은 존재하지 않는다.

<figure>
<div class="nv-player" data-nv="corner-quotient" aria-label="Animation: on the graph of the absolute value of x the secant through the origin and a second point at h has slope plus 1 for every positive h and slope minus 1 for every negative h; the lower panel shows the difference quotient as a step from minus 1 to plus 1 with two open circles at h equals 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = |x| 의 원점에서 그은 할선. h > 0 이면 기울기가 항상 +1, h < 0 이면 항상 −1 이다. 아래 그래프에서 차분몫은 h = 0 의 양쪽에서 서로 다른 높이에 머무르므로, h → 0 의 극한이 없다.</figcaption>
</figure>

7. 미분계수가 존재하지 않는 경우를 분류한다.

| 경우 | 예 | 차분몫의 거동 |
|---|---|---|
| 불연속 | 계단 함수의 끊긴 점 | 적어도 한쪽에서 발산한다 |
| 꺾인 점 | $$\lvert x\rvert$$, $$x = 0$$ | 좌극한 −1, 우극한 +1 |
| 수직 접선 | $$\sqrt[3]{x}$$, $$x = 0$$ | $$h^{-2/3} \to +\infty$$ |
| 진동 | $$x\sin(1/x)$$ ($$f(0) = 0$$), $$x = 0$$ | $$\sin(1/h)$$가 −1과 1 사이를 진동한다 |

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
"연속이면 미분가능하다"는 주요 오개념이다. 정리의 방향은 미분가능 ⟹ 연속 하나뿐이다. 그래프가 끊기지 않아도 꺾이거나 수직으로 서면 미분계수가 없다.
</div>

### F. 순간변화율

1. x가 시간 t이고 y가 위치 $$s(t)$$일 때 평균변화율은 평균 속도다.
2. 미분계수 $$s'(t)$$를 순간 속도로 정의한다.
3. 자유 낙하 $$s(t) = \tfrac{1}{2} g t^2$$에 적용한다. $$g = 9.8\ \text{m/s}^2$$로 둔다.

$$
\frac{s(t+h) - s(t)}{h} = g t + \tfrac{1}{2} g h \ \longrightarrow\ g t
$$

4. $$t = 2\ \text{s}$$에서 순간 속도는 $$19.6\ \text{m/s}$$이다. 구간 $$[2, 2.1]$$ s의 평균 속도는 $$19.6 + 0.49 = 20.09\ \text{m/s}$$이다.

### G. 삼각함수와 지수함수의 미분계수

1. $$\sin x$$의 0에서의 미분계수를 정의에서 적는다. 각의 단위는 rad이다.

$$
\lim_{h \to 0} \frac{\sin h - \sin 0}{h} = \lim_{h \to 0} \frac{\sin h}{h} = 1
$$

2. 이 극한의 근거는 단위원에서 $$0 < h < \pi/2$$일 때 성립하는 부등식 $$\sin h < h < \tan h$$이다. 각 변을 $$\sin h$$로 나누면 $$\cos h < \dfrac{\sin h}{h} < 1$$을 얻는다.
3. $$e^x$$의 0에서의 미분계수를 정의에서 적는다.

$$
\lim_{h \to 0} \frac{e^h - 1}{h} = 1
$$

4. 이 값이 1인 밑이 e뿐이라는 사실은 [지수함수]({{ '/notes/exponential-function/' | relative_url }}) 3.G 에서 다룬다.
5. 일반 점에서의 도함수는 덧셈정리와 지수법칙으로 위 두 극한에 귀착된다. 결과는 $$(\sin x)' = \cos x$$, $$(e^x)' = e^x$$이다.

$$
\frac{e^{x+h} - e^x}{h} = e^x\cdot\frac{e^h - 1}{h} \ \longrightarrow\ e^x
$$

## 4. 시험 및 검사

### A. 차분몫의 수렴

1. $$f(x) = x^2$$, $$a = 1$$의 차분몫을 양쪽에서 계산한다.

| h | 1 | 0.5 | 0.1 | 0.01 | 0.001 | −0.001 | −0.01 | −0.1 |
|---|---|---|---|---|---|---|---|---|
| 차분몫 | 3.000 | 2.500 | 2.100 | 2.010 | 2.001 | 1.999 | 1.990 | 1.900 |

2. 판정: 양쪽에서 2에 가까워지고 2와의 차가 $$\lvert h\rvert$$와 같으므로 3.B.4 와 일치한다.

### B. √x 의 미분계수

1. $$f(x) = \sqrt{x}$$, $$a = 4$$에서 3.D.6 의 공식은 $$f'(4) = \tfrac{1}{4} = 0.25$$를 준다.
2. 차분몫을 직접 계산한다.

| h | 0.1 | 0.01 | 0.001 |
|---|---|---|---|
| $$(\sqrt{4+h} - 2)/h$$ | 0.248457 | 0.249844 | 0.249984 |

3. 판정: 0.25에 수렴하므로 합격이다.

### C. sin h / h 와 (eʰ − 1) / h

1. 두 차분몫을 계산한다.

| h | 0.1 | 0.01 | 0.001 |
|---|---|---|---|
| $$\sin h / h$$ | 0.998334 | 0.999983 | 1.000000 |
| $$(e^h - 1)/h$$ | 1.051709 | 1.005017 | 1.000500 |

2. 판정: 두 값 모두 1에 수렴하므로 3.G 와 일치한다.

### D. 꺾인 점

1. $$f(x) = \lvert x\rvert$$, $$a = 0$$의 차분몫을 계산한다. $$h = 0.001$$에서 +1, $$h = -0.001$$에서 −1이다.
2. 판정: h를 아무리 줄여도 두 값의 차가 2로 유지되므로 극한이 없다. 3.E.6 과 일치한다.

## 5. 종료

### A. 결과 정리

1. 미분계수는 할선 기울기의 극한이고, 접선은 그 극한을 기울기로 갖는 직선이다.
2. 차분몫은 $$h = 0$$에서 값이 없으므로, 미분은 대입이 아니라 극한으로만 정의된다.
3. 좌우 극한이 다르거나 발산하면 미분계수가 없다. 연속성만으로는 미분가능성이 보장되지 않는다.
4. 도함수는 점마다 계산한 미분계수를 모아 만든 새 함수다.

### B. 후속 작업

1. 넓이를 직사각형의 합으로 구하는 방법은 NOTE 11-25-01 에서, 정적분의 정의는 NOTE 11-25-02 에서 다룬다.
2. 미분과 정적분이 서로 역연산이라는 미적분의 기본정리는 NOTE 11-25-02 의 3.H 에 진술만 적었다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §3.1 | Strang, G. & Herman, E. *Calculus Volume 1*, OpenStax, [§3.1 Defining the Derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative). |
| <span id="ref-2">[2]</span> | OpenStax §3.2 | 같은 책, [§3.2 The Derivative as a Function](https://openstax.org/books/calculus-volume-1/pages/3-2-the-derivative-as-a-function). |
| <span id="ref-3">[3]</span> | Stewart | Stewart, J. *Calculus: Early Transcendentals*, 8판, 2.7절 (Derivatives and Rates of Change), 2.8절 (The Derivative as a Function). <span class="ref-unverified">(절 번호 미확인)</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-calc.js' | relative_url }}"></script>
