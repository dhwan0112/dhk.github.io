---
note: "12-40-02"
subject: Math
order: 65
date: 2026-12-20
title: "삼각함수의 기본 항등식"
tags: [Math, Functions, Trigonometry, Unit Circle, Identities, Lean]
prerequisites: [trigonometric-functions]
related: [trigonometric-addition-formulas, trigonometric-product-and-sum-formulas, plane-transformations-and-rotation, coordinate-plane-and-graph-sketching]
description: "몫, 역수, Pythagoras, 우함수·기함수, 여각 항등식 23개는 모두 단위원 위 점의 좌표 P(θ) = (cos θ, sin θ)라는 정의 하나에서 나온다. 각 묶음을 닮은 직각삼각형과 원의 대칭으로 먼저 보이고, 모든 실수 각에 대해 좌표 계산으로 증명한다. 여섯 삼각함수를 선분의 길이로 나타낸 그림과 두 가지 대칭을 애니메이션으로 확인한다."
---

NOTE 12-40-02 · 삼각함수의 기본 항등식
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 삼각함수 항등식 45개 가운데 각이 하나만 들어가는 23개를 증명한다.
2. 각 묶음을 그림으로 먼저 보이고, 이어서 모든 실수 각에 대해 식으로 증명한다.
3. 모든 증명은 단위원 정의 $$P(\theta) = (\cos\theta, \sin\theta)$$에서 출발한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
그림은 예각에서 그린다. 증명은 단위원 위의 좌표로 하므로 모든 각에서 성립한다. 각이 둘 들어가는 나머지 22개는 NOTE 12-40-03 (합·차, 배각, 반각)과 NOTE 12-40-04 (곱과 합의 변환)에서 다룬다.
</div>

### B. 적용 범위

1. 실수 각 θ에 대한 sin, cos, tan, cot, sec, csc에 적용한다. 각의 단위는 rad이다.
2. 각 항등식은 양변이 모두 정의되는 각에서 성립한다. 분모가 0이 되는 각은 식 옆에 조건으로 적는다.
3. $$\sin^2\theta$$는 $$(\sin\theta)^2$$을 뜻한다.

### C. 결과 요약

| 묶음 | 개수 | 항등식 | 증명 도구 |
|---|---|---|---|
| 몫 (quotient) | 2 | $$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$$, $$\cot\theta = \dfrac{\cos\theta}{\sin\theta}$$ | 정의, 닮은 삼각형 |
| 역수 (reciprocal) | 6 | $$\csc\theta = \dfrac{1}{\sin\theta}$$, $$\sec\theta = \dfrac{1}{\cos\theta}$$, $$\cot\theta = \dfrac{1}{\tan\theta}$$와 그 역 | 정의 |
| Pythagoras | 3 | $$\sin^2\theta + \cos^2\theta = 1$$, $$\sec^2\theta - \tan^2\theta = 1$$, $$\csc^2\theta - \cot^2\theta = 1$$ | 원의 방정식 |
| 우함수·기함수 (even/odd) | 6 | $$\cos(-\theta) = \cos\theta$$, $$\sin(-\theta) = -\sin\theta$$ 등 | x축 대칭 |
| 여각 (cofunction) | 6 | $$\sin(\tfrac{\pi}{2} - \theta) = \cos\theta$$, $$\cos(\tfrac{\pi}{2} - \theta) = \sin\theta$$ 등 | 직선 y = x 대칭 |

## 2. 준비 정보

### A. 필요한 개념

