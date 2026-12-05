---
note: "11-25-01"
subject: Math
order: 1
date: 2026-12-02
title: "구분구적법"
tags: [Math, Calculus, Integral, Area, Volume]
prerequisites: [coordinate-plane-and-graph-sketching, epsilon-delta-limit-definition]
related: [definite-integral-definition, derivative-definition, logarithmic-function]
description: "구분구적법은 도형을 n개의 얇은 조각으로 나누어 직사각형이나 원기둥으로 근사하고, 그 합의 n → ∞ 극한으로 넓이와 부피를 구하는 방법이다. y = x² 아래 넓이는 안쪽 합과 바깥쪽 합이 모두 1/3로 수렴하고 두 합의 차는 1/n이다. 같은 계산으로 원뿔의 부피 πr²h/3와 반구의 부피를 얻고, 급수의 극한을 넓이로 해석하는 법을 확인한다."
---

NOTE 11-25-01 · 구분구적법
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 구분구적법(mensuration by parts)으로 곡선 아래 넓이와 입체의 부피를 구하는 절차를 제시한다.
2. 안쪽 근사와 바깥쪽 근사를 함께 계산해, 극한값이 넓이임을 조임 논법으로 보인다.
3. 합의 극한 꼴로 주어진 급수를 넓이로 해석하는 절차를 제시한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
직사각형의 넓이와 원기둥의 부피는 곱셈 한 번으로 구한다. 구분구적법은 곡선으로 둘러싸인 도형을 이 두 도형의 모임으로 바꾸어 계산한다. 조각을 유한 개만 쓰면 근삿값이고, 조각의 수를 한없이 늘린 극한이 정확한 값이다.
</div>

### B. 적용 범위

1. 구간을 n등분하고 각 조각의 높이를 끝점에서 정하는 경우만 다룬다.
2. 합을 닫힌 식으로 계산할 수 있는 다항함수에 적용한다.
3. 등분하지 않은 분할, 임의의 표본점, 적분가능성의 조건은 NOTE 11-25-02 에서 다룬다.

### C. 결과 요약

