---
note: "13-10-04"
subject: Math
order: 59
date: 2026-12-05
title: "행렬 연산 고급"
tags: [Math, Linear Algebra, Trace, Orthogonal Matrix, Similarity, LU Decomposition, Matrix Exponential]
prerequisites: [matrix-operations-basic, matrix-operations-intermediate]
related: [eigenvalues-and-eigenvectors, lorentz-transformation, schrodinger-equation, trigonometric-functions]
description: "대각합, 켤레 전치, 직교 행렬과 unitary 행렬, 기저 변환과 닮음, LU 분해, 행렬 지수함수를 다룬다. 직교 행렬은 길이와 각을 보존하고, 닮은 행렬은 같은 변환을 다른 기저에서 본 것이라 대각합과 행렬식이 같다. 행렬 지수함수의 급수가 회전 행렬로 수렴하는 과정을 부분합으로 확인한다."
---

NOTE 13-10-04 · 행렬 연산 고급
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 물리와 화학 계산에서 반복해 쓰는 행렬 연산 여섯 가지를 정의한다. 대각합, 켤레 전치, 직교·unitary 행렬, 닮음 변환, LU 분해, 행렬 지수함수다.
2. 각 연산이 보존하는 양과 계산 절차를 정한다.

### B. 적용 범위

1. 3.A, 3.C, 3.D, 3.E 는 실수 행렬로 적는다. 복소수 성분은 3.B 에서 도입한다.
2. 수렴과 존재에 관한 정리는 결과만 적고 증명하지 않는다.
3. 특잇값 분해, QR 분해, Jordan 표준형은 다루지 않는다.

### C. 결과 요약

1. 대각합 $$\operatorname{tr}A$$는 주대각 성분의 합이다. $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$이다.
2. 켤레 전치 $$A^\dagger$$는 전치한 뒤 성분마다 켤레 복소수를 취한 행렬이다. $$A^\dagger = A$$이면 Hermitian 행렬이다.
3. 직교 행렬은 $$Q^{\mathsf T}Q = I$$인 실수 행렬이다. 내적, 길이, 각을 보존하고 $$\det Q = \pm 1$$이다. 복소수에서는 $$U^\dagger U = I$$인 unitary 행렬이 같은 역할을 한다.
4. 기저를 P의 열로 바꾸면 벡터의 좌표는 $$P^{-1}\mathbf{x}$$, 변환의 행렬은 $$P^{-1}AP$$가 된다.
5. 닮은 행렬 A와 $$P^{-1}AP$$는 대각합, 행렬식, 계수가 같다.
6. 행 교환 없는 소거법은 분해 $$A = LU$$와 같다. L은 소거에 쓴 배수를 모은 하삼각행렬, U는 계단 꼴이다.
7. 행렬 지수함수는 $$e^{A} = \sum_{k=0}^{\infty} A^k/k!$$이다. $$\mathbf{x}' = A\mathbf{x}$$의 해는 $$\mathbf{x}(t) = e^{tA}\mathbf{x}(0)$$이다.
8. $$e^{A+B} = e^{A}e^{B}$$는 $$AB = BA$$일 때 성립한다.

## 2. 준비 정보

### A. 필요한 개념

