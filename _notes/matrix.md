---
note: "13-10-01"
subject: Math
order: 56
date: 2026-12-05
title: "행렬"
tags: [Math, Linear Algebra, Matrix]
prerequisites: [coordinate-plane-and-graph-sketching, plane-transformations-and-rotation]
related: [matrix-operations-basic, matrix-operations-intermediate, matrix-operations-advanced, eigenvalues-and-eigenvectors]
description: "행렬은 수를 행과 열로 배열한 것이다. 크기와 성분의 표기, 행벡터와 열벡터, 영행렬·단위행렬·대각행렬·대칭행렬 같은 특수한 행렬을 정의하고, 연립일차방정식의 계수표와 평면의 일차변환이라는 두 가지 해석을 연결한다. 행렬의 열이 기저 벡터의 상이라는 사실을 격자 변형으로 확인한다."
---

NOTE 13-10-01 · 행렬
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 행렬(matrix)과 그 표기를 정의한다.
2. 행렬을 읽는 두 가지 방법을 정한다. 하나는 연립일차방정식의 계수표이고, 다른 하나는 벡터를 벡터로 보내는 일차변환이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 노트는 선형대수 노트 다섯 편의 첫 편이다. 연산은 [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }}), [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }}), [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})에서, 고유값은 [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }})에서 다룬다.
</div>

### B. 적용 범위

1. 성분이 실수인 행렬을 다룬다. 성분이 복소수인 행렬은 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})에서 다룬다.
2. 그림은 2 × 2 행렬과 평면 벡터를 쓴다. 정의와 성질은 크기와 무관하게 성립한다.
3. 벡터 공간, 기저, 차원의 공리적 정의는 다루지 않는다.

### C. 결과 요약

