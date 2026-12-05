---
note: "13-10-02"
subject: Math
order: 57
date: 2026-12-05
title: "행렬 연산 기초"
tags: [Math, Linear Algebra, Matrix, Matrix Multiplication]
prerequisites: [matrix]
related: [matrix-operations-intermediate, matrix-operations-advanced, eigenvalues-and-eigenvectors, lorentz-transformation]
description: "행렬의 덧셈, 스칼라배, 전치, 곱셈을 정의한다. 곱 AB의 (i, j) 성분은 A의 i행과 B의 j열의 곱이고, 그 뜻은 B를 먼저 하고 A를 나중에 하는 변환의 합성이다. 결합법칙과 분배법칙은 성립하지만 교환법칙과 소거법칙은 성립하지 않는다는 것을 예와 그림으로 확인한다."
---

NOTE 13-10-02 · 행렬 연산 기초
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 행렬의 덧셈, 스칼라배, 전치, 곱셈을 정의하고 계산 절차를 정한다.
2. 수의 연산 법칙 가운데 행렬에서 성립하는 것과 성립하지 않는 것을 구분한다.

### B. 적용 범위

1. 성분이 실수인 행렬을 다룬다.
2. 행렬식, 역행렬, 연립방정식의 풀이는 [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }})에서 다룬다.

### C. 결과 요약