1. 행렬의 곱, 전치, 역행렬, 행렬식, Gauss 소거법을 알아야 한다. [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }})와 [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }})에 있다.
2. 3.B 는 복소수와 켤레 복소수를, 3.F 는 지수함수의 급수 $$e^x = \sum x^k/k!$$와 삼각함수를 쓴다. 삼각함수는 [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }})에 있다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 급수의 부분합과 닮음 변환을 그 자리에서 계산한다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-linalg.js`]({{ '/assets/js/notesviz-linalg.js' | relative_url }}) | 애니메이션 코드. `orthogonal-circle`, `similarity-basis`, `matrix-exp` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 대각합

1. n × n 행렬 A의 주대각 성분의 합을 대각합(trace)이라 하고 $$\operatorname{tr}A$$로 적는다.

$$
\operatorname{tr}A = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}
$$

2. 성질을 적는다.
   1. $$\operatorname{tr}(A + B) = \operatorname{tr}A + \operatorname{tr}B$$, $$\operatorname{tr}(cA) = c\operatorname{tr}A$$
   2. $$\operatorname{tr}A^{\mathsf T} = \operatorname{tr}A$$
   3. $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$
3. A.2(c) 를 확인한다. A가 m × n, B가 n × m 이면 두 곱이 모두 정사각행렬이고, 합의 순서만 바꾸면 된다.

$$
\operatorname{tr}(AB) = \sum_{i=1}^{m}\sum_{k=1}^{n} a_{ik}b_{ki} = \sum_{k=1}^{n}\sum_{i=1}^{m} b_{ki}a_{ik} = \operatorname{tr}(BA)
$$

4. 세 행렬의 곱에서는 순환시킬 수 있다. $$\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB)$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
대각합 안에서 허용되는 것은 순환뿐이다. $$\operatorname{tr}(ABC)$$와 $$\operatorname{tr}(ACB)$$는 일반적으로 다르다. 또한 $$\operatorname{tr}(AB) \ne \operatorname{tr}A\,\operatorname{tr}B$$이다. 곱에 대해 곱으로 나뉘는 것은 행렬식이고, 대각합은 합에 대해 합으로 나뉜다.
</div>

### B. 복소수 성분과 켤레 전치

1. 성분이 복소수인 행렬에서는 전치 대신 켤레 전치(conjugate transpose)를 쓴다. 전치한 뒤 성분마다 켤레 복소수를 취한다.

$$
(A^\dagger)_{ij} = \overline{a_{ji}}
$$

2. 이유를 확인한다. 복소수 성분의 열벡터 $$\mathbf{x}$$에서 $$\mathbf{x}^{\mathsf T}\mathbf{x} = \sum x_i^2$$은 실수가 아닐 수 있다. 길이의 제곱은 $$\sum \lvert x_i\rvert^2 = \mathbf{x}^\dagger\mathbf{x}$$이다.
3. 복소수 벡터의 내적을 $$\langle\mathbf{x}, \mathbf{y}\rangle = \mathbf{x}^\dagger\mathbf{y}$$로 정의한다. 실수 벡터에서는 $$\mathbf{x}^{\mathsf T}\mathbf{y}$$와 같다.
4. 성질은 전치와 같다. $$(AB)^\dagger = B^\dagger A^\dagger$$, $$(A^\dagger)^\dagger = A$$이다.
5. $$A^\dagger = A$$인 행렬을 Hermitian 행렬이라 한다. 실수 행렬에서는 대칭행렬과 같다.
6. 예를 적는다. 다음 행렬은 Hermitian이다. 주대각 성분은 실수이고, 주대각선 건너편 성분끼리 서로 켤레다.

$$
\begin{pmatrix} 2 & 1 - i \\ 1 + i & 3 \end{pmatrix}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
양자역학에서 측정할 수 있는 물리량은 Hermitian 연산자로 나타낸다. Hermitian 행렬의 고유값이 항상 실수이기 때문이며, 그 이유는 [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }})에서 확인한다.
</div>

### C. 직교 행렬과 unitary 행렬

1. 다음을 만족하는 실수 정사각행렬 Q를 직교 행렬(orthogonal matrix)이라 한다.

$$
Q^{\mathsf T}Q = I
$$

2. 뜻을 성분으로 읽는다. $$Q^{\mathsf T}Q$$의 (i, j) 성분은 Q의 i번째 열과 j번째 열의 내적이다. 따라서 조건은 "열들이 서로 수직이고 길이가 모두 1"이다.
3. 정사각행렬이므로 $$Q^{-1} = Q^{\mathsf T}$$이고 $$QQ^{\mathsf T} = I$$도 성립한다. 행들도 서로 수직이고 길이가 1이다.
4. 직교 행렬은 내적을 보존한다.

$$
(Q\mathbf{x})^{\mathsf T}(Q\mathbf{y}) = \mathbf{x}^{\mathsf T}Q^{\mathsf T}Q\,\mathbf{y} = \mathbf{x}^{\mathsf T}\mathbf{y}
$$

5. $$\mathbf{y} = \mathbf{x}$$로 두면 길이가 보존된다. 내적과 길이가 보존되므로 두 벡터 사이의 각도 보존된다.
6. 행렬식을 구한다. $$\det(Q^{\mathsf T}Q) = (\det Q)^2 = 1$$이므로 $$\det Q = \pm 1$$이다.
7. 2 × 2 직교 행렬은 두 종류뿐이다.

$$
\underbrace{\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}}_{\text{회전},\ \det = +1} \qquad \underbrace{\begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}}_{\text{반사},\ \det = -1}
$$

8. 둘째 행렬은 x축과 각 θ/2 를 이루는 직선에 대한 반사다.
9. 복소수 행렬에서는 $$U^\dagger U = I$$인 행렬을 unitary 행렬이라 한다. $$\langle U\mathbf{x}, U\mathbf{y}\rangle = \langle\mathbf{x}, \mathbf{y}\rangle$$이고 $$\lvert\det U\rvert = 1$$이다.

<figure>
<div class="nv-player" data-nv="orthogonal-circle" aria-label="Animation in two parts: a rotation matrix Q turns the unit circle and two unit vectors that are 60 degrees apart through 130 degrees, the circle maps onto itself and the lengths, the angle and the product Q transpose Q stay fixed; then a general matrix G with rows (1.4, 0.6) and (0.2, 0.8) turns the circle into an ellipse, the two lengths become 1.589 and 1.171 and the angle 27.7 degrees"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 직교 행렬과 일반 행렬. 전반부는 회전 행렬 Q가 단위원과 60° 벌어진 두 단위 벡터를 130° 까지 돌린다. 원은 원으로 남고 두 길이, 사잇각, QᵀQ 가 변하지 않는다. 후반부는 G = [1.4 0.6; 0.2 0.8] 이 원을 타원으로 바꾼다. 두 길이는 1.589 와 1.171, 사잇각은 27.7° 가 되고 GᵀG 는 단위행렬이 아니다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
[Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }})의 행렬은 직교 행렬이 아니다. 보존하는 양이 $$x^2 + y^2$$이 아니라 $$(ct)^2 - x^2$$이기 때문이다. 조건식은 $$\Lambda^{\mathsf T}\eta\,\Lambda = \eta$$, $$\eta = \operatorname{diag}(1, -1)$$로 바뀐다. 직교 행렬의 조건은 η 자리에 I가 놓인 경우다.
</div>

### D. 기저 변환과 닮음

1. 일차독립인 벡터 $$\mathbf{p}_1, \ldots, \mathbf{p}_n$$을 새 기저로 잡고, 이들을 열로 세운 행렬을 P로 둔다. P는 가역이다.
2. 벡터 $$\mathbf{x}$$를 새 기저로 전개한 계수를 $$\mathbf{x}'$$으로 적는다.

$$
\mathbf{x} = x'_1\mathbf{p}_1 + \cdots + x'_n\mathbf{p}_n = P\mathbf{x}' \qquad\Longrightarrow\qquad \mathbf{x}' = P^{-1}\mathbf{x}
$$

3. 변환 $$\mathbf{y} = A\mathbf{x}$$를 새 좌표로 적는다. $$\mathbf{x} = P\mathbf{x}'$$, $$\mathbf{y} = P\mathbf{y}'$$을 넣는다.

$$
P\mathbf{y}' = AP\mathbf{x}' \qquad\Longrightarrow\qquad \mathbf{y}' = (P^{-1}AP)\,\mathbf{x}'
$$

4. 같은 변환이 새 기저에서는 다음 행렬로 나타난다.

$$
B = P^{-1}AP
$$

5. 어떤 가역 행렬 P에 대해 $$B = P^{-1}AP$$이면 A와 B를 닮았다(similar)고 한다.
6. 닮은 행렬은 같은 변환을 다른 좌표로 적은 것이므로 좌표와 무관한 양이 같다.
   1. 행렬식: $$\det(P^{-1}AP) = \det P^{-1}\det A\det P = \det A$$
   2. 대각합: $$\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(APP^{-1}) = \operatorname{tr}A$$ (A.2(c) 의 순환)
   3. 계수와 고유값
7. 예를 계산한다.

$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}
$$

$$
B = P^{-1}AP = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 1 & 3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 1 & 3 \end{pmatrix}
$$

8. $$\operatorname{tr}A = \operatorname{tr}B = 4$$, $$\det A = \det B = 3$$이다.

<figure>
<div class="nv-player" data-nv="similarity-basis" aria-label="Animation in two parts showing the same two arrows x = (1.5, 0.5) and Ax = (3.5, 2.5): first they are decomposed along the standard basis on a square grid, where the map is the matrix with rows (2, 1) and (1, 2); then along the basis p1 = (1, 0), p2 = (1, 1) on a slanted grid, where x has coordinates (1, 0.5), Ax has coordinates (1, 2.5) and the map is the matrix with rows (1, 0) and (1, 3)"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 같은 변환을 두 기저에서 읽는다. 화살표 x와 Ax는 전반부와 후반부에서 같다. 전반부는 정사각형 격자에서 좌표를 읽어 x = (1.5, 0.5), Ax = (3.5, 2.5), 행렬 A = [2 1; 1 2] 를 얻는다. 후반부는 p₁ = (1, 0), p₂ = (1, 1) 방향의 기울어진 격자에서 읽어 x′ = (1, 0.5), (Ax)′ = (1, 2.5), 행렬 B = [1 0; 1 3] 을 얻는다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
기저를 잘 고르면 B가 대각행렬이 된다. 그 기저가 고유벡터이고 대각 성분이 고유값이다. [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }})의 대각화는 닮음 변환의 특수한 경우다.
</div>

### E. LU 분해

1. [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }})의 전진 소거를 행렬의 곱으로 적는다. 행 교환이 없는 경우를 다룬다.
2. 소거의 각 단계 "$$R_i \leftarrow R_i - \ell_{ij}R_j$$"에서 쓴 배수 $$\ell_{ij}$$를 기록한다.
3. 주대각 성분이 1이고 (i, j) 자리($$i > j$$)에 $$\ell_{ij}$$를 놓은 하삼각행렬을 L, 소거 결과인 상삼각행렬을 U로 두면 다음이 성립한다.

$$
A = LU
$$

4. 중급 노트의 예제 행렬에 적용한다. 소거 단계는 $$R_2 \leftarrow R_2 + \tfrac{3}{2}R_1$$, $$R_3 \leftarrow R_3 + R_1$$, $$R_3 \leftarrow R_3 - 4R_2$$였으므로 $$\ell_{21} = -\tfrac{3}{2}$$, $$\ell_{31} = -1$$, $$\ell_{32} = 4$$이다.

$$
\begin{pmatrix} 2 & 1 & -1 \\ -3 & -1 & 2 \\ -2 & 1 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ -\tfrac{3}{2} & 1 & 0 \\ -1 & 4 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 & -1 \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \\ 0 & 0 & -1 \end{pmatrix}
$$

5. $$A\mathbf{x} = \mathbf{b}$$를 두 단계로 푼다.
   1. $$L\mathbf{y} = \mathbf{b}$$를 위에서 아래로 푼다(전진 대입).
   2. $$U\mathbf{x} = \mathbf{y}$$를 아래에서 위로 푼다(후진 대입).
6. $$\mathbf{b} = (8, -11, -3)$$에 적용한다.
   1. $$y_1 = 8$$, $$y_2 = -11 + \tfrac{3}{2}\cdot 8 = 1$$, $$y_3 = -3 + 8 - 4\cdot 1 = 1$$
   2. $$z = -1$$, $$y = (1 - \tfrac{1}{2}z)/\tfrac{1}{2} = 3$$, $$x = (8 - y + z)/2 = 2$$
7. 분해는 A에만 의존한다. 우변 $$\mathbf{b}$$가 바뀌어도 E.5 의 두 대입만 다시 하면 된다.
8. $$\det A = \det L\,\det U$$이고 $$\det L = 1$$이므로 $$\det A$$는 U의 주대각 성분의 곱이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
피벗 자리에 0이 나오면 행을 바꿔야 하고, 분해는 행의 순서를 바꾸는 치환 행렬 P를 넣어 $$PA = LU$$가 된다. 수치 계산 라이브러리는 0이 아니어도 절댓값이 가장 큰 성분을 피벗으로 고르기 위해 행을 바꾼다.
</div>

### F. 행렬 지수함수

1. 정사각행렬 A의 지수함수를 수의 지수함수와 같은 급수로 정의한다.

$$
e^{A} = I + A + \frac{A^2}{2!} + \frac{A^3}{3!} + \cdots = \sum_{k=0}^{\infty}\frac{A^k}{k!}
$$

2. 이 급수는 모든 정사각행렬에서 수렴한다.
3. 대각행렬에서는 성분별 지수함수가 된다.

$$
\exp\begin{pmatrix} d_1 & 0 \\ 0 & d_2 \end{pmatrix} = \begin{pmatrix} e^{d_1} & 0 \\ 0 & e^{d_2} \end{pmatrix}
$$

4. 대각행렬이 아니면 성분별 지수함수가 아니다. 90° 회전 행렬 J로 확인한다.

$$
J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad J^2 = -I, \qquad J^3 = -J, \qquad J^4 = I
$$

5. 급수에 $$\theta J$$를 넣고 짝수 차 항과 홀수 차 항을 따로 모은다.

$$
e^{\theta J} = \Bigl(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\Bigr)I + \Bigl(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\Bigr)J = \cos\theta\,I + \sin\theta\,J
$$

6. 따라서 $$e^{\theta J}$$는 각 θ의 회전 행렬이다.

$$
e^{\theta J} = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

7. 성질을 적는다.
   1. $$e^{O} = I$$
   2. $$AB = BA$$이면 $$e^{A+B} = e^{A}e^{B}$$
   3. $$(e^{A})^{-1} = e^{-A}$$. 따라서 $$e^{A}$$는 항상 가역이다.
   4. $$e^{P^{-1}AP} = P^{-1}e^{A}P$$
   5. $$\det e^{A} = e^{\operatorname{tr}A}$$
8. 미분방정식에 쓴다. 급수를 항별로 미분하면 다음이 성립한다.

$$
\frac{d}{dt}e^{tA} = Ae^{tA}
$$

9. 따라서 상수 계수 연립 미분방정식 $$\mathbf{x}'(t) = A\mathbf{x}(t)$$의 해는 다음과 같다.

$$
\mathbf{x}(t) = e^{tA}\,\mathbf{x}(0)
$$

10. F.6 에 적용한다. $$\mathbf{x}' = J\mathbf{x}$$, 즉 $$x' = -y$$, $$y' = x$$의 해는 $$\mathbf{x}(0)$$을 각 t만큼 돌린 벡터다. 속도가 항상 위치에 수직이고 크기가 같으므로 등속 원운동이다.

<figure>
<div class="nv-player" data-nv="matrix-exp" aria-label="Animation in two parts: first the partial sums of the series for the exponential of theta J with theta equal to 2 are applied to the vector e1, the points jump from (1, 0) to (1, 2) to (-1, 2) and spiral in to the point (cos 2, sin 2) on the unit circle as terms up to k = 10 are added; then theta runs from 0 to 2 pi with thirty terms and the image of e1 traces the whole unit circle"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 행렬 지수함수의 급수. 전반부는 θ = 2 rad 에서 급수의 부분합을 e₁에 곱한 점을 k = 0 부터 10 까지 잇는다. 점은 (1, 0), (1, 2), (−1, 2) 를 거쳐 단위원 위의 (cos 2, sin 2) 로 감겨 들어간다. 후반부는 30항까지 더한 급수로 θ를 0 에서 2π 까지 바꾼다. e₁의 상이 단위원을 한 바퀴 돈다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$e^{A+B} = e^{A}e^{B}$$를 조건 없이 쓰는 것은 주요 오류다. $$AB \ne BA$$이면 일반적으로 성립하지 않는다. 4.F 에 반례가 있다. 양자역학에서 위치와 운동량처럼 교환하지 않는 연산자의 지수함수를 나눌 때 보정항이 붙는 이유다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
시간에 무관한 Hamiltonian H에서 [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}) $$i\hbar\,\partial_t\psi = H\psi$$의 해는 F.9 와 같은 꼴 $$\psi(t) = e^{-iHt/\hbar}\psi(0)$$이다. H가 Hermitian이면 $$e^{-iHt/\hbar}$$는 unitary이고, 3.C.9 에 의해 $$\langle\psi, \psi\rangle$$가 시간에 따라 변하지 않는다.
</div>

## 4. 시험 및 검사

### A. 대각합의 순환

1. [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }})의 2 × 3 행렬 A와 3 × 2 행렬 B에서 AB는 2 × 2, BA는 3 × 3 이다.
2. $$\operatorname{tr}(AB) = 58 + 154 = 212$$, $$\operatorname{tr}(BA) = 39 + 68 + 105 = 212$$이다.
3. 판정: 크기가 다른 두 곱의 대각합이 같으므로 3.A.2(c) 와 일치한다.

### B. 직교 행렬

1. $$\theta = 30^\circ$$의 회전 행렬로 $$Q^{\mathsf T}Q$$를 계산한다. $$\cos 30^\circ = \sqrt{3}/2$$, $$\sin 30^\circ = 1/2$$이다.

$$
Q^{\mathsf T}Q = \begin{pmatrix} \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \\ -\tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \end{pmatrix}\begin{pmatrix} \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \end{pmatrix} = \begin{pmatrix} \tfrac{3}{4} + \tfrac{1}{4} & 0 \\ 0 & \tfrac{1}{4} + \tfrac{3}{4} \end{pmatrix} = I
$$

2. 그림 1의 G로 같은 곱을 계산한다.

$$
G^{\mathsf T}G = \begin{pmatrix} 1.4 & 0.2 \\ 0.6 & 0.8 \end{pmatrix}\begin{pmatrix} 1.4 & 0.6 \\ 0.2 & 0.8 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}
$$

3. 판정: 회전 행렬은 $$Q^{\mathsf T}Q = I$$를 만족하고 G는 만족하지 않는다. 그림 1과 일치한다.

### C. 닮음 변환

1. 3.D.7 의 값으로 $$\mathbf{x} = (1.5, 0.5)$$를 두 좌표에서 계산한다.

| 항목 | 표준 기저 | 기저 p₁, p₂ |
|---|---|---|
| 벡터의 좌표 | (1.5, 0.5) | $$P^{-1}\mathbf{x}$$ = (1, 0.5) |
| 변환의 행렬 | A = [2 1; 1 2] | B = [1 0; 1 3] |
| 상의 좌표 | $$A\mathbf{x}$$ = (3.5, 2.5) | $$B\mathbf{x}'$$ = (1, 2.5) |

2. 새 좌표의 상을 표준 좌표로 되돌린다. $$P(1, 2.5) = (1 + 2.5,\ 2.5) = (3.5, 2.5)$$이다.
3. 판정: 두 경로의 결과가 같으므로 합격이다.

### D. LU 분해

1. 3.E.4 의 곱 LU에서 둘째 행과 셋째 행을 계산한다.

$$
\text{2행: } -\tfrac{3}{2}(2, 1, -1) + (0, \tfrac{1}{2}, \tfrac{1}{2}) = (-3, -1, 2)
$$

$$
\text{3행: } -(2, 1, -1) + 4\,(0, \tfrac{1}{2}, \tfrac{1}{2}) + (0, 0, -1) = (-2, 1, 2)
$$

2. U의 주대각 성분의 곱은 $$2\cdot\tfrac{1}{2}\cdot(-1) = -1$$이다.
3. 판정: 곱이 A의 행과 같고, 행렬식과 3.E.6 의 해 (2, 3, −1) 이 중급 노트의 값과 같으므로 합격이다.

### E. 지수함수 급수의 수렴

1. $$\theta = 2$$에서 급수를 k차 항까지 더한 부분합의 (1, 1) 성분과 (2, 1) 성분을 $$\cos 2 = -0.416147$$, $$\sin 2 = 0.909297$$과 비교한다.

| 마지막 항의 차수 k | (1, 1) 성분 | (2, 1) 성분 | 점 사이 거리 |
|---|---|---|---|
| 2 | −1.000000 | 2.000000 | 1.2 |
| 4 | −0.333333 | 0.666667 | 2.6 × 10⁻¹ |
| 6 | −0.422222 | 0.933333 | 2.5 × 10⁻² |
| 8 | −0.415873 | 0.907937 | 1.4 × 10⁻³ |
| 10 | −0.416155 | 0.909347 | 5.1 × 10⁻⁵ |

2. 판정: 거리가 계속 줄고, k = 4 부터는 항을 두 개 더할 때마다 10분의 1 이하가 되어 회전 행렬의 성분에 수렴하므로 3.F.6 과 일치한다.

### F. 교환하지 않는 행렬의 지수함수

1. 다음 두 행렬은 제곱이 영행렬이므로 급수가 두 항에서 끝난다.

$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \qquad e^{A} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad e^{B} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
$$

2. $$AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$, $$BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$$이므로 교환하지 않는다.
3. 두 값을 계산한다. $$(A + B)^2 = I$$이므로 $$e^{A+B} = \cosh 1\,I + \sinh 1\,(A + B)$$이다.

$$
e^{A}e^{B} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad e^{A+B} = \begin{pmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{pmatrix} = \begin{pmatrix} 1.543081 & 1.175201 \\ 1.175201 & 1.543081 \end{pmatrix}
$$

4. 판정: 두 행렬이 다르므로 3.F 의 경고와 일치한다.

## 5. 종료

### A. 결과 정리

1. 대각합은 순환에 대해, 행렬식은 곱에 대해 보존되는 수다. 둘 다 닮음 변환에서 변하지 않는다.
2. 직교 행렬과 unitary 행렬은 내적을 보존하는 변환이고, 역행렬이 (켤레) 전치다.
3. 닮음 변환 $$P^{-1}AP$$는 같은 변환을 다른 기저에서 본 행렬이다.
4. LU 분해는 소거법을 한 번 해 두고 여러 우변에 다시 쓰는 방법이다.
5. 행렬 지수함수는 급수로 정의하며 $$\mathbf{x}' = A\mathbf{x}$$의 해를 준다. 지수의 합을 곱으로 나누려면 두 행렬이 교환해야 한다.
6. 닮음 변환으로 행렬을 대각행렬로 만드는 문제는 [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }})에서 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | DLMF §1.3 | NIST Digital Library of Mathematical Functions, [§1.3 Determinants, Linear Operators, and Spectral Expansions](https://dlmf.nist.gov/1.3), (iv) Matrices as Linear Operators. |
| <span id="ref-2">[2]</span> | Axler | Axler, S. [*Linear Algebra Done Right*](https://linear.axler.net/), 4판, 2024, 공개 접근(CC BY-NC). 내적 공간과 unitary 연산자를 다루는 장. <span class="ref-unverified">장·절 번호는 원문 미확인</span> |
| <span id="ref-3">[3]</span> | MIT 18.06 | Strang, G. [*18.06 Linear Algebra*](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/), MIT OpenCourseWare, Spring 2010. LU 분해, 직교 행렬, 행렬 지수함수 강의. <span class="ref-unverified">강의 번호는 미확인</span> |
| <span id="ref-4">[4]</span> | Hefferon | Hefferon, J. [*Linear Algebra*](https://hefferon.net/linearalgebra/), 무료 공개 교재. 기저 변환과 닮음을 다루는 장. <span class="ref-unverified">판과 장·절 번호는 원문 미확인</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-linalg.js' | relative_url }}"></script>
