---
note: "12-30-02"
subject: Math
order: 33
date: 2026-12-02
title: "로그함수"
tags: [Math, Functions, Logarithm, Inverse, Graphs, JavaScript]
description: "로그함수 y = logₐ x는 지수함수 y = aˣ의 역함수이고, 그래프는 y = x에 대해 대칭이다. 정의역과 치역, 점근선, 지나는 점이 모두 지수함수와 자리를 바꾼다. 지수법칙을 뒤집어 로그 법칙과 밑 변환 공식을 유도하고, 곱셈이 로그 눈금 위에서 길이의 덧셈이 되는 원리와 지수함수가 로그 축에서 직선이 되는 이유를 애니메이션과 수치로 확인한다."
prerequisites: [exponential-function, function-transformations-and-inverses, coordinate-plane-and-graph-sketching]
related: [why-lhopital-rule-works, trigonometric-functions]
---

NOTE 12-30-02 · 로그함수
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 로그함수 $$y = \log_a x$$를 지수함수 $$y = a^x$$의 역함수로 정의한다.
2. 그래프의 성질을 $$y = x$$에 대한 대칭으로 지수함수에서 옮겨 온다.
3. 지수법칙에서 로그 법칙과 밑 변환 공식을 유도한다.
4. 로그 눈금의 원리를 설명한다.

### B. 적용 범위

1. 밑이 $$a > 0$$, $$a \neq 1$$인 실함수 $$y = \log_a x$$와 그 변환 $$y = c\log_a(x - p) + q$$에 적용한다.
2. 지수함수의 성질은 NOTE 12-30-01에서, 역함수와 $$y = x$$ 대칭의 일반 이론은 NOTE 12-10-01에서 가져온다.
3. 진수가 0 이하인 경우와 복소수 로그는 다루지 않는다.

### C. 결과 요약

1. $$y = \log_a x$$는 $$a^y = x$$와 같은 뜻이다. $$\log_a x$$는 a를 몇 제곱해야 x가 되는지에 대한 답이다.
2. 정의역은 $$(0, \infty)$$, 치역은 실수 전체다. 그래프는 $$(1, 0)$$과 $$(a, 1)$$을 지나고 $$x = 0$$을 점근선으로 가진다.
3. $$a > 1$$이면 증가하고 $$0 < a < 1$$이면 감소한다.
4. 로그는 곱을 합으로, 몫을 차로, 거듭제곱을 곱으로 바꾼다.
5. $$\log_a x = \ln x / \ln a$$이므로 모든 로그함수의 그래프는 $$y = \ln x$$를 세로로 늘이거나 줄인 것이다.
6. $$\log_a(kx) = \log_a k + \log_a x$$이므로 가로 신축은 세로 평행이동과 같다.
7. 지수함수 $$y = c\,a^x$$은 세로축을 로그 눈금으로 바꾸면 기울기가 $$\log a$$인 직선이 된다.
8. $$\ln x$$는 한없이 커지지만 어떤 양의 거듭제곱 $$x^p$$보다도 느리게 커진다.

## 2. 준비 정보

### A. 필요한 개념

