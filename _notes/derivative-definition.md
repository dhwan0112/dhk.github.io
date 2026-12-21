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

곡선 위 한 점에서의 기울기는 어떻게 정하는가? 기울기를 계산하려면 두 점이 필요한데 점은 하나뿐이다. 이 노트는 두 번째 점을 첫 번째 점으로 보내는 극한으로 이 문제를 푸는 미분계수의 정의를 다루고, 그 정의에서 접선, 도함수, 미분가능성과 연속성의 관계를 끌어낸다.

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

곡선의 한 점에서 기울기를 재고 싶지만, 기울기는 두 점이 있어야 계산할 수 있다. 그래서 두 점에서 시작한다. x가 a에서 $$a + h$$로 변할 때 x의 변화량과 y의 변화량은 다음과 같다. 여기서 $$h \neq 0$$이다.

$$
\Delta x = h, \qquad \Delta y = f(a+h) - f(a)
$$

두 변화량의 비를 평균변화율(average rate of change)이라 하고, 이 식을 차분몫이라 부른다.

$$
\frac{\Delta y}{\Delta x} = \frac{f(a+h) - f(a)}{h}
$$

그림으로는 두 점 $$(a, f(a))$$와 $$(a+h, f(a+h))$$를 잇는 할선의 기울기다. h가 음수여도 같은 식을 쓴다. 이때는 두 번째 점이 왼쪽에 있고, 분자와 분모의 부호가 함께 바뀐다.

이 노트에서 계속 쓸 예는 $$f(x) = x^2$$, $$a = 1$$이다. 차분몫을 계산하면 h가 약분된다.

$$
\displaystyle \frac{(1+h)^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h \qquad (h \neq 0) \tag{1}
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
마지막 등호는 $$h \neq 0$$일 때만 성립한다. $$h = 0$$에서 차분몫은 $$0/0$$이므로 값이 없다. $$2 + h$$에 $$h = 0$$을 넣은 값 2는 차분몫의 값이 아니라 차분몫의 극한이다.
</div>

### B. 미분계수

두 번째 점을 첫 번째 점에 겹칠 수는 없다. $$h = 0$$이면 차분몫이 $$0/0$$이 되기 때문이다. 대신 h를 0으로 보내면서 차분몫이 가까워지는 값을 본다. 그 극한이 존재하면 a에서의 미분계수라 한다.

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

이 극한이 존재할 때 f는 a에서 미분가능(differentiable)하다고 한다. $$x = a + h$$로 바꾸면 같은 정의가 다른 꼴이 된다.

$$
f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}
$$

앞의 예로 돌아가면, 식 (1)에서 $$f'(1) = \lim_{h \to 0}(2 + h) = 2$$이다. 이 극한은 ε-δ 정의로도 바로 확인된다. $$\lvert (2 + h) - 2\rvert = \lvert h\rvert$$이므로 $$\delta = \varepsilon$$으로 잡으면 된다.

<figure>
<div class="nv-player" data-nv="difference-quotient" aria-label="Animation: on the parabola y equals x squared the secant through the fixed point at x equals 1 and a second point at 1 plus h turns towards the tangent as h shrinks from 1.5 to 0.01, then again from the left with negative h; a lower panel plots the difference quotient 2 plus h against h with an open circle at h equals 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: y = x² 위의 고정점 (1, 1)과 둘째 점 (1 + h, (1 + h)²)을 잇는 할선. h 가 오른쪽에서 0 으로 줄어든 뒤 왼쪽(h < 0)에서 다시 0 으로 간다. 점선은 기울기 2 인 접선이다. 아래: 차분몫을 h 의 함수로 그린 그래프. 직선 2 + h 에서 h = 0 인 점만 빠져 있고, 그 빈 점의 높이 2 가 미분계수다.</figcaption>
</figure>

h는 오른쪽에서도 왼쪽에서도 0으로 갈 수 있다. 극한이 존재하려면 두 방향의 극한, 곧 좌극한과 우극한이 같아야 한다. 두 극한을 각각 좌미분계수, 우미분계수라 부른다.