1. 호도법과 단위원에 의한 sin, cos의 정의를 알아야 한다. NOTE 12-40-01 3.A, 3.B 에서 다룬다.
2. Pythagoras 정리와 닮은 삼각형의 대응변의 비를 알아야 한다.
3. 좌표평면에서 점의 대칭이동을 알아야 한다. x축 대칭은 $$(x, y) \mapsto (x, -y)$$, 직선 y = x 대칭은 $$(x, y) \mapsto (y, x)$$이다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 선분의 길이와 함수값을 좌표에서 그 자리에서 계산해 그린다 |
| Lean 4 (Mathlib) | 23개 항등식을 실수에 대한 정리로 형식 증명했다 (4.C) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-trigid.js`]({{ '/assets/js/notesviz-trigid.js' | relative_url }}) | 애니메이션 코드. `trig-six-segments`, `trig-even-odd`, `trig-cofunction`, `trig-identity-map` 장면이 이 노트의 그림이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |
| [`TrigIdentityNotes.lean`]({{ '/assets/lean/TrigIdentityNotes.lean' | relative_url }}) | Lean 4 형식 증명. `12-40-02` 표시가 붙은 정리 23개가 이 노트의 항등식이다. |

## 3. 절차

### A. 정의와 여섯 함수의 선분 표현

1. 단위원(unit circle)은 원점 O가 중심이고 반지름이 1인 원이다.
2. 점 $$(1, 0)$$에서 원을 따라 길이 θ만큼 이동한 점을 $$P(\theta)$$로 둔다. θ > 0이면 반시계 방향, θ < 0이면 시계 방향이다.
3. 이 점의 좌표로 cos과 sin을 정의한다[[2]](#ref-2). cos은 x좌표, sin은 y좌표이다.

$$
P(\theta) = (\cos\theta,\ \sin\theta)
$$

4. 나머지 네 함수를 정의한다. tan과 sec는 $$\cos\theta \neq 0$$일 때, cot과 csc는 $$\sin\theta \neq 0$$일 때만 정의한다.

$$
\tan\theta = \frac{\sin\theta}{\cos\theta}, \qquad \cot\theta = \frac{\cos\theta}{\sin\theta}, \qquad \sec\theta = \frac{1}{\cos\theta}, \qquad \csc\theta = \frac{1}{\sin\theta}
$$

5. 예각 $$0 < \theta < \tfrac{\pi}{2}$$에서 직각삼각형 정의와 일치함을 확인한다.
   1. $$P$$에서 x축에 내린 수선의 발을 Q로 둔다. 삼각형 OQP는 빗변이 1인 직각삼각형이다.
   2. 빗변이 r인 직각삼각형은 이 삼각형을 r배 한 것이다. 닮은 삼각형에서 변의 비는 같다.
   3. 따라서 대변(opposite) a, 인접변(adjacent) b, 빗변(hypotenuse) c에 대해 다음이 성립한다.

   $$
   \sin\theta = \frac{a}{c}, \qquad \cos\theta = \frac{b}{c}, \qquad \tan\theta = \frac{a}{b}
   $$

6. 여섯 함수를 한 그림에 놓는다. 예각 θ에서 다음 점을 잡는다.
   1. $$A = (1, 0)$$, $$B = (0, 1)$$로 둔다.
   2. 반직선 OP가 접선 $$x = 1$$과 만나는 점을 T, 직선 $$y = 1$$과 만나는 점을 C로 둔다.
7. 세 직각삼각형 OQP, OAT, CBO가 닮음임을 확인한다.
   1. OQP와 OAT는 O의 각 θ를 공유하고 각각 Q, A에서 직각이다.
   2. CBO는 B에서 직각이다. BC가 x축에 평행하므로 엇각에서 $$\angle BCO = \theta$$이다.
   3. 세 삼각형은 두 각이 같으므로 닮음이다.

<figure>
<div class="nv-player" data-nv="trig-six-segments" aria-label="Animation: for an acute angle theta, the segments OQ, QP, AT, OT, BC and OC drawn from the unit circle, the tangent line x equals 1 and the line y equals 1 have lengths cos, sin, tan, sec, cot and csc of theta; the three right triangles OQP, OAT and CBO stay similar as the angle changes"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>여섯 삼각함수를 선분의 길이로 나타낸 그림. OQ = cos θ, QP = sin θ, AT = tan θ, OT = sec θ, BC = cot θ, OC = csc θ 이다. 세 직각삼각형 OQP, OAT, CBO 는 각 θ 를 공유하는 닮은 삼각형이고, 각 삼각형에 Pythagoras 정리를 쓰면 3.D 의 세 항등식이 하나씩 나온다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
선분의 이름이 맞다는 것은 3.B (AT, BC), 3.C (OT, OC)에서 닮음비로 확인한다. tangent(접선)와 secant(할선)라는 이름은 이 그림의 접선 위 선분 AT와 원을 가르는 선분 OT에서 왔다.
</div>

### B. 몫 항등식

$$
\tan\theta = \frac{\sin\theta}{\cos\theta}\ \ (\cos\theta \neq 0), \qquad \cot\theta = \frac{\cos\theta}{\sin\theta}\ \ (\sin\theta \neq 0)
$$

1. 단위원 정의에서는 두 식이 3.A.4 의 정의 그 자체이다.
2. 좌표의 비로 정의하는 경우를 확인한다. $$\tan\theta = \dfrac{y}{x}$$, $$\cot\theta = \dfrac{x}{y}$$로 정의하면 $$(x, y) = (\cos\theta, \sin\theta)$$이므로 같은 식이다.

$$
\tan\theta = \frac{y}{x} = \frac{\sin\theta}{\cos\theta}, \qquad \cot\theta = \frac{x}{y} = \frac{\cos\theta}{\sin\theta}
$$

3. 조건을 확인한다. $$x = \cos\theta = 0$$이면 $$\dfrac{y}{x}$$가 정의되지 않으므로 $$\cos\theta \neq 0$$이 필요하다. cot에는 같은 이유로 $$\sin\theta \neq 0$$이 필요하다.
4. 직각삼각형 정의에서 확인한다. 분자와 분모를 빗변 c로 나눈다.

$$
\tan\theta = \frac{a}{b} = \frac{a/c}{b/c} = \frac{\sin\theta}{\cos\theta}, \qquad \cot\theta = \frac{b}{a} = \frac{b/c}{a/c} = \frac{\cos\theta}{\sin\theta}
$$

5. 그림에서 확인한다. 삼각형 OQP와 OAT가 닮음이므로 대응변의 비가 같다.

$$
\frac{AT}{OA} = \frac{QP}{OQ} \quad\Longrightarrow\quad \frac{AT}{1} = \frac{\sin\theta}{\cos\theta}
$$

6. 삼각형 CBO와 OQP에서 C의 각과 O의 각이 모두 θ이므로 같은 방법을 쓴다.

$$
\frac{BC}{OB} = \frac{OQ}{QP} \quad\Longrightarrow\quad BC = \frac{\cos\theta}{\sin\theta} = \cot\theta
$$

### C. 역수 항등식

$$
\sin\theta = \frac{1}{\csc\theta}, \qquad \csc\theta = \frac{1}{\sin\theta} \qquad (\sin\theta \neq 0)
$$

$$
\cos\theta = \frac{1}{\sec\theta}, \qquad \sec\theta = \frac{1}{\cos\theta} \qquad (\cos\theta \neq 0)
$$

$$
\tan\theta = \frac{1}{\cot\theta}, \qquad \cot\theta = \frac{1}{\tan\theta} \qquad (\sin\theta \neq 0,\ \cos\theta \neq 0)
$$

1. $$\csc\theta = \dfrac{1}{\sin\theta}$$와 $$\sec\theta = \dfrac{1}{\cos\theta}$$는 3.A.4 의 정의 그 자체이다.
2. 왼쪽 열의 sin을 증명한다. $$\sin\theta \neq 0$$이면 $$\csc\theta$$의 역수를 취한다. $$a \neq 0$$에 대해 $$\dfrac{1}{1/a} = a$$이다.

$$
\frac{1}{\csc\theta} = \frac{1}{1/\sin\theta} = \sin\theta
$$

3. $$\cos\theta = \dfrac{1}{\sec\theta}$$도 같은 방법으로 얻는다.
4. tan과 cot을 증명한다. $$\sin\theta \neq 0$$이고 $$\cos\theta \neq 0$$이면 3.B 의 몫 항등식을 넣는다.

$$
\frac{1}{\cot\theta} = \frac{1}{\cos\theta/\sin\theta} = \frac{\sin\theta}{\cos\theta} = \tan\theta, \qquad \frac{1}{\tan\theta} = \frac{1}{\sin\theta/\cos\theta} = \frac{\cos\theta}{\sin\theta} = \cot\theta
$$

5. 그림에서 확인한다. 삼각형 OQP와 OAT의 닮음에서 OT를 구한다.

$$
\frac{OT}{OA} = \frac{OP}{OQ} \quad\Longrightarrow\quad OT = \frac{1}{\cos\theta} = \sec\theta
$$

6. 삼각형 CBO에서 OC를 구한다. $$\sin\theta = \dfrac{OB}{OC} = \dfrac{1}{OC}$$이므로 $$OC = \dfrac{1}{\sin\theta} = \csc\theta$$이다.
7. 직각삼각형 정의에서는 역수 쌍이 같은 두 변의 비를 뒤집은 것이다.

| 함수 | 변의 비 | 역수 함수 | 변의 비 |
|---|---|---|---|
| $$\sin\theta$$ | 대변/빗변 | $$\csc\theta$$ | 빗변/대변 |
| $$\cos\theta$$ | 인접변/빗변 | $$\sec\theta$$ | 빗변/인접변 |
| $$\tan\theta$$ | 대변/인접변 | $$\cot\theta$$ | 인접변/대변 |

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$\sin\theta = 0$$인 각에서는 $$\csc\theta$$가 정의되지 않는다. 따라서 $$\sin\theta = \dfrac{1}{\csc\theta}$$는 그 각에서 쓸 수 없다. 좌변 $$\sin\theta = 0$$은 정의되지만 우변은 정의되지 않는다.
</div>

### D. Pythagoras 항등식

$$
\sin^2\theta + \cos^2\theta = 1, \qquad \sec^2\theta - \tan^2\theta = 1\ \ (\cos\theta \neq 0), \qquad \csc^2\theta - \cot^2\theta = 1\ \ (\sin\theta \neq 0)
$$

1. 단위원의 방정식을 적는다. 점 $$(x, y)$$와 원점 사이의 거리는 Pythagoras 정리에서 $$\sqrt{x^2 + y^2}$$이다. 이 거리가 1인 점의 모임이 단위원이다.

$$
x^2 + y^2 = 1
$$

2. $$P(\theta) = (\cos\theta, \sin\theta)$$는 단위원 위의 점이므로 이 방정식을 만족한다.

$$
(\cos\theta)^2 + (\sin\theta)^2 = 1 \quad\Longrightarrow\quad \sin^2\theta + \cos^2\theta = 1
$$

3. θ에 제한을 두지 않았으므로 모든 각에서 성립한다. $$\cos\theta < 0$$인 사분면에서도 제곱하면 $$\lvert\cos\theta\rvert^2 = \cos^2\theta$$이다.
4. 둘째 식을 증명한다. $$\cos\theta \neq 0$$일 때 첫째 식의 양변을 $$\cos^2\theta$$로 나눈다.

$$
\frac{\sin^2\theta}{\cos^2\theta} + \frac{\cos^2\theta}{\cos^2\theta} = \frac{1}{\cos^2\theta} \quad\Longrightarrow\quad \tan^2\theta + 1 = \sec^2\theta
$$

5. $$\tan^2\theta$$를 이항한다. $$\sec^2\theta - \tan^2\theta = 1$$이다.
6. 셋째 식을 증명한다. $$\sin\theta \neq 0$$일 때 첫째 식의 양변을 $$\sin^2\theta$$로 나눈다.

$$
\frac{\sin^2\theta}{\sin^2\theta} + \frac{\cos^2\theta}{\sin^2\theta} = \frac{1}{\sin^2\theta} \quad\Longrightarrow\quad 1 + \cot^2\theta = \csc^2\theta \quad\Longrightarrow\quad \csc^2\theta - \cot^2\theta = 1
$$

7. 그림에서 확인한다. 3.A 의 그림에서 세 닮은 직각삼각형에 Pythagoras 정리를 쓴다.

| 삼각형 | 직각변 | 빗변 | Pythagoras 정리 |
|---|---|---|---|
| OQP | $$OQ = \cos\theta$$, $$QP = \sin\theta$$ | $$OP = 1$$ | $$\cos^2\theta + \sin^2\theta = 1$$ |
| OAT | $$OA = 1$$, $$AT = \tan\theta$$ | $$OT = \sec\theta$$ | $$1 + \tan^2\theta = \sec^2\theta$$ |
| CBO | $$OB = 1$$, $$BC = \cot\theta$$ | $$OC = \csc\theta$$ | $$1 + \cot^2\theta = \csc^2\theta$$ |

### E. 우함수·기함수 항등식

$$
\sin(-\theta) = -\sin\theta, \qquad \cos(-\theta) = \cos\theta
$$

$$
\tan(-\theta) = -\tan\theta, \qquad \cot(-\theta) = -\cot\theta
$$

$$
\csc(-\theta) = -\csc\theta, \qquad \sec(-\theta) = \sec\theta
$$

1. $$f(-x) = f(x)$$인 함수를 우함수(even function, 짝함수), $$f(-x) = -f(x)$$인 함수를 기함수(odd function, 홀함수)라 한다. 우함수의 그래프는 y축 대칭, 기함수의 그래프는 원점 대칭이다.
2. $$P(\theta)$$는 $$(1, 0)$$에서 반시계 방향으로 길이 θ만큼, $$P(-\theta)$$는 시계 방향으로 같은 길이만큼 이동한 점이다.
3. 두 이동은 x축을 거울로 삼아 서로 대칭이다. 따라서 $$P(-\theta)$$는 $$P(\theta)$$를 x축에 대해 대칭이동한 점이다.
4. x축 대칭은 $$(x, y) \mapsto (x, -y)$$이므로 다음이 성립한다.

$$
P(-\theta) = (\cos\theta,\ -\sin\theta)
$$

5. 정의에서 $$P(-\theta) = (\cos(-\theta),\ \sin(-\theta))$$이다. 두 좌표를 비교한다.

$$
\cos(-\theta) = \cos\theta, \qquad \sin(-\theta) = -\sin\theta
$$

<figure>
<div class="nv-player" data-nv="trig-even-odd" aria-label="Animation: the point at angle theta moves once around the unit circle while the point at angle minus theta stays its mirror image in the x-axis; the two points always share the x-coordinate and have opposite y-coordinates, and the six function values at minus theta are listed next to those at theta"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>P(−θ) 는 P(θ) 를 x축에 대해 대칭이동한 점이다. x좌표(cos)는 같고 y좌표(sin)는 부호만 바뀐다. 점이 네 사분면을 모두 지나는 동안 이 관계가 유지된다.</figcaption>
</figure>

6. 나머지 네 함수는 sin, cos으로 정의되므로 위의 두 식을 대입한다.

$$
\tan(-\theta) = \frac{\sin(-\theta)}{\cos(-\theta)} = \frac{-\sin\theta}{\cos\theta} = -\tan\theta, \qquad \cot(-\theta) = \frac{\cos(-\theta)}{\sin(-\theta)} = \frac{\cos\theta}{-\sin\theta} = -\cot\theta
$$

$$
\csc(-\theta) = \frac{1}{\sin(-\theta)} = \frac{1}{-\sin\theta} = -\csc\theta, \qquad \sec(-\theta) = \frac{1}{\cos(-\theta)} = \frac{1}{\cos\theta} = \sec\theta
$$

7. 조건을 확인한다. $$\sin(-\theta) = -\sin\theta$$이므로 $$\sin(-\theta) \neq 0$$과 $$\sin\theta \neq 0$$은 같은 조건이다. cos도 마찬가지이다. 따라서 양변이 정의되는 각이 같다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
부호 규칙은 분수의 부호 규칙과 같다. (기함수)/(우함수)는 기함수, 1/(기함수)는 기함수, 1/(우함수)는 우함수이다. 따라서 cos과 그 역수 sec만 우함수이고 나머지 넷은 기함수이다.
</div>

### F. 여각 항등식

$$
\sin\bigl(\tfrac{\pi}{2} - \theta\bigr) = \cos\theta, \qquad \cos\bigl(\tfrac{\pi}{2} - \theta\bigr) = \sin\theta
$$

$$
\tan\bigl(\tfrac{\pi}{2} - \theta\bigr) = \cot\theta, \qquad \cot\bigl(\tfrac{\pi}{2} - \theta\bigr) = \tan\theta
$$

$$
\csc\bigl(\tfrac{\pi}{2} - \theta\bigr) = \sec\theta, \qquad \sec\bigl(\tfrac{\pi}{2} - \theta\bigr) = \csc\theta
$$

1. 두 각의 합이 $$\tfrac{\pi}{2} = 90^\circ$$이면 서로 여각(complementary angles)이라 한다[[4]](#ref-4). cosine, cotangent, cosecant의 co는 complement에서 왔다.
2. 예각에서 먼저 확인한다.
   1. 직각삼각형의 세 각의 합은 π이고 한 각이 $$\tfrac{\pi}{2}$$이다. 나머지 두 예각은 θ와 $$\tfrac{\pi}{2} - \theta$$이다.
   2. 각 θ에서 대변이 a, 인접변이 b이면, 각 $$\tfrac{\pi}{2} - \theta$$에서는 대변이 b, 인접변이 a이다. 빗변은 c로 같다.
   3. 따라서 다음이 성립한다.

   $$
   \sin\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{b}{c} = \cos\theta, \qquad \cos\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{a}{c} = \sin\theta, \qquad \tan\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{b}{a} = \cot\theta
   $$

3. 모든 각에 대해 증명한다. 직선 y = x에 대한 대칭이동은 $$(x, y) \mapsto (y, x)$$이다.
   1. 이 대칭은 원점을 고정하고 거리를 바꾸지 않으므로 단위원을 단위원으로 옮긴다.
   2. 이 대칭은 양의 x축 방향(각 0)을 양의 y축 방향(각 $$\tfrac{\pi}{2}$$)으로 바꾸고 회전 방향을 뒤집는다.
   3. 따라서 x축에서 반시계 방향으로 θ만큼 간 점은, y축에서 시계 방향으로 θ만큼 간 점으로 옮겨진다. 이 점의 각은 $$\tfrac{\pi}{2} - \theta$$이다.

$$
P\bigl(\tfrac{\pi}{2} - \theta\bigr) = (\sin\theta,\ \cos\theta)
$$

4. 정의에서 $$P\bigl(\tfrac{\pi}{2} - \theta\bigr) = \bigl(\cos(\tfrac{\pi}{2} - \theta),\ \sin(\tfrac{\pi}{2} - \theta)\bigr)$$이다. 두 좌표를 비교한다.

$$
\cos\bigl(\tfrac{\pi}{2} - \theta\bigr) = \sin\theta, \qquad \sin\bigl(\tfrac{\pi}{2} - \theta\bigr) = \cos\theta
$$

<figure>
<div class="nv-player" data-nv="trig-cofunction" aria-label="Animation: the point at angle theta moves once around the unit circle while the point at angle pi over 2 minus theta stays its mirror image in the line y equals x; the two coordinates are swapped, so the horizontal leg cos theta of one point is the vertical leg of the other"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>P(π/2 − θ) 는 P(θ) 를 직선 y = x 에 대해 대칭이동한 점이다. 두 좌표가 서로 바뀌므로 한 점의 가로 변(cos θ)이 다른 점의 세로 변이 된다. 점선 호는 y축에서 시계 방향으로 잰 각 θ 이다.</figcaption>
</figure>

5. 나머지 네 식은 위의 두 식을 정의에 대입한다. 분모가 0이 아닌 각에서 다음이 성립한다.

$$
\tan\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{\sin(\tfrac{\pi}{2} - \theta)}{\cos(\tfrac{\pi}{2} - \theta)} = \frac{\cos\theta}{\sin\theta} = \cot\theta, \qquad \cot\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{\cos(\tfrac{\pi}{2} - \theta)}{\sin(\tfrac{\pi}{2} - \theta)} = \frac{\sin\theta}{\cos\theta} = \tan\theta
$$

$$
\csc\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{1}{\sin(\tfrac{\pi}{2} - \theta)} = \frac{1}{\cos\theta} = \sec\theta, \qquad \sec\bigl(\tfrac{\pi}{2} - \theta\bigr) = \frac{1}{\cos(\tfrac{\pi}{2} - \theta)} = \frac{1}{\sin\theta} = \csc\theta
$$

### G. 항등식 사이의 의존 관계

1. 이 노트의 23개는 단위원 정의에서 바로 나온다. 몫과 역수는 정의의 재진술, Pythagoras 항등식은 원의 방정식, 우함수·기함수와 여각 항등식은 원의 두 가지 대칭이다.
2. 각이 둘 들어가는 22개는 $$\cos(\theta - \phi)$$의 식 하나에서 나온다. 이 식의 증명에 Pythagoras 항등식을 쓰고, 나머지를 얻는 데 우함수·기함수와 여각 항등식을 쓴다.

<figure>
<div class="nv-player" data-nv="trig-identity-map" aria-label="Diagram built step by step: the unit circle definition leads to the quotient and reciprocal, Pythagorean, even-odd and cofunction identities; the Pythagorean identity leads to the cosine of a difference, which with the symmetries gives the sum formulas, then the tangent formulas, the double-angle and half-angle identities, and the product-to-sum and sum-to-product formulas"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>항등식 45개의 논리적 의존 관계. 화살표를 거꾸로 따라가면 모든 식이 단위원 정의에 닿는다. 괄호 안의 수는 항등식의 개수이며, 합·차 항등식 6개는 cos(θ − φ), cos(θ + φ), sin(θ ± φ), tan(θ ± φ) 의 세 상자에 나뉘어 있다.</figcaption>
</figure>

3. 따라서 세 가지에서 나머지 42개를 몇 줄의 계산으로 다시 얻을 수 있다.
   1. 단위원 정의 $$P(\theta) = (\cos\theta, \sin\theta)$$
   2. $$\sin^2\theta + \cos^2\theta = 1$$
   3. $$\cos(\theta - \phi) = \cos\theta\,\cos\phi + \sin\theta\,\sin\phi$$

## 4. 시험 및 검사

### A. 수치 확인

1. $$\theta = 2$$ rad를 넣는다. 2사분면의 각이므로 예각 그림에 기대지 않는 확인이다.

| 함수 | sin | cos | tan | cot | sec | csc |
|---|---|---|---|---|---|---|
| θ = 2 | 0.909297 | −0.416147 | −2.185040 | −0.457658 | −2.402998 | 1.099750 |
| −θ = −2 | −0.909297 | −0.416147 | 2.185040 | 0.457658 | −2.402998 | −1.099750 |
| π/2 − θ = −0.429204 | −0.416147 | 0.909297 | −0.457658 | −2.185040 | 1.099750 | −2.402998 |

2. Pythagoras 항등식을 계산한다.
   1. $$\sin^2 2 + \cos^2 2 = 0.826822 + 0.173178 = 1.000000$$
   2. $$\sec^2 2 - \tan^2 2 = 5.774399 - 4.774399 = 1.000000$$
   3. $$\csc^2 2 - \cot^2 2 = 1.209450 - 0.209450 = 1.000000$$
3. 둘째 행을 첫째 행과 비교한다. cos과 sec는 같고 나머지 넷은 부호만 반대이다.
4. 셋째 행을 첫째 행과 비교한다. sin과 cos, tan과 cot, sec와 csc의 값이 서로 바뀌어 있다.
5. 판정: 23개 항등식이 소수 여섯째 자리까지 성립하므로 합격이다.

### B. 정의되지 않는 각

1. $$\theta = \tfrac{\pi}{2}$$를 넣는다. $$\cos\tfrac{\pi}{2} = 0$$이므로 tan과 sec가 정의되지 않는다.
2. $$\sin^2\tfrac{\pi}{2} + \cos^2\tfrac{\pi}{2} = 1 + 0 = 1$$은 성립한다.
3. $$\sec^2\theta - \tan^2\theta = 1$$은 이 각에서 양변을 비교할 수 없다. 좌변이 정의되지 않기 때문이다.
4. $$\csc^2\tfrac{\pi}{2} - \cot^2\tfrac{\pi}{2} = 1 - 0 = 1$$은 성립한다.
5. 판정: 조건 $$\cos\theta \neq 0$$이 붙은 식만 이 각에서 제외되므로 3.D 의 조건과 일치한다.

### C. 형식 검증

다음 항등식을 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C 의 파일에 있다. sec와 csc는 파일 안에서 $$1/\cos\theta$$, $$1/\sin\theta$$로 정의했다.

| 정리 | 내용 |
|---|---|
| `tan_quotient`, `cot_quotient` | 몫 항등식 2개 (3.B) |
| `csc_def`, `sec_def`, `sin_eq_one_div_csc`, `cos_eq_one_div_sec`, `tan_eq_one_div_cot`, `cot_eq_one_div_tan` | 역수 항등식 6개. 뒤의 넷은 분모가 0이 아니라는 가정을 둔다 (3.C) |
| `pythagorean`, `sec_sq_sub_tan_sq`, `csc_sq_sub_cot_sq` | Pythagoras 항등식 3개. 뒤의 둘은 첫째 식에서 유도한다 (3.D) |
| `sin_odd`, `cos_even`, `tan_odd`, `cot_odd`, `csc_odd`, `sec_even` | 우함수·기함수 항등식 6개 (3.E) |
| `sin_cofunction`, `cos_cofunction`, `tan_cofunction`, `cot_cofunction`, `csc_cofunction`, `sec_cofunction` | 여각 항등식 6개 (3.F) |

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
Mathlib의 sin과 cos은 단위원이 아니라 복소 지수함수의 급수로 정의된다. 따라서 형식 증명은 "이 항등식이 실수 전체에서 참이다"를 확인하며, 3.E 와 3.F 의 대칭 논증 자체를 옮긴 것은 아니다. 한 항등식에서 다른 항등식을 얻는 단계(나누기, 대입)는 노트와 같은 순서로 증명했다.
</div>

### D. 주요 오개념

1. "$$\sin^2\theta$$는 $$\sin(\theta^2)$$이다." $$\sin^2\theta$$는 $$(\sin\theta)^2$$이다. θ = 2에서 $$\sin^2 2 = 0.826822$$, $$\sin 4 = -0.756802$$이다.
2. "$$\sin^2\theta + \cos^2\theta = 1$$은 예각에서만 성립한다." 원의 방정식에서 나오므로 모든 각에서 성립한다 (3.D.3).
3. "$$\csc\theta$$는 $$\cos\theta$$의 역수이다." csc는 sin의 역수, sec는 cos의 역수이다. 이름의 첫 글자가 엇갈린다 (3.C).
4. "$$\sin^{-1}\theta$$는 $$\dfrac{1}{\sin\theta}$$이다." $$\sin^{-1}$$은 역함수(arcsin)를 뜻한다. 역수는 $$\csc\theta$$ 또는 $$(\sin\theta)^{-1}$$로 적는다.
5. "모든 삼각함수는 기함수이다." cos과 sec는 우함수이다 (3.E).
6. "$$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$$는 모든 각에서 성립한다." $$\cos\theta = 0$$인 각에서는 양변이 정의되지 않는다 (3.B.3).

## 5. 종료

### A. 결과 정리

1. 몫과 역수 항등식 8개는 정의를 다시 적은 것이다.
2. Pythagoras 항등식 3개는 $$P(\theta)$$가 원 $$x^2 + y^2 = 1$$ 위에 있다는 조건과, 그 양변을 $$\cos^2\theta$$ 또는 $$\sin^2\theta$$로 나눈 식이다.
3. 우함수·기함수 항등식 6개는 x축 대칭 $$(x, y) \mapsto (x, -y)$$에서 나온다.
4. 여각 항등식 6개는 직선 y = x 대칭 $$(x, y) \mapsto (y, x)$$에서 나온다.
5. 예각에서는 세 닮은 직각삼각형 OQP, OAT, CBO가 여섯 함수와 Pythagoras 항등식 3개를 한 그림에 담는다.

### B. 후속 작업

1. 합·차, 배각, 반각 항등식 14개는 NOTE 12-40-03 에서 증명한다.
2. 곱을 합으로, 합을 곱으로 바꾸는 공식 8개는 NOTE 12-40-04 에서 증명한다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 5장 (Trigonometric Functions: Unit Circle Approach), 7장 (Analytic Trigonometry). |
| <span id="ref-2">[2]</span> | DLMF §4.14 | NIST Digital Library of Mathematical Functions, [§4.14 Definitions and Periodicity](https://dlmf.nist.gov/4.14). |
| <span id="ref-3">[3]</span> | DLMF §4.21 | NIST Digital Library of Mathematical Functions, [§4.21 Identities](https://dlmf.nist.gov/4.21). |
| <span id="ref-4">[4]</span> | OpenStax 7.2 | Abramson, J. *Precalculus 2e*, OpenStax, [7.2 Sum and Difference Identities](https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities). 여각 항등식 표가 있다. |
| <span id="ref-5">[5]</span> | Mathlib | The mathlib Community, [Mathlib](https://github.com/leanprover-community/mathlib4), Lean 4 수학 라이브러리. `Real.sin_sq_add_cos_sq`, `Real.sin_neg`, `Real.cos_neg`, `Real.sin_pi_div_two_sub`, `Real.cos_pi_div_two_sub` 를 사용했다. |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 호도법, 단위원 정의, 그래프 |
| NOTE 12-40-03 | [삼각함수의 덧셈정리]({{ '/notes/trigonometric-addition-formulas/' | relative_url }}). 합·차, 배각, 반각 항등식 |
| NOTE 12-40-04 | [삼각함수의 곱과 합 공식]({{ '/notes/trigonometric-product-and-sum-formulas/' | relative_url }}). 곱을 합으로, 합을 곱으로 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-trigid.js' | relative_url }}"></script>
