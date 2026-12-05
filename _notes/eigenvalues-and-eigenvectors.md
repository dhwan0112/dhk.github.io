---
note: "13-20-01"
subject: Math
order: 60
date: 2026-12-05
title: "고유값과 고유벡터"
tags: [Math, Linear Algebra, Eigenvalue, Eigenvector, Diagonalization]
prerequisites: [matrix, matrix-operations-basic, matrix-operations-intermediate]
related: [matrix-operations-advanced, schrodinger-equation, ligand-field-theory, crystal-field-theory, bloch-theorem]
description: "고유벡터는 행렬을 곱해도 방향이 바뀌지 않는 벡터이고, 고유값은 그때 늘어나는 배율이다. 특성 방정식 det(A − λI) = 0 으로 고유값을 구하고, 고유벡터를 기저로 잡아 행렬을 대각화한다. 실근이 없는 경우와 중근인 경우, 대칭행렬의 고유값이 실수이고 고유벡터가 수직인 이유, 거듭제곱법의 수렴을 다룬다."
---

NOTE 13-20-01 · 고유값과 고유벡터
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 정사각행렬의 고유값(eigenvalue)과 고유벡터(eigenvector)를 정의하고 계산 절차를 정한다.
2. 고유벡터를 기저로 잡아 행렬을 대각행렬로 바꾸는 대각화(diagonalization)를 다룬다.
3. 대칭행렬의 고유값과 고유벡터가 가지는 성질을 정리한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
eigen은 "고유의, 자신의"를 뜻하는 독일어다. eigenvalue는 고유값, 고윳값, 고유치로 옮기며 이 노트는 고유값으로 적는다. 영어 문헌의 characteristic value, proper value도 같은 뜻이다.
</div>

### B. 적용 범위

1. 계산 예는 2 × 2 실수 행렬을 쓴다. 정의와 절차는 n × n 행렬에 그대로 적용한다.
2. 고유값이 복소수가 되는 경우는 3.F 에서 결과만 다룬다.
3. Jordan 표준형, 일반화 고유벡터, QR 알고리즘은 다루지 않는다.

### C. 결과 요약

1. $$A\mathbf{v} = \lambda\mathbf{v}$$이고 $$\mathbf{v} \ne \mathbf{0}$$이면 λ는 A의 고유값, $$\mathbf{v}$$는 그 고유벡터다.
2. 고유값은 특성 방정식 $$\det(A - \lambda I) = 0$$의 근이다.
3. 2 × 2 행렬의 특성 방정식은 $$\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$$이다.
4. 고유값의 합은 대각합, 곱은 행렬식이다.
5. 일차독립인 고유벡터 n개를 열로 세운 P에 대해 $$P^{-1}AP = D$$는 고유값을 대각 성분으로 가지는 대각행렬이다.
6. $$A^k = PD^kP^{-1}$$이다.
7. 고유값이 모두 다르면 대각화할 수 있다. 중근이면 고유벡터가 모자랄 수 있다.
8. 실수 대칭행렬의 고유값은 모두 실수이고, 서로 다른 고유값의 고유벡터는 수직이다.
9. 임의의 벡터에 A를 반복해 곱하면 절댓값이 가장 큰 고유값의 고유벡터 방향으로 수렴한다.

## 2. 준비 정보

### A. 필요한 개념