1. m × n 행렬은 수 mn개를 m개의 행과 n개의 열로 배열한 것이다.
2. 성분 $$a_{ij}$$의 첫 첨자는 행, 둘째 첨자는 열이다.
3. 두 행렬은 크기가 같고 같은 자리의 성분이 모두 같을 때만 같다.
4. 연립일차방정식은 $$A\mathbf{x} = \mathbf{b}$$ 한 줄로 쓴다.
5. $$A\mathbf{x}$$는 A의 열들을 $$\mathbf{x}$$의 성분으로 일차결합한 벡터다.
6. n × n 행렬 A의 j번째 열은 기저 벡터 $$\mathbf{e}_j$$의 상 $$A\mathbf{e}_j$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표평면의 점과 순서쌍을 알아야 한다. [좌표평면과 그래프 작도]({{ '/notes/coordinate-plane-and-graph-sketching/' | relative_url }})에 있다.
2. 평면에서 점을 원점 둘레로 회전시키는 식을 알면 3.E 의 예를 읽기 쉽다. [도형의 이동과 회전]({{ '/notes/plane-transformations-and-rotation/' | relative_url }})에 있다.
3. 미지수가 둘인 연립일차방정식을 풀 수 있어야 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 행렬을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-linalg.js`]({{ '/assets/js/notesviz-linalg.js' | relative_url }}) | 애니메이션 코드. `matrix-entries`, `matrix-columns` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 정의와 표기

1. 수를 직사각형 모양으로 배열하고 괄호로 묶은 것을 행렬이라 한다.
2. 가로줄을 행(row), 세로줄을 열(column)이라 한다.
3. 행이 m개, 열이 n개인 행렬을 m × n 행렬이라 한다. 크기는 항상 행의 수를 먼저 적는다.
4. 배열된 수 하나하나를 성분(entry)이라 한다. i번째 행과 j번째 열이 만나는 자리의 성분을 $$a_{ij}$$ 또는 (i, j) 성분이라 한다.
5. 행렬은 대문자로, 그 성분은 같은 글자의 소문자로 적는다.

$$
A = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{pmatrix} = (a_{ij})
$$

6. 다음 3 × 4 행렬에 적용한다.

$$
A = \begin{pmatrix} 3 & -1 & 0 & 2 \\ 5 & 4 & -2 & 7 \\ 1 & 0 & 6 & -3 \end{pmatrix}
$$

   1. 행이 3개, 열이 4개이므로 성분은 12개다.
   2. $$a_{23}$$은 2행 3열의 성분이므로 −2다.
   3. $$a_{32}$$는 3행 2열의 성분이므로 0이다. $$a_{23}$$과 다르다.

<figure>
<div class="nv-player" data-nv="matrix-entries" aria-label="Animation: a 3 by 4 matrix; a highlight visits each of the twelve entries, shading its row and its column and naming the entry by row index then column index; afterwards the three rows and then the four columns are highlighted one at a time as vectors"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 3 × 4 행렬의 성분, 행, 열. 전반부는 성분 12개를 차례로 짚으며 그 성분이 놓인 행과 열을 칠한다. 후반부는 같은 행렬을 행벡터 3개, 열벡터 4개로 읽는다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
첨자의 순서를 바꿔 읽는 것은 주요 오류다. $$a_{ij}$$는 항상 "i행 j열"이다. 좌표평면의 점 (x, y)는 가로 위치를 먼저 적지만, 행렬의 첨자는 세로 위치(몇 번째 행인가)를 먼저 적는다.
</div>

### B. 행벡터, 열벡터, 상등

1. 1 × n 행렬을 행벡터(row vector), m × 1 행렬을 열벡터(column vector)라 한다.
2. 이 노트들에서 벡터 $$\mathbf{x}$$는 따로 말하지 않으면 열벡터다.

$$
\mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix}
$$

3. m × n 행렬은 행벡터 m개를 위에서 아래로 쌓은 것으로도, 열벡터 n개를 왼쪽에서 오른쪽으로 늘어놓은 것으로도 읽는다.
4. 두 행렬 A와 B가 다음 두 조건을 모두 만족하면 같다고 하고 $$A = B$$로 적는다.
   1. 크기가 같다.
   2. 모든 i, j에 대해 $$a_{ij} = b_{ij}$$이다.
5. 따라서 m × n 행렬의 등식 하나는 수의 등식 mn개와 같다.

### C. 특수한 행렬

1. 모든 성분이 0인 행렬을 영행렬(zero matrix)이라 하고 $$O$$로 적는다.
2. 행과 열의 수가 같은 n × n 행렬을 n차 정사각행렬(square matrix)이라 한다.
3. 정사각행렬에서 $$a_{11}, a_{22}, \ldots, a_{nn}$$을 주대각 성분이라 한다.
4. 주대각 성분이 아닌 성분이 모두 0인 정사각행렬을 대각행렬(diagonal matrix)이라 한다.
5. 주대각 성분이 모두 1인 대각행렬을 단위행렬(identity matrix)이라 하고 $$I$$ 또는 $$I_n$$으로 적는다.

$$
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

6. 주대각선 아래의 성분이 모두 0이면 상삼각행렬(upper triangular matrix), 위의 성분이 모두 0이면 하삼각행렬(lower triangular matrix)이라 한다.
7. 모든 i, j에 대해 $$a_{ij} = a_{ji}$$인 정사각행렬을 대칭행렬(symmetric matrix)이라 한다. 주대각선에 대해 접으면 같은 성분끼리 겹친다.

$$
\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 5 \end{pmatrix} \text{ 대각}, \qquad \begin{pmatrix} 1 & 4 & 7 \\ 0 & 2 & 5 \\ 0 & 0 & 3 \end{pmatrix} \text{ 상삼각}, \qquad \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & -4 \\ 0 & -4 & 5 \end{pmatrix} \text{ 대칭}
$$

### D. 연립일차방정식과 행렬

1. 미지수가 둘인 연립일차방정식을 적는다.

$$
\begin{aligned} 1.5\,x_1 - 0.5\,x_2 &= b_1 \\ 0.5\,x_1 + x_2 &= b_2 \end{aligned}
$$

2. 계수만 모아 2 × 2 행렬 A를, 미지수와 우변을 모아 열벡터 $$\mathbf{x}$$, $$\mathbf{b}$$를 만든다.

$$
A = \begin{pmatrix} 1.5 & -0.5 \\ 0.5 & 1 \end{pmatrix}, \qquad \mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} b_1 \\ b_2 \end{pmatrix}
$$

3. 행렬과 열벡터의 곱 $$A\mathbf{x}$$를 연립방정식의 좌변이 되도록 정의한다. m × n 행렬 A와 성분이 n개인 열벡터 $$\mathbf{x}$$에 대해 $$A\mathbf{x}$$는 성분이 m개인 열벡터이고, 그 i번째 성분은 다음과 같다.

$$
(A\mathbf{x})_i = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n = \sum_{j=1}^{n} a_{ij}x_j
$$

4. 이 정의로 연립방정식 전체가 한 줄이 된다.

$$
A\mathbf{x} = \mathbf{b}
$$

5. 같은 곱을 열 단위로 묶는다. A의 j번째 열을 $$\mathbf{a}_j$$로 적으면 다음과 같다.

$$
A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n
$$

6. 따라서 $$A\mathbf{x}$$는 A의 열들의 일차결합(linear combination)이고, 계수는 $$\mathbf{x}$$의 성분이다.
7. $$\mathbf{x} = (2, 1)$$에 적용한다.

$$
A\mathbf{x} = 2\begin{pmatrix} 1.5 \\ 0.5 \end{pmatrix} + 1\begin{pmatrix} -0.5 \\ 1 \end{pmatrix} = \begin{pmatrix} 2.5 \\ 2 \end{pmatrix}
$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$A\mathbf{x}$$는 A의 열의 수와 $$\mathbf{x}$$의 성분 수가 같을 때만 정의된다. 결과의 성분 수는 A의 행의 수다. 3 × 4 행렬은 성분 4개짜리 벡터를 받아 성분 3개짜리 벡터를 낸다.
</div>

### E. 일차변환

1. 행렬 A를 "벡터 $$\mathbf{x}$$를 받아 벡터 $$A\mathbf{x}$$를 내는 함수"로 읽는다.
2. 이 함수는 다음 두 성질을 가진다. D.3 의 정의에서 바로 나온다.
   1. $$A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$$
   2. $$A(c\,\mathbf{u}) = c\,A\mathbf{u}$$ (c는 수)
3. 이 두 성질을 가진 함수를 일차변환(linear transformation)이라 한다.
4. 기저 벡터 $$\mathbf{e}_1 = (1, 0)$$, $$\mathbf{e}_2 = (0, 1)$$을 A에 넣는다. D.5 에서 $$x_1 = 1, x_2 = 0$$ 또는 $$x_1 = 0, x_2 = 1$$로 두면 된다.

$$
A\mathbf{e}_1 = \mathbf{a}_1, \qquad A\mathbf{e}_2 = \mathbf{a}_2
$$

5. 따라서 행렬의 j번째 열은 j번째 기저 벡터가 옮겨 간 자리다.
6. 임의의 벡터 $$\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2$$의 상은 E.2 에 의해 $$x_1A\mathbf{e}_1 + x_2A\mathbf{e}_2$$이다. 기저 벡터 두 개의 상만 알면 평면의 모든 점의 상이 정해진다.
7. 역으로, 일차변환 T가 주어지면 $$T(\mathbf{e}_1)$$, $$T(\mathbf{e}_2)$$를 열로 세운 행렬이 그 변환을 나타낸다.
8. 원점 둘레로 각 θ만큼 반시계 방향으로 도는 회전에 적용한다. $$\mathbf{e}_1$$은 $$(\cos\theta, \sin\theta)$$로, $$\mathbf{e}_2$$는 $$(-\sin\theta, \cos\theta)$$로 가므로 회전 행렬은 다음과 같다.

$$
R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

9. 이 행렬에 $$(x, y)$$를 곱하면 [도형의 이동과 회전]({{ '/notes/plane-transformations-and-rotation/' | relative_url }})의 회전 식 $$x' = x\cos\theta - y\sin\theta$$, $$y' = x\sin\theta + y\cos\theta$$가 나온다.

<figure>
<div class="nv-player" data-nv="matrix-columns" aria-label="Animation: the square grid of the plane is carried continuously from the identity to the matrix with rows (1.5, -0.5) and (0.5, 1); the basis vector e1 moves to the first column (1.5, 0.5), e2 moves to the second column (-0.5, 1), and the vector (2, 1) moves to (2.5, 2), which is twice the first column plus once the second"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 행렬 A = [1.5 −0.5; 0.5 1] 이 평면에 하는 일. 정사각형 격자가 평행사변형 격자로 바뀌는 동안 e₁은 A의 첫째 열 (1.5, 0.5) 로, e₂는 둘째 열 (−0.5, 1) 로 간다. 벡터 x = (2, 1) 의 상은 첫째 열의 2배와 둘째 열의 1배를 더한 (2.5, 2) 이다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
일차변환은 원점을 원점으로 보내고, 직선을 직선으로, 평행한 직선을 평행한 직선으로 보낸다. 그림 2에서 격자선이 끝까지 곧고 평행하며 간격이 일정한 것이 이 성질이다. 평행이동 $$\mathbf{x} \mapsto \mathbf{x} + \mathbf{c}$$는 원점을 옮기므로 일차변환이 아니다.
</div>

## 4. 시험 및 검사

### A. 행 단위 계산과 열 단위 계산

1. 3.D 의 A와 $$\mathbf{x} = (2, 1)$$로 $$A\mathbf{x}$$를 행 단위(3.D.3)로 계산한다.

$$
(A\mathbf{x})_1 = 1.5\cdot 2 + (-0.5)\cdot 1 = 2.5, \qquad (A\mathbf{x})_2 = 0.5\cdot 2 + 1\cdot 1 = 2
$$

2. 열 단위(3.D.7)로 계산한 값은 $$(2.5,\ 2)$$이다.
3. 판정: 두 계산이 일치하므로 합격이다.

### B. 일차변환의 두 성질

1. $$\mathbf{u} = (1, 2)$$, $$\mathbf{v} = (3, -1)$$로 $$A(2\mathbf{u} + 3\mathbf{v})$$와 $$2A\mathbf{u} + 3A\mathbf{v}$$를 따로 계산한다.

| 항목 | 값 |
|---|---|
| $$2\mathbf{u} + 3\mathbf{v}$$ | (11, 1) |
| $$A(2\mathbf{u} + 3\mathbf{v})$$ | (16, 6.5) |
| $$A\mathbf{u}$$ | (0.5, 2.5) |
| $$A\mathbf{v}$$ | (5, 0.5) |
| $$2A\mathbf{u} + 3A\mathbf{v}$$ | (16, 6.5) |

2. 판정: 두 값이 같으므로 3.E.2 와 일치한다.

### C. 회전 행렬

1. $$\theta = 90^\circ$$를 3.E.8 에 넣는다.

$$
R(90^\circ) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$

2. $$(2, 1)$$에 곱하면 $$(-1, 2)$$이다. 원래 벡터와의 내적은 $$2\cdot(-1) + 1\cdot 2 = 0$$이고, 길이는 둘 다 $$\sqrt{5}$$이다.
3. 판정: 길이가 같고 수직이므로 90° 회전과 일치한다.

## 5. 종료

### A. 결과 정리

1. 행렬은 수의 직사각형 배열이며, 크기와 성분의 첨자는 행을 먼저 적는다.
2. $$A\mathbf{x}$$는 A의 열을 $$\mathbf{x}$$의 성분으로 일차결합한 벡터다. 이 곱으로 연립일차방정식은 $$A\mathbf{x} = \mathbf{b}$$가 된다.
3. 행렬은 일차변환이고, 그 열은 기저 벡터의 상이다.
4. 행렬끼리의 덧셈과 곱셈은 [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }})에서 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §7.5 | Abramson, J. *College Algebra 2e*, OpenStax, [7.5 Matrices and Matrix Operations](https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations). |
| <span id="ref-2">[2]</span> | Hefferon | Hefferon, J. [*Linear Algebra*](https://hefferon.net/linearalgebra/), 무료 공개 교재. 일차 사상과 행렬을 다루는 장. <span class="ref-unverified">판과 장·절 번호는 원문 미확인</span> |
| <span id="ref-3">[3]</span> | DLMF §1.3 | NIST Digital Library of Mathematical Functions, [§1.3 Determinants, Linear Operators, and Spectral Expansions](https://dlmf.nist.gov/1.3), (iv) Matrices as Linear Operators. |
| <span id="ref-4">[4]</span> | MIT 18.06 | Strang, G. [*18.06 Linear Algebra*](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/), MIT OpenCourseWare, Spring 2010. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-linalg.js' | relative_url }}"></script>