1. 덧셈과 뺄셈은 크기가 같은 행렬끼리 같은 자리의 성분을 더하고 뺀다.
2. 스칼라배 $$cA$$는 모든 성분에 c를 곱한다.
3. 전치 $$A^{\mathsf T}$$는 행과 열을 바꾼다. $$(A^{\mathsf T})_{ij} = a_{ji}$$이다.
4. 곱 $$AB$$는 A의 열의 수와 B의 행의 수가 같을 때만 정의된다. m × n 행렬과 n × p 행렬의 곱은 m × p 행렬이다.
5. $$(AB)_{ij} = \sum_k a_{ik}b_{kj}$$이다. A의 i행과 B의 j열을 같은 자리끼리 곱해 더한다.
6. $$(AB)\mathbf{x} = A(B\mathbf{x})$$이다. 곱 AB는 B를 먼저, A를 나중에 하는 변환이다.
7. 결합법칙 $$(AB)C = A(BC)$$와 분배법칙은 성립한다.
8. 일반적으로 $$AB \ne BA$$이다. $$AB = O$$여도 A와 B가 모두 영행렬이 아닐 수 있다.
9. $$(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$$이다. 순서가 뒤집힌다.

## 2. 준비 정보

### A. 필요한 개념

1. 행렬의 크기, 성분의 첨자, 행렬과 벡터의 곱 $$A\mathbf{x}$$를 알아야 한다. [행렬]({{ '/notes/matrix/' | relative_url }})에 있다.
2. 합의 기호 $$\sum$$를 읽을 수 있어야 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 행렬을 그 자리에서 곱해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-linalg.js`]({{ '/assets/js/notesviz-linalg.js' | relative_url }}) | 애니메이션 코드. `matmul-rowcol`, `matmul-order` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 덧셈과 스칼라배

1. 크기가 같은 두 행렬 A, B의 합 $$A + B$$를 같은 자리의 성분끼리 더한 행렬로 정의한다.

$$
(A + B)_{ij} = a_{ij} + b_{ij}
$$

2. 수 c와 행렬 A의 스칼라배 $$cA$$를 모든 성분에 c를 곱한 행렬로 정의한다.

$$
(cA)_{ij} = c\,a_{ij}
$$

3. 차는 $$A - B = A + (-1)B$$로 정의한다.
4. 예를 계산한다.

$$
\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} + \begin{pmatrix} 5 & -2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 6 & 0 \\ 3 & 5 \end{pmatrix}, \qquad 3\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix}
$$

5. 성분마다 수의 덧셈을 하므로 수의 법칙이 그대로 성립한다.
   1. $$A + B = B + A$$
   2. $$(A + B) + C = A + (B + C)$$
   3. $$A + O = A$$
   4. $$c(A + B) = cA + cB$$, $$(c + d)A = cA + dA$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
크기가 다른 행렬은 더할 수 없다. 2 × 3 행렬과 3 × 2 행렬은 성분의 수가 같아도 합이 정의되지 않는다.
</div>

### B. 전치

1. m × n 행렬 A의 행과 열을 바꾼 n × m 행렬을 A의 전치행렬(transpose)이라 하고 $$A^{\mathsf T}$$로 적는다.

$$
(A^{\mathsf T})_{ij} = a_{ji}
$$

2. 예를 계산한다. A의 1행이 $$A^{\mathsf T}$$의 1열이 된다.

$$
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}, \qquad A^{\mathsf T} = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}
$$

3. 성질을 적는다.
   1. $$(A^{\mathsf T})^{\mathsf T} = A$$
   2. $$(A + B)^{\mathsf T} = A^{\mathsf T} + B^{\mathsf T}$$, $$(cA)^{\mathsf T} = cA^{\mathsf T}$$
4. 대칭행렬은 $$A^{\mathsf T} = A$$인 행렬이다.
5. 열벡터의 전치는 행벡터다. 성분이 n개인 두 열벡터의 내적은 $$\mathbf{x}\cdot\mathbf{y} = \mathbf{x}^{\mathsf T}\mathbf{y}$$로 쓴다. 우변은 3.C 의 곱으로 계산한 1 × 1 행렬이다.

### C. 곱의 정의

1. m × n 행렬 A와 n × p 행렬 B의 곱 $$AB$$를 다음 성분을 가진 m × p 행렬로 정의한다.

$$
(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj} = \sum_{k=1}^{n} a_{ik}b_{kj}
$$

2. 계산 절차를 정한다.
   1. 크기를 확인한다. A의 열의 수와 B의 행의 수가 같아야 한다.
   2. 결과의 크기를 적는다. 행의 수는 A에서, 열의 수는 B에서 온다.
   3. (i, j) 성분마다 A의 i행과 B의 j열을 고른다.
   4. 두 줄의 같은 순번 성분끼리 곱해 모두 더한다.
3. 2 × 3 행렬과 3 × 2 행렬에 적용한다.

$$
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}, \qquad B = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}
$$

   1. $$(AB)_{11} = 1\cdot 7 + 2\cdot 9 + 3\cdot 11 = 58$$
   2. $$(AB)_{12} = 1\cdot 8 + 2\cdot 10 + 3\cdot 12 = 64$$
   3. $$(AB)_{21} = 4\cdot 7 + 5\cdot 9 + 6\cdot 11 = 139$$
   4. $$(AB)_{22} = 4\cdot 8 + 5\cdot 10 + 6\cdot 12 = 154$$

$$
AB = \begin{pmatrix} 58 & 64 \\ 139 & 154 \end{pmatrix}
$$

4. [행렬]({{ '/notes/matrix/' | relative_url }})의 $$A\mathbf{x}$$는 B가 n × 1 행렬인 특수한 경우다.
5. 열 단위로 읽는다. AB의 j번째 열은 A에 B의 j번째 열을 곱한 벡터다.

$$
AB = \begin{pmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{pmatrix}
$$

<figure>
<div class="nv-player" data-nv="matmul-rowcol" aria-label="Animation: a 2 by 3 matrix A with rows (1, 2, 3) and (4, 5, 6) is multiplied by a 3 by 2 matrix B with rows (7, 8), (9, 10), (11, 12); for each of the four entries of the product the matching row of A and column of B are shaded, the three products are written out and summed, giving 58, 64, 139 and 154"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 2 × 3 행렬 A와 3 × 2 행렬 B의 곱. AB의 성분 네 개를 차례로 계산한다. 성분마다 A의 한 행과 B의 한 열을 칠하고, 같은 순번의 성분끼리 곱한 세 항을 더한다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
행렬의 곱은 같은 자리의 성분끼리 곱하는 연산이 아니다. 덧셈은 성분별로 하지만 곱셈은 행과 열을 짝지어 계산한다. 크기 조건도 다르다. 덧셈은 크기가 같아야 하고, 곱셈은 왼쪽의 열의 수와 오른쪽의 행의 수가 같아야 한다.
</div>

### D. 곱의 뜻

1. 곱을 C.1 처럼 정의하는 이유를 확인한다. 벡터 $$\mathbf{x}$$에 B를 먼저 적용하고 그 결과에 A를 적용한다.
2. $$B\mathbf{x}$$의 k번째 성분은 $$\sum_j b_{kj}x_j$$이다. 여기에 A를 곱한 벡터의 i번째 성분을 계산한다.

$$
\bigl(A(B\mathbf{x})\bigr)_i = \sum_k a_{ik}\sum_j b_{kj}x_j = \sum_j\Bigl(\sum_k a_{ik}b_{kj}\Bigr)x_j
$$

3. 괄호 안이 C.1 의 $$(AB)_{ij}$$이다. 따라서 다음이 성립한다.

$$
A(B\mathbf{x}) = (AB)\mathbf{x}
$$

4. 곱 AB는 두 일차변환의 합성을 나타내는 행렬이다. 오른쪽에 적힌 B가 먼저 작용한다.
5. 평면에서 확인한다. A를 90° 회전, B를 x 방향 층밀림(shear)으로 둔다.

$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
$$

6. 두 순서의 곱을 계산한다.

$$
AB = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}, \qquad BA = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}
$$

7. 두 결과가 다르다. 밀고 나서 돌린 도형과 돌리고 나서 민 도형은 같지 않다.

<figure>
<div class="nv-player" data-nv="matmul-order" aria-label="Animation: two panels start from the same letter F on a square grid; on the left the shear B is applied first and then the quarter turn A, giving the product AB; on the right the quarter turn is applied first and then the shear, giving BA; the two final shapes and the two product matrices are different"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 같은 두 행렬을 다른 순서로 적용한다. 왼쪽은 층밀림 B를 먼저 하고 90° 회전 A를 나중에 한 AB, 오른쪽은 회전을 먼저 하고 층밀림을 나중에 한 BA다. 점선은 처음 도형이다. 마지막 도형과 행렬이 서로 다르다.</figcaption>
</figure>

### E. 연산 법칙

1. 곱이 정의되는 크기일 때 다음이 성립한다.
   1. 결합법칙: $$(AB)C = A(BC)$$
   2. 분배법칙: $$A(B + C) = AB + AC$$, $$(A + B)C = AC + BC$$
   3. 스칼라배: $$c(AB) = (cA)B = A(cB)$$
   4. 단위행렬: m × n 행렬 A에 대해 $$I_mA = AI_n = A$$
   5. 영행렬: $$AO = O$$, $$OA = O$$
2. 결합법칙은 D.3 에서 나온다. $$(AB)C$$와 $$A(BC)$$는 모두 "C를 먼저, 그다음 B, 마지막에 A"라는 같은 합성을 나타낸다.
3. 곱의 전치는 순서가 뒤집힌다.

$$
(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}
$$

4. 3.E.3 을 확인한다. 좌변의 (i, j) 성분은 $$(AB)_{ji} = \sum_k a_{jk}b_{ki}$$이고, 우변의 (i, j) 성분은 $$\sum_k (B^{\mathsf T})_{ik}(A^{\mathsf T})_{kj} = \sum_k b_{ki}a_{jk}$$이다. 두 식이 같다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
수의 곱셈에서 성립하지만 행렬에서는 성립하지 않는 법칙이 세 가지 있다.

첫째, 교환법칙이 없다. $$AB$$와 $$BA$$는 일반적으로 다르다. 한쪽만 정의되거나(2 × 3 과 3 × 4), 크기가 다르거나(그림 1의 AB는 2 × 2, BA는 3 × 3), 크기가 같아도 값이 다르다(그림 2).

둘째, 영인자가 있다. $$AB = O$$여도 $$A \ne O$$, $$B \ne O$$일 수 있다. 4.D 에 예가 있다.

셋째, 소거법칙이 없다. $$AB = AC$$이고 $$A \ne O$$여도 $$B = C$$라고 할 수 없다.

따라서 $$(A + B)^2 = A^2 + AB + BA + B^2$$이며, $$AB = BA$$일 때만 $$A^2 + 2AB + B^2$$과 같다.
</div>

### F. 거듭제곱

1. 정사각행렬 A를 k번 곱한 것을 $$A^k$$로 적는다. $$A^0 = I$$로 정한다.
2. 결합법칙 덕분에 곱하는 순서를 묶는 방법과 무관하게 값이 하나로 정해진다. $$A^jA^k = A^{j+k}$$, $$(A^j)^k = A^{jk}$$이다.
3. 대각행렬의 거듭제곱은 대각 성분의 거듭제곱이다.

$$
\begin{pmatrix} d_1 & 0 \\ 0 & d_2 \end{pmatrix}^{k} = \begin{pmatrix} d_1^{\,k} & 0 \\ 0 & d_2^{\,k} \end{pmatrix}
$$

4. 대각행렬이 아닌 행렬의 거듭제곱을 대각행렬의 거듭제곱으로 바꾸는 방법이 [고유값과 고유벡터]({{ '/notes/eigenvalues-and-eigenvectors/' | relative_url }})의 대각화다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
$$(AB)^k$$는 $$ABAB\cdots AB$$이며 $$A^kB^k$$과 다르다. 두 식은 $$AB = BA$$일 때 같다.
</div>

## 4. 시험 및 검사

### A. 두 순서의 곱

1. 3.C.3 의 A, B로 BA를 계산한다. BA는 3 × 3 행렬이다.

$$
BA = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix} = \begin{pmatrix} 39 & 54 & 69 \\ 49 & 68 & 87 \\ 59 & 82 & 105 \end{pmatrix}
$$

2. 주대각 성분의 합을 비교한다. AB는 $$58 + 154 = 212$$, BA는 $$39 + 68 + 105 = 212$$이다.
3. 판정: 크기가 다른 두 곱의 주대각 성분의 합이 같다. 이는 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})의 대각합 성질 $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$와 일치한다.

### B. 결합법칙

1. 세 행렬로 두 가지 묶음을 계산한다.

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}, \qquad C = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}
$$

| 항목 | 값 |
|---|---|
| $$AB$$ | [−2 5; −4 11] |
| $$(AB)C$$ | [1 15; 3 33] |
| $$BC$$ | [1 3; 0 6] |
| $$A(BC)$$ | [1 15; 3 33] |

2. 판정: $$(AB)C = A(BC)$$이므로 합격이다.

### C. 곱의 전치

1. 4.B 의 A, B로 계산한다.

| 항목 | 값 |
|---|---|
| $$(AB)^{\mathsf T}$$ | [−2 −4; 5 11] |
| $$B^{\mathsf T}A^{\mathsf T}$$ | [−2 −4; 5 11] |
| $$A^{\mathsf T}B^{\mathsf T}$$ | [3 5; 4 6] |

2. 판정: $$(AB)^{\mathsf T}$$는 $$B^{\mathsf T}A^{\mathsf T}$$와 같고 $$A^{\mathsf T}B^{\mathsf T}$$와 다르다. 3.E.3 과 일치한다.

### D. 영인자와 소거

1. 영행렬이 아닌 두 행렬을 곱한다.

$$
\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
$$

2. 왼쪽 행렬을 A, 오른쪽 행렬을 B로 두면 $$AB = O = AO$$이다. $$A \ne O$$인데도 B는 영행렬이 아니다.
3. 판정: 영인자가 존재하고 소거법칙이 성립하지 않는다. 3.E 의 경고와 일치한다.

## 5. 종료

### A. 결과 정리

1. 덧셈, 스칼라배, 전치는 성분별 연산이고 수의 법칙을 그대로 따른다.
2. 곱 AB의 성분은 행과 열의 곱이며, 그 뜻은 B 다음에 A를 하는 변환의 합성이다.
3. 결합법칙과 분배법칙은 성립하고, 교환법칙과 소거법칙은 성립하지 않는다.
4. 곱의 전치는 순서가 뒤집힌다.
5. 곱을 되돌리는 역행렬과 넓이 배율인 행렬식은 [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }})에서 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §7.5 | Abramson, J. *College Algebra 2e*, OpenStax, [7.5 Matrices and Matrix Operations](https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations). |
| <span id="ref-2">[2]</span> | Hefferon | Hefferon, J. [*Linear Algebra*](https://hefferon.net/linearalgebra/), 무료 공개 교재. 행렬 연산을 다루는 절. <span class="ref-unverified">판과 장·절 번호는 원문 미확인</span> |
| <span id="ref-3">[3]</span> | MIT 18.06 | Strang, G. [*18.06 Linear Algebra*](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/), MIT OpenCourseWare, Spring 2010. |
| <span id="ref-4">[4]</span> | Axler | Axler, S. [*Linear Algebra Done Right*](https://linear.axler.net/), 4판, 2024, 공개 접근(CC BY-NC). 3장의 행렬 곱 정의. <span class="ref-unverified">장·절 번호는 원문 미확인</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-linalg.js' | relative_url }}"></script>
