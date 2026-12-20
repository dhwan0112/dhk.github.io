---
note: "12-40-03"
subject: Math
order: 66
date: 2026-12-20
title: "삼각함수의 덧셈정리"
tags: [Math, Functions, Trigonometry, Unit Circle, Identities, Addition Formulas, Double Angle, Half Angle, Lean]
prerequisites: [trigonometric-functions, basic-trigonometric-identities]
related: [trigonometric-product-and-sum-formulas, plane-transformations-and-rotation, matrix, polar-coordinates]
description: "cos(θ − φ) = cos θ cos φ + sin θ sin φ 하나에서 합·차 항등식 6개, 배각 항등식 5개, 반각 항등식 3개가 차례로 나온다. 이 식은 단위원 위의 현을 회전시켜도 길이가 변하지 않는다는 사실과 거리 공식으로 모든 각에 대해 증명한다. 현의 회전, 쌓은 직각삼각형, 이등변삼각형의 넓이, 원주각 그림을 애니메이션으로 확인한다."
---

NOTE 12-40-03 · 삼각함수의 덧셈정리
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 합·차 항등식 6개, 배각 항등식 5개, 반각 항등식 3개를 증명한다.
2. $$\cos(\theta - \phi)$$의 식을 거리 공식과 회전으로 증명하고, 나머지 13개를 이 식에서 유도한다.
3. 예각에서 성립하는 그림 증명을 함께 보인다.
4. 항등식의 목록은 DLMF [[2]](#ref-2)의 것과 대조했다.

### B. 적용 범위

1. 실수 각 θ, φ에 적용한다. 각의 단위는 rad이다.
2. tan이 들어간 식은 분모가 0이 아닌 각에서 성립한다. 조건은 각 식 옆에 적는다.
3. NOTE 12-40-02 의 Pythagoras, 우함수·기함수, 여각 항등식을 사용한다.

### C. 결과 요약

| 묶음 | 항등식 |
|---|---|
| 합·차 (6) | $$\sin(\theta \pm \phi) = \sin\theta\,\cos\phi \pm \cos\theta\,\sin\phi$$ |
| | $$\cos(\theta \pm \phi) = \cos\theta\,\cos\phi \mp \sin\theta\,\sin\phi$$ |
| | $$\tan(\theta \pm \phi) = \dfrac{\tan\theta \pm \tan\phi}{1 \mp \tan\theta\,\tan\phi}$$ |
| 배각 (5) | $$\sin 2\theta = 2\sin\theta\,\cos\theta$$ |
| | $$\cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta$$ |
| | $$\tan 2\theta = \dfrac{2\tan\theta}{1 - \tan^2\theta}$$ |
| 반각 (3) | $$\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$$, $$\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$$, $$\tan^2\theta = \dfrac{1 - \cos 2\theta}{1 + \cos 2\theta}$$ |

복부호는 위 부호끼리, 아래 부호끼리 읽는다. 유도 순서는 다음과 같다.

| 순서 | 얻는 식 | 방법 |
|---|---|---|
| 1 | $$\cos(\theta - \phi)$$ | 거리 공식과 회전 (3.A) |
| 2 | $$\cos(\theta + \phi)$$ | φ 자리에 −φ를 넣는다 |
| 3 | $$\sin(\theta + \phi)$$ | 여각 항등식을 쓴다 |
| 4 | $$\sin(\theta - \phi)$$ | φ 자리에 −φ를 넣는다 |
| 5 | $$\tan(\theta \pm \phi)$$ | sin의 식을 cos의 식으로 나눈다 |
| 6 | 배각 항등식 | $$\phi = \theta$$로 놓는다 |
| 7 | 반각 항등식 | $$\cos 2\theta$$의 식을 $$\sin^2\theta$$, $$\cos^2\theta$$에 대해 푼다 |

## 2. 준비 정보

### A. 필요한 개념

1. 단위원 정의 $$P(\theta) = (\cos\theta, \sin\theta)$$를 알아야 한다. NOTE 12-40-01 3.B 에서 다룬다.
2. $$\sin^2\theta + \cos^2\theta = 1$$, 우함수·기함수 항등식, 여각 항등식을 알아야 한다. NOTE 12-40-02 3.D, 3.E, 3.F 에서 증명한다.
3. 원점을 중심으로 하는 회전이 두 점 사이의 거리를 바꾸지 않는다는 것을 알아야 한다. NOTE 12-05-02 에서 다룬다.
4. 3.E 의 그림 증명에는 원주각이 중심각의 절반이라는 정리와 Thales 정리(지름에 대한 원주각은 직각)를 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 선분의 길이와 넓이를 좌표에서 그 자리에서 계산해 그린다 |
| Lean 4 (Mathlib) | 14개 항등식과 3.A 의 계산 단계를 형식 증명했다 (4.D) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-trigid.js`]({{ '/assets/js/notesviz-trigid.js' | relative_url }}) | 애니메이션 코드. `trig-chord-rotation`, `trig-stacked-triangles`, `trig-double-area`, `trig-inscribed-half` 장면이 이 노트의 그림이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |
| [`TrigIdentityNotes.lean`]({{ '/assets/lean/TrigIdentityNotes.lean' | relative_url }}) | Lean 4 형식 증명. `12-40-03` 표시가 붙은 절이 이 노트의 항등식이다. |

## 3. 절차

### A. 차의 cos

$$
\cos(\theta - \phi) = \cos\theta\,\cos\phi + \sin\theta\,\sin\phi
$$

1. 거리 공식을 준비한다. 두 점 $$(x_1, y_1)$$, $$(x_2, y_2)$$ 사이의 거리 d는 다음을 만족한다.

$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

2. 거리 공식을 확인한다. 두 점과 점 $$(x_2, y_1)$$을 꼭짓점으로 하는 직각삼각형의 두 직각변은 $$\lvert x_2 - x_1\rvert$$, $$\lvert y_2 - y_1\rvert$$이다. Pythagoras 정리를 쓴다.
3. 단위원 위의 네 점을 잡는다.

$$
A = P(\theta) = (\cos\theta, \sin\theta), \qquad B = P(\phi) = (\cos\phi, \sin\phi)
$$

$$
C = P(0) = (1, 0), \qquad D = P(\theta - \phi) = \bigl(\cos(\theta - \phi), \sin(\theta - \phi)\bigr)
$$

4. $$AB^2$$을 계산한다. 거리 공식으로 전개한 뒤 $$\sin^2 + \cos^2 = 1$$을 두 번 쓴다.

$$
\begin{aligned}
AB^2 &= (\cos\theta - \cos\phi)^2 + (\sin\theta - \sin\phi)^2 \\
&= \cos^2\theta - 2\cos\theta\,\cos\phi + \cos^2\phi + \sin^2\theta - 2\sin\theta\,\sin\phi + \sin^2\phi \\
&= (\cos^2\theta + \sin^2\theta) + (\cos^2\phi + \sin^2\phi) - 2(\cos\theta\,\cos\phi + \sin\theta\,\sin\phi) \\
&= 2 - 2(\cos\theta\,\cos\phi + \sin\theta\,\sin\phi)
\end{aligned}
$$

5. $$DC^2$$을 계산한다. $$D = (\cos(\theta - \phi), \sin(\theta - \phi))$$, $$C = (1, 0)$$이다.

$$
\begin{aligned}
DC^2 &= \bigl(\cos(\theta - \phi) - 1\bigr)^2 + \bigl(\sin(\theta - \phi) - 0\bigr)^2 \\
&= \cos^2(\theta - \phi) + \sin^2(\theta - \phi) + 1 - 2\cos(\theta - \phi) \\
&= 2 - 2\cos(\theta - \phi)
\end{aligned}
$$

6. $$AB = DC$$임을 보인다. 원점을 중심으로 모든 점을 −φ만큼 회전시키면 원 위의 모든 점의 각이 φ만큼 줄어든다.
   1. $$A = P(\theta)$$는 $$P(\theta - \phi) = D$$로 옮겨진다.
   2. $$B = P(\phi)$$는 $$P(0) = C$$로 옮겨진다.
   3. 회전은 길이를 바꾸지 않으므로 현 AB의 길이와 현 DC의 길이가 같다.
7. $$AB^2 = DC^2$$에 3.A.4 와 3.A.5 의 결과를 넣는다.

$$
2 - 2(\cos\theta\,\cos\phi + \sin\theta\,\sin\phi) = 2 - 2\cos(\theta - \phi)
$$

8. 양변에서 2를 빼고 −2로 나눈다. θ와 φ에 제한을 두지 않았으므로 모든 각에서 성립한다.

$$
\cos(\theta - \phi) = \cos\theta\,\cos\phi + \sin\theta\,\sin\phi
$$

<figure>
<div class="nv-player" data-nv="trig-chord-rotation" aria-label="Animation: chord AB joins the points at angles theta and phi on the unit circle; turning the whole circle by minus phi carries B to the point (1, 0) and A to the point at angle theta minus phi without changing the chord length; the two squared lengths 2 minus 2 times (cos theta cos phi plus sin theta sin phi) and 2 minus 2 cos(theta minus phi) stay equal while both angles change"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>현 AB 를 원과 함께 −φ 만큼 돌리면 B 는 C = (1, 0) 으로, A 는 D = P(θ − φ) 로 간다. 회전은 길이를 바꾸지 않으므로 AB = DC 이다. 후반부에는 θ 와 φ 를 함께 바꾸어, 차가 둔각일 때에도 두 길이가 같음을 확인한다. 이 증명 방법은 OpenStax <a href="#ref-3">[3]</a> 의 것과 같다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
3.A.6 을 합동으로 말할 수도 있다. 삼각형 AOB와 DOC는 $$OA = OD = 1$$, $$OB = OC = 1$$이고 끼인각의 크기가 같으므로 SAS 합동이다.
</div>

9. 특수한 경우로 점검한다.
   1. $$\phi = \theta$$이면 좌변은 $$\cos 0 = 1$$, 우변은 $$\cos^2\theta + \sin^2\theta = 1$$이다.
   2. $$\theta = \tfrac{\pi}{2}$$이면 $$\cos(\tfrac{\pi}{2} - \phi) = 0\cdot\cos\phi + 1\cdot\sin\phi = \sin\phi$$이다. 여각 항등식이 다시 나온다.

### B. 나머지 합·차 항등식

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
cos 식의 복부호는 ∓이다. $$\cos(\theta + \phi)$$에는 빼기가, $$\cos(\theta - \phi)$$에는 더하기가 들어간다. 또 $$\sin(\theta + \phi) \neq \sin\theta + \sin\phi$$이다. $$\theta = \phi = \tfrac{\pi}{4}$$이면 좌변은 $$\sin\tfrac{\pi}{2} = 1$$, 우변은 $$\sqrt{2}$$이다.
</div>

1. 합의 cos을 증명한다. $$\theta + \phi = \theta - (-\phi)$$로 보고 3.A 의 식에 φ 대신 −φ를 넣는다. 이어서 $$\cos(-\phi) = \cos\phi$$, $$\sin(-\phi) = -\sin\phi$$를 쓴다.

$$
\cos(\theta + \phi) = \cos\theta\,\cos(-\phi) + \sin\theta\,\sin(-\phi) = \cos\theta\,\cos\phi - \sin\theta\,\sin\phi
$$

2. 합의 sin을 증명한다. 여각 항등식 $$\sin x = \cos(\tfrac{\pi}{2} - x)$$에 $$x = \theta + \phi$$를 넣는다. 괄호 안을 $$(\tfrac{\pi}{2} - \theta) - \phi$$로 묶어 3.A 의 식을 쓴다.

$$
\begin{aligned}
\sin(\theta + \phi) &= \cos\bigl(\tfrac{\pi}{2} - \theta - \phi\bigr) = \cos\bigl((\tfrac{\pi}{2} - \theta) - \phi\bigr) \\
&= \cos\bigl(\tfrac{\pi}{2} - \theta\bigr)\cos\phi + \sin\bigl(\tfrac{\pi}{2} - \theta\bigr)\sin\phi \\
&= \sin\theta\,\cos\phi + \cos\theta\,\sin\phi
\end{aligned}
$$

3. 차의 sin을 증명한다. 3.B.2 의 식에 φ 대신 −φ를 넣는다.

$$
\sin(\theta - \phi) = \sin\theta\,\cos(-\phi) + \cos\theta\,\sin(-\phi) = \sin\theta\,\cos\phi - \cos\theta\,\sin\phi
$$

4. 합의 tan을 증명한다. 조건은 $$\cos\theta$$, $$\cos\phi$$, $$\cos(\theta + \phi)$$가 모두 0이 아닌 것이다.
   1. 몫 항등식에 3.B.1 과 3.B.2 의 식을 넣는다.

   $$
   \tan(\theta + \phi) = \frac{\sin(\theta + \phi)}{\cos(\theta + \phi)} = \frac{\sin\theta\,\cos\phi + \cos\theta\,\sin\phi}{\cos\theta\,\cos\phi - \sin\theta\,\sin\phi}
   $$

   2. $$\cos\theta\,\cos\phi \neq 0$$이므로 분자와 분모를 $$\cos\theta\,\cos\phi$$로 나눈다.

   $$
   \tan(\theta + \phi) = \frac{\dfrac{\sin\theta\,\cos\phi}{\cos\theta\,\cos\phi} + \dfrac{\cos\theta\,\sin\phi}{\cos\theta\,\cos\phi}}{\dfrac{\cos\theta\,\cos\phi}{\cos\theta\,\cos\phi} - \dfrac{\sin\theta\,\sin\phi}{\cos\theta\,\cos\phi}} = \frac{\tan\theta + \tan\phi}{1 - \tan\theta\,\tan\phi}
   $$

5. 차의 tan을 증명한다. φ 대신 −φ를 넣고 $$\tan(-\phi) = -\tan\phi$$를 쓴다.

$$
\tan(\theta - \phi) = \frac{\tan\theta + \tan(-\phi)}{1 - \tan\theta\,\tan(-\phi)} = \frac{\tan\theta - \tan\phi}{1 + \tan\theta\,\tan\phi}
$$

6. 분모의 조건을 확인한다. $$\cos\theta\,\cos\phi \neq 0$$일 때 다음이 성립한다. 따라서 분모 $$1 \mp \tan\theta\,\tan\phi$$가 0인 경우는 $$\cos(\theta \pm \phi) = 0$$인 경우와 같다.

$$
1 - \tan\theta\,\tan\phi = \frac{\cos\theta\,\cos\phi - \sin\theta\,\sin\phi}{\cos\theta\,\cos\phi} = \frac{\cos(\theta + \phi)}{\cos\theta\,\cos\phi}
$$

### C. 예각에서의 그림 증명

1. α, β가 예각이고 $$\alpha + \beta < \tfrac{\pi}{2}$$인 경우를 그림으로 확인한다.
2. 빗변 $$OA = 1$$이 x축과 각 α + β를 이루게 놓는다. $$A = (\cos(\alpha + \beta),\ \sin(\alpha + \beta))$$이다.
3. A에서 각 α인 반직선에 내린 수선의 발을 B로 둔다. 직각삼각형 OBA에서 $$OB = \cos\beta$$, $$BA = \sin\beta$$이다.
4. B의 좌표를 구한다. OB의 길이가 $$\cos\beta$$이고 x축과 이루는 각이 α이다.

$$
B = (\cos\alpha\,\cos\beta,\ \sin\alpha\,\cos\beta)
$$

5. B를 지나는 수평선과 A를 지나는 수직선이 만나는 점을 H로 둔다.
6. $$\angle HAB = \alpha$$임을 확인한다. AB는 OB에 수직이고 AH는 x축에 수직이다. 두 변이 각각 수직인 두 각은 크기가 같다.
7. 직각삼각형 AHB의 변을 구한다. 빗변이 $$\sin\beta$$이고 A의 각이 α이다.

$$
AH = \cos\alpha\,\sin\beta, \qquad HB = \sin\alpha\,\sin\beta
$$

8. A의 좌표를 B의 좌표에서 구한다. A의 y좌표는 B의 y좌표에 AH를 더한 값이고, x좌표는 B의 x좌표에서 HB를 뺀 값이다.

$$
\sin(\alpha + \beta) = \sin\alpha\,\cos\beta + \cos\alpha\,\sin\beta, \qquad \cos(\alpha + \beta) = \cos\alpha\,\cos\beta - \sin\alpha\,\sin\beta
$$

<figure>
<div class="nv-player" data-nv="trig-stacked-triangles" aria-label="Animation: a right triangle with hypotenuse OB equal to cos beta at angle alpha, and on top of it a right triangle with hypotenuse BA equal to sin beta; the height of A is sin alpha cos beta plus cos alpha sin beta and its x-coordinate is cos alpha cos beta minus sin alpha sin beta, which equal sin and cos of alpha plus beta as both angles change"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>빗변이 1 이고 각이 α + β 인 직각삼각형을 두 직각삼각형으로 나눈 그림. A 는 B 보다 위에 있으므로 sin 에는 더하기가, B 보다 왼쪽에 있으므로 cos 에는 빼기가 들어간다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 그림은 α, β, α + β가 모두 예각일 때만 그릴 수 있다. 모든 각에 대한 증명은 3.A 와 3.B 가 맡는다.
</div>

### D. 배각 항등식

$$
\sin 2\theta = 2\sin\theta\,\cos\theta
$$

$$
\cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta
$$

$$
\tan 2\theta = \frac{2\tan\theta}{1 - \tan^2\theta} \qquad (\cos\theta \neq 0,\ \cos 2\theta \neq 0)
$$

1. 배각(double angle) 항등식은 합의 식에서 $$\phi = \theta$$로 놓은 경우이다.
2. sin을 증명한다. 3.B.2 의 식에 $$\phi = \theta$$를 넣는다.

$$
\sin 2\theta = \sin(\theta + \theta) = \sin\theta\,\cos\theta + \cos\theta\,\sin\theta = 2\sin\theta\,\cos\theta
$$

3. cos의 첫째 꼴을 증명한다. 3.B.1 의 식에 $$\phi = \theta$$를 넣는다.

$$
\cos 2\theta = \cos\theta\,\cos\theta - \sin\theta\,\sin\theta = \cos^2\theta - \sin^2\theta
$$

4. cos의 둘째 꼴을 얻는다. $$\sin^2\theta = 1 - \cos^2\theta$$를 넣는다.

$$
\cos 2\theta = \cos^2\theta - (1 - \cos^2\theta) = 2\cos^2\theta - 1
$$

5. cos의 셋째 꼴을 얻는다. $$\cos^2\theta = 1 - \sin^2\theta$$를 넣는다.

$$
\cos 2\theta = (1 - \sin^2\theta) - \sin^2\theta = 1 - 2\sin^2\theta
$$

6. tan을 증명한다. 3.B.4 의 식에 $$\phi = \theta$$를 넣는다.

$$
\tan 2\theta = \frac{\tan\theta + \tan\theta}{1 - \tan\theta\,\tan\theta} = \frac{2\tan\theta}{1 - \tan^2\theta}
$$

7. tan의 조건을 확인한다. $$\tan\theta$$가 정의되려면 $$\cos\theta \neq 0$$, $$\tan 2\theta$$가 정의되려면 $$\cos 2\theta \neq 0$$이어야 한다. $$\cos\theta \neq 0$$일 때 분모는 다음과 같으므로, 분모가 0이 아닐 조건은 $$\cos 2\theta \neq 0$$과 같다.

$$
1 - \tan^2\theta = \frac{\cos^2\theta - \sin^2\theta}{\cos^2\theta} = \frac{\cos 2\theta}{\cos^2\theta}
$$

8. $$\sin 2\theta = 2\sin\theta\,\cos\theta$$를 넓이로 확인한다. 범위는 $$0 < 2\theta < \pi$$이다.
   1. 두 변이 1이고 끼인각이 2θ인 이등변삼각형 OUV를 잡는다.
   2. O의 각을 이등분하는 선은 밑변 UV를 수직이등분한다. 그 발을 M으로 두면 $$UV = 2\sin\theta$$, $$OM = \cos\theta$$이다.
   3. 밑변을 UV로 보면 넓이는 $$\tfrac{1}{2}\cdot 2\sin\theta\cdot\cos\theta = \sin\theta\,\cos\theta$$이다.
   4. 밑변을 OU = 1로 보면 높이가 $$\sin 2\theta$$이므로 넓이는 $$\tfrac{1}{2}\sin 2\theta$$이다.
   5. 두 값이 같으므로 $$\sin 2\theta = 2\sin\theta\,\cos\theta$$이다.

<figure>
<div class="nv-player" data-nv="trig-double-area" aria-label="Animation: the isosceles triangle OUV with two sides of length 1 and apex angle 2 theta drawn twice; on the left its area is half of base UV equal to 2 sin theta times height OM equal to cos theta, on the right half of base OU equal to 1 times height sin 2 theta; the two areas stay equal as theta changes, also when 2 theta is obtuse"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>같은 이등변삼각형 OUV (두 변 1, 끼인각 2θ)의 넓이를 두 가지 밑변으로 구한다. 왼쪽은 밑변 UV = 2 sin θ, 높이 OM = cos θ 이고, 오른쪽은 밑변 OU = 1, 높이 sin 2θ 이다. 2θ 가 둔각이 되면 오른쪽 그림에서 수선의 발이 O 의 왼쪽으로 넘어간다.</figcaption>
</figure>

### E. 반각 항등식

$$
\sin^2\theta = \frac{1 - \cos 2\theta}{2}, \qquad \cos^2\theta = \frac{1 + \cos 2\theta}{2}, \qquad \tan^2\theta = \frac{1 - \cos 2\theta}{1 + \cos 2\theta}\ \ (\cos 2\theta \neq -1)
$$

1. 이 세 식은 제곱(차수 2)을 $$\cos 2\theta$$(차수 1)로 바꾸므로 차수 낮추기 공식(power-reducing formulas)이라고도 한다. 각 θ를 2θ의 반으로 보면 반각의 값을 $$\cos 2\theta$$로 나타낸 식이다.
2. 첫째 식을 증명한다. $$\cos 2\theta = 1 - 2\sin^2\theta$$를 $$\sin^2\theta$$에 대해 푼다.

$$
2\sin^2\theta = 1 - \cos 2\theta \quad\Longrightarrow\quad \sin^2\theta = \frac{1 - \cos 2\theta}{2}
$$

3. 둘째 식을 증명한다. $$\cos 2\theta = 2\cos^2\theta - 1$$을 $$\cos^2\theta$$에 대해 푼다.

$$
2\cos^2\theta = 1 + \cos 2\theta \quad\Longrightarrow\quad \cos^2\theta = \frac{1 + \cos 2\theta}{2}
$$

4. 셋째 식을 증명한다. $$\cos\theta \neq 0$$이면 $$\tan^2\theta = \dfrac{\sin^2\theta}{\cos^2\theta}$$이다. 앞의 두 식을 넣고 분자와 분모의 $$\tfrac{1}{2}$$을 약분한다.

$$
\tan^2\theta = \frac{(1 - \cos 2\theta)/2}{(1 + \cos 2\theta)/2} = \frac{1 - \cos 2\theta}{1 + \cos 2\theta}
$$

5. 조건을 확인한다. 둘째 식에서 $$\cos\theta = 0$$은 $$1 + \cos 2\theta = 0$$, 곧 $$\cos 2\theta = -1$$과 같다. 따라서 조건을 $$\cos 2\theta \neq -1$$로 쓸 수 있다.
6. 원주각으로 확인한다. 범위는 $$0 < \theta < \tfrac{\pi}{2}$$이다. 단위원의 지름의 양 끝을 $$A = (-1, 0)$$, $$B = (1, 0)$$로, 원 위의 점을 $$P = P(2\theta)$$로, P에서 지름에 내린 수선의 발을 $$H = (\cos 2\theta, 0)$$으로 둔다.
   1. 삼각형 AOP는 $$OA = OP = 1$$인 이등변삼각형이므로 두 밑각이 같다. 외각 $$\angle POB = 2\theta$$는 두 밑각의 합이므로 $$\angle PAB = \theta$$이다.
   2. AB가 지름이므로 $$\angle APB = \tfrac{\pi}{2}$$이다. 직각삼각형 APB의 빗변이 $$AB = 2$$이므로 $$AP = 2\cos\theta$$, $$BP = 2\sin\theta$$이다.
   3. 직각삼각형 AHP에서 $$AH = AP\cos\theta = 2\cos^2\theta$$이다. 좌표로는 $$AH = \cos 2\theta - (-1) = 1 + \cos 2\theta$$이다. 따라서 $$2\cos^2\theta = 1 + \cos 2\theta$$이다.
   4. 직각삼각형 BHP에서 B의 각은 $$\tfrac{\pi}{2} - \theta$$이므로 $$HB = BP\cos(\tfrac{\pi}{2} - \theta) = 2\sin^2\theta$$이다. 좌표로는 $$HB = 1 - \cos 2\theta$$이다. 따라서 $$2\sin^2\theta = 1 - \cos 2\theta$$이다.
   5. 직각삼각형 AHP에서 $$\tan\theta = \dfrac{PH}{AH} = \dfrac{\sin 2\theta}{1 + \cos 2\theta}$$이다. 이것을 제곱하고 $$\sin^2 2\theta = (1 - \cos 2\theta)(1 + \cos 2\theta)$$를 쓰면 셋째 식이 된다.

<figure>
<div class="nv-player" data-nv="trig-inscribed-half" aria-label="Animation: on a unit semicircle with diameter AB, the point P at central angle 2 theta gives the inscribed angle theta at A and a right angle at P; the foot H of the perpendicular from P splits the diameter into AH equal to 1 plus cos 2 theta, which is 2 cos squared theta, and HB equal to 1 minus cos 2 theta, which is 2 sin squared theta"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>반지름 1 인 원의 지름 AB 와 점 P = P(2θ). 중심각이 2θ 이면 원주각은 θ 이다. 수선의 발 H 는 지름을 AH = 1 + cos 2θ = 2 cos²θ 와 HB = 1 − cos 2θ = 2 sin²θ 로 나눈다.</figcaption>
</figure>

7. 반각 공식의 제곱근 꼴을 얻는다. 세 식에서 θ 대신 $$\tfrac{u}{2}$$를 넣으면 $$2\theta = u$$이다. 양변에 제곱근을 취한다.

$$
\sin\frac{u}{2} = \pm\sqrt{\frac{1 - \cos u}{2}}, \qquad \cos\frac{u}{2} = \pm\sqrt{\frac{1 + \cos u}{2}}, \qquad \tan\frac{u}{2} = \pm\sqrt{\frac{1 - \cos u}{1 + \cos u}}
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$\sqrt{x^2} = \lvert x\rvert$$이므로 제곱근은 크기만 알려 준다. 부호 ±는 두 값을 모두 뜻하는 것이 아니라, $$\tfrac{u}{2}$$가 놓인 사분면에서 하나로 정해진다. u가 놓인 사분면이 아니라 $$\tfrac{u}{2}$$가 놓인 사분면을 본다.
</div>

## 4. 시험 및 검사

### A. 현의 길이

1. $$\theta = 125^\circ$$, $$\phi = 40^\circ$$를 넣는다. 3.A 의 그림의 처음 값이다.
2. $$AB^2$$을 좌표에서 계산한다. $$(\cos 125^\circ - \cos 40^\circ)^2 + (\sin 125^\circ - \sin 40^\circ)^2 = 1.825689$$이다.
3. $$DC^2$$을 계산한다. $$2 - 2\cos 85^\circ = 1.825689$$이다.
4. 항등식의 양변을 계산한다. $$\cos\theta\,\cos\phi + \sin\theta\,\sin\phi = -0.439385 + 0.526541 = 0.087156$$, $$\cos 85^\circ = 0.087156$$이다.
5. 판정: 소수 여섯째 자리까지 일치하므로 합격이다.

### B. 75°와 15°

1. $$75^\circ = 45^\circ + 30^\circ$$, $$15^\circ = 45^\circ - 30^\circ$$로 계산한다.

$$
\sin 75^\circ = \tfrac{\sqrt{2}}{2}\cdot\tfrac{\sqrt{3}}{2} + \tfrac{\sqrt{2}}{2}\cdot\tfrac{1}{2} = \tfrac{\sqrt{6} + \sqrt{2}}{4}, \qquad \cos 75^\circ = \tfrac{\sqrt{2}}{2}\cdot\tfrac{\sqrt{3}}{2} - \tfrac{\sqrt{2}}{2}\cdot\tfrac{1}{2} = \tfrac{\sqrt{6} - \sqrt{2}}{4}
$$

$$
\tan 75^\circ = \frac{1 + \tfrac{\sqrt{3}}{3}}{1 - \tfrac{\sqrt{3}}{3}} = 2 + \sqrt{3}, \qquad \tan 15^\circ = \frac{1 - \tfrac{\sqrt{3}}{3}}{1 + \tfrac{\sqrt{3}}{3}} = 2 - \sqrt{3}
$$

2. 직접 계산한 값과 비교한다.

| 값 | 공식의 결과 | 직접 계산 |
|---|---|---|
| $$\sin 75^\circ$$ | $$(\sqrt{6} + \sqrt{2})/4 = 0.965926$$ | 0.965926 |
| $$\cos 75^\circ$$ | $$(\sqrt{6} - \sqrt{2})/4 = 0.258819$$ | 0.258819 |
| $$\tan 75^\circ$$ | $$2 + \sqrt{3} = 3.732051$$ | 3.732051 |
| $$\tan 15^\circ$$ | $$2 - \sqrt{3} = 0.267949$$ | 0.267949 |

3. 판정: 네 값이 모두 일치하므로 합격이다. $$\sin 75^\circ = \cos 15^\circ$$인 것은 여각 항등식과 일치한다.

### C. 배각과 반각

1. $$\theta = 1.1$$ rad를 넣는다. $$2\theta = 2.2$$ rad는 둔각이다. $$\sin 1.1 = 0.891207$$, $$\cos 1.1 = 0.453596$$, $$\tan 1.1 = 1.964760$$이다.

| 항등식 | 좌변 | 우변 |
|---|---|---|
| $$\sin 2\theta = 2\sin\theta\,\cos\theta$$ | 0.808496 | 0.808496 |
| $$\cos 2\theta = \cos^2\theta - \sin^2\theta$$ | −0.588501 | −0.588501 |
| $$\tan 2\theta = \dfrac{2\tan\theta}{1 - \tan^2\theta}$$ | −1.373823 | −1.373823 |
| $$\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$$ | 0.794251 | 0.794251 |

2. 반각 공식으로 $$\sin 15^\circ$$를 구한다. $$u = 30^\circ$$이고 $$\tfrac{u}{2} = 15^\circ$$가 1사분면이므로 부호는 +이다.

$$
\sin 15^\circ = +\sqrt{\frac{1 - \cos 30^\circ}{2}} = \sqrt{\frac{1 - \tfrac{\sqrt{3}}{2}}{2}} = \frac{\sqrt{2 - \sqrt{3}}}{2} \approx 0.258819
$$

3. 4.B 의 $$\cos 75^\circ = \sin 15^\circ = 0.258819$$와 비교한다.
4. 판정: 두 방법의 값이 일치하므로 합격이다.

### D. 형식 검증

다음 관계를 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C 의 파일에 있다.

| 정리 | 내용 |
|---|---|
| `chord_sq` | $$AB^2 = 2 - 2(\cos\theta\,\cos\phi + \sin\theta\,\sin\phi)$$ (3.A.4) |
| `chord_sq_from_one` | $$DC^2 = 2 - 2\cos\alpha$$ (3.A.5) |
| `rotation_keeps_distance` | 원점 중심 회전은 두 점 사이 거리의 제곱을 바꾸지 않는다 (3.A.6) |
| `cos_sub_of_equal_chords` | 두 현의 길이가 같으면 $$\cos(\theta - \phi) = \cos\theta\,\cos\phi + \sin\theta\,\sin\phi$$ (3.A.7, 3.A.8) |
| `cos_difference`, `cos_sum`, `sin_sum`, `sin_difference`, `tan_sum`, `tan_difference` | 합·차 항등식 6개. `cos_sum` 부터는 3.B 와 같은 순서로 앞의 정리에서 유도한다 |
| `tan_sum_denominator` | $$1 - \tan\theta\,\tan\phi = \cos(\theta + \phi)/(\cos\theta\,\cos\phi)$$ (3.B.6) |
| `sin_double`, `cos_double`, `cos_double_cos`, `cos_double_sin`, `tan_double` | 배각 항등식 5개 (3.D) |
| `isosceles_area` | $$\tfrac{1}{2}\cdot 2\sin\theta\cdot\cos\theta = \tfrac{1}{2}\sin 2\theta$$ (3.D.8) |
| `sin_sq_half`, `cos_sq_half`, `tan_sq_half` | 반각 항등식 3개 (3.E) |
| `cos_ne_zero_iff` | $$\cos\theta \neq 0$$과 $$\cos 2\theta \neq -1$$은 동치 (3.E.5) |
| `tan_inscribed` | $$\tan\theta = \sin 2\theta/(1 + \cos 2\theta)$$ (3.E.6) |
| `abs_sin_half_angle`, `abs_cos_half_angle` | $$\lvert\sin\tfrac{u}{2}\rvert = \sqrt{(1 - \cos u)/2}$$, $$\lvert\cos\tfrac{u}{2}\rvert = \sqrt{(1 + \cos u)/2}$$ (3.E.7) |
| `sin_fifteen` | $$\sin\tfrac{\pi}{12} = \sqrt{2 - \sqrt{3}}/2$$ (4.C.2) |

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
3.A.6 의 "A가 D로, B가 C로 옮겨진다"는 단위원 위에서 각이 더해진다는 기하학적 사실이다. 형식 증명에서는 이 부분을 가정(`cos_sub_of_equal_chords` 의 전제)으로 두고 나머지 계산 단계를 확인했다. $$\cos(\theta - \phi)$$의 식 자체는 Mathlib의 `Real.cos_sub` [[4]](#ref-4)로 따로 확인된다.
</div>

### E. 주요 오개념

1. "$$\sin(\theta + \phi) = \sin\theta + \sin\phi$$이다." sin은 덧셈을 보존하지 않는다 (3.B 의 경고).
2. "$$\cos(\theta + \phi)$$에는 더하기가 들어간다." cos의 식은 부호가 반대이다. 3.C 의 그림에서 A가 B보다 왼쪽에 있기 때문이다.
3. "$$\sin 2\theta = 2\sin\theta$$이다." $$\theta = \tfrac{\pi}{2}$$이면 좌변은 0, 우변은 2이다.
4. "반각 공식의 ±는 두 값이 모두 답이라는 뜻이다." $$\tfrac{u}{2}$$의 사분면에서 하나로 정해진다 (3.E 의 경고).
5. "$$\tan(\theta + \phi)$$의 식은 모든 각에서 성립한다." $$\theta = \phi = \tfrac{\pi}{4}$$이면 분모가 0이고 $$\tan\tfrac{\pi}{2}$$는 정의되지 않는다 (3.B.6).
6. "그림 증명으로 충분하다." 3.C, 3.D.8, 3.E.6 의 그림은 예각 범위에서만 그릴 수 있다. 모든 각에 대한 증명은 3.A 의 좌표 계산이다.

## 5. 종료

### A. 결과 정리

1. $$\cos(\theta - \phi) = \cos\theta\,\cos\phi + \sin\theta\,\sin\phi$$는 두 현의 길이가 같다는 사실과 거리 공식에서 나온다.
2. φ를 −φ로 바꾸고 여각 항등식을 쓰면 $$\cos(\theta + \phi)$$, $$\sin(\theta \pm \phi)$$가 나오고, 나누면 $$\tan(\theta \pm \phi)$$가 나온다.
3. $$\phi = \theta$$로 놓으면 배각 항등식 5개가 나온다.
4. $$\cos 2\theta$$의 두 꼴을 $$\sin^2\theta$$와 $$\cos^2\theta$$에 대해 풀면 반각 항등식 3개가 나온다.

### B. 후속 작업

1. 합의 식과 차의 식을 더하거나 빼면 곱을 합으로 바꾸는 공식이 나온다. NOTE 12-40-04 에서 다룬다.
2. 합의 식은 회전 행렬의 곱 $$R(\theta)R(\phi) = R(\theta + \phi)$$와 같은 내용이다. 회전 행렬은 NOTE 12-05-02 와 NOTE 13-10-01 에서 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Stewart 외 | Stewart, J., Redlin, L. & Watson, S. *Precalculus: Mathematics for Calculus*, 7판, 7장 (Analytic Trigonometry). |
| <span id="ref-2">[2]</span> | DLMF §4.21 | NIST Digital Library of Mathematical Functions, [§4.21 Identities](https://dlmf.nist.gov/4.21). (i) Addition Formulas, (ii) Squares and Products, (iii) Multiples of the Argument. |
| <span id="ref-3">[3]</span> | OpenStax 7.2 | Abramson, J. *Precalculus 2e*, OpenStax, [7.2 Sum and Difference Identities](https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities). 단위원 위 두 현의 길이를 거리 공식으로 비교해 차의 cos을 유도한다. |
| <span id="ref-4">[4]</span> | Mathlib | The mathlib Community, [Mathlib](https://github.com/leanprover-community/mathlib4), Lean 4 수학 라이브러리. `Real.cos_sub`, `Real.sin_sq_add_cos_sq`, `Real.cos_pi_div_two_sub`, `Real.sqrt_sq_eq_abs`, `Real.cos_pi_div_six` 를 사용했다. |
| <span id="ref-5">[5]</span> | OpenStax 7.3 | Abramson, J. *Precalculus 2e*, OpenStax, 7.3 Double-Angle, Half-Angle, and Reduction Formulas. |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 호도법, 단위원 정의, 그래프 |
| NOTE 12-40-02 | [삼각함수의 기본 항등식]({{ '/notes/basic-trigonometric-identities/' | relative_url }}). Pythagoras, 우함수·기함수, 여각 항등식 |
| NOTE 12-40-04 | [삼각함수의 곱과 합 공식]({{ '/notes/trigonometric-product-and-sum-formulas/' | relative_url }}). 곱을 합으로, 합을 곱으로 |
| NOTE 12-05-02 | [도형의 이동과 회전]({{ '/notes/plane-transformations-and-rotation/' | relative_url }}). 회전과 거리 보존 |
| NOTE 13-10-01 | [행렬]({{ '/notes/matrix/' | relative_url }}). 일차변환으로서의 행렬 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-trigid.js' | relative_url }}"></script>
