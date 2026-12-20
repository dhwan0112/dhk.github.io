---
note: "12-40-04"
subject: Math
order: 67
date: 2026-12-20
title: "삼각함수의 곱과 합 공식"
tags: [Math, Functions, Trigonometry, Identities, Product to Sum, Sum to Product, Beats, Lean]
prerequisites: [trigonometric-addition-formulas]
related: [basic-trigonometric-identities, trigonometric-functions, doppler-effect, bragg-law]
description: "합의 식과 차의 식을 더하거나 빼면 한 항이 지워지고 곱 하나만 남는다. 이렇게 얻은 곱을 합으로 바꾸는 공식 4개에 u = (θ + φ)/2, v = (θ − φ)/2 를 넣으면 합을 곱으로 바꾸는 공식 4개가 된다. 두 단위벡터가 만드는 마름모의 대각선과, 진동수가 가까운 두 파동의 합이 만드는 맥놀이를 애니메이션으로 확인한다."
---

NOTE 12-40-04 · 삼각함수의 곱과 합 공식
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 곱을 합으로 바꾸는 공식(product-to-sum) 4개와 합을 곱으로 바꾸는 공식(sum-to-product) 4개를 증명한다.
2. 8개 모두 NOTE 12-40-03 의 합·차 항등식에서 유도한다.
3. 합을 곱으로 바꾸는 공식을 마름모의 대각선으로 다시 확인한다.
4. 공식의 목록은 DLMF [[2]](#ref-2)와 OpenStax [[3]](#ref-3)의 것과 대조했다.

### B. 적용 범위

1. 실수 각 θ, φ에 적용한다. 각의 단위는 rad이다.
2. 8개 식에는 분모에 삼각함수가 없으므로 모든 각에서 조건 없이 성립한다.

### C. 결과 요약

| 곱을 합으로 | 합을 곱으로 |
|---|---|
| $$\sin\theta\,\sin\phi = \dfrac{\cos(\theta - \phi) - \cos(\theta + \phi)}{2}$$ | $$\sin\theta + \sin\phi = 2\sin\dfrac{\theta + \phi}{2}\,\cos\dfrac{\theta - \phi}{2}$$ |
| $$\cos\theta\,\cos\phi = \dfrac{\cos(\theta - \phi) + \cos(\theta + \phi)}{2}$$ | $$\sin\theta - \sin\phi = 2\cos\dfrac{\theta + \phi}{2}\,\sin\dfrac{\theta - \phi}{2}$$ |
| $$\sin\theta\,\cos\phi = \dfrac{\sin(\theta + \phi) + \sin(\theta - \phi)}{2}$$ | $$\cos\theta + \cos\phi = 2\cos\dfrac{\theta + \phi}{2}\,\cos\dfrac{\theta - \phi}{2}$$ |
| $$\cos\theta\,\sin\phi = \dfrac{\sin(\theta + \phi) - \sin(\theta - \phi)}{2}$$ | $$\cos\theta - \cos\phi = -2\sin\dfrac{\theta + \phi}{2}\,\sin\dfrac{\theta - \phi}{2}$$ |

오른쪽 열에 나오는 두 각은 θ와 φ의 평균 $$\tfrac{\theta + \phi}{2}$$와 반차(half-difference) $$\tfrac{\theta - \phi}{2}$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 합·차 항등식 $$\sin(\theta \pm \phi)$$, $$\cos(\theta \pm \phi)$$를 알아야 한다. NOTE 12-40-03 3.A, 3.B 에서 증명한다.
2. 3.C 의 그림에는 벡터의 덧셈(평행사변형 법칙)과 마름모의 성질을 쓴다. 마름모의 대각선은 꼭짓점의 각을 이등분하고, 두 대각선은 서로를 수직이등분한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 벡터의 성분과 파동의 값을 그 자리에서 계산해 그린다 |
| Lean 4 (Mathlib) | 8개 공식을 실수에 대한 정리로 형식 증명했다 (4.C) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-trigid.js`]({{ '/assets/js/notesviz-trigid.js' | relative_url }}) | 애니메이션 코드. `trig-rhombus`, `trig-beats` 장면이 이 노트의 그림이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |
| [`TrigIdentityNotes.lean`]({{ '/assets/lean/TrigIdentityNotes.lean' | relative_url }}) | Lean 4 형식 증명. `12-40-04` 표시가 붙은 절이 이 노트의 공식이다. |

## 3. 절차

### A. 곱을 합으로 바꾸는 공식

1. cos의 차의 식과 합의 식을 나란히 적는다. 두 식은 $$\sin\theta\,\sin\phi$$ 항의 부호만 다르다.

$$
\begin{aligned}
\cos(\theta - \phi) &= \cos\theta\,\cos\phi + \sin\theta\,\sin\phi \qquad (\ast) \\
\cos(\theta + \phi) &= \cos\theta\,\cos\phi - \sin\theta\,\sin\phi \qquad (\ast\ast)
\end{aligned}
$$

2. $$(\ast) - (\ast\ast)$$를 계산한다. $$\cos\theta\,\cos\phi$$ 항이 지워진다.

$$
\cos(\theta - \phi) - \cos(\theta + \phi) = 2\sin\theta\,\sin\phi \quad\Longrightarrow\quad \sin\theta\,\sin\phi = \frac{\cos(\theta - \phi) - \cos(\theta + \phi)}{2}
$$

3. $$(\ast) + (\ast\ast)$$를 계산한다. $$\sin\theta\,\sin\phi$$ 항이 지워진다.

$$
\cos(\theta - \phi) + \cos(\theta + \phi) = 2\cos\theta\,\cos\phi \quad\Longrightarrow\quad \cos\theta\,\cos\phi = \frac{\cos(\theta - \phi) + \cos(\theta + \phi)}{2}
$$

4. sin의 합의 식과 차의 식을 나란히 적는다. 두 식은 $$\cos\theta\,\sin\phi$$ 항의 부호만 다르다.

$$
\begin{aligned}
\sin(\theta + \phi) &= \sin\theta\,\cos\phi + \cos\theta\,\sin\phi \qquad (\dagger) \\
\sin(\theta - \phi) &= \sin\theta\,\cos\phi - \cos\theta\,\sin\phi \qquad (\dagger\dagger)
\end{aligned}
$$

5. $$(\dagger) + (\dagger\dagger)$$를 계산한다. $$\cos\theta\,\sin\phi$$ 항이 지워진다.

$$
\sin(\theta + \phi) + \sin(\theta - \phi) = 2\sin\theta\,\cos\phi \quad\Longrightarrow\quad \sin\theta\,\cos\phi = \frac{\sin(\theta + \phi) + \sin(\theta - \phi)}{2}
$$

6. $$(\dagger) - (\dagger\dagger)$$를 계산한다. $$\sin\theta\,\cos\phi$$ 항이 지워진다.

$$
\sin(\theta + \phi) - \sin(\theta - \phi) = 2\cos\theta\,\sin\phi \quad\Longrightarrow\quad \cos\theta\,\sin\phi = \frac{\sin(\theta + \phi) - \sin(\theta - \phi)}{2}
$$

7. $$\phi = \theta$$를 넣어 점검한다.
   1. 3.A.3 의 식은 $$\cos^2\theta = \dfrac{\cos 0 + \cos 2\theta}{2} = \dfrac{1 + \cos 2\theta}{2}$$가 된다.
   2. 3.A.2 의 식은 $$\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$$가 된다.
   3. 두 식은 NOTE 12-40-03 3.E 의 반각 항등식이다.

### B. 합을 곱으로 바꾸는 공식

1. 이 공식은 3.A 의 식을 거꾸로 적용한 것이다. 새 변수를 다음과 같이 놓는다.

$$
u = \frac{\theta + \phi}{2}, \qquad v = \frac{\theta - \phi}{2}
$$

2. u와 v의 합과 차를 계산한다.

$$
u + v = \frac{\theta + \phi}{2} + \frac{\theta - \phi}{2} = \theta, \qquad u - v = \frac{\theta + \phi}{2} - \frac{\theta - \phi}{2} = \phi
$$

3. 3.A 의 네 식을 u, v에 대해 쓰고 양변에 2를 곱한다. 이어서 $$u + v = \theta$$, $$u - v = \phi$$를 넣는다.
4. 3.A.5 의 식에서 sin의 합을 얻는다.

$$
2\sin u\,\cos v = \sin(u + v) + \sin(u - v) = \sin\theta + \sin\phi \quad\Longrightarrow\quad \sin\theta + \sin\phi = 2\sin\frac{\theta + \phi}{2}\,\cos\frac{\theta - \phi}{2}
$$

5. 3.A.6 의 식에서 sin의 차를 얻는다.

$$
2\cos u\,\sin v = \sin(u + v) - \sin(u - v) = \sin\theta - \sin\phi \quad\Longrightarrow\quad \sin\theta - \sin\phi = 2\cos\frac{\theta + \phi}{2}\,\sin\frac{\theta - \phi}{2}
$$

6. 3.A.3 의 식에서 cos의 합을 얻는다.

$$
2\cos u\,\cos v = \cos(u - v) + \cos(u + v) = \cos\phi + \cos\theta \quad\Longrightarrow\quad \cos\theta + \cos\phi = 2\cos\frac{\theta + \phi}{2}\,\cos\frac{\theta - \phi}{2}
$$

7. 3.A.2 의 식에서 cos의 차를 얻는다. 우변이 $$\cos\phi - \cos\theta$$로 순서가 반대이므로 양변에 −1을 곱한다.

$$
2\sin u\,\sin v = \cos(u - v) - \cos(u + v) = \cos\phi - \cos\theta \quad\Longrightarrow\quad \cos\theta - \cos\phi = -2\sin\frac{\theta + \phi}{2}\,\sin\frac{\theta - \phi}{2}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
네 식 가운데 cos의 차에만 음의 부호가 붙는 까닭은 3.B.7 의 순서 바꿈이다. cos은 1사분면에서 감소하므로, $$\theta > \phi$$이면 $$\cos\theta - \cos\phi < 0$$인 것과도 맞는다.
</div>

### C. 마름모로 확인

1. 두 단위벡터 $$\overrightarrow{OU} = P(\theta) = (\cos\theta, \sin\theta)$$와 $$\overrightarrow{OV} = P(\phi) = (\cos\phi, \sin\phi)$$를 잡는다.
2. 두 벡터의 합을 $$\overrightarrow{OW} = P(\theta) + P(\phi)$$로 둔다. 길이가 모두 1이므로 평행사변형 OVWU는 마름모이다.
3. 대각선 OW의 방향을 구한다. 마름모의 대각선은 꼭짓점의 각을 이등분하므로, OW의 방향은 두 각의 평균 $$\tfrac{\theta + \phi}{2}$$이다.
4. 대각선의 길이를 구한다. 두 대각선은 점 M에서 서로를 수직이등분한다. 직각삼각형 OMV에서 $$OV = 1$$, $$\angle MOV = \tfrac{\theta - \phi}{2}$$이다.

$$
OM = \cos\frac{\theta - \phi}{2}, \qquad MV = \sin\frac{\theta - \phi}{2}
$$

5. 합 벡터를 길이와 방향으로 쓴다. 길이는 $$2\,OM$$이다.

$$
(\cos\theta + \cos\phi,\ \sin\theta + \sin\phi) = 2\cos\frac{\theta - \phi}{2}\Bigl(\cos\frac{\theta + \phi}{2},\ \sin\frac{\theta + \phi}{2}\Bigr)
$$

6. x성분을 비교하면 3.B.6 의 식, y성분을 비교하면 3.B.4 의 식이다.
7. 차 벡터 $$\overrightarrow{VU} = P(\theta) - P(\phi)$$를 길이와 방향으로 쓴다. 길이는 $$2\,MV$$이고, 방향은 OW에 수직이므로 $$\tfrac{\theta + \phi}{2} + \tfrac{\pi}{2}$$이다.
8. $$\cos(x + \tfrac{\pi}{2}) = -\sin x$$, $$\sin(x + \tfrac{\pi}{2}) = \cos x$$를 쓴다. 두 식은 합의 식에 $$\phi = \tfrac{\pi}{2}$$를 넣어 얻는다.

$$
(\cos\theta - \cos\phi,\ \sin\theta - \sin\phi) = 2\sin\frac{\theta - \phi}{2}\Bigl(-\sin\frac{\theta + \phi}{2},\ \cos\frac{\theta + \phi}{2}\Bigr)
$$

9. x성분을 비교하면 3.B.7 의 식, y성분을 비교하면 3.B.5 의 식이다.

<figure>
<div class="nv-player" data-nv="trig-rhombus" aria-label="Animation: two unit vectors at angles theta and phi span a rhombus; the diagonal OW, their sum, points along the mean angle and has length 2 cos of the half-difference, while the other diagonal VU, their difference, is perpendicular to it with length 2 sin of the half-difference; the components of both diagonals match the four sum-to-product formulas as the angles change"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>두 단위벡터 P(θ), P(φ) 가 만드는 마름모. 대각선 OW 는 합 P(θ) + P(φ) 이고 방향이 두 각의 평균이다. 다른 대각선 VU 는 차 P(θ) − P(φ) 이고 OW 에 수직이다. θ 가 둔각이 되어도 성분의 관계가 유지된다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
차 벡터가 왼쪽 위를 향하므로 x성분 $$\cos\theta - \cos\phi$$가 음수이다. 3.B.7 의 음의 부호를 그림에서 본 것이다. 3.C.3 과 3.C.4 의 논증은 $$0 \le \theta - \phi \le \pi$$일 때 그림과 맞고, 모든 각에 대한 증명은 3.B 가 맡는다.
</div>

### D. 맥놀이에 적용

1. 진동수가 가까운 두 파동의 합에 3.B.4 의 식을 적용한다. $$\theta = 11t$$, $$\phi = 9t$$를 넣는다.

$$
\sin 11t + \sin 9t = 2\sin\frac{11t + 9t}{2}\,\cos\frac{11t - 9t}{2} = 2\sin 10t\,\cos t
$$

2. 우변을 해석한다. $$\sin 10t$$는 두 진동수의 평균으로 빠르게 진동하고, $$2\cos t$$는 반차로 느리게 변하는 진폭이다.
3. 따라서 합의 그래프는 포락선(envelope) $$\pm 2\cos t$$ 사이에서 진동한다. 이 진폭의 느린 변화가 맥놀이(beats)이다.
4. 진폭이 0이 되는 시각을 구한다. $$\cos t = 0$$에서 $$t = \tfrac{\pi}{2} + k\pi$$이다. 이때 두 파동의 위상이 π만큼 어긋나 서로 지운다.

<figure>
<div class="nv-player" data-nv="trig-beats" aria-label="Animation: the graphs of sin 11 t and sin 9 t on the upper axes and their sum on the lower axes from t equals 0 to 2 pi; the sum oscillates at the mean rate 10 inside the envelope plus and minus 2 cos t and vanishes near t equals pi over 2 and 3 pi over 2; the value of the sum and of 2 sin 10 t cos t agree at every t"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>위: sin 11t 와 sin 9t. 아래: 두 함수의 합(실선)과 포락선 ±2 cos t (점선). 합은 평균 진동수 10 으로 진동하고 진폭은 반차 1 로 변한다. t = π/2, 3π/2 에서 두 파동이 서로 지운다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
같은 식을 오른쪽에서 왼쪽으로 읽으면 곱을 합으로 바꾸는 공식이다. 진폭이 $$\cos t$$로 변하는 진동 $$\sin 10t\,\cos t$$는 진동수 11과 9인 두 진동의 합이다. 삼각함수의 곱을 적분할 때에도 이 방향으로 쓴다. 합은 항별로 적분할 수 있기 때문이다.
</div>

## 4. 시험 및 검사

### A. 수치 확인

1. $$\theta = 75^\circ$$, $$\phi = 15^\circ$$를 넣는다. $$\theta + \phi = 90^\circ$$, $$\theta - \phi = 60^\circ$$, 평균은 45°, 반차는 30°이다.

| 공식 | 좌변 | 우변 |
|---|---|---|
| $$\sin\theta\,\sin\phi$$ | 0.250000 | $$(\cos 60^\circ - \cos 90^\circ)/2 = 0.250000$$ |
| $$\cos\theta\,\cos\phi$$ | 0.250000 | $$(\cos 60^\circ + \cos 90^\circ)/2 = 0.250000$$ |
| $$\sin\theta\,\cos\phi$$ | 0.933013 | $$(\sin 90^\circ + \sin 60^\circ)/2 = 0.933013$$ |
| $$\cos\theta\,\sin\phi$$ | 0.066987 | $$(\sin 90^\circ - \sin 60^\circ)/2 = 0.066987$$ |
| $$\sin\theta + \sin\phi$$ | 1.224745 | $$2\sin 45^\circ\cos 30^\circ = \tfrac{\sqrt{6}}{2} = 1.224745$$ |
| $$\sin\theta - \sin\phi$$ | 0.707107 | $$2\cos 45^\circ\sin 30^\circ = \tfrac{\sqrt{2}}{2} = 0.707107$$ |
| $$\cos\theta + \cos\phi$$ | 1.224745 | $$2\cos 45^\circ\cos 30^\circ = 1.224745$$ |
| $$\cos\theta - \cos\phi$$ | −0.707107 | $$-2\sin 45^\circ\sin 30^\circ = -0.707107$$ |

2. 판정: 8개 공식이 소수 여섯째 자리까지 성립하므로 합격이다.

### B. 맥놀이

1. 3.D 의 식의 양변을 네 시각에서 계산한다.

| t (rad) | $$\sin 11t$$ | $$\sin 9t$$ | 합 | $$2\sin 10t\,\cos t$$ |
|---|---|---|---|---|
| 0.5 | −0.705540 | −0.977530 | −1.683070 | −1.683070 |
| 1.0 | −0.999990 | 0.412118 | −0.587872 | −0.587872 |
| π/2 | −1.000000 | 1.000000 | 0.000000 | 0.000000 |
| 2.5 | 0.699240 | −0.487175 | 0.212066 | 0.212066 |

2. 판정: 네 시각에서 양변이 일치하고, $$t = \tfrac{\pi}{2}$$에서 합이 0이므로 3.D.4 와 일치한다.

### C. 형식 검증

다음 공식을 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C 의 파일에 있다. 증명 순서는 3.A, 3.B 와 같다.

| 정리 | 내용 |
|---|---|
| `sin_mul_sin`, `cos_mul_cos`, `sin_mul_cos`, `cos_mul_sin` | 곱을 합으로 바꾸는 공식 4개. 합·차 항등식을 넣고 정리한다 (3.A) |
| `half_sum_add`, `half_sum_sub` | $$u + v = \theta$$, $$u - v = \phi$$ (3.B.2) |
| `sin_add_sin`, `sin_sub_sin`, `cos_add_cos`, `cos_sub_cos` | 합을 곱으로 바꾸는 공식 4개. 곱을 합으로 바꾸는 공식에 u, v를 넣는다 (3.B) |
| `cos_quarter_turn`, `sin_quarter_turn` | $$\cos(x + \tfrac{\pi}{2}) = -\sin x$$, $$\sin(x + \tfrac{\pi}{2}) = \cos x$$ (3.C.8) |

### D. 주요 오개념

1. "$$\sin\theta + \sin\phi = \sin(\theta + \phi)$$이다." 합의 sin과 sin의 합은 다른 식이다. 4.A 에서 $$\sin 75^\circ + \sin 15^\circ = 1.224745$$, $$\sin 90^\circ = 1$$이다.
2. "$$\sin\theta\,\sin\phi$$에는 sin의 합이 나온다." 같은 함수끼리의 곱($$\sin\sin$$, $$\cos\cos$$)은 cos의 합·차로, 다른 함수의 곱($$\sin\cos$$)은 sin의 합·차로 바뀐다.
3. "$$\sin\theta\,\sin\phi$$의 식에서 $$\cos(\theta + \phi)$$가 앞에 온다." 차의 cos이 앞이다. 순서를 바꾸면 부호가 반대가 된다 (3.A.2).
4. "$$\cos\theta - \cos\phi$$의 식에도 양의 부호가 붙는다." 이 식에만 −2가 붙는다 (3.B.7).
5. "맥놀이의 포락선은 진동수 차 $$11 - 9 = 2$$로 진동한다." 포락선 $$2\cos t$$의 각진동수는 반차 1이다. 다만 진폭의 크기 $$\lvert 2\cos t\rvert$$는 주기가 π이므로 세기가 커졌다 작아지는 횟수는 차 2에 대응한다.

## 5. 종료

### A. 결과 정리

1. 합의 식과 차의 식을 더하거나 빼면 한 항이 지워지고 곱 하나만 남는다. 이것이 곱을 합으로 바꾸는 공식 4개이다.
2. $$u = \tfrac{\theta + \phi}{2}$$, $$v = \tfrac{\theta - \phi}{2}$$를 넣으면 합을 곱으로 바꾸는 공식 4개가 된다.
3. 두 단위벡터의 합과 차는 마름모의 두 대각선이다. 방향은 평균 각이, 길이는 반차가 정한다.
4. NOTE 12-40-02 부터 이 노트까지의 항등식 45개는 단위원 정의, $$\sin^2\theta + \cos^2\theta = 1$$, $$\cos(\theta - \phi)$$의 식 세 가지에서 나온다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 7장 (Analytic Trigonometry). |
| <span id="ref-2">[2]</span> | DLMF §4.21 | NIST Digital Library of Mathematical Functions, [§4.21 Identities](https://dlmf.nist.gov/4.21). (i) Addition Formulas, (ii) Squares and Products. |
| <span id="ref-3">[3]</span> | OpenStax 7.4 | Abramson, J. *Precalculus 2e*, OpenStax, [7.4 Sum-to-Product and Product-to-Sum Formulas](https://openstax.org/books/precalculus-2e/pages/7-4-sum-to-product-and-product-to-sum-formulas). |
| <span id="ref-4">[4]</span> | Mathlib | The mathlib Community, [Mathlib](https://github.com/leanprover-community/mathlib4), Lean 4 수학 라이브러리. `Real.cos_sub`, `Real.cos_pi_div_two`, `Real.sin_pi_div_two` 를 사용했다. |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 호도법, 단위원 정의, 그래프 |
| NOTE 12-40-02 | [삼각함수의 기본 항등식]({{ '/notes/basic-trigonometric-identities/' | relative_url }}). 몫, 역수, Pythagoras, 우함수·기함수, 여각 항등식 |
| NOTE 12-40-03 | [삼각함수의 덧셈정리]({{ '/notes/trigonometric-addition-formulas/' | relative_url }}). 합·차, 배각, 반각 항등식 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-trigid.js' | relative_url }}"></script>
