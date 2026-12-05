---
note: "11-25-02"
subject: Math
order: 2
date: 2026-12-02
title: "정적분의 정의"
tags: [Math, Calculus, Integral, Riemann Sum]
prerequisites: [mensuration-by-parts, epsilon-delta-limit-definition]
related: [derivative-definition, logarithmic-function, trigonometric-functions, residue-theorem-real-integral-semicircle]
description: "정적분은 Riemann 합 Σ f(xᵢ*)Δxᵢ가 분할의 가장 넓은 조각을 0으로 보낼 때 갖는 극한이다. 조각의 폭이 같을 필요도, 표본점이 끝점일 필요도 없으며, 어떻게 골라도 같은 값으로 가야 적분가능하다. 이 정의에서 부호 있는 넓이, 정적분의 성질, 적분가능하지 않은 함수의 예를 유도하고, 분할과 표본점을 바꾼 합이 한 값으로 모이는 과정을 애니메이션과 수치로 확인한다."
---

NOTE 11-25-02 · 정적분의 정의
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 정적분(definite integral)을 Riemann 합의 극한으로 정의한다.
2. 구분구적법의 등분할과 끝점 높이를 임의의 분할과 임의의 표본점으로 일반화한다.
3. 이 정의에서 부호 있는 넓이와 정적분의 기본 성질을 유도한다.
4. 적분가능한 조건과 적분가능하지 않은 예를 제시한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
구분구적법(NOTE 11-25-01)은 "n등분하고 오른쪽 끝에서 높이를 잰다"는 한 가지 방식의 합을 계산한다. 이 방식이 넓이를 준다고 믿으려면 다른 방식으로 나누고 다른 점에서 높이를 재도 같은 값이 나와야 한다. Riemann[[6]](#ref-6)의 정의는 이 요구를 정의 자체에 넣은 것이다.
</div>

### B. 적용 범위

1. 닫힌 구간 $$[a, b]$$에서 유계인 실함수에 적용한다.
2. 구간이 무한하거나 함수가 유계가 아닌 이상적분은 다루지 않는다.
3. 미적분의 기본정리는 진술만 적는다(3.H). 증명은 다루지 않는다.

### C. 결과 요약

1. 분할 P는 구간 $$[a, b]$$를 나누는 점의 목록이고, 노름 $$\lVert P\rVert$$는 가장 넓은 조각의 폭이다.
2. Riemann 합은 각 조각에서 고른 표본점의 함숫값에 그 조각의 폭을 곱해 더한 값이다.
3. 정적분은 $$\lVert P\rVert \to 0$$일 때 Riemann 합의 극한이다.

$$
\int_a^b f(x)\,dx = \lim_{\lVert P\rVert \to 0} \sum_{i=1}^{n} f(x_i^*)\,\Delta x_i
$$

4. 이 극한이 분할과 표본점의 선택에 관계없이 존재하면 f는 $$[a, b]$$에서 적분가능하다고 한다.
5. $$[a, b]$$에서 연속인 함수는 적분가능하다.
6. 정적분은 x축 위쪽 넓이에서 아래쪽 넓이를 뺀 값이다.
7. 적분가능한 함수의 정적분은 등분할과 편한 표본점으로 계산해도 된다. 이 계산이 구분구적법이다.

## 2. 준비 정보

### A. 필요한 개념

1. 구분구적법의 세 단계와 안쪽 합·바깥쪽 합을 알아야 한다(NOTE 11-25-01).
2. 극한의 ε-δ 정의에서 양화사의 순서를 알아야 한다(NOTE 11-10-01).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. Riemann 합을 항마다 더해 그린다. 불균등 분할과 표본점은 고정된 씨앗의 의사 난수로 만든다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-calc.js`]({{ '/assets/js/notesviz-calc.js' | relative_url }}) | 애니메이션 코드. `riemann-partition`, `riemann-tags`, `signed-area` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 분할과 표본점

1. 구간 $$[a, b]$$의 분할(partition) P를 정의한다. 다음을 만족하는 점의 목록이다.

$$
a = x_0 < x_1 < x_2 < \cdots < x_n = b
$$

2. i번째 조각은 $$[x_{i-1}, x_i]$$이고 그 폭은 $$\Delta x_i = x_i - x_{i-1}$$이다. 폭이 서로 같을 필요는 없다.
3. 분할의 노름(norm)을 가장 넓은 조각의 폭으로 정의한다.

$$
\lVert P\rVert = \max_{1 \le i \le n} \Delta x_i
$$

4. 각 조각에서 표본점(sample point) $$x_i^*$$를 하나씩 고른다. $$x_{i-1} \le x_i^* \le x_i$$이면 어느 점이든 된다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
조각의 수 n이 아니라 노름을 쓰는 이유가 있다. $$[0, 1]$$을 $$[0, \tfrac{1}{2}]$$ 하나와 나머지 절반의 $$n - 1$$등분으로 나누면 n이 커져도 첫 조각의 폭은 $$\tfrac{1}{2}$$로 남는다. $$n \to \infty$$만으로는 모든 조각이 가늘어진다는 보장이 없다. 등분할에서는 $$\lVert P\rVert = \tfrac{b-a}{n}$$이므로 두 조건이 같다.
</div>

### B. Riemann 합

1. 분할 P와 표본점에 대한 Riemann 합을 정의한다.

$$
S(P, x^*) = \sum_{i=1}^{n} f(x_i^*)\,\Delta x_i
$$

2. 기하학적 의미를 확인한다. $$f(x_i^*) > 0$$이면 각 항은 폭이 $$\Delta x_i$$, 높이가 $$f(x_i^*)$$인 직사각형의 넓이다.
3. 구분구적법의 합이 특수한 경우임을 확인한다. 등분할 $$\Delta x_i = \tfrac{b-a}{n}$$과 오른쪽 끝 $$x_i^* = x_i$$를 고르면 NOTE 11-25-01 의 바깥쪽 합 또는 안쪽 합이 된다.
4. 한 조각 안에서 f의 최댓값을 주는 점만 고른 합을 상합, 최솟값을 주는 점만 고른 합을 하합이라 한다. 같은 분할의 모든 Riemann 합은 하합과 상합 사이에 있다.

### C. 정적분의 정의

1. 수 I가 다음 조건을 만족하면 f는 $$[a, b]$$에서 적분가능(integrable)하다고 하고, I를 f의 a에서 b까지의 정적분이라 한다.

$$
\forall\,\varepsilon > 0\ \ \exists\,\delta > 0:\quad \lVert P\rVert < \delta \ \Longrightarrow\ \left\lvert \sum_{i=1}^{n} f(x_i^*)\,\Delta x_i - I \right\rvert < \varepsilon
$$

2. 조건의 범위를 확인한다. 부등식은 노름이 δ보다 작은 모든 분할과, 그 분할의 모든 표본점 선택에 대해 성립해야 한다.
3. 이 값을 다음과 같이 적는다.

$$
I = \int_a^b f(x)\,dx = \lim_{\lVert P\rVert \to 0} \sum_{i=1}^{n} f(x_i^*)\,\Delta x_i
$$

4. 기호를 식별한다. a와 b는 아래끝과 위끝, $$f(x)$$는 피적분함수, x는 적분변수다.
5. 적분변수는 다른 문자로 바꾸어도 값이 같다. $$\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$$이다.

<figure>
<div class="nv-player" data-nv="riemann-partition" aria-label="Animation: Riemann sums of sine x on the interval from 0 to pi over partitions with unequal subintervals and a randomly placed sample point in each, for n equal to 4, 8, 16, up to 256; the widest subinterval is highlighted and as its width shrinks the sum approaches 2"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = sin x, 구간 [0, π]. 조각의 폭을 서로 다르게 잡고, 각 조각 안의 임의의 점(붉은 점)에서 높이를 잰 Riemann 합. 붉게 칠한 조각이 가장 넓은 조각이고 그 폭이 노름 ‖P‖ 다. 노름이 줄어들면 합이 정적분의 값 2 로 모인다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 정의는 극한의 ε-δ 정의와 같은 구조다. 허용 오차 ε이 먼저 주어지고, 그 ε에 맞는 δ를 제시한다. 다른 점은 변수의 자리에 분할과 표본점이 온다는 것이다. 기호 $$\int$$는 Leibniz가 합(summa)의 머리글자 S를 늘려 만든 것이고, $$f(x)\,dx$$는 합의 한 항 $$f(x_i^*)\,\Delta x_i$$에 대응한다.
</div>

### D. 등분할에 의한 계산

1. f가 적분가능하면 어떤 분할 열과 표본점을 골라도 노름이 0으로 가는 한 같은 값을 얻는다.
2. 따라서 가장 계산하기 쉬운 선택을 쓴다. 등분할과 오른쪽 끝을 고른다.

$$
\Delta x = \frac{b-a}{n}, \qquad x_k = a + k\,\Delta x, \qquad \int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{k=1}^{n} f(x_k)\,\Delta x
$$

3. 이 식이 구분구적법이다. NOTE 11-25-01 의 결과를 정적분 기호로 적는다.

$$
\int_0^1 x^2\,dx = \frac{1}{3}, \qquad \int_0^b x^2\,dx = \frac{b^3}{3}
$$

4. 같은 등분할에서 표본점만 바꾼 세 합을 비교한다. 왼쪽 끝, 가운데, 오른쪽 끝이다.

<figure>
<div class="nv-player" data-nv="riemann-tags" aria-label="Animation: three panels show Riemann sums of 1 over x on the interval from 1 to 2 with left endpoints, midpoints and right endpoints as sample points, for n equal to 1, 2, 4, up to 64; each panel shows its sum and its difference from the natural logarithm of 2, and all three differences shrink to zero"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = 1/x, 구간 [1, 2]. 같은 n 등분에서 표본점을 왼쪽 끝, 가운데, 오른쪽 끝으로 잡은 세 Riemann 합과 ln 2 와의 차. 1/x 이 감소하므로 왼쪽 끝 합은 크고 오른쪽 끝 합은 작다. n 이 커지면 세 합이 같은 값으로 모인다.</figcaption>
</figure>

5. 단조함수에서 좌우 끝 합의 차를 구한다. 이웃한 항이 소거된다.

$$
\left\lvert \sum_{k=1}^{n} f(x_k)\,\Delta x - \sum_{k=1}^{n} f(x_{k-1})\,\Delta x \right\rvert = \lvert f(b) - f(a)\rvert\,\Delta x
$$

6. 이 차는 $$n \to \infty$$에서 0으로 간다. 단조함수에서는 좌우 끝 합이 각각 상합과 하합이므로, 이 계산이 단조함수의 적분가능성의 근거다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
등분할의 오른쪽 끝 합이 수렴한다는 사실만으로는 적분가능성이 증명되지 않는다. 3.E.4 의 함수는 등분할의 끝점 합이 수렴하지만 적분가능하지 않다. 3.D.2 의 식은 적분가능성이 먼저 확인된 함수의 값을 계산하는 공식이다.
</div>

### E. 적분가능성

1. $$[a, b]$$에서 연속인 함수는 적분가능하다 [[1]](#ref-1).
2. 유계이고 불연속점이 유한 개인 함수도 적분가능하다. 계단 함수가 그 예다.
3. $$[a, b]$$에서 유계가 아닌 함수는 적분가능하지 않다. 값이 한없이 커지는 조각에서 표본점을 옮기면 합을 얼마든지 키울 수 있기 때문이다.
4. 유계이지만 적분가능하지 않은 예를 확인한다. $$[0, 1]$$에서 다음 함수를 둔다.

$$
D(x) = \begin{cases} 1 & (x\text{가 유리수}) \\ 0 & (x\text{가 무리수}) \end{cases}
$$

5. 모든 조각은 유리수와 무리수를 함께 포함한다. 표본점을 모두 유리수로 고르면 합은 $$\sum 1\cdot\Delta x_i = 1$$이다.
6. 표본점을 모두 무리수로 고르면 합은 0이다.
7. 노름을 아무리 줄여도 두 합의 차가 1이므로 3.C.1 의 조건을 만족하는 I가 없다. D는 적분가능하지 않다.

### F. 부호 있는 넓이

1. $$f(x_i^*) < 0$$인 조각에서 항 $$f(x_i^*)\,\Delta x_i$$는 음수다. 이 항은 x축 아래 직사각형의 넓이에 음의 부호를 붙인 값이다.
2. 따라서 정적분은 x축 위쪽 넓이 $$A_+$$에서 아래쪽 넓이 $$A_-$$를 뺀 값이다.

$$
\int_a^b f(x)\,dx = A_+ - A_-
$$

3. $$f(x) = x^2 - 1$$, 구간 $$[0, 2]$$에 적용한다. f는 $$0 \le x < 1$$에서 음수, $$1 < x \le 2$$에서 양수다.
4. NOTE 11-25-01 의 결과 $$\int_0^b x^2\,dx = \tfrac{b^3}{3}$$과 3.G 의 성질로 계산한다.

$$
\int_0^1 (x^2 - 1)\,dx = \frac{1}{3} - 1 = -\frac{2}{3}, \qquad \int_1^2 (x^2 - 1)\,dx = \frac{7}{3} - 1 = \frac{4}{3}
$$

5. 전체 구간의 정적분은 $$\tfrac{4}{3} - \tfrac{2}{3} = \tfrac{2}{3}$$이다.

<figure>
<div class="nv-player" data-nv="signed-area" aria-label="Animation: midpoint Riemann sums of x squared minus 1 on the interval from 0 to 2 for n equal to 2, 4, 8, up to 128; rectangles below the x axis are drawn in a second colour and counted as negative, and the total approaches four thirds minus two thirds, equal to two thirds"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = x² − 1, 구간 [0, 2] 의 가운데 점 Riemann 합. x축 아래의 직사각형(붉은색)은 음의 항으로, 위의 직사각형(푸른색)은 양의 항으로 더한다. 양의 항의 합은 4/3 로, 음의 항의 합은 −2/3 로 가고 전체 합은 2/3 로 간다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
정적분을 넓이와 같다고 두는 것은 주요 오개념이다. 곡선과 x축 사이의 넓이는 $$A_+ + A_- = \int_a^b \lvert f(x)\rvert\,dx$$이다. 위 예에서 넓이는 $$\tfrac{4}{3} + \tfrac{2}{3} = 2$$이고 정적분은 $$\tfrac{2}{3}$$이다.
</div>

### G. 기본 성질

1. 끝이 같거나 뒤바뀐 경우를 다음과 같이 약속한다.

$$
\int_a^a f(x)\,dx = 0, \qquad \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx
$$

2. 다음 성질은 Riemann 합에서 같은 등식이나 부등식이 성립하고, 극한이 이를 보존하기 때문에 성립한다. f와 g는 적분가능하고 c는 상수다.

| 성질 | 식 | Riemann 합에서의 근거 |
|---|---|---|
| 상수 | $$\int_a^b c\,dx = c(b - a)$$ | $$\sum c\,\Delta x_i = c\sum \Delta x_i$$ |
| 선형성 | $$\int_a^b (f + cg)\,dx = \int_a^b f\,dx + c\int_a^b g\,dx$$ | 합을 항별로 나눈다 |
| 구간의 가법성 | $$\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$$ | c를 분점으로 포함하는 분할을 쓴다 |
| 대소 비교 | $$f \le g$$이면 $$\int_a^b f\,dx \le \int_a^b g\,dx$$ | 항마다 $$f(x_i^*)\,\Delta x_i \le g(x_i^*)\,\Delta x_i$$ |
| 유계 | $$m \le f \le M$$이면 $$m(b-a) \le \int_a^b f\,dx \le M(b-a)$$ | 대소 비교와 상수의 성질 |

3. 표의 대소 비교는 $$a < b$$일 때 성립한다.

### H. 미분과의 관계

1. 미적분의 기본정리(fundamental theorem of calculus)를 진술한다. f가 $$[a, b]$$에서 연속이고 $$F' = f$$이면 다음이 성립한다.

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$

2. 이 정리는 합의 극한으로 정의한 정적분을 도함수(NOTE 11-15-01)의 역연산으로 계산하게 해 준다.
3. 이 노트의 세 예에 적용한다.

| 정적분 | F | $$F(b) - F(a)$$ |
|---|---|---|
| $$\int_0^\pi \sin x\,dx$$ | $$-\cos x$$ | $$1 - (-1) = 2$$ |
| $$\int_1^2 \dfrac{1}{x}\,dx$$ | $$\ln x$$ | $$\ln 2 - 0 = 0.693147$$ |
| $$\int_0^2 (x^2 - 1)\,dx$$ | $$\tfrac{x^3}{3} - x$$ | $$\tfrac{8}{3} - 2 = \tfrac{2}{3}$$ |

4. 4절의 수치는 이 정리를 쓰지 않고 Riemann 합만으로 계산한 값이다.

## 4. 시험 및 검사

### A. 표본점의 선택

1. $$\int_1^2 \tfrac{1}{x}\,dx$$의 등분할 Riemann 합을 세 가지 표본점으로 계산한다.

| n | 왼쪽 끝 | 가운데 | 오른쪽 끝 | 좌우 차 |
|---|---|---|---|---|
| 4 | 0.759524 | 0.691220 | 0.634524 | 0.125000 |
| 8 | 0.725372 | 0.692661 | 0.662872 | 0.062500 |
| 64 | 0.697069 | 0.693140 | 0.689256 | 0.007813 |

2. 판정: 좌우 차가 3.D.5 의 $$\lvert f(2) - f(1)\rvert\,\Delta x = \tfrac{1}{2n}$$과 일치하고, 세 합 모두 $$\ln 2 = 0.693147$$로 가므로 합격이다.

### B. 불균등 분할

1. $$\int_0^\pi \sin x\,dx$$를 그림의 불균등 분할과 임의 표본점으로 계산한다.

| n | 4 | 16 | 64 | 256 |
|---|---|---|---|---|
| $$\lVert P\rVert$$ | 0.9924 | 0.3159 | 0.0810 | 0.0216 |
| Riemann 합 | 2.058734 | 1.972946 | 1.992225 | 1.999316 |

2. $$\lvert \sin u - \sin v\rvert \le \lvert u - v\rvert$$이므로 한 조각 안에서 함숫값의 차는 $$\lVert P\rVert$$ 이하다. 따라서 어떤 Riemann 합이든 정적분과의 차가 $$\pi\,\lVert P\rVert$$ 이하다.
3. 판정: 네 경우 모두 2와의 차가 이 상한보다 작고, 노름이 줄어들수록 차가 줄어드는 경향이므로 3.C 와 일치한다.

### C. 부호 있는 넓이

1. $$\int_0^2 (x^2 - 1)\,dx$$의 가운데 점 합을 계산한다. $$n = 4$$에서 0.625000, $$n = 8$$에서 0.656250, $$n = 128$$에서 0.666626이다.
2. 판정: $$\tfrac{2}{3} = 0.666667$$로 수렴하므로 3.F.5 와 일치한다.

### D. 적분가능하지 않은 함수

1. 3.E.4 의 함수 D를 $$[0, 1]$$의 n등분에서 계산한다. 끝점 $$\tfrac{k}{n}$$은 모두 유리수이므로 오른쪽 끝 합은 모든 n에서 1이다.
2. 같은 분할에서 표본점을 각 조각 안의 무리수로 바꾸면 합은 모든 n에서 0이다.
3. 판정: 같은 분할에서 표본점에 따라 1과 0이 나오므로 D는 적분가능하지 않다. 3.D 의 경고와 일치한다.

## 5. 종료

### A. 결과 정리

1. 정적분은 Riemann 합의 극한이고, 극한을 취하는 변수는 분할의 노름이다.
2. 적분가능하다는 것은 분할과 표본점을 어떻게 골라도 같은 극한을 얻는다는 뜻이다.
3. 연속함수는 적분가능하므로 등분할과 끝점으로 계산해도 된다. 구분구적법은 이 경우의 계산법이다.
4. 정적분은 부호 있는 넓이이며, 넓이 자체는 절댓값의 정적분이다.

### B. 후속 작업

1. 미적분의 기본정리의 증명과 부정적분은 이 노트에서 다루지 않았다.
2. 복소평면의 경로 위에서 정의한 적분의 계산 예는 NOTE 11-30-01 에 있다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 연속함수의 적분가능성 | $$[a, b]$$에서 연속인 함수는 $$[a, b]$$에서 적분가능하다. 유계이고 불연속점이 유한 개인 함수도 적분가능하다. 이 노트에서는 증명 없이 쓴다 |
| <span id="ref-2">[2]</span> | OpenStax §5.1 | Strang, G. & Herman, E. *Calculus Volume 1*, OpenStax, [§5.1 Approximating Areas](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas). |
| <span id="ref-3">[3]</span> | OpenStax §5.2 | 같은 책, [§5.2 The Definite Integral](https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral). |
| <span id="ref-4">[4]</span> | OpenStax §5.3 | 같은 책, [§5.3 The Fundamental Theorem of Calculus](https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus). |
| <span id="ref-5">[5]</span> | Stewart | Stewart, J. *Calculus: Early Transcendentals*, 8판, 5.2절 (The Definite Integral). <span class="ref-unverified">(절 번호 미확인)</span> |
| <span id="ref-6">[6]</span> | Riemann | Riemann, B. Über die Darstellbarkeit einer Function durch eine trigonometrische Reihe. 1854년 교수 자격 논문, 1868년 출판. 이 노트의 정의가 처음 제시된 문헌이다. <span class="ref-unverified">(서지 사항 미확인)</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-calc.js' | relative_url }}"></script>
