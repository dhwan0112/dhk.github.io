---
note: "13-10-03"
subject: Math
order: 58
date: 2026-12-05
title: "행렬 연산 중급"
tags: [Math, Linear Algebra, Determinant, Inverse Matrix, Gaussian Elimination]
prerequisites: [matrix, matrix-operations-basic]
related: [matrix-operations-advanced, eigenvalues-and-eigenvectors, nabla-operator]
description: "행렬식, 역행렬, Gauss 소거법을 다룬다. 2 × 2 행렬식은 단위 정사각형이 옮겨 간 평행사변형의 부호 있는 넓이이고, 0이 되면 평면이 직선으로 눌려 역행렬이 없다. 기본 행 연산으로 연립일차방정식을 풀고, 같은 절차로 역행렬과 행렬식과 계수를 구한다."
---

NOTE 13-10-03 · 행렬 연산 중급
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 정사각행렬의 행렬식(determinant)과 역행렬(inverse matrix)을 정의하고 계산 절차를 정한다.
2. 기본 행 연산으로 연립일차방정식 $$A\mathbf{x} = \mathbf{b}$$를 푸는 Gauss 소거법을 정한다.
3. 행렬식, 역행렬, 계수(rank), 해의 개수 사이의 관계를 정리한다.

### B. 적용 범위

1. 성분이 실수인 행렬을 다룬다.
2. 행렬식과 역행렬은 정사각행렬에만 정의한다.
3. 계산 예는 2 × 2 와 3 × 3 행렬을 쓴다. 절차는 n × n 행렬에 그대로 적용한다.
4. 반올림 오차를 줄이기 위한 행 교환 전략(부분 피벗팅)은 다루지 않는다.

### C. 결과 요약

1. $$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$$이다. 두 열이 만드는 평행사변형의 부호 있는 넓이다.
2. n × n 행렬식은 한 행이나 한 열에 대한 여인수 전개로 계산한다.
3. $$\det(AB) = \det A\,\det B$$, $$\det A^{\mathsf T} = \det A$$이다.
4. 역행렬 $$A^{-1}$$은 $$AA^{-1} = A^{-1}A = I$$인 행렬이다. $$\det A \ne 0$$일 때만 존재한다.
5. $$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$이다.
6. $$(AB)^{-1} = B^{-1}A^{-1}$$이다. 순서가 뒤집힌다.
7. 기본 행 연산은 연립방정식의 해를 바꾸지 않는다. 첨가행렬을 계단 꼴로 만들면 해를 읽을 수 있다.
8. 행 교환 없이 소거했다면 행렬식은 피벗의 곱이다.
9. n × n 행렬 A에 대해 "역행렬이 있다", "$$\det A \ne 0$$", "계수가 n이다", "$$A\mathbf{x} = \mathbf{0}$$의 해가 $$\mathbf{x} = \mathbf{0}$$뿐이다"는 모두 같은 조건이다.

## 2. 준비 정보

### A. 필요한 개념