1. 행렬과 벡터의 곱, 일차변환, 단위행렬을 알아야 한다. [행렬]({{ '/notes/matrix/' | relative_url }})과 [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }})에 있다.
2. 행렬식, 역행렬, "$$A\mathbf{x} = \mathbf{0}$$이 0이 아닌 해를 가질 조건은 $$\det A = 0$$"이라는 사실을 알아야 한다. [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }})에 있다.
3. 3.E 의 대각화는 닮음 변환의 특수한 경우다. 닮음은 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})에 있다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 특성 다항식의 근과 거듭제곱법의 반복을 그 자리에서 계산한다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-linalg.js`]({{ '/assets/js/notesviz-linalg.js' | relative_url }}) | 애니메이션 코드. `eigen-directions`, `eigen-grid`, `char-poly`, `power-iteration` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 정의

1. n × n 행렬 A에 대해 다음을 만족하는 수 λ와 영벡터가 아닌 벡터 $$\mathbf{v}$$가 있으면, λ를 A의 고유값, $$\mathbf{v}$$를 λ에 대응하는 고유벡터라 한다.

$$
A\mathbf{v} = \lambda\mathbf{v}, \qquad \mathbf{v} \ne \mathbf{0}
$$

2. 뜻을 읽는다. 대부분의 벡터는 A를 곱하면 방향이 바뀐다. 고유벡터는 방향이 그대로이고 길이만 λ배가 되는 벡터다.
   1. $$\lambda > 1$$이면 늘어나고, $$0 < \lambda < 1$$이면 줄어든다.
   2. $$\lambda < 0$$이면 반대 방향을 향한다. 같은 직선 위에 있으므로 고유벡터다.
   3. $$\lambda = 0$$이면 $$A\mathbf{v} = \mathbf{0}$$이다. 0은 고유값이 될 수 있다.
3. $$\mathbf{v} = \mathbf{0}$$을 제외하는 이유를 확인한다. $$A\mathbf{0} = \lambda\mathbf{0}$$은 모든 λ에서 성립하므로 아무 정보도 주지 않는다.
4. 고유벡터의 상수배도 고유벡터다. $$A(c\mathbf{v}) = cA\mathbf{v} = \lambda(c\mathbf{v})$$이다. 고유값이 정하는 것은 벡터 하나가 아니라 원점을 지나는 직선(일반적으로 부분공간)이다.

<figure>
<div class="nv-player" data-nv="eigen-directions" aria-label="Animation: a unit vector x turns from 0 to 180 degrees while its image Ax under the matrix with rows (2, 1) and (1, 2) moves round an ellipse; a lower graph shows the angle by which Ax is turned away from x, which starts at 26.6 degrees, is zero at 45 degrees where Ax equals 3x, reaches minus 26.6 degrees at 90 degrees and is zero again at 135 degrees where Ax equals x"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 단위 벡터 x를 0° 에서 180° 까지 돌리며 A = [2 1; 1 2] 를 곱한 Ax를 함께 그린다. 아래 그래프는 Ax가 x에서 돌아간 각이다. 이 각이 0이 되는 45° 와 135° 에서 Ax는 x와 같은 직선 위에 있고, 길이는 각각 3배와 1배다.</figcaption>
</figure>

### B. 특성 방정식

1. A.1 의 식을 한쪽으로 모은다. $$\lambda\mathbf{v} = \lambda I\mathbf{v}$$이므로 다음과 같다.

$$
(A - \lambda I)\,\mathbf{v} = \mathbf{0}
$$

2. 이 식은 계수 행렬이 $$A - \lambda I$$인 연립일차방정식이다. $$\mathbf{v} \ne \mathbf{0}$$인 해가 있을 조건은 계수 행렬이 특이행렬인 것이다.

$$
\det(A - \lambda I) = 0
$$

3. 좌변은 λ의 n차 다항식이다. 이를 특성 다항식(characteristic polynomial) $$p(\lambda)$$, 위 식을 특성 방정식이라 한다.
4. 2 × 2 행렬에서 전개한다.

$$
\det\begin{pmatrix} a - \lambda & b \\ c & d - \lambda \end{pmatrix} = \lambda^2 - (a + d)\lambda + (ad - bc) = \lambda^2 - (\operatorname{tr}A)\,\lambda + \det A
$$

5. 계산 절차를 정한다.
   1. $$\det(A - \lambda I) = 0$$을 풀어 고유값을 모두 구한다.
   2. 고유값마다 $$(A - \lambda I)\mathbf{v} = \mathbf{0}$$을 풀어 고유벡터를 구한다.
   3. $$A\mathbf{v}$$를 직접 계산해 $$\lambda\mathbf{v}$$와 같은지 확인한다.

### C. 계산 예

1. 다음 행렬의 고유값과 고유벡터를 구한다.

$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}
$$

2. 특성 방정식을 푼다. $$\operatorname{tr}A = 4$$, $$\det A = 3$$이다.

$$
\lambda^2 - 4\lambda + 3 = (\lambda - 3)(\lambda - 1) = 0 \qquad\Longrightarrow\qquad \lambda_1 = 3, \quad \lambda_2 = 1
$$

3. $$\lambda_1 = 3$$의 고유벡터를 구한다.

$$
(A - 3I)\,\mathbf{v} = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \mathbf{0} \qquad\Longrightarrow\qquad v_1 = v_2
$$

   1. 두 행이 같은 조건을 준다. 계수 행렬이 특이행렬이므로 당연하다.
   2. 대표로 $$\mathbf{v}_1 = (1, 1)$$을 고른다.

4. $$\lambda_2 = 1$$의 고유벡터를 구한다.

$$
(A - I)\,\mathbf{v} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \mathbf{0} \qquad\Longrightarrow\qquad v_2 = -v_1
$$

   1. 대표로 $$\mathbf{v}_2 = (1, -1)$$을 고른다.

5. 확인한다. $$A(1, 1) = (3, 3) = 3\,(1, 1)$$, $$A(1, -1) = (1, -1) = 1\,(1, -1)$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$(A - \lambda I)\mathbf{v} = \mathbf{0}$$을 풀었는데 $$\mathbf{v} = \mathbf{0}$$만 나오면 λ가 틀린 것이다. 고유값을 정확히 넣었다면 방정식 가운데 적어도 하나는 나머지와 같은 조건이 되어 해가 직선 전체로 남는다.
</div>

### D. 대각합, 행렬식과의 관계

1. 특성 다항식을 근으로 인수분해한다. n차 다항식은 중복도를 세면 복소수 범위에서 근이 n개다.

$$
p(\lambda) = \det(A - \lambda I) = (\lambda_1 - \lambda)(\lambda_2 - \lambda)\cdots(\lambda_n - \lambda)
$$

2. $$\lambda = 0$$을 넣는다.

$$
\det A = \lambda_1\lambda_2\cdots\lambda_n
$$

3. $$\lambda^{n-1}$$의 계수를 양변에서 비교한다.

$$
\operatorname{tr}A = \lambda_1 + \lambda_2 + \cdots + \lambda_n
$$

4. 따라서 A가 특이행렬인 것과 0이 A의 고유값인 것은 같은 조건이다.
5. 3.C 의 예에서 $$3 + 1 = 4 = \operatorname{tr}A$$, $$3\cdot 1 = 3 = \det A$$이다.
6. 삼각행렬과 대각행렬의 고유값은 주대각 성분이다. $$A - \lambda I$$도 삼각행렬이고 그 행렬식이 주대각 성분의 곱 $$\prod(a_{ii} - \lambda)$$이기 때문이다.

### E. 대각화

1. n × n 행렬 A가 일차독립인 고유벡터 $$\mathbf{v}_1, \ldots, \mathbf{v}_n$$을 가진다고 하자. 이들을 열로 세운 행렬을 P, 고유값을 같은 순서로 대각선에 놓은 대각행렬을 D로 둔다.

$$
P = \begin{pmatrix} \mathbf{v}_1 & \mathbf{v}_2 & \cdots & \mathbf{v}_n \end{pmatrix}, \qquad D = \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix}
$$

2. AP를 열 단위로 계산한다. j번째 열은 $$A\mathbf{v}_j = \lambda_j\mathbf{v}_j$$이고, 이는 PD의 j번째 열이다.

$$
AP = PD
$$

3. 열들이 일차독립이므로 P는 가역이다. 양변에 $$P^{-1}$$을 곱한다.

$$
P^{-1}AP = D, \qquad A = PDP^{-1}
$$

4. 뜻을 읽는다. 고유벡터를 기저로 잡으면 A는 축마다 $$\lambda_j$$배 하는 늘이기가 된다. 대각화는 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})의 닮음 변환에서 기저를 고유벡터로 고른 경우다.
5. 3.C 의 예에 적용한다.

$$
P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}
$$

6. 거듭제곱에 쓴다. $$A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}$$이고, 같은 방식으로 다음이 성립한다.

$$
A^k = PD^kP^{-1}
$$

7. 3.C 의 예에서는 다음과 같다.

$$
A^k = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^k & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^k + 1 & 3^k - 1 \\ 3^k - 1 & 3^k + 1 \end{pmatrix}
$$

8. 같은 방식으로 다항식과 급수에도 쓴다. 행렬 지수함수는 $$e^{A} = Pe^{D}P^{-1}$$이고 $$e^{D}$$는 대각 성분이 $$e^{\lambda_j}$$인 대각행렬이다.
9. 대각화할 수 있는 조건을 적는다.
   1. A가 일차독립인 고유벡터 n개를 가지는 것이 필요충분조건이다.
   2. 서로 다른 고유값에 대응하는 고유벡터는 일차독립이다. 따라서 고유값 n개가 모두 다르면 대각화할 수 있다.
   3. 고유값이 중복되면 고유벡터가 n개에 못 미칠 수 있다. 3.F 에 예가 있다.

<figure>
<div class="nv-player" data-nv="eigen-grid" aria-label="Animation in two parts for the matrix with rows (2, 1) and (1, 2): first a square grid is carried from the identity to the matrix and its cells are sheared into parallelograms while the vectors (1, 1) and (1, -1) stay on their own lines; then the same motion is shown with a grid drawn along those two eigenvectors, whose cells only stretch by a factor of 3 along (1, 1) and stay unchanged along (1, -1)"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 같은 변환 A = [2 1; 1 2] 를 두 격자로 본다. 전반부는 e₁, e₂ 방향의 격자다. 칸이 평행사변형으로 찌그러지고 e₁은 26.6° 돌아가지만, v₁ = (1, 1) 과 v₂ = (1, −1) 은 점선 위에 남는다. 후반부는 v₁, v₂ 방향의 격자다. 칸은 찌그러지지 않고 v₁ 방향으로만 3배 늘어난다.</figcaption>
</figure>

### F. 실근이 없는 경우와 중근

1. 실수 행렬의 특성 방정식이 실근을 가지지 않을 수 있다. 90° 회전 행렬에서 확인한다.

$$
J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad \lambda^2 + 1 = 0, \qquad \lambda = \pm i
$$

2. 회전은 모든 실수 벡터의 방향을 바꾸므로 실수 고유벡터가 없다. 복소수 범위에서는 고유벡터 $$(1, \mp i)$$가 있다.
3. 일반적인 각 θ의 회전 행렬의 고유값은 $$\cos\theta \pm i\sin\theta = e^{\pm i\theta}$$이다. 절댓값이 1이며, 직교 행렬이 길이를 보존하는 것과 일치한다.
4. 특성 방정식이 중근을 가지는 경우를 층밀림 행렬에서 확인한다.

$$
S = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}, \qquad (\lambda - 2)^2 = 0, \qquad \lambda = 2 \ (\text{중근})
$$

5. 고유벡터를 구한다. $$(S - 2I)\mathbf{v} = \mathbf{0}$$은 $$v_2 = 0$$을 주므로 고유벡터는 $$(1, 0)$$의 상수배뿐이다.
6. 일차독립인 고유벡터가 하나뿐이므로 S는 대각화할 수 없다. 이런 행렬을 결함 행렬(defective matrix)이라 한다.
7. 중근이라고 항상 고유벡터가 모자라는 것은 아니다. $$2I$$는 고유값이 2(중근)이고 모든 벡터가 고유벡터다.
8. 세 경우를 한 식으로 본다. $$A(c) = \begin{pmatrix} 2 & 1 \\ c & 2 \end{pmatrix}$$의 특성 방정식은 $$(\lambda - 2)^2 = c$$이다.

| c | 고유값 | 고유벡터 |
|---|---|---|
| $$c > 0$$ | $$2 \pm \sqrt{c}$$ (서로 다른 실수) | $$(1, \sqrt{c})$$, $$(1, -\sqrt{c})$$ |
| $$c = 0$$ | 2 (중근) | $$(1, 0)$$ 하나 |
| $$c < 0$$ | $$2 \pm i\sqrt{-c}$$ (켤레 복소수) | 실수 고유벡터 없음 |

<figure>
<div class="nv-player" data-nv="char-poly" aria-label="Animation: for the matrix with rows (2, 1) and (c, 2) the entry c falls from 1 to minus 0.8; the upper panel shows the unit circle, its image ellipse and the two eigenvector lines, which close up and merge into the x axis at c = 0 and then disappear; the lower graph shows the characteristic polynomial, a parabola with vertex at lambda = 2 that rises so that its two roots 2 plus or minus the square root of c meet at 2 and then leave the axis"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. A(c) = [2 1; c 2] 에서 c를 1 에서 −0.8 까지 내린다. 위 그림의 굵은 선은 고유벡터 방향, 타원은 단위원의 상이다. 아래 그래프는 특성 다항식 p(λ) = (λ − 2)² − c 와 그 근이다. c = 0 에서 두 근이 2 에서 만나고 두 고유벡터 직선이 하나로 겹친다. c &lt; 0 에서는 포물선이 축 위로 올라가 실근과 실수 고유벡터가 없다.</figcaption>
</figure>

### G. 대칭행렬

1. 실수 대칭행렬($$A^{\mathsf T} = A$$)은 다음 세 성질을 가진다.
   1. 고유값이 모두 실수다.
   2. 서로 다른 고유값에 대응하는 고유벡터는 서로 수직이다.
   3. 고유값의 중복과 무관하게, 서로 수직이고 길이가 1인 고유벡터 n개를 항상 고를 수 있다.
2. G.1(a) 를 확인한다. $$A\mathbf{v} = \lambda\mathbf{v}$$, $$\mathbf{v} \ne \mathbf{0}$$이라 하자. 성분이 복소수일 수 있으므로 켤레 전치 $$\mathbf{v}^\dagger$$를 쓴다.
   1. 왼쪽에 $$\mathbf{v}^\dagger$$를 곱한다. $$\mathbf{v}^\dagger A\mathbf{v} = \lambda\,\mathbf{v}^\dagger\mathbf{v}$$이다.
   2. 좌변의 켤레 전치를 취한다. $$(\mathbf{v}^\dagger A\mathbf{v})^\dagger = \mathbf{v}^\dagger A^\dagger\mathbf{v} = \mathbf{v}^\dagger A\mathbf{v}$$이다. 실수 대칭행렬은 $$A^\dagger = A$$이기 때문이다.
   3. 1 × 1 행렬이 자신의 켤레와 같으므로 $$\mathbf{v}^\dagger A\mathbf{v}$$는 실수다.
   4. $$\mathbf{v}^\dagger\mathbf{v} = \sum\lvert v_i\rvert^2$$은 양의 실수다. 따라서 λ는 실수다.
3. 이 논증은 $$A^\dagger = A$$만 썼다. 따라서 Hermitian 행렬의 고유값도 모두 실수다.
4. G.1(b) 를 확인한다. $$A\mathbf{u} = \lambda\mathbf{u}$$, $$A\mathbf{v} = \mu\mathbf{v}$$, $$\lambda \ne \mu$$라 하자.
   1. $$\mathbf{u}^{\mathsf T}A\mathbf{v}$$를 두 가지로 계산한다. A를 오른쪽에 작용시키면 $$\mu\,\mathbf{u}^{\mathsf T}\mathbf{v}$$이다.
   2. $$\mathbf{u}^{\mathsf T}A = (A^{\mathsf T}\mathbf{u})^{\mathsf T} = (A\mathbf{u})^{\mathsf T} = \lambda\mathbf{u}^{\mathsf T}$$이므로 왼쪽에 작용시키면 $$\lambda\,\mathbf{u}^{\mathsf T}\mathbf{v}$$이다.
   3. 두 값이 같으므로 $$(\lambda - \mu)\,\mathbf{u}^{\mathsf T}\mathbf{v} = 0$$이고, $$\lambda \ne \mu$$이므로 $$\mathbf{u}^{\mathsf T}\mathbf{v} = 0$$이다.
5. G.1(c) 는 스펙트럼 정리(spectral theorem)다. 길이 1인 수직 고유벡터를 열로 세운 행렬 Q는 직교 행렬이므로 $$Q^{-1} = Q^{\mathsf T}$$이고 다음과 같이 적는다.

$$
A = QDQ^{\mathsf T}
$$

6. 3.C 의 예에 적용한다. A는 대칭이고 고유벡터 $$(1, 1)$$, $$(1, -1)$$의 내적은 0이다. 길이를 1로 맞춘다.

$$
Q = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad A = Q\begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}Q^{\mathsf T}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
그림 1의 타원은 스펙트럼 정리를 그린 것이다. 대칭행렬은 단위원을 타원으로 보내고, 타원의 두 주축이 고유벡터 방향, 반지름이 고유값의 절댓값이다. 대칭이 아닌 행렬에서는 타원의 주축과 고유벡터 방향이 일치하지 않는다. 그림 3의 c ≠ 1 인 경우가 그 예다.
</div>

### H. 거듭제곱법

1. 큰 행렬에서는 특성 다항식을 풀지 않고 반복 계산으로 고유값을 구한다. 가장 단순한 방법이 거듭제곱법(power iteration)이다.
2. A가 대각화 가능하고 고유값의 절댓값이 $$\lvert\lambda_1\rvert > \lvert\lambda_2\rvert \ge \cdots$$라 하자. 출발 벡터를 고유벡터로 전개한다.

$$
\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_n\mathbf{v}_n
$$

3. A를 k번 곱한다. 각 고유벡터 성분에 $$\lambda_j^{\,k}$$이 곱해진다.

$$
A^k\mathbf{x}_0 = \lambda_1^{\,k}\Bigl[c_1\mathbf{v}_1 + c_2\Bigl(\frac{\lambda_2}{\lambda_1}\Bigr)^{k}\mathbf{v}_2 + \cdots\Bigr]
$$

4. $$c_1 \ne 0$$이면 괄호 안의 둘째 항부터는 $$\lvert\lambda_2/\lambda_1\rvert^k$$의 비율로 0에 가까워진다. 방향이 $$\mathbf{v}_1$$으로 수렴한다.
5. 절차를 정한다.
   1. 출발 벡터 $$\mathbf{x}_0$$을 고른다.
   2. $$\mathbf{y} = A\mathbf{x}_k$$를 계산한다.
   3. 길이로 나눠 $$\mathbf{x}_{k+1} = \mathbf{y}/\lvert\mathbf{y}\rvert$$로 둔다. 수가 넘치거나 0으로 꺼지는 것을 막는다.
   4. 고유값의 추정값으로 Rayleigh 몫 $$\mathbf{x}_k^{\mathsf T}A\mathbf{x}_k$$를 계산한다($$\lvert\mathbf{x}_k\rvert = 1$$).
   5. 변화가 허용 오차보다 작아질 때까지 (b) ~ (d) 를 반복한다.
6. 3.C 의 A와 $$\mathbf{x}_0 = (1, 0)$$에 적용한다. $$\mathbf{x}_0 = \tfrac{1}{2}\mathbf{v}_1 + \tfrac{1}{2}\mathbf{v}_2$$이므로 $$A^k\mathbf{x}_0 = \tfrac{1}{2}(3^k\mathbf{v}_1 + \mathbf{v}_2)$$이다. $$\mathbf{v}_2$$ 성분의 상대 크기는 $$(1/3)^k$$이다.

<figure>
<div class="nv-player" data-nv="power-iteration" aria-label="Animation: starting from the unit vector (1, 0), the matrix with rows (2, 1) and (1, 2) is applied and the result normalised ten times; the vector swings toward the eigenvector direction (1, 1), and a lower graph on a logarithmic scale shows the tangent of the remaining angle falling along the line one third to the power k, from 1 to about 1.7 times ten to the minus five, while the Rayleigh quotient approaches 3"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 거듭제곱법. x₀ = (1, 0) 에서 출발해 A = [2 1; 1 2] 를 곱하고 길이를 1로 맞추는 일을 열 번 반복한다. 벡터가 고유벡터 (1, 1) 방향으로 다가간다. 아래 그래프는 남은 각의 tan 값이며 로그 눈금에서 직선 (1/3)ᵏ 위에 놓인다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
거듭제곱법은 절댓값이 가장 큰 고유값이 하나로 정해질 때만 수렴한다. $$\lvert\lambda_1\rvert = \lvert\lambda_2\rvert$$이면(예: 회전 행렬의 $$e^{\pm i\theta}$$) 방향이 수렴하지 않는다. 수렴 속도는 비 $$\lvert\lambda_2/\lambda_1\rvert$$로 정해지므로 이 비가 1에 가까우면 느리다.
</div>

### I. 쓰임

1. 시간에 무관한 [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}) $$H\psi = E\psi$$는 고유값 문제다. 연산자 H를 행렬로 나타내면 고유값이 에너지 준위, 고유벡터가 정상 상태다. H가 Hermitian이므로 3.G.3 에 의해 에너지는 실수다.
2. [리간드장 이론]({{ '/notes/ligand-field-theory/' | relative_url }})에서 금속 궤도와 리간드 궤도가 섞여 결합성·반결합성 궤도가 되는 계산은 2 × 2 대칭행렬의 고유값 문제다.
3. 연립 미분방정식 $$\mathbf{x}' = A\mathbf{x}$$의 해는 고유벡터 방향마다 $$e^{\lambda_jt}$$로 변한다. 고유값의 실수부의 부호가 해가 커지는지 줄어드는지를 정한다.
4. 이변수 함수의 임계점에서 2계 편도함수 행렬(Hessian)은 대칭행렬이다. 고유값이 모두 양수이면 극소, 모두 음수이면 극대, 부호가 섞이면 안장점이다. 편도함수는 [편미분]({{ '/notes/partial-derivatives/' | relative_url }})에 있다.

## 4. 시험 및 검사

### A. 정의의 직접 확인

1. 3.C 의 고유쌍을 $$A\mathbf{v}$$와 $$\lambda\mathbf{v}$$로 비교한다.

| $$\mathbf{v}$$ | $$A\mathbf{v}$$ | $$\lambda\mathbf{v}$$ |
|---|---|---|
| (1, 1) | (3, 3) | 3 · (1, 1) = (3, 3) |
| (1, −1) | (1, −1) | 1 · (1, −1) = (1, −1) |
| (1, 0) | (2, 1) | 어떤 λ로도 λ · (1, 0) 이 아니다 |

2. 판정: 두 고유쌍이 정의를 만족하고, (1, 0) 은 고유벡터가 아니다. 그림 1과 일치한다.

### B. 대각합과 행렬식

1. $$\lambda_1 + \lambda_2 = 3 + 1 = 4$$, $$\operatorname{tr}A = 2 + 2 = 4$$이다.
2. $$\lambda_1\lambda_2 = 3$$, $$\det A = 4 - 1 = 3$$이다.
3. 판정: 3.D 와 일치한다.

### C. 거듭제곱의 두 계산

1. $$A^5$$을 직접 곱해 구한다.

$$
A^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}, \qquad A^4 = (A^2)^2 = \begin{pmatrix} 41 & 40 \\ 40 & 41 \end{pmatrix}, \qquad A^5 = A^4A = \begin{pmatrix} 122 & 121 \\ 121 & 122 \end{pmatrix}
$$

2. 3.E.7 의 식에 $$k = 5$$를 넣는다. $$3^5 = 243$$이므로 $$(243 + 1)/2 = 122$$, $$(243 - 1)/2 = 121$$이다.
3. 판정: 두 계산이 일치하므로 합격이다.

### D. 거듭제곱법의 수렴

1. 3.H.6 의 반복을 계산한다. 오차는 $$\mathbf{x}_k$$와 (1, 1) 사이 각의 tan 값이다.

| k | $$\mathbf{x}_k$$ | Rayleigh 몫 | 오차 | $$(1/3)^k$$ |
|---|---|---|---|---|
| 0 | (1.00000, 0.00000) | 2.000000 | 1.00 | 1.00 |
| 1 | (0.89443, 0.44721) | 2.800000 | 3.33 × 10⁻¹ | 3.33 × 10⁻¹ |
| 2 | (0.78087, 0.62470) | 2.975610 | 1.11 × 10⁻¹ | 1.11 × 10⁻¹ |
| 4 | (0.71578, 0.69832) | 2.999695 | 1.23 × 10⁻² | 1.23 × 10⁻² |
| 6 | (0.70808, 0.70614) | 2.999996 | 1.37 × 10⁻³ | 1.37 × 10⁻³ |
| 10 | (0.70712, 0.70709) | 3.000000 | 1.69 × 10⁻⁵ | 1.69 × 10⁻⁵ |

2. 방향의 오차는 반복마다 1/3배가 되고, Rayleigh 몫의 오차 $$3 - \mathbf{x}_k^{\mathsf T}A\mathbf{x}_k$$는 k = 1, 2, 3 에서 0.2, 0.024, 0.0027 로 약 1/9배씩 줄어든다.
3. 판정: 오차가 $$(\lambda_2/\lambda_1)^k = (1/3)^k$$과 일치하므로 3.H.4 와 일치한다.

### E. 회전 행렬과 층밀림 행렬

1. 90° 회전 행렬 J에 복소수 고유벡터를 넣는다. $$J(1, -i) = (i, 1) = i\,(1, -i)$$이다.
2. 층밀림 행렬 S에서 $$S(1, 0) = (2, 0) = 2\,(1, 0)$$이고, $$S(0, 1) = (1, 2)$$는 $$(0, 1)$$의 상수배가 아니다.
3. 판정: J의 고유값 i와 고유벡터, S의 유일한 고유벡터 방향이 3.F 와 일치한다.

## 5. 종료

### A. 결과 정리

1. 고유벡터는 변환이 방향을 바꾸지 않는 벡터이고, 고유값은 그 방향의 배율이다.
2. 고유값은 $$\det(A - \lambda I) = 0$$의 근이며, 합이 대각합, 곱이 행렬식이다.
3. 일차독립인 고유벡터가 n개 있으면 그 기저에서 A는 대각행렬이 되고, 거듭제곱과 지수함수가 대각 성분의 계산으로 바뀐다.
4. 실수 행렬이라도 고유값이 복소수일 수 있고, 중근에서는 고유벡터가 모자랄 수 있다.
5. 대칭행렬과 Hermitian 행렬은 고유값이 실수이고 서로 수직인 고유벡터로 대각화된다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Axler | Axler, S. [*Linear Algebra Done Right*](https://linear.axler.net/), 4판, 2024, 공개 접근(CC BY-NC). 고유값과 스펙트럼 정리를 다루는 장. <span class="ref-unverified">장·절 번호는 원문 미확인</span> |
| <span id="ref-2">[2]</span> | Hefferon | Hefferon, J. [*Linear Algebra*](https://hefferon.net/linearalgebra/), 무료 공개 교재. 닮음과 고유값을 다루는 장. <span class="ref-unverified">판과 장·절 번호는 원문 미확인</span> |
| <span id="ref-3">[3]</span> | MIT 18.06 | Strang, G. [*18.06 Linear Algebra*](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/), MIT OpenCourseWare, Spring 2010. 고유값, 대각화, 대칭행렬 강의. <span class="ref-unverified">강의 번호는 미확인</span> |
| <span id="ref-4">[4]</span> | DLMF §1.3 | NIST Digital Library of Mathematical Functions, [§1.3 Determinants, Linear Operators, and Spectral Expansions](https://dlmf.nist.gov/1.3), (iv) Matrices as Linear Operators. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-linalg.js' | relative_url }}"></script>