1. 지수법칙과 지수함수의 그래프를 알아야 한다(NOTE 12-30-01).
2. 일대일 함수, 역함수, $$y = x$$에 대한 대칭을 알아야 한다(NOTE 12-10-01).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |
| Node.js | 4절 표의 수치 계산. 배정밀도 부동소수점을 쓴다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-explog.js`]({{ '/assets/js/notesviz-explog.js' | relative_url }}) | 애니메이션 코드. `log-base-sweep`, `log-product-sum`, `log-semilog` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 정의

1. 지수함수 $$f(x) = a^x$$이 일대일임을 확인한다. 증가하거나 감소하는 함수이기 때문이다(NOTE 12-30-01의 3.C).
2. 일대일 함수는 역함수를 가진다(NOTE 12-10-01의 3.F).
3. $$f$$의 치역이 $$(0, \infty)$$이므로 역함수의 정의역은 $$(0, \infty)$$이다.
4. 이 역함수를 밑이 a인 로그함수(logarithmic function)라 하고 $$\log_a$$로 쓴다.

$$
y = \log_a x \iff a^y = x \qquad (x > 0,\ a > 0,\ a \neq 1)
$$

5. x를 진수라 한다. $$\log_a x$$는 a를 몇 제곱해야 x가 되는지에 대한 답이다.
6. 정의로 값을 구한다.

| 로그 | 값 | 근거 |
|---|---|---|
| $$\log_2 8$$ | 3 | $$2^3 = 8$$ |
| $$\log_2 \tfrac{1}{4}$$ | −2 | $$2^{-2} = \tfrac{1}{4}$$ |
| $$\log_{10} 0.001$$ | −3 | $$10^{-3} = 0.001$$ |
| $$\log_9 3$$ | 1/2 | $$9^{1/2} = 3$$ |
| $$\log_a 1$$ | 0 | $$a^0 = 1$$ |
| $$\log_a a$$ | 1 | $$a^1 = a$$ |

7. 자주 쓰는 밑의 표기를 정한다. 밑이 $$e$$인 로그는 $$\ln x$$로, 밑이 10인 로그는 $$\log x$$로 쓴다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
실수 범위에서 0과 음수의 로그는 없다. $$a^y$$이 항상 양수이므로 $$a^y = 0$$이나 $$a^y = -4$$를 만족하는 y가 없기 때문이다. 로그가 들어간 식에서는 진수가 양수인 범위를 먼저 정한다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
밑을 생략한 $$\log x$$의 뜻은 분야마다 다르다. 이 노트는 밑이 10인 로그로 쓰지만, 해석학 교재와 여러 프로그래밍 언어에서는 $$\ln x$$를 뜻한다.
</div>

### B. 그래프

1. NOTE 12-10-01의 3.H 를 적용한다. 역함수의 그래프는 원래 그래프를 $$y = x$$에 대해 대칭이동한 것이다.
2. 점을 옮긴다. $$y = a^x$$ 위의 $$(t, a^t)$$은 $$y = \log_a x$$ 위의 $$(a^t, t)$$로 간다.
3. 기준점을 옮긴다. $$(0, 1)$$은 $$(1, 0)$$으로, $$(1, a)$$는 $$(a, 1)$$로, $$(-1, 1/a)$$는 $$(1/a, -1)$$로 간다.
4. 정의역과 치역을 맞바꾼다. 정의역은 $$(0, \infty)$$, 치역은 실수 전체다.
5. 점근선을 옮긴다. 수평 점근선 $$y = 0$$은 수직 점근선 $$x = 0$$이 된다.
6. 증감을 옮긴다. $$y = x$$에 대한 대칭은 증가함수를 증가함수로, 감소함수를 감소함수로 보낸다.

| 성질 | $$y = a^x$$ | $$y = \log_a x$$ |
|---|---|---|
| 정의역 | 실수 전체 | $$(0, \infty)$$ |
| 치역 | $$(0, \infty)$$ | 실수 전체 |
| 지나는 점 | $$(0, 1)$$, $$(1, a)$$ | $$(1, 0)$$, $$(a, 1)$$ |
| 점근선 | $$y = 0$$ | $$x = 0$$ |
| 증감 | $$a > 1$$이면 증가, $$0 < a < 1$$이면 감소 | 같다 |

7. $$a > 1$$일 때 양 끝에서의 극한을 적는다.

$$
\lim_{x \to 0^+}\log_a x = -\infty, \qquad \lim_{x \to \infty}\log_a x = \infty \qquad (a > 1)
$$

<figure>
<div class="nv-player" data-nv="log-base-sweep" aria-label="Animation: the graph of y equals a to the x and its mirror image in the line y equals x, y equals log base a of x, as the base a changes from 2 to 4, down through 1 to one quarter, and back to one half; the points (0, 1) and (1, a) are joined to their images (1, 0) and (a, 1), and a table lists x equal to powers of a with their logarithms -2 to 2"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = aˣ(검은 선)과 y = logₐ x(색 선)를 밑 a를 바꿔 가며 그린 것이다. 두 곡선은 점선 y = x에 대해 항상 대칭이고, (0, 1)과 (1, 0), (1, a)와 (a, 1)이 짝을 이룬다. a가 1을 지나는 순간에는 y = 1ˣ이 일대일이 아니어서 로그 곡선이 없다. 0 &lt; a &lt; 1에서는 두 곡선이 모두 감소한다. 아래 표는 x = a⁻², a⁻¹, 1, a, a²에서 로그값이 −2, −1, 0, 1, 2임을 보인다.</figcaption>
</figure>

### C. 상쇄 관계

1. 역함수의 합성을 쓴다(NOTE 12-10-01의 4.A).

$$
a^{\log_a x} = x \quad (x > 0), \qquad \log_a\left(a^x\right) = x \quad (\text{모든 실수 } x)
$$

2. 두 식의 정의역이 다름을 확인한다. 앞의 식은 진수가 양수일 때만 뜻이 있다.
3. 예를 계산한다. $$2^{\log_2 7} = 7$$, $$\log_3 3^{-5} = -5$$, $$e^{\ln 4} = 4$$이다.

### D. 로그 법칙

1. $$u = \log_a x$$, $$v = \log_a y$$로 둔다. 정의에 따라 $$x = a^u$$, $$y = a^v$$이다.
2. 곱의 법칙을 유도한다. $$xy = a^u a^v = a^{u+v}$$이므로 $$\log_a(xy) = u + v$$이다.

$$
\log_a(xy) = \log_a x + \log_a y
$$

3. 몫의 법칙을 유도한다. $$x/y = a^{u-v}$$이다.

$$
\log_a\frac{x}{y} = \log_a x - \log_a y
$$

4. 거듭제곱의 법칙을 유도한다. $$x^r = (a^u)^r = a^{ru}$$이다.

$$
\log_a\left(x^r\right) = r\log_a x
$$

5. 세 법칙이 지수법칙을 뒤집은 것임을 확인한다.

| 지수법칙 | 로그 법칙 | 로그가 하는 일 |
|---|---|---|
| $$a^u a^v = a^{u+v}$$ | $$\log_a(xy) = \log_a x + \log_a y$$ | 곱을 합으로 |
| $$a^u / a^v = a^{u-v}$$ | $$\log_a(x/y) = \log_a x - \log_a y$$ | 몫을 차로 |
| $$(a^u)^r = a^{ru}$$ | $$\log_a(x^r) = r\log_a x$$ | 거듭제곱을 곱으로 |

6. 식을 펼치는 데 적용한다.

$$
\log_2\frac{8x^3}{\sqrt{y}} = \log_2 8 + 3\log_2 x - \tfrac{1}{2}\log_2 y = 3 + 3\log_2 x - \tfrac{1}{2}\log_2 y
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
합의 로그에는 법칙이 없다. $$\log_a(x + y)$$는 $$\log_a x + \log_a y$$가 아니다. $$\log_2(4 + 4) = 3$$이지만 $$\log_2 4 + \log_2 4 = 4$$이다. 마찬가지로 $$(\log_a x)^2$$과 $$\log_a(x^2)$$은 다르다.
</div>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
법칙을 적용하면 정의역이 바뀔 수 있다. $$\log_a(x^2)$$은 $$x \neq 0$$에서 정의되지만 $$2\log_a x$$는 $$x > 0$$에서만 정의된다. 모든 $$x \neq 0$$에서 성립하는 식은 $$\log_a(x^2) = 2\log_a \lvert x \rvert$$이다.
</div>

<figure>
<div class="nv-player" data-nv="log-product-sum" aria-label="Animation: two logarithmic scales, the upper one sliding so that its 1 sits above u on the lower scale; above v on the slide the lower scale reads the product u times v, for u equal to 2 with v from 1 to 5 and then u from 2 to 4; bars show log u plus log v equal to log of u v, and a plot of log base 10 of x marks u, v and u v"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>로그 눈금을 새긴 자 두 개다. 눈금의 수 x는 왼쪽 끝 1에서 log x에 비례하는 거리에 있다. 위 자의 1을 아래 자의 u에 맞추면, 위 자의 v 아래에 놓인 아래 자의 눈금이 곱 uv다. 길이 log u와 log v를 이어 붙인 길이가 log(uv)이기 때문이다. u = 2, v = 3이면 0.3010 + 0.4771 = 0.7782 = log 6이다. 아래 그래프는 y = log₁₀ x 위에 u, v, uv를 표시한 것이다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
곱셈을 덧셈으로 바꾸는 이 성질이 로그가 만들어진 목적이다. Napier[[3]](#ref-3)가 1614년에 로그를 발표했고 Briggs[[4]](#ref-4)가 1624년에 밑이 10인 로그의 표를 냈다. Napier의 로그에는 오늘날과 같은 밑의 개념이 없었고, 로그를 지수로 다루는 서술은 Euler[[5]](#ref-5)에 이르러 자리 잡았다. <span class="ref-unverified">(이 문장의 근거 문헌 미확인)</span>
</div>

### E. 밑 변환

1. $$y = \log_a x$$에서 $$a^y = x$$로 쓴다.
2. 양변에 밑이 b인 로그를 취하고 거듭제곱의 법칙을 쓴다. $$y\log_b a = \log_b x$$이다.

$$
\log_a x = \frac{\log_b x}{\log_b a}
$$

3. 계산에 적용한다. $$\log_2 10 = \dfrac{\ln 10}{\ln 2} = \dfrac{2.302585}{0.693147} = 3.321928$$이다.
4. $$b = e$$로 두고 그래프의 관계를 정한다.

$$
\log_a x = \frac{1}{\ln a}\cdot \ln x
$$

5. 따라서 모든 로그함수의 그래프는 $$y = \ln x$$를 세로로 $$1/\ln a$$배 한 것이다.
6. $$0 < a < 1$$인 경우를 확인한다. $$\ln a < 0$$이므로 x축 대칭이 포함된다. 특히 $$\log_{1/a} x = -\log_a x$$이다.
7. $$x = b$$를 넣어 역수 관계를 얻는다. $$\log_a b \cdot \log_b a = 1$$이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 결과는 NOTE 12-30-01의 3.E 와 짝을 이룬다. 지수함수에서 밑을 바꾸는 것은 가로 신축 $$a^x = e^{x\ln a}$$이고, $$y = x$$에 대해 대칭이동하면 가로 신축이 세로 신축이 된다.
</div>

### F. 변환

1. 일반형을 쓴다.

$$
y = c\log_a(x - p) + q
$$

2. NOTE 12-10-01의 규칙으로 변환을 정한다. 오른쪽으로 p만큼 옮기고, 세로로 c배 하고, 위로 q만큼 옮긴다.
3. 점근선과 정의역을 정한다. 수직 점근선은 $$x = p$$, 정의역은 $$(p, \infty)$$이다. 치역은 실수 전체로 변하지 않는다.
4. $$y = \log_2(x + 3) - 1$$에 적용한다.
   1. 점근선은 $$x = -3$$, 정의역은 $$(-3, \infty)$$이다.
   2. 기준점 $$(1, 0)$$은 $$(-2, -1)$$로, $$(2, 1)$$은 $$(-1, 0)$$으로 간다.
   3. x절편은 $$\log_2(x+3) = 1$$의 해 $$x = -1$$이다.
   4. y절편은 $$\log_2 3 - 1 = 0.585$$이다.
5. 로그함수에서만 성립하는 동치 관계를 확인한다. 가로 신축은 세로 평행이동과 같다.

$$
\log_a(kx) = \log_a k + \log_a x \qquad (k > 0)
$$

6. 예를 확인한다. $$y = \log_2(4x)$$는 $$y = \log_2 x$$를 가로로 1/4배 한 것이고, 동시에 위로 2만큼 옮긴 것이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
지수함수에서는 가로 평행이동이 세로 신축과 같았다(NOTE 12-30-01의 3.E). $$y = x$$에 대해 대칭이동하면 가로와 세로가 바뀌므로, 로그함수에서는 세로 평행이동이 가로 신축과 같다.
</div>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$y = \log_a(-x)$$는 정의되지 않는 함수가 아니다. $$x < 0$$에서 정의되며 $$y = \log_a x$$를 y축에 대해 대칭이동한 것이다. 진수 $$-x$$가 양수이면 된다.
</div>

### G. 방정식과 부등식

1. 지수방정식을 로그로 푼다. $$3^x = 20$$의 양변에 $$\ln$$을 취하면 $$x\ln 3 = \ln 20$$이다.

$$
x = \frac{\ln 20}{\ln 3} = 2.72683
$$

2. 로그방정식을 푼다. 먼저 진수가 양수인 범위를 정한다. $$\log_2 x + \log_2(x - 2) = 3$$에서는 $$x > 2$$이다.
3. 곱의 법칙으로 묶는다. $$\log_2\bigl(x(x-2)\bigr) = 3$$이므로 $$x(x - 2) = 2^3 = 8$$이다.
4. $$x^2 - 2x - 8 = 0$$에서 $$x = 4$$ 또는 $$x = -2$$를 얻는다.
5. 2단계의 범위와 대조한다. $$x = -2$$는 버리고 $$x = 4$$만 남긴다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
3단계에서 로그를 묶으면 정의역이 넓어진다. $$x(x-2) > 0$$은 $$x < 0$$에서도 성립하기 때문이다. 그래서 원래 방정식의 해가 아닌 $$x = -2$$가 섞여 들어온다. 범위는 반드시 변형하기 전의 식에서 정한다.
</div>

6. 로그부등식을 푼다. $$\log_{1/2}(x - 1) > -2$$에서 진수 조건은 $$x > 1$$이다.
7. 밑이 1보다 작아 감소함수이므로 부등호의 방향을 바꾼다. $$x - 1 < (1/2)^{-2} = 4$$이다.
8. 진수 조건과 합친다. 해는 $$1 < x < 5$$이다.

### H. 로그 눈금

1. 지수함수 $$y = c\,a^x$$ $$(c > 0)$$의 양변에 밑이 10인 로그를 취한다.

$$
\log y = \log c + x\log a
$$

2. 세로축에 y 대신 $$\log y$$를 잡으면 이 식은 x에 대한 일차식이다. 기울기는 $$\log a$$, 절편은 $$\log c$$다.
3. 따라서 지수함수의 그래프는 세로축이 로그 눈금인 좌표평면에서 직선이 된다.
4. 로그 눈금의 성질을 확인한다. 같은 간격은 같은 차가 아니라 같은 비를 뜻한다. 1에서 10까지와 10에서 100까지의 거리가 같다.
5. 거듭제곱 함수 $$y = c\,x^n$$에 같은 방법을 적용한다.

$$
\log y = \log c + n\log x
$$

6. 이 식은 $$\log x$$에 대한 일차식이다. 거듭제곱 함수는 두 축이 모두 로그 눈금일 때 기울기가 n인 직선이 된다.

| 함수 | 직선이 되는 좌표 | 기울기 |
|---|---|---|
| $$y = c\,a^x$$ | 세로축만 로그 눈금 | $$\log a$$ |
| $$y = c\,x^n$$ | 두 축 모두 로그 눈금 | $$n$$ |

<figure>
<div class="nv-player" data-nv="log-semilog" aria-label="Animation: y equals 2 to the x and y equals x cubed for x from 0 to 10, on a linear vertical axis above and on a logarithmic vertical axis below; on the logarithmic axis 2 to the x is a straight line rising by the same step for each unit of x, and x cubed is a bending curve"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = 2ˣ과 y = x³을 x = 0에서 10까지 그린 것이다. 위는 세로축이 보통 눈금이고 아래는 로그 눈금이다. 보통 눈금에서는 2ˣ이 x &lt; 4에서 x축에 붙어 구별되지 않는다. 로그 눈금에서는 2ˣ이 직선이고, x가 1 늘 때마다 같은 높이 log₁₀ 2 = 0.3010만큼 올라간다. x³은 로그 눈금에서도 휘어진다. 두 곡선은 x = 1.37과 x = 9.94에서 만난다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
측정값이 여러 자릿수에 걸쳐 있을 때 로그 눈금을 쓴다. 측정값을 세로축 로그 눈금에 그려 직선이 나오면 그 관계는 지수함수이고, 직선의 기울기에서 밑을 구한다.
</div>

### I. 증가 속도

1. $$\ln x$$가 한없이 커짐을 확인한다. 임의의 M에 대해 $$x > e^M$$이면 $$\ln x > M$$이다.
2. 커지는 속도를 수치로 확인한다. $$\ln 10^6 = 13.82$$이고 $$\ln 10^{12} = 27.63$$이다. x가 백만 배가 되어도 값은 13.82만 는다.
3. 거듭제곱 함수와 비교한다. $$p > 0$$일 때 $$x = e^t$$로 치환한다.

$$
\frac{\ln x}{x^p} = \frac{t}{e^{pt}} = \frac{t}{(e^p)^t}
$$

4. $$e^p > 1$$이므로 NOTE 12-30-01의 3.I 에 따라 이 비는 $$t \to \infty$$에서 0으로 간다.

$$
\lim_{x \to \infty}\frac{\ln x}{x^p} = 0 \qquad (p > 0)
$$

5. 증가 속도의 순서를 적는다. x가 충분히 크면 로그함수, 거듭제곱 함수, 지수함수 순으로 커진다.

$$
\ln x \;\ll\; x^p \;\ll\; a^x \qquad (p > 0,\ a > 1,\ x \to \infty)
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
지수함수가 가장 빠르게 커지는 함수이므로, 그 역함수인 로그함수는 가장 느리게 커진다. $$y = x$$에 대해 대칭이동하면 가파른 곡선이 완만한 곡선이 된다.
</div>

## 4. 시험 및 검사

### A. 로그 법칙의 수치 확인

1. 밑이 10인 로그로 세 법칙의 양변을 계산한다.

| 법칙 | 왼쪽 | 오른쪽 |
|---|---|---|
| 곱 | $$\log 6 = 0.778151$$ | $$\log 2 + \log 3 = 0.301030 + 0.477121 = 0.778151$$ |
| 몫 | $$\log 1.5 = 0.176091$$ | $$\log 3 - \log 2 = 0.477121 - 0.301030 = 0.176091$$ |
| 거듭제곱 | $$\log 2^{10} = \log 1024 = 3.010300$$ | $$10\log 2 = 3.010300$$ |

2. 판정: 양변이 여섯 자리까지 일치하므로 합격이다.

### B. 밑 변환의 검산

1. 3.E 의 값 $$\log_2 10 = 3.321928$$을 지수에 넣는다. $$2^{3.321928} = 10.0000$$이다.
2. 역수 관계를 확인한다. $$\log_{10} 2 = 0.301030$$이고 $$3.321928 \times 0.301030 = 1.000000$$이다.
3. 판정: 두 값이 식을 만족하므로 합격이다.

### C. 방정식의 검산

1. 3.G 의 $$x = 2.72683$$을 넣는다. $$3^{2.72683} = 20.000$$이다.
2. 3.G 의 $$x = 4$$를 넣는다. $$\log_2 4 + \log_2 2 = 2 + 1 = 3$$이다.
3. 버린 근 $$x = -2$$를 넣는다. $$\log_2(-2)$$가 정의되지 않으므로 해가 아니다.
4. 3.G 의 부등식에서 경계 안팎의 값을 넣는다. $$x = 3$$이면 $$\log_{1/2} 2 = -1 > -2$$로 성립하고, $$x = 9$$이면 $$\log_{1/2} 8 = -3$$으로 성립하지 않는다.
5. 판정: 해와 버린 근이 모두 원래 식과 맞으므로 합격이다.

### D. 로그 눈금에서의 기울기

1. $$y = 2^x$$의 $$\log y$$를 x = 0, 2, 4, 6, 8, 10에서 계산한다.

| x | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| $$2^x$$ | 1 | 4 | 16 | 64 | 256 | 1024 |
| $$\log 2^x$$ | 0 | 0.6021 | 1.2041 | 1.8062 | 2.4082 | 3.0103 |

2. 이웃한 값의 차가 모두 0.6021임을 확인한다. x가 2 늘 때의 차이므로 기울기는 0.3010이다.
3. 판정: 기울기가 $$\log 2 = 0.3010$$과 일치하므로 합격이다.

## 5. 종료

### A. 결과 정리

1. 로그함수의 모든 성질은 지수함수의 성질을 $$y = x$$에 대해 대칭이동한 것이다.
2. 지수법칙은 로그 법칙이 되고, 지수함수의 가로 방향 성질은 로그함수의 세로 방향 성질이 된다.
3. 로그는 곱을 합으로 바꾸므로, 비율로 변하는 양을 일정한 간격으로 나타낸다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 4.3절 (Logarithmic Functions), 4.4절 (Laws of Logarithms), 4.5절 (Exponential and Logarithmic Equations), 4.7절 (Logarithmic Scales). |
| <span id="ref-2">[2]</span> | Rudin | Rudin, W. *Principles of Mathematical Analysis*, 3판, 8장. 지수함수의 역함수로 정의한 로그와 그 성질. <span class="ref-unverified">(절 제목 미확인)</span> |
| <span id="ref-3">[3]</span> | Napier | Napier, J. *Mirifici Logarithmorum Canonis Descriptio*, 1614. 로그를 처음 발표한 저작. |
| <span id="ref-4">[4]</span> | Briggs | Briggs, H. *Arithmetica Logarithmica*, 1624. 밑이 10인 로그의 표. |
| <span id="ref-5">[5]</span> | Euler | Euler, L. *Introductio in analysin infinitorum*, 1권, 1748. 로그를 지수로 다룬 서술. <span class="ref-unverified">(장 번호 미확인)</span> |
| <span id="ref-6">[6]</span> | MacTutor | O'Connor, J. J. & Robertson, E. F. "The number e", MacTutor History of Mathematics, University of St Andrews. <https://mathshistory.st-andrews.ac.uk/HistTopics/e/> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-explog.js' | relative_url }}"></script>