$$
f'_-(a) = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h}, \qquad f'_+(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
$$f'(a)$$는 Lagrange의 표기다. Leibniz의 표기 $$\dfrac{dy}{dx}\Big\rvert_{x=a}$$는 $$\Delta y/\Delta x$$의 극한임을 기호에 남긴 것이다. $$dy/dx$$는 극한 전체를 가리키는 하나의 기호이며, 이 정의 안에서는 두 수의 나눗셈이 아니다. Newton은 시간에 대한 미분을 $$\dot{y}$$으로 적었다.
</div>

### C. 접선

할선의 기울기가 가까워지는 값이 정해졌으니, 그 값을 기울기로 갖는 직선을 그을 수 있다. 곡선 $$y = f(x)$$의 점 $$(a, f(a))$$에서의 접선(tangent line)은 이 점을 지나고 기울기가 $$f'(a)$$인 직선이다.

$$
y = f(a) + f'(a)\,(x - a)
$$

$$f(x) = x^2$$, $$a = 1$$에서는 $$y = 1 + 2(x - 1) = 2x - 1$$이다.

그 점을 지나는 직선은 얼마든지 있는데, 이 직선은 무엇이 다른가? 접선과 곡선의 차이를 계산해 보면 드러난다.

$$
x^2 - (2x - 1) = (x - 1)^2
$$

이 차이를 $$x - 1$$로 나눈 값 $$x - 1$$은 $$x \to 1$$에서 0으로 간다. 접선은 a 근처에서 오차가 $$x - a$$보다 빠르게 줄어드는 유일한 직선이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
"곡선과 한 점에서만 만나는 직선"은 접선의 정의가 아니다. $$y = x^3 - 3x$$의 $$x = 1$$에서의 접선 $$y = -2$$는 곡선과 $$x = -2$$에서 다시 만난다. 반대로 수직선 $$x = 1$$은 포물선 $$y = x^2$$과 한 점에서만 만나지만 접선이 아니다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
매개변수 곡선에서 할선이 접선으로 가는 과정은 [L'Hôpital 정리의 증명과 반례]({{ '/notes/why-lhopital-rule-works/' | relative_url }}) 4.A 의 그림에 있다.
</div>

### D. 도함수

지금까지는 한 점 a에서의 값이었다. 점을 옮기면 미분계수도 달라지므로, 미분계수가 존재하는 각 x에 $$f'(x)$$를 대응시키면 새 함수가 하나 생긴다. 이 함수가 f의 도함수다.

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

식에 문자가 둘 있지만 역할이 다르다. 극한을 계산하는 동안 x는 고정된 값이고 h만 변한다.

$$f(x) = x^2$$부터 계산한다.

$$
\frac{(x+h)^2 - x^2}{h} = 2x + h \ \longrightarrow\ 2x
$$

$$f(x) = x^3 - 3x$$도 같은 방법으로 구한다.

$$
\frac{(x+h)^3 - 3(x+h) - x^3 + 3x}{h} = 3x^2 + 3xh + h^2 - 3 \ \longrightarrow\ 3x^2 - 3
$$

<figure>
<div class="nv-player" data-nv="derivative-function" aria-label="Animation: a tangent segment slides along the curve y equals x cubed minus 3x from x equals minus 2.1 to 2.1 while its slope is plotted below, tracing the parabola 3 x squared minus 3, which crosses zero where the tangent is horizontal at x equals minus 1 and 1"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: y = x³ − 3x 위를 움직이는 접선. 아래: 각 x 에서 그 접선의 기울기를 세로축에 찍은 점이 그리는 곡선이 도함수 y = 3x² − 3 이다. 접선이 수평인 x = ±1 에서 도함수의 그래프가 x축을 지나고, f 가 감소하는 구간 −1 < x < 1 에서 도함수가 음수다.</figcaption>
</figure>

다항식이 아니어도 방법은 같다. $$f(x) = \dfrac{1}{x}$$은 $$x \neq 0$$에서 통분하면 h가 약분된다.

$$
\frac{1}{h}\left(\frac{1}{x+h} - \frac{1}{x}\right) = \frac{-1}{x(x+h)} \ \longrightarrow\ -\frac{1}{x^2}
$$

$$f(x) = \sqrt{x}$$는 $$x > 0$$에서 분자를 유리화한다.

$$
\frac{\sqrt{x+h} - \sqrt{x}}{h} = \frac{1}{\sqrt{x+h} + \sqrt{x}} \ \longrightarrow\ \frac{1}{2\sqrt{x}}
$$

자연수 n에 대한 $$f(x) = x^n$$은 이항정리로 전개한다. h로 나눈 뒤 $$h \to 0$$으로 보내면 전개식의 h 일차항에서 온 $$n x^{n-1}$$만 남는다.

$$
\frac{(x+h)^n - x^n}{h} = n x^{n-1} + \binom{n}{2} x^{n-2} h + \cdots + h^{n-1} \ \longrightarrow\ n x^{n-1}
$$

계산들의 구조는 모두 같다. 차분몫에 곧바로 $$h = 0$$을 넣을 수는 없고, 분자를 변형해 h를 약분한 뒤에야 $$h \to 0$$을 적용할 수 있다. 전개, 통분, 유리화는 모두 그 약분을 위한 준비다.

### E. 미분가능성과 연속성

미분계수가 있으려면 함수가 그 점에서 어떠해야 하는가? 적어도 끊겨 있으면 안 된다.

정리: f가 a에서 미분가능하면 f는 a에서 연속이다.

증명은 차분몫에 h를 다시 곱하는 것으로 충분하다. $$h \neq 0$$일 때

$$
f(a+h) - f(a) = \frac{f(a+h) - f(a)}{h}\cdot h
$$

이다. $$h \to 0$$에서 첫 인수는 $$f'(a)$$로, 둘째 인수는 0으로 수렴하므로 곱의 극한은 $$f'(a)\cdot 0 = 0$$이다. 따라서 $$\lim_{h \to 0} f(a+h) = f(a)$$이고, 이는 a에서 연속이라는 뜻이다.

그러면 거꾸로, 연속이면 미분가능한가? 그렇지 않다. $$f(x) = \lvert x\rvert$$, $$a = 0$$이 반례다. 이 함수는 0에서 연속이지만 차분몫은 h의 부호에 따라 두 값으로 갈린다.

$$
\frac{\lvert 0 + h\rvert - \lvert 0\rvert}{h} = \frac{\lvert h\rvert}{h} = \begin{cases} +1 & (h > 0) \\ -1 & (h < 0) \end{cases}
$$

우미분계수는 +1, 좌미분계수는 −1이다. 두 값이 다르므로 $$f'(0)$$은 존재하지 않는다.

<figure>
<div class="nv-player" data-nv="corner-quotient" aria-label="Animation: on the graph of the absolute value of x the secant through the origin and a second point at h has slope plus 1 for every positive h and slope minus 1 for every negative h; the lower panel shows the difference quotient as a step from minus 1 to plus 1 with two open circles at h equals 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = |x| 의 원점에서 그은 할선. h > 0 이면 기울기가 항상 +1, h < 0 이면 항상 −1 이다. 아래 그래프에서 차분몫은 h = 0 의 양쪽에서 서로 다른 높이에 머무르므로, h → 0 의 극한이 없다.</figcaption>
</figure>

꺾인 점은 미분계수가 없는 여러 경우 가운데 하나다. 차분몫이 어떻게 움직이는지에 따라 나누면 다음과 같다.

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

기울기라는 말을 떼어 내도 같은 정의가 그대로 쓰인다. x가 시간 t이고 y가 위치 $$s(t)$$이면 평균변화율은 평균 속도이고, 미분계수 $$s'(t)$$가 순간 속도의 정의다.

자유 낙하 $$s(t) = \tfrac{1}{2} g t^2$$으로 확인한다. $$g = 9.8\ \text{m/s}^2$$로 둔다.

$$
\frac{s(t+h) - s(t)}{h} = g t + \tfrac{1}{2} g h \ \longrightarrow\ g t
$$

$$t = 2\ \text{s}$$에서 순간 속도는 $$19.6\ \text{m/s}$$이다. 구간 $$[2, 2.1]$$ s의 평균 속도는 $$19.6 + 0.49 = 20.09\ \text{m/s}$$로, 구간이 짧아질수록 이 값이 순간 속도에 가까워진다.

### G. 삼각함수와 지수함수의 미분계수

3.D의 계산에서는 대수적인 변형으로 h를 약분할 수 있었다. $$\sin x$$와 $$e^x$$에서는 그런 약분이 되지 않아서, 극한 자체를 따로 알아야 한다.

$$\sin x$$의 0에서의 미분계수를 정의대로 적으면 다음과 같다. 각의 단위는 rad이다.

$$
\lim_{h \to 0} \frac{\sin h - \sin 0}{h} = \lim_{h \to 0} \frac{\sin h}{h} = 1
$$

이 극한의 근거는 단위원에서 $$0 < h < \pi/2$$일 때 성립하는 부등식 $$\sin h < h < \tan h$$이다. 각 변을 $$\sin h$$로 나누면 $$\cos h < \dfrac{\sin h}{h} < 1$$을 얻는다.

$$e^x$$의 0에서의 미분계수도 같은 방식으로 적는다.

$$
\lim_{h \to 0} \frac{e^h - 1}{h} = 1
$$

이 값이 1인 밑이 e뿐이라는 사실은 [지수함수]({{ '/notes/exponential-function/' | relative_url }}) 3.G 에서 다룬다.

0에서의 두 극한만 알면 나머지 점은 따라온다. 일반 점에서의 도함수는 덧셈정리와 지수법칙으로 위 두 극한에 귀착되고, 결과는 $$(\sin x)' = \cos x$$, $$(e^x)' = e^x$$이다. 지수함수에서는 한 줄이다.

$$
\frac{e^{x+h} - e^x}{h} = e^x\cdot\frac{e^h - 1}{h} \ \longrightarrow\ e^x
$$

## 4. 시험 및 검사

### A. 차분몫의 수렴

1. $$f(x) = x^2$$, $$a = 1$$의 차분몫을 양쪽에서 계산한다.

| h | 1 | 0.5 | 0.1 | 0.01 | 0.001 | −0.001 | −0.01 | −0.1 |
|---|---|---|---|---|---|---|---|---|
| 차분몫 | 3.000 | 2.500 | 2.100 | 2.010 | 2.001 | 1.999 | 1.990 | 1.900 |

2. 판정: 양쪽에서 2에 가까워지고 2와의 차가 $$\lvert h\rvert$$와 같으므로 3.B 의 계산과 일치한다.

### B. √x 의 미분계수

1. $$f(x) = \sqrt{x}$$, $$a = 4$$에서 3.D 의 $$\sqrt{x}$$ 공식은 $$f'(4) = \tfrac{1}{4} = 0.25$$를 준다.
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
2. 판정: h를 아무리 줄여도 두 값의 차가 2로 유지되므로 극한이 없다. 3.E 의 결과와 일치한다.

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