1. 절차는 분할, 근사 합, 극한의 세 단계다.
2. $$y = x^2$$의 $$0 \le x \le 1$$ 아래 넓이는 $$\tfrac{1}{3}$$이다. 바깥쪽 합과 안쪽 합의 차는 정확히 $$\tfrac{1}{n}$$이다.
3. $$y = x^2$$의 $$0 \le x \le b$$ 아래 넓이는 $$\tfrac{b^3}{3}$$이다.
4. 밑면의 반지름이 r, 높이가 h인 원뿔의 부피는 $$\tfrac{1}{3}\pi r^2 h$$이다. 계산에 나오는 합은 2번과 같다.
5. 반지름이 r인 반구의 부피는 $$\tfrac{2}{3}\pi r^3$$이다.
6. $$\displaystyle\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} f\!\left(\frac{k}{n}\right)$$은 $$y = f(x)$$의 $$0 \le x \le 1$$ 아래 넓이다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표평면에서 함수의 그래프를 그릴 수 있어야 한다(NOTE 12-05-01).
2. 수열의 극한 $$\lim_{n \to \infty} \tfrac{1}{n} = 0$$과 극한의 사칙 성질을 알아야 한다.
3. 합의 기호 $$\sum$$를 쓸 수 있어야 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 유한 합을 항마다 더해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-calc.js`]({{ '/assets/js/notesviz-calc.js' | relative_url }}) | 애니메이션 코드. `rect-sums`, `cone-discs` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 세 단계

1. 분할한다. 구하려는 도형을 한 방향으로 n등분한다. 조각의 폭은 전체 길이를 n으로 나눈 값이다.
2. 근사한다. 각 조각을 넓이나 부피의 공식이 있는 도형으로 바꾼다. 평면에서는 직사각형, 입체에서는 원기둥이나 각기둥을 쓴다.
3. 합한다. n개 조각의 합 $$S_n$$을 n의 식으로 정리한다.
4. 극한을 취한다. $$\lim_{n \to \infty} S_n$$이 구하는 값이다.
5. 근거를 확인한다. 도형 안에 들어가는 조각의 합 $$L_n$$과 도형을 덮는 조각의 합 $$U_n$$을 함께 구한다. 실제 값 S는 모든 n에서 $$L_n \le S \le U_n$$을 만족한다.

### B. 제곱의 합

1. 항등식 $$(k+1)^3 - k^3 = 3k^2 + 3k + 1$$을 $$k = 1, 2, \dots, n$$에 대해 더한다.
2. 좌변은 이웃한 항이 소거되어 $$(n+1)^3 - 1$$이 남는다.

$$
(n+1)^3 - 1 = 3\sum_{k=1}^{n} k^2 + \frac{3n(n+1)}{2} + n
$$

3. $$\sum k^2$$에 대해 푼다.

$$
\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}
$$

4. $$n = 3$$에서 확인한다. 좌변은 $$1 + 4 + 9 = 14$$, 우변은 $$\tfrac{3\cdot 4\cdot 7}{6} = 14$$이다.

### C. y = x² 아래의 넓이

1. 구하려는 도형을 정한다. 곡선 $$y = x^2$$, x축, 직선 $$x = 1$$로 둘러싸인 부분이다. 넓이를 S로 둔다.
2. 구간 $$[0, 1]$$을 n등분한다. 분점은 $$x_k = \tfrac{k}{n}$$이고 폭은 $$\tfrac{1}{n}$$이다.
3. 바깥쪽 합을 만든다. k번째 조각 $$[x_{k-1}, x_k]$$ 위에 오른쪽 끝의 높이 $$\left(\tfrac{k}{n}\right)^2$$인 직사각형을 세운다. $$x^2$$이 증가하므로 이 직사각형은 곡선 위로 나온다.

$$
U_n = \sum_{k=1}^{n} \left(\frac{k}{n}\right)^2 \frac{1}{n} = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6n^2}
$$

4. 안쪽 합을 만든다. 같은 조각 위에 왼쪽 끝의 높이 $$\left(\tfrac{k-1}{n}\right)^2$$인 직사각형을 세운다. 이 직사각형은 곡선 아래에 들어간다.

$$
L_n = \sum_{k=1}^{n} \left(\frac{k-1}{n}\right)^2 \frac{1}{n} = \frac{(n-1)(2n-1)}{6n^2}
$$

5. 두 합의 차를 구한다. 마지막 항 하나만 남는다.

$$
U_n - L_n = \frac{1}{n}\left[\left(\frac{n}{n}\right)^2 - 0^2\right] = \frac{1}{n}
$$

6. 극한을 구한다. 분자와 분모를 $$n^2$$으로 나눈다.

$$
\lim_{n \to \infty} U_n = \lim_{n \to \infty} \frac{\left(1 + \tfrac{1}{n}\right)\left(2 + \tfrac{1}{n}\right)}{6} = \frac{1}{3}, \qquad \lim_{n \to \infty} L_n = \lim_{n \to \infty} \frac{\left(1 - \tfrac{1}{n}\right)\left(2 - \tfrac{1}{n}\right)}{6} = \frac{1}{3}
$$

7. 조임 정리[[2]](#ref-2)를 적용한다. 모든 n에서 $$L_n \le S \le U_n$$이고 두 극한이 같으므로 $$S = \tfrac{1}{3}$$이다.

<figure>
<div class="nv-player" data-nv="rect-sums" aria-label="Animation: the region under y equals x squared from 0 to 1 is covered by n upper rectangles and filled by n lower rectangles for n equal to 1, 2, 4, up to 128; the two sums are marked on a number line where they close in on one third from both sides, the gap being 1 over n"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>y = x² 아래 영역을 n 등분해 세운 바깥쪽 직사각형(오른쪽 끝 높이)과 안쪽 직사각형(왼쪽 끝 높이). n 을 1 에서 128 까지 두 배씩 늘린다. 아래 수직선에 두 합의 위치를 찍었다. 두 점 사이의 간격은 1/n 이고, 넓이 1/3 은 항상 그 사이에 있다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$U_n$$의 극한만 구하고 넓이라고 결론지으면 논증이 빠진다. 바깥쪽 합은 모든 n에서 넓이보다 크다는 사실만 보장한다. 극한이 넓이와 같다는 결론은 안쪽 합이 같은 값으로 수렴한다는 사실에서 나온다.
</div>

### D. 구간의 일반화

1. 구간을 $$[0, b]$$로 바꾼다. 분점은 $$x_k = \tfrac{kb}{n}$$, 폭은 $$\tfrac{b}{n}$$이다.

$$
U_n = \sum_{k=1}^{n} \left(\frac{kb}{n}\right)^2 \frac{b}{n} = b^3\cdot\frac{(n+1)(2n+1)}{6n^2} \ \longrightarrow\ \frac{b^3}{3}
$$

2. 구간 $$[a, b]$$ ($$0 \le a < b$$) 아래의 넓이는 두 넓이의 차다.

$$
\frac{b^3}{3} - \frac{a^3}{3}
$$

3. 같은 절차를 $$y = x$$와 $$y = x^3$$에 적용한다. 자연수 거듭제곱의 합 공식[[1]](#ref-1)을 쓴다.

| 곡선 | $$[0, b]$$의 바깥쪽 합 | 극한 |
|---|---|---|
| $$y = x$$ | $$b^2\cdot\dfrac{n+1}{2n}$$ | $$\dfrac{b^2}{2}$$ |
| $$y = x^2$$ | $$b^3\cdot\dfrac{(n+1)(2n+1)}{6n^2}$$ | $$\dfrac{b^3}{3}$$ |
| $$y = x^3$$ | $$b^4\cdot\dfrac{(n+1)^2}{4n^2}$$ | $$\dfrac{b^4}{4}$$ |

4. 첫 줄을 확인한다. $$y = x$$ 아래의 도형은 밑변과 높이가 b인 직각삼각형이고 넓이는 $$\tfrac{b^2}{2}$$이다.

### E. 원뿔의 부피

1. 밑면의 반지름이 r, 높이가 h인 원뿔을 꼭짓점에서 밑면 방향으로 n등분한다. 조각의 두께는 $$\tfrac{h}{n}$$이다.
2. 꼭짓점에서 거리 $$\tfrac{kh}{n}$$인 단면의 반지름을 닮음비로 구한다. $$\tfrac{kr}{n}$$이다.
3. 바깥쪽 근사를 만든다. k번째 조각을 아랫면의 반지름 $$\tfrac{kr}{n}$$인 원기둥으로 바꾼다.

$$
V_n^{\text{out}} = \sum_{k=1}^{n} \pi\left(\frac{kr}{n}\right)^2 \frac{h}{n} = \pi r^2 h\cdot\frac{(n+1)(2n+1)}{6n^2}
$$

4. 안쪽 근사를 만든다. k번째 조각을 윗면의 반지름 $$\tfrac{(k-1)r}{n}$$인 원기둥으로 바꾼다.

$$
V_n^{\text{in}} = \pi r^2 h\cdot\frac{(n-1)(2n-1)}{6n^2}
$$

5. 극한을 구한다. 두 식의 n에 관한 인수는 3.C 의 $$U_n$$, $$L_n$$과 같다.

$$
V = \lim_{n \to \infty} V_n^{\text{out}} = \lim_{n \to \infty} V_n^{\text{in}} = \frac{1}{3}\pi r^2 h
$$

<figure>
<div class="nv-player" data-nv="cone-discs" aria-label="Animation: side view of a cone cut into n slabs for n equal to 1, 2, 4, up to 64; outer discs stick out of the cone and inner discs fit inside it, and their total volumes approach one third of pi r squared h from above and below"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>원뿔을 옆에서 본 단면. 두께 h/n 인 조각마다 아랫면 반지름의 원기둥(바깥쪽)과 윗면 반지름의 원기둥(안쪽)을 놓는다. 두 부피의 합을 원기둥의 부피 πr²h 를 단위로 적었다. n 이 커지면 두 값이 1/3 로 모인다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
단면의 넓이가 꼭짓점으로부터의 거리의 제곱에 비례하면 같은 합이 나온다. 따라서 밑넓이가 A, 높이가 h인 모든 뿔의 부피는 $$\tfrac{1}{3}Ah$$이다. 원뿔의 부피가 원기둥의 $$\tfrac{1}{3}$$인 이유와 $$y = x^2$$ 아래 넓이가 정사각형의 $$\tfrac{1}{3}$$인 이유는 같은 계산이다.
</div>

### F. 반구의 부피

1. 반지름이 r인 반구를 밑면에 평행하게 n등분한다. 조각의 두께는 $$\tfrac{r}{n}$$이다.
2. 밑면에서 높이 $$\tfrac{kr}{n}$$인 단면의 반지름을 Pythagoras 정리로 구한다. 반지름의 제곱은 $$r^2 - \left(\tfrac{kr}{n}\right)^2$$이다.
3. 각 조각을 아랫면의 반지름을 가진 원기둥으로 바꾼다. $$k = 0, 1, \dots, n-1$$이다.

$$
V_n = \sum_{k=0}^{n-1} \pi\left[r^2 - \left(\frac{kr}{n}\right)^2\right]\frac{r}{n} = \pi r^3\left[1 - \frac{(n-1)(2n-1)}{6n^2}\right]
$$

4. 극한을 구한다.

$$
V = \pi r^3\left(1 - \frac{1}{3}\right) = \frac{2}{3}\pi r^3
$$

5. 구의 부피는 그 두 배인 $$\tfrac{4}{3}\pi r^3$$이다.

### G. 합의 극한을 넓이로 해석하기

1. 3.C 의 계산을 일반 함수로 적는다. $$[0, 1]$$에서 연속인 f에 대해 다음이 성립한다. 우변의 기호는 NOTE 11-25-02 에서 정의한다.

$$
\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx
$$

2. 합에서 세 요소를 식별한다. $$\tfrac{1}{n}$$은 직사각형의 폭, $$\tfrac{k}{n}$$은 k번째 조각의 오른쪽 끝, $$f\!\left(\tfrac{k}{n}\right)$$은 높이다.
3. 구간이 $$[a, b]$$이면 폭은 $$\tfrac{b-a}{n}$$, 오른쪽 끝은 $$a + \tfrac{k(b-a)}{n}$$이다.
4. 다음 극한에 적용한다.

$$
\lim_{n \to \infty} \left(\frac{1}{n+1} + \frac{1}{n+2} + \cdots + \frac{1}{2n}\right)
$$

5. 각 항에서 $$\tfrac{1}{n}$$을 묶어 낸다.

$$
\sum_{k=1}^{n} \frac{1}{n+k} = \frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + \tfrac{k}{n}}
$$

6. $$f(x) = \tfrac{1}{1+x}$$의 $$[0, 1]$$ 위 넓이, 곧 $$y = \tfrac{1}{x}$$의 $$1 \le x \le 2$$ 아래 넓이다. 이 넓이는 $$\ln 2$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
합의 범위가 구간을 정한다. 위 식에서 k가 1부터 2n까지이면 오른쪽 끝이 $$1 + \tfrac{2n}{n} = 3$$까지 가므로 넓이의 구간은 $$[1, 3]$$이고 극한은 $$\ln 3$$이다.
</div>

## 4. 시험 및 검사

### A. 닫힌 식과 직접 합의 비교

1. $$n = 8$$에서 닫힌 식을 계산한다. $$U_8 = \tfrac{9\cdot 17}{6\cdot 64} = \tfrac{153}{384} = 0.398438$$, $$L_8 = \tfrac{7\cdot 15}{384} = \tfrac{105}{384} = 0.273438$$이다.
2. 항을 하나씩 더한 값은 그림의 $$n = 8$$ 장면에 표시된다. 0.398438과 0.273438이다.
3. 판정: 두 방법의 값이 일치하고 차가 $$\tfrac{1}{8} = 0.125$$이므로 합격이다.

### B. 수렴

1. n을 늘리며 두 합을 계산한다.

| n | 10 | 100 | 1000 |
|---|---|---|---|
| $$L_n$$ | 0.285000 | 0.328350 | 0.332834 |
| $$U_n$$ | 0.385000 | 0.338350 | 0.333834 |
| $$U_n - L_n$$ | 0.1 | 0.01 | 0.001 |

2. 판정: 두 합이 $$\tfrac{1}{3} = 0.333333$$을 사이에 두고 $$\tfrac{1}{n}$$의 간격으로 좁혀지므로 3.C 와 일치한다.

### C. 급수의 극한

1. $$n = 64$$에서 $$\sum_{k=1}^{64} \tfrac{1}{64 + k} = 0.689256$$이다.
2. $$\ln 2 = 0.693147$$과의 차는 0.003891이다.
3. 판정: $$f(x) = \tfrac{1}{x}$$은 감소하므로 오른쪽 끝 합은 넓이보다 작다. 차는 좌우 끝 합의 간격 $$\tfrac{1}{n}\left(1 - \tfrac{1}{2}\right) = 0.007813$$보다 작으므로 합격이다.

## 5. 종료

### A. 결과 정리

1. 구분구적법은 도형을 n등분한 조각의 합을 n의 식으로 구하고 $$n \to \infty$$의 극한을 취하는 방법이다.
2. 안쪽 합과 바깥쪽 합이 같은 값으로 수렴한다는 사실이 그 극한을 넓이나 부피로 인정하는 근거다.
3. $$y = x^2$$ 아래 넓이, 뿔의 부피, 반구의 부피는 모두 제곱의 합 $$\sum k^2$$에 귀착된다.

### B. 후속 작업

1. 합을 닫힌 식으로 정리할 수 없는 함수에서는 이 방법으로 값을 구하기 어렵다. 분할과 표본점을 일반화한 정적분의 정의는 NOTE 11-25-02 에서 다룬다.
2. 넓이를 합의 극한 대신 원시함수로 계산하는 방법은 미적분의 기본정리에서 나온다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 자연수 거듭제곱의 합 | $$\sum_{k=1}^{n} k = \tfrac{n(n+1)}{2}$$, $$\sum_{k=1}^{n} k^2 = \tfrac{n(n+1)(2n+1)}{6}$$, $$\sum_{k=1}^{n} k^3 = \tfrac{n^2(n+1)^2}{4}$$. 3.B 에서 둘째 식을 유도한다 |
| <span id="ref-2">[2]</span> | 조임 정리(squeeze theorem) | $$a_n \le c \le b_n$$이고 $$a_n$$, $$b_n$$이 같은 값 L로 수렴하면 $$c = L$$이다 |
| <span id="ref-3">[3]</span> | OpenStax §5.1 | Strang, G. & Herman, E. *Calculus Volume 1*, OpenStax, [§5.1 Approximating Areas](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas). |
| <span id="ref-4">[4]</span> | Stewart | Stewart, J. *Calculus: Early Transcendentals*, 8판, 5.1절 (Areas and Distances). <span class="ref-unverified">(절 번호 미확인)</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-calc.js' | relative_url }}"></script>