1. 행렬의 곱, 단위행렬, 전치를 알아야 한다. [행렬 연산 기초]({{ '/notes/matrix-operations-basic/' | relative_url }})에 있다.
2. 행렬의 열이 기저 벡터의 상이라는 해석을 알아야 한다. [행렬]({{ '/notes/matrix/' | relative_url }})에 있다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 행 연산은 분수로 정확히 계산한다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-linalg.js`]({{ '/assets/js/notesviz-linalg.js' | relative_url }}) | 애니메이션 코드. `det-area`, `inverse-undo`, `gauss-elimination` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 2 × 2 행렬식

1. 2 × 2 행렬의 행렬식을 다음과 같이 정의한다. $$\det A$$로 적으며, 괄호 대신 세로 막대로 성분을 둘러싸 적기도 한다.

$$
\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
$$

2. 기하학적 뜻을 확인한다. A의 두 열 $$\mathbf{a}_1 = (a, c)$$, $$\mathbf{a}_2 = (b, d)$$는 기저 벡터 $$\mathbf{e}_1$$, $$\mathbf{e}_2$$의 상이다.
3. 단위 정사각형은 두 열이 만드는 평행사변형으로 옮겨 간다.
4. $$\mathbf{a}_1$$의 방향각을 α, $$\mathbf{a}_2$$의 방향각을 β로 두고 성분을 길이와 각으로 적어 대입한다.

$$
ad - bc = \lvert\mathbf{a}_1\rvert\,\lvert\mathbf{a}_2\rvert\,(\cos\alpha\sin\beta - \sin\alpha\cos\beta) = \lvert\mathbf{a}_1\rvert\,\lvert\mathbf{a}_2\rvert\,\sin(\beta - \alpha)
$$

5. 우변의 절댓값은 평행사변형의 넓이(밑변 × 높이)다. 따라서 다음이 성립한다.
   1. $$\lvert\det A\rvert$$는 A가 넓이를 늘리는 배율이다.
   2. $$\mathbf{a}_2$$가 $$\mathbf{a}_1$$에서 반시계 방향에 있으면 $$\det A > 0$$, 시계 방향에 있으면 $$\det A < 0$$이다. 음수이면 도형의 방향이 뒤집힌다.
   3. 두 열이 평행하면 $$\det A = 0$$이다. 평면 전체가 한 직선으로 눌린다.

<figure>
<div class="nv-player" data-nv="det-area" aria-label="Animation: the first column of a 2 by 2 matrix is fixed at (2, 0.5) while the second column, of length 1.6, swings from 110 degrees to minus 70 degrees; the parallelogram spanned by the columns shrinks, flattens to a segment when the columns are parallel near 14 degrees, and reappears on the other side in a second colour; a lower graph shows the determinant falling from positive through zero to negative"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 행렬식과 넓이. 첫째 열을 (2, 0.5) 로 고정하고 길이 1.6 인 둘째 열을 110° 에서 −70° 까지 돌린다. 점선은 단위 정사각형, 칠한 도형은 그 상이다. 두 열이 평행해지는 14° 부근에서 넓이와 행렬식이 0이 되고, 그 뒤로는 방향이 뒤집혀 행렬식이 음수가 된다.</figcaption>
</figure>

### B. 3 × 3 이상의 행렬식

1. n × n 행렬 A에서 i행과 j열을 지운 (n − 1) × (n − 1) 행렬의 행렬식을 소행렬식(minor) $$M_{ij}$$라 한다.
2. 부호를 붙인 $$C_{ij} = (-1)^{i+j}M_{ij}$$를 여인수(cofactor)라 한다.
3. 행렬식을 첫 행에 대한 여인수 전개로 정의한다. 1 × 1 행렬의 행렬식은 그 성분이다.

$$
\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}
$$

4. 어느 행이나 어느 열로 전개해도 같은 값이 나온다. 0이 많은 줄을 고르면 계산이 줄어든다.
5. 3 × 3 행렬에 적용하면 다음과 같다.

$$
\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix} = a_{11}\det\begin{pmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{pmatrix} - a_{12}\det\begin{pmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{pmatrix} + a_{13}\det\begin{pmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{pmatrix}
$$

6. 이 노트의 예제 행렬에 적용한다.

$$
A = \begin{pmatrix} 2 & 1 & -1 \\ -3 & -1 & 2 \\ -2 & 1 & 2 \end{pmatrix}
$$

   1. 첫째 항: $$2\,\bigl[(-1)(2) - (2)(1)\bigr] = 2\cdot(-4) = -8$$
   2. 둘째 항: $$-1\,\bigl[(-3)(2) - (2)(-2)\bigr] = -1\cdot(-2) = 2$$
   3. 셋째 항: $$(-1)\,\bigl[(-3)(1) - (-1)(-2)\bigr] = (-1)\cdot(-5) = 5$$
   4. 합: $$\det A = -8 + 2 + 5 = -1$$

7. 3 × 3 행렬식의 절댓값은 세 열이 만드는 평행육면체의 부피다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
여인수의 부호 $$(-1)^{i+j}$$를 빠뜨리는 것이 가장 흔한 오류다. 부호는 (1, 1) 자리의 +에서 시작해 체스판처럼 번갈아 놓인다. 첫 행 전개의 둘째 항에 붙는 −가 이 부호다.
</div>

### C. 행렬식의 성질

1. n × n 행렬 A, B와 수 c에 대해 다음이 성립한다.
   1. $$\det I = 1$$
   2. $$\det(AB) = \det A\,\det B$$
   3. $$\det A^{\mathsf T} = \det A$$
   4. $$\det(cA) = c^{\,n}\det A$$
   5. 삼각행렬의 행렬식은 주대각 성분의 곱이다.
2. 행 연산에 대해 다음이 성립한다. C.1(c) 에 의해 열에 대해서도 같다.
   1. 두 행을 바꾸면 행렬식의 부호가 바뀐다.
   2. 한 행에 c를 곱하면 행렬식이 c배가 된다.
   3. 한 행에 다른 행의 상수배를 더해도 행렬식은 변하지 않는다.
3. C.2(a) 에서 두 행이 같은 행렬의 행렬식은 0이다. 두 행을 바꾸면 같은 행렬인데 부호가 바뀌어야 하기 때문이다.
4. C.1(b) 의 뜻을 확인한다. B가 넓이를 $$\det B$$배, 이어서 A가 $$\det A$$배 하면 합성 AB는 넓이를 $$\det A\,\det B$$배 한다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
행렬식은 덧셈과 어울리지 않는다. 일반적으로 $$\det(A + B) \ne \det A + \det B$$이다. $$A = B = I_2$$이면 좌변은 $$\det(2I) = 4$$, 우변은 2다. 스칼라배도 $$\det(cA) = c\det A$$가 아니라 $$c^{\,n}\det A$$이다.
</div>

### D. 역행렬

1. n × n 행렬 A에 대해 다음을 만족하는 n × n 행렬 B가 있으면 A를 가역(invertible)이라 하고, B를 A의 역행렬이라 하며 $$A^{-1}$$로 적는다.

$$
AB = BA = I
$$

2. 역행렬은 있다면 하나뿐이다. B와 C가 모두 역행렬이면 $$B = BI = B(AC) = (BA)C = IC = C$$이다.
3. 존재 조건을 구한다. $$AA^{-1} = I$$의 양변에 행렬식을 취하면 $$\det A\,\det A^{-1} = 1$$이다.
   1. 따라서 가역이면 $$\det A \ne 0$$이고 $$\det A^{-1} = 1/\det A$$이다.
   2. 역으로 $$\det A \ne 0$$이면 D.5 의 식이 역행렬을 준다.
4. 2 × 2 행렬의 역행렬은 다음과 같다.

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
$$

5. n × n 행렬에서는 여인수 $$C_{ij}$$를 (j, i) 자리에 놓은 행렬(여인수 행렬의 전치)을 수반행렬(adjugate) $$\operatorname{adj}A$$라 하고, 다음이 성립한다.

$$
A\,\operatorname{adj}A = (\det A)\,I, \qquad A^{-1} = \frac{1}{\det A}\operatorname{adj}A
$$

6. 성질을 적는다. A, B가 가역일 때 성립한다.
   1. $$(A^{-1})^{-1} = A$$
   2. $$(AB)^{-1} = B^{-1}A^{-1}$$
   3. $$(A^{\mathsf T})^{-1} = (A^{-1})^{\mathsf T}$$
7. D.6(b) 를 확인한다. $$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$$이다. 나중에 한 변환을 먼저 되돌려야 한다.
8. 연립방정식에 쓴다. A가 가역이면 $$A\mathbf{x} = \mathbf{b}$$의 해는 하나뿐이고 다음과 같다.

$$
\mathbf{x} = A^{-1}\mathbf{b}
$$

9. $$\det A = 0$$인 행렬을 특이행렬(singular matrix)이라 한다. 특이행렬은 서로 다른 점을 같은 점으로 보내므로 되돌릴 수 없다.

<figure>
<div class="nv-player" data-nv="inverse-undo" aria-label="Animation in three parts: the matrix A with rows (1.5, 0.5) and (0.5, 1) deforms a square grid and a letter F; its inverse with rows (0.8, -0.4) and (-0.4, 1.2) is then applied and brings every point back; finally the singular matrix S with rows (1, 2) and (0.5, 1) flattens the whole plane onto the line y equals x over 2 and three marked points land on the same point"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 역행렬과 특이행렬. 처음에 A = [1.5 0.5; 0.5 1] 이 격자와 도형을 옮긴다. 이어서 A⁻¹ = [0.8 −0.4; −0.4 1.2] 을 적용하면 모든 점이 제자리로 돌아온다. 마지막에 행렬식이 0인 S = [1 2; 0.5 1] 은 평면을 직선 y = x/2 위로 누르고, 표시한 세 점 (2, 0), (0, 1), (−2, 2) 가 한 점 (2, 1) 에 겹친다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
$$A^{-1}$$은 성분마다 역수를 취한 행렬이 아니다. 또한 행렬에는 나눗셈 기호를 쓰지 않는다. $$A^{-1}B$$와 $$BA^{-1}$$이 일반적으로 다르므로 "B를 A로 나눈다"는 표현은 뜻이 정해지지 않는다. $$AX = B$$의 해는 $$X = A^{-1}B$$이고, $$XA = B$$의 해는 $$X = BA^{-1}$$이다.
</div>

### E. 기본 행 연산과 Gauss 소거법

1. 연립방정식 $$A\mathbf{x} = \mathbf{b}$$의 계수 행렬 A 오른쪽에 $$\mathbf{b}$$를 한 열로 붙인 행렬을 첨가행렬(augmented matrix) $$[\,A \mid \mathbf{b}\,]$$라 한다. 한 행이 방정식 하나다.
2. 다음 세 가지를 기본 행 연산(elementary row operation)이라 한다. i번째 행을 $$R_i$$로 적는다.
   1. 두 행을 바꾼다. $$R_i \leftrightarrow R_j$$
   2. 한 행에 0이 아닌 수를 곱한다. $$R_i \leftarrow cR_i$$
   3. 한 행에 다른 행의 상수배를 더한다. $$R_i \leftarrow R_i + cR_j$$
3. 세 연산은 모두 되돌릴 수 있고, 방정식의 순서를 바꾸거나 양변에 같은 수를 곱하거나 한 방정식에 다른 방정식을 더하는 일이므로 해의 집합을 바꾸지 않는다.
4. 전진 소거(forward elimination) 절차를 정한다.
   1. 첫째 열에서 0이 아닌 성분을 가진 행을 맨 위에 둔다. 이 성분이 첫 피벗(pivot)이다.
   2. 피벗 아래의 성분이 모두 0이 되도록, 아래 행마다 피벗 행의 상수배를 뺀다.
   3. 첫 행과 첫 열을 제외한 나머지에 같은 절차를 반복한다.
   4. 끝나면 피벗 아래가 모두 0인 계단 꼴(row echelon form)이 된다.
5. 계단 꼴에서 마지막 방정식부터 위로 올라가며 미지수를 하나씩 구한다. 이를 후진 대입(back substitution)이라 한다.
6. 후진 대입을 행 연산으로 계속할 수도 있다. 피벗을 모두 1로 만들고 피벗 위의 성분도 0으로 만들면 왼쪽 블록이 단위행렬이 되고, 마지막 열이 해가 된다. 이를 Gauss-Jordan 소거법이라 한다.
7. 다음 연립방정식에 적용한다. 계수 행렬은 3.B.6 의 A다.

$$
\begin{aligned} 2x + y - z &= 8 \\ -3x - y + 2z &= -11 \\ -2x + y + 2z &= -3 \end{aligned}
\qquad
\left(\begin{array}{rrr|r} 2 & 1 & -1 & 8 \\ -3 & -1 & 2 & -11 \\ -2 & 1 & 2 & -3 \end{array}\right)
$$

   1. $$R_2 \leftarrow R_2 + \tfrac{3}{2}R_1$$, $$R_3 \leftarrow R_3 + R_1$$: 첫째 열의 피벗 2 아래를 지운다.
   2. $$R_3 \leftarrow R_3 - 4R_2$$: 둘째 열의 피벗 1/2 아래를 지운다.

$$
\left(\begin{array}{rrr|r} 2 & 1 & -1 & 8 \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} & 1 \\ 0 & 0 & -1 & 1 \end{array}\right)
$$

   3. 셋째 행에서 $$-z = 1$$이므로 $$z = -1$$이다.
   4. 둘째 행에서 $$\tfrac{1}{2}y + \tfrac{1}{2}(-1) = 1$$이므로 $$y = 3$$이다.
   5. 첫째 행에서 $$2x + 3 - (-1) = 8$$이므로 $$x = 2$$이다.

<figure>
<div class="nv-player" data-nv="gauss-elimination" aria-label="Animation: the augmented matrix of the system 2x + y - z = 8, -3x - y + 2z = -11, -2x + y + 2z = -3 is reduced by nine row operations, each one named and shown with the pivot row and the changed row shaded; three operations clear the entries below the pivots 2, one half and minus one, six more scale the pivots to 1 and clear the entries above them, leaving the identity on the left and the solution x = 2, y = 3, z = -1 in the last column"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 첨가행렬의 Gauss-Jordan 소거. 행 연산 아홉 번을 차례로 적용한다. 앞의 세 번은 피벗 2, 1/2, −1 의 아래를 지우는 전진 소거이고, 뒤의 여섯 번은 피벗을 1로 만들고 그 위를 지운다. 끝나면 왼쪽 블록이 단위행렬이고 마지막 열이 해 (2, 3, −1) 이다.</figcaption>
</figure>

8. 전진 소거에서 행렬식을 얻는다. 3.C.2 에 의해 "다른 행의 상수배를 더하는" 연산은 행렬식을 바꾸지 않고, 계단 꼴은 삼각행렬이다.
   1. 행 교환을 하지 않았다면 $$\det A$$는 피벗의 곱이다.
   2. 행 교환을 k번 했다면 피벗의 곱에 $$(-1)^k$$을 곱한다.
   3. 예제에서는 $$2\cdot\tfrac{1}{2}\cdot(-1) = -1$$이고 3.B.6 의 값과 같다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
n × n 행렬식을 여인수 전개로 계산하면 항이 n!개 나온다. 소거법으로 계산하면 연산 횟수가 n³에 비례한다. n = 10이면 10! = 3,628,800 이고 10³ = 1,000 이다. 손 계산이든 프로그램이든 3 × 3 보다 큰 행렬식은 소거법으로 구한다.
</div>

### F. 소거법으로 구하는 역행렬

1. $$AX = I$$의 해 X가 $$A^{-1}$$이다. X의 j번째 열은 $$A\mathbf{x} = \mathbf{e}_j$$의 해다.
2. 우변 n개를 한꺼번에 처리한다. $$[\,A \mid I\,]$$에 Gauss-Jordan 소거를 적용해 왼쪽 블록을 I로 만들면 오른쪽 블록이 $$A^{-1}$$이다.

$$
[\,A \mid I\,] \longrightarrow [\,I \mid A^{-1}\,]
$$

3. 소거 도중 피벗으로 쓸 0이 아닌 성분이 없는 열이 나오면 A는 특이행렬이고 역행렬이 없다.
4. 3.B.6 의 A에 적용한 결과는 다음과 같다.

$$
A^{-1} = \begin{pmatrix} 4 & 3 & -1 \\ -2 & -2 & 1 \\ 5 & 4 & -1 \end{pmatrix}
$$

5. 3.E.7 의 우변에 곱해 해를 다시 구한다.

$$
A^{-1}\mathbf{b} = \begin{pmatrix} 4 & 3 & -1 \\ -2 & -2 & 1 \\ 5 & 4 & -1 \end{pmatrix}\begin{pmatrix} 8 \\ -11 \\ -3 \end{pmatrix} = \begin{pmatrix} 2 \\ 3 \\ -1 \end{pmatrix}
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
연립방정식 하나를 풀 때는 역행렬을 구하지 않고 소거법을 바로 적용한다. 역행렬을 구하려면 우변 n개에 대해 소거를 해야 하므로 계산이 더 많다. 같은 A에 우변만 바꿔 여러 번 풀 때는 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})의 LU 분해를 쓴다.
</div>

### G. 계수와 해의 개수

1. 계단 꼴에서 피벗의 개수를 행렬의 계수(rank)라 한다. 소거 순서와 무관하게 같은 값이 나온다.
2. 계수는 일차독립인 행의 최대 개수이며, 일차독립인 열의 최대 개수와 같다.
3. 미지수가 n개인 $$A\mathbf{x} = \mathbf{b}$$의 해의 개수를 계수로 판정한다.

| 조건 | 해 |
|---|---|
| $$\operatorname{rank}A < \operatorname{rank}[\,A \mid \mathbf{b}\,]$$ | 없다. 계단 꼴에 $$0 = c$$ ($$c \ne 0$$) 꼴의 행이 있다 |
| $$\operatorname{rank}A = \operatorname{rank}[\,A \mid \mathbf{b}\,] = n$$ | 하나뿐이다 |
| $$\operatorname{rank}A = \operatorname{rank}[\,A \mid \mathbf{b}\,] < n$$ | 무수히 많다. 피벗이 없는 열의 미지수 $$n - \operatorname{rank}A$$개가 자유 변수다 |

4. n × n 행렬 A에 대해 다음 조건은 모두 동치다.
   1. A가 가역이다.
   2. $$\det A \ne 0$$이다.
   3. $$\operatorname{rank}A = n$$이다.
   4. 모든 $$\mathbf{b}$$에 대해 $$A\mathbf{x} = \mathbf{b}$$의 해가 하나뿐이다.
   5. $$A\mathbf{x} = \mathbf{0}$$의 해가 $$\mathbf{x} = \mathbf{0}$$뿐이다.
   6. A의 열들이 일차독립이다.
5. 그림 2의 S에 적용한다. $$R_2 \leftarrow R_2 - \tfrac{1}{2}R_1$$을 하면 둘째 행이 모두 0이 되므로 계수는 1이다. 상이 직선(1차원)이 되는 것과 일치한다.

### H. Cramer 공식

1. $$\det A \ne 0$$일 때 $$A\mathbf{x} = \mathbf{b}$$의 해를 행렬식의 비로 적을 수 있다. A의 j번째 열을 $$\mathbf{b}$$로 바꾼 행렬을 $$A_j$$로 두면 다음과 같다.

$$
x_j = \frac{\det A_j}{\det A}
$$

2. 2 × 2 의 경우를 적는다.

$$
\begin{aligned} ax + by &= e \\ cx + dy &= f \end{aligned}
\qquad\Longrightarrow\qquad
x = \frac{ed - bf}{ad - bc}, \quad y = \frac{af - ec}{ad - bc}
$$

3. 이 공식은 해가 계수와 우변에 어떻게 의존하는지 보여 주는 식으로 쓴다. 수치 계산에는 소거법이 더 빠르다.

## 4. 시험 및 검사

### A. 행렬식의 두 계산

1. 3.B.6 의 여인수 전개 값은 −1이다.
2. 3.E.13 의 피벗의 곱은 $$2\cdot\tfrac{1}{2}\cdot(-1) = -1$$이다.
3. 판정: 두 방법의 값이 같으므로 합격이다.

### B. 역행렬의 확인

1. 3.F.4 의 $$A^{-1}$$과 A의 곱에서 첫 행을 계산한다.

$$
(2,\ 1,\ -1)\begin{pmatrix} 4 & 3 & -1 \\ -2 & -2 & 1 \\ 5 & 4 & -1 \end{pmatrix} = (8 - 2 - 5,\ \ 6 - 2 - 4,\ \ -2 + 1 + 1) = (1,\ 0,\ 0)
$$

2. 둘째 행은 $$(-12 + 2 + 10,\ -9 + 2 + 8,\ 3 - 1 - 2) = (0, 1, 0)$$, 셋째 행은 $$(-8 - 2 + 10,\ -6 - 2 + 8,\ 2 + 1 - 2) = (0, 0, 1)$$이다.
3. $$\det A^{-1}$$을 첫 행으로 전개하면 $$4(2 - 4) - 3(2 - 5) + (-1)(-8 + 10) = -8 + 9 - 2 = -1$$이고 $$1/\det A = -1$$과 같다.
4. 판정: $$AA^{-1} = I$$이고 $$\det A^{-1} = 1/\det A$$이므로 합격이다.

### C. 해의 대입

1. $$(x, y, z) = (2, 3, -1)$$을 3.E.7 의 세 방정식에 넣는다.

| 방정식 | 좌변 | 우변 |
|---|---|---|
| $$2x + y - z$$ | 4 + 3 + 1 = 8 | 8 |
| $$-3x - y + 2z$$ | −6 − 3 − 2 = −11 | −11 |
| $$-2x + y + 2z$$ | −4 + 3 − 2 = −3 | −3 |

2. 판정: 세 방정식이 모두 성립하므로 합격이다.

### D. 곱의 행렬식

1. 두 2 × 2 행렬로 3.C.1(b) 를 확인한다.

$$
P = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad Q = \begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}, \qquad PQ = \begin{pmatrix} -2 & 5 \\ -4 & 11 \end{pmatrix}
$$

2. $$\det P = -2$$, $$\det Q = 1$$, $$\det(PQ) = -22 + 20 = -2$$이다.
3. 판정: $$\det(PQ) = \det P\,\det Q$$이므로 합격이다.

### E. 2 × 2 역행렬과 특이행렬

1. 그림 2의 A = [1.5 0.5; 0.5 1] 에 3.D.4 를 적용한다. $$\det A = 1.5 - 0.25 = 1.25$$이다.

$$
A^{-1} = \frac{1}{1.25}\begin{pmatrix} 1 & -0.5 \\ -0.5 & 1.5 \end{pmatrix} = \begin{pmatrix} 0.8 & -0.4 \\ -0.4 & 1.2 \end{pmatrix}
$$

2. S = [1 2; 0.5 1] 에 세 점을 넣는다. $$S(2, 0) = (2, 1)$$, $$S(0, 1) = (2, 1)$$, $$S(-2, 2) = (2, 1)$$이다.
3. 판정: A의 역행렬이 그림의 값과 같고, $$\det S = 0$$인 S는 서로 다른 세 점을 한 점으로 보낸다. 3.D.9 와 일치한다.

## 5. 종료

### A. 결과 정리

1. 행렬식은 변환이 넓이(부피)를 늘리는 배율에 방향의 부호를 붙인 수다.
2. 역행렬은 변환을 되돌리는 행렬이며, 행렬식이 0이 아닐 때만 있다.
3. 기본 행 연산으로 첨가행렬을 계단 꼴로 만들면 연립방정식의 해, 행렬식, 계수, 역행렬을 모두 얻는다.
4. 곱의 역행렬과 곱의 전치는 순서가 뒤집히고, 곱의 행렬식은 행렬식의 곱이다.
5. 대각합, 직교 행렬, 닮음, LU 분해, 행렬 지수함수는 [행렬 연산 고급]({{ '/notes/matrix-operations-advanced/' | relative_url }})에서 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax §7.6 | Abramson, J. *College Algebra 2e*, OpenStax, [7.6 Solving Systems with Gaussian Elimination](https://openstax.org/books/college-algebra-2e/pages/7-6-solving-systems-with-gaussian-elimination). |
| <span id="ref-2">[2]</span> | OpenStax §7.7 | 같은 책, [7.7 Solving Systems with Inverses](https://openstax.org/books/college-algebra-2e/pages/7-7-solving-systems-with-inverses). |
| <span id="ref-3">[3]</span> | OpenStax §7.8 | 같은 책, [7.8 Solving Systems with Cramer's Rule](https://openstax.org/books/college-algebra-2e/pages/7-8-solving-systems-with-cramers-rule). |
| <span id="ref-4">[4]</span> | DLMF §1.3 | NIST Digital Library of Mathematical Functions, [§1.3 Determinants, Linear Operators, and Spectral Expansions](https://dlmf.nist.gov/1.3), (i) Determinants: Elementary Properties. |
| <span id="ref-5">[5]</span> | Hefferon | Hefferon, J. [*Linear Algebra*](https://hefferon.net/linearalgebra/), 무료 공개 교재. Gauss 소거법과 행렬식을 다루는 장. <span class="ref-unverified">판과 장·절 번호는 원문 미확인</span> |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-linalg.js' | relative_url }}"></script>
