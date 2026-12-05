---
note: "44-05-01"
subject: Chemistry
order: 22
date: 2026-12-01
title: "Miller 지수"
tags: [Chemistry, Crystallography, Miller Indices, JavaScript, Simulation]
description: "Miller 지수 (hkl)은 원점에 가장 가까운 격자면이 세 축을 자르는 점 a/h, b/k, c/l의 분모다. 방향 [uvw]는 격자 벡터의 성분이라 정의가 다르고, 입방정에서만 [hkl]이 (hkl)면의 법선이 된다. 축비 b/a = 1.6인 직사각 격자에서는 [110]과 (110) 법선이 26.0° 벌어진다. 육방정은 네 번째 지수 i = −(h+k)를 더해 대칭으로 같은 면이 같은 숫자 조합을 갖게 한다."
related: [bragg-law, reciprocal-lattice-ewald-sphere]
---

NOTE 44-05-01 · Miller 지수
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 결정 속 면을 세 정수 $$(hkl)$$로, 방향을 세 정수 $$[uvw]$$로 이름 붙이는 규칙을 정의에서부터 세운다.
2. 면의 지수와 방향의 지수가 서로 다른 정의라는 점, 그리고 입방정에서만 둘이 겹쳐 보이는 이유를 보인다.
3. 육방정에서 쓰는 네 지수 표기 $$(hkil)$$을 세 지수 표기와 잇는다.

### B. 적용 범위

1. 3차원 격자와 그 단위 세포의 축 $$\mathbf a, \mathbf b, \mathbf c$$가 정해져 있다고 둔다. 지수는 축을 어떻게 잡았는지에 따라 달라진다.
2. 면의 방향과 간격만 다룬다. 그 면에서 X선이 반사되는 조건은 NOTE 44-10-01, 반사의 세기는 NOTE 44-10-03에서 다룬다.
3. 면간 거리의 식은 축이 직교하는 결정계와 육방정까지만 적는다. 일반식은 역격자로 쓴다(NOTE 44-10-02).

### C. 결과 요약

1. 면 가족 $$(hkl)$$에서 원점에 가장 가까운 면은 세 축을 $$a/h,\ b/k,\ c/l$$에서 자른다. 지수가 0이면 그 축과 평행하다.
2. 방향 $$[uvw]$$는 벡터 $$u\mathbf a + v\mathbf b + w\mathbf c$$다. 방향 $$[uvw]$$가 면 $$(hkl)$$ 안에 놓일 조건은 $$hu + kv + lw = 0$$이다.
3. 입방정에서는 $$[hkl]$$이 $$(hkl)$$면에 수직이다. 다른 결정계에서는 일반적으로 수직이 아니다. $$b/a = 1.6$$인 직사각 격자에서 $$[110]$$과 $$(110)$$ 법선 사이 각은 26.0°다.
4. 육방정의 $$(hkil)$$에서 $$i = -(h + k)$$다. 세 지수로는 $$(100)$$, $$(010)$$, $$(\bar{1}10)$$으로 달라 보이는 세 면이 $$(10\bar{1}0)$$, $$(01\bar{1}0)$$, $$(\bar{1}100)$$으로 같은 숫자의 순열이 된다.

## 2. 준비 정보

### A. 필요한 개념

1. 격자와 단위 세포. 격자점은 정수 $$n_1, n_2, n_3$$에 대해 $$n_1\mathbf a + n_2\mathbf b + n_3\mathbf c$$에 놓인다.
2. 평면의 방정식과 법선 벡터, 벡터의 내적과 외적.
3. 분율 좌표. 점 $$x\mathbf a + y\mathbf b + z\mathbf c$$를 $$(x, y, z)$$로 적는다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 그림. 면과 단위 세포가 만나는 다각형, 절편, 법선과 방향 사이 각을 페이지를 열 때 계산해 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-crystal.js`]({{ '/assets/js/notesviz-crystal.js' | relative_url }}) | 이 노트의 그림 코드. `miller-intercepts`, `direction-normal`, `miller-bravais` 장면. |

## 3. 절차

### A. 면의 지수

<figure>
<div class="nv-player" data-nv="miller-intercepts" aria-label="Animation: a unit cell drawn as a cube with axes a, b and c from the origin O; the planes (1 0 0), (1 1 0), (1 1 1), (2 1 0), (1 1 2) and (1-bar 1 0) are shown in turn as a shaded polygon inside the cell, with circles marking where each plane cuts the axes"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 단위 세포와 원점 O에 가장 가까운 \((hkl)\)면. 색칠한 다각형이 면이 세포를 자른 단면이고, 동그라미가 축 절편이다. 마지막 장면 \((\bar{1}10)\)은 절편이 \(-a\)라서 원점을 \(\mathbf a\)만큼 옮겨 그렸다.</figcaption>
</figure>

1. 격자점을 지나는 평면을 하나 잡는다. 이 평면과 평행하고 간격이 같은 평면들이 모든 격자점을 나눠 갖는다. 이 묶음을 면 가족이라 부른다.
2. 가족 가운데 원점을 지나는 면 바로 다음 면을 고른다. 이 면이 세 축을 자르는 점을 격자 상수 단위로 적는다. 예: $$\tfrac{1}{2}a,\ 1b,\ \infty$$.
3. 세 수의 역수를 취한다. 예: $$2,\ 1,\ 0$$. 축과 평행하면 절편이 무한대이므로 역수는 0이다.
4. 이 세 정수를 괄호에 쉼표 없이 적은 $$(210)$$이 Miller 지수[[5]](#ref-5)다. 일반적으로 다음과 같다.

$$\text{절편} = \frac{a}{h},\ \frac{b}{k},\ \frac{c}{l} \quad\Longleftrightarrow\quad (hkl)$$

5. 같은 내용을 식으로 쓰면, 가족의 $$m$$번째 면은 분율 좌표에서 다음 평면이다. $$m = 0$$이 원점을 지나는 면, $$m = 1$$이 그림 1의 면이다.

$$hx + ky + lz = m, \qquad m = 0, \pm 1, \pm 2, \dots$$

6. 음의 절편은 숫자 위에 줄을 그어 $$(\bar{1}10)$$처럼 쓴다. $$(hkl)$$과 $$(\bar{h}\bar{k}\bar{l})$$은 같은 면 가족을 반대쪽에서 본 것이다.
7. 원시 세포에서 $$h, k, l$$은 공약수가 없다. 공약수 $$n$$이 있으면 $$m$$이 $$n$$의 배수가 아닌 면에는 격자점이 하나도 없기 때문이다. 회절에서 쓰는 $$(200)$$ 같은 지수는 $$(100)$$면의 2차 반사에 붙인 이름이며(Laue 지수), NOTE 44-10-01의 3.D에서 다룬다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
절편 자체가 아니라 역수를 쓰는 이유는 두 가지다. 축과 평행한 면의 무한대가 0이 되어 정수 세 개로 끝나고, 3.C에서 보듯 $$(h, k, l)$$이 그대로 면의 법선(역격자 벡터)의 성분이 된다.
</div>

### B. 방향의 지수와 정대 법칙

1. 방향은 원점에서 격자점까지의 벡터로 적는다. $$u\mathbf a + v\mathbf b + w\mathbf c$$ 방향을 공약수 없는 정수로 $$[uvw]$$라 쓴다. 역수를 취하지 않는다.
2. 방향 $$[uvw]$$가 면 $$(hkl)$$ 안에 놓이려면, 원점을 지나는 면 $$hx + ky + lz = 0$$ 위에 점 $$(u, v, w)$$가 있어야 한다.

$$hu + kv + lw = 0$$

3. 이 식을 정대 법칙(Weiss zone law)이라 한다. 축이 직교하지 않아도 그대로 성립한다. 분율 좌표로 쓴 식이라 길이와 각도가 들어가지 않기 때문이다.
4. 한 방향을 공유하는 면들의 묶음이 정대(zone)이고, 그 방향이 정대축이다. 두 면 $$(h_1k_1l_1)$$, $$(h_2k_2l_2)$$의 정대축은 두 식을 함께 푼 것이다.

$$[uvw] = [\,k_1l_2 - l_1k_2,\ \ l_1h_2 - h_1l_2,\ \ h_1k_2 - k_1h_2\,]$$

5. 예: $$(111)$$과 $$(1\bar{1}0)$$의 정대축은 $$[11\bar{2}]$$다. $$1 + 1 - 2 = 0$$, $$1 - 1 + 0 = 0$$으로 두 면 모두에 놓인다.

### C. 입방정에서만 성립하는 관계

<figure>
<div class="nv-player" data-nv="direction-normal" aria-label="Animation: a two-dimensional lattice with the (1 1 0) planes drawn as parallel lines; one arrow is the direction [1 1 0] from the origin to the lattice point a + b, another is the normal of the planes. They coincide when the cell is square and separate as b/a grows from 1 to 1.6, reaching 26.0 degrees"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. c축 방향에서 본 격자와 \((110)\)면(파란 선). 빨간 화살표가 방향 \([110]\), 파란 화살표가 \((110)\)면의 법선이다. \(b/a\)가 1에서 1.6까지 변한다.</figcaption>
</figure>

1. 축이 서로 직교하면 $$(hkl)$$면의 법선은 $$\left(h/a,\ k/b,\ l/c\right)$$ 방향이다. 평면 $$hx + ky + lz = 1$$을 길이 좌표 $$X = xa$$ 등으로 바꿔 쓰면 $$(h/a)X + (k/b)Y + (l/c)Z = 1$$이기 때문이다.
2. 방향 $$[hkl]$$은 $$\left(ha,\ kb,\ lc\right)$$ 방향이다. 두 벡터가 평행하려면 $$a = b = c$$여야 한다. 곧 입방정에서만 $$[hkl] \perp (hkl)$$이다.
3. 그림 2의 직사각 격자($$a \ne b$$)에서 $$[110]$$과 $$(110)$$ 법선 사이 각 $$\phi$$는 다음과 같다. $$b/a = 1$$이면 0°, $$1.6$$이면 26.0°다.

$$\cos\phi = \frac{2ab}{a^2 + b^2}$$

4. 지수 가운데 0이 둘인 경우는 예외다. 축이 직교하는 결정계에서 $$[100]$$은 언제나 $$(100)$$에 수직이다.
5. 축이 직교하는 결정계에서 원점부터 $$m = 1$$ 면까지의 거리가 면간 거리다.

$$\frac{1}{d_{hkl}^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2} + \frac{l^2}{c^2}, \qquad \text{입방정: } d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$

6. 입방정에서 두 면 사이 각은 두 법선 $$(h_1, k_1, l_1)$$, $$(h_2, k_2, l_2)$$의 내적으로 구한다.

$$\cos\phi = \frac{h_1h_2 + k_1k_2 + l_1l_2}{\sqrt{h_1^2 + k_1^2 + l_1^2}\,\sqrt{h_2^2 + k_2^2 + l_2^2}}$$

7. 지수가 작은 면일수록 $$d$$가 크고, 면 하나에 놓인 격자점이 촘촘하다. 결정의 겉면과 쪼개지는 면이 대개 지수가 작은 면인 이유다.

### D. 대칭으로 같은 면과 방향

1. 결정의 대칭 조작으로 서로 옮겨지는 면들을 중괄호 $$\{hkl\}$$로 묶어 쓴다. 방향은 홑화살괄호 $$\langle uvw\rangle$$로 묶는다.

| 기호 | 뜻 |
|---|---|
| $$(hkl)$$ | 면 가족 하나 |
| $$\{hkl\}$$ | 대칭으로 같은 면 가족 전부 |
| $$[uvw]$$ | 방향 하나 |
| $$\langle uvw\rangle$$ | 대칭으로 같은 방향 전부 |

2. 대칭이 가장 높은 입방정(점군 $$m\bar{3}m$$)에서는 지수의 순서와 부호를 바꾼 것이 모두 같은 묶음이다.

| 묶음 | 포함된 면 | 개수 |
|---|---|---|
| $$\{100\}$$ | $$(100), (010), (001)$$과 부호를 바꾼 것 | 6 |
| $$\{110\}$$ | $$(110), (1\bar{1}0), (101), \dots$$ | 12 |
| $$\{111\}$$ | $$(111), (\bar{1}11), (1\bar{1}1), (11\bar{1})$$과 부호를 바꾼 것 | 8 |

3. 이 개수가 분말 회절에서 봉우리 세기에 곱하는 다중도다(NOTE 44-20-01).
4. 대칭이 낮으면 묶음이 작아진다. 정방정($$a = b \ne c$$)에서 $$(100)$$과 $$(010)$$은 같은 묶음이지만 $$(001)$$은 아니다.

### E. 육방정의 네 지수

<figure>
<div class="nv-player" data-nv="miller-bravais" aria-label="Animation: a hexagonal lattice viewed along c with three axes a1, a2 and a3 at 120 degrees. Six planes parallel to c are drawn in turn as a line, first (1 0 1-bar 0), (0 1 1-bar 0) and (1-bar 1 0 0), then (1 1 2-bar 0), (1-bar 2 1-bar 0) and (2-bar 1 1 0), with circles at the intercepts on the three axes and the three-index symbol shown beside the four-index one"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. c축 방향에서 본 육방 격자와 세 축 \(\mathbf a_1, \mathbf a_2, \mathbf a_3\). 파란 선이 c축과 평행한 면이고 동그라미가 축 절편이다. 왼쪽 위가 네 지수, 오른쪽 위가 같은 면의 세 지수 표기다.</figcaption>
</figure>

1. 육방정은 밑면에 길이가 같고 120°를 이루는 축 $$\mathbf a_1, \mathbf a_2$$를 잡는다. 그런데 6회 대칭으로 보면 $$\mathbf a_3 = -(\mathbf a_1 + \mathbf a_2)$$도 똑같은 자격의 축이다.
2. 면이 $$\mathbf a_3$$ 축을 자르는 절편의 역수를 $$i$$라 두고 $$(hkil)$$로 쓴다. 이것이 Miller-Bravais 지수다.
3. $$\mathbf a_3$$ 위의 점 $$t\,\mathbf a_3$$의 분율 좌표는 $$(-t, -t, 0)$$이다. 면 $$hx + ky + lz = 1$$에 넣으면 $$t = -1/(h + k)$$이므로 다음이 성립한다.

$$i = -(h + k), \qquad h + k + i = 0$$

4. $$i$$는 새 정보가 아니다. 대신 대칭으로 같은 면이 같은 숫자의 순열로 적힌다. 그림 3의 앞 세 면은 육각기둥의 옆면으로 서로 같지만, 세 지수로는 그 사실이 보이지 않는다.

| 세 지수 | 네 지수 |
|---|---|
| $$(100),\ (010),\ (\bar{1}10)$$ | $$(10\bar{1}0),\ (01\bar{1}0),\ (\bar{1}100)$$ |
| $$(110),\ (\bar{1}20),\ (\bar{2}10)$$ | $$(11\bar{2}0),\ (\bar{1}2\bar{1}0),\ (\bar{2}110)$$ |

5. 방향의 네 지수 $$[uvtw]$$는 면처럼 지수 하나를 끼워 넣어서는 얻을 수 없다. 세 지수 $$[UVW]$$에서 다음과 같이 바꾼 뒤 공약수를 없앤다.

$$u = \tfrac{1}{3}(2U - V), \quad v = \tfrac{1}{3}(2V - U), \quad t = -(u + v), \quad w = W$$

6. 예: $$[100]$$은 $$\tfrac{1}{3}[2\bar{1}\bar{1}0]$$이므로 $$[2\bar{1}\bar{1}0]$$이다.
7. 육방정의 면간 거리는 다음과 같다.

$$\frac{1}{d_{hkl}^2} = \frac{4}{3}\,\frac{h^2 + hk + k^2}{a^2} + \frac{l^2}{c^2}$$

## 4. 시험 및 검사

### A. 면간 거리

1. NaCl($$a = 5.6402$$ Å)에 3.C.5의 식을 넣는다. 실측값은 NBS Circular 539의 분말 패턴이다.

| hkl | $$h^2 + k^2 + l^2$$ | 계산 $$d$$ (Å) | 실측 $$d$$ (Å) |
|---|---|---|---|
| 111 | 3 | 3.2564 | 3.258 |
| 200 | 4 | 2.8201 | 2.821 |
| 220 | 8 | 1.9941 | 1.994 |

2. 세 줄 모두 0.002 Å 안에서 맞는다. 실측 $$a$$가 이 선들에서 구한 값이므로 독립 검증은 아니고, 식과 지수 붙이기의 확인이다.

### B. 입방정의 면 사이 각

1. 3.C.6의 식에 넣은 값이다. 정육면체와 정팔면체의 기하로 따로 확인할 수 있다.

| 두 면 | $$\cos\phi$$ | $$\phi$$ |
|---|---|---|
| $$(100)$$, $$(110)$$ | $$1/\sqrt{2}$$ | 45.00° |
| $$(100)$$, $$(111)$$ | $$1/\sqrt{3}$$ | 54.74° |
| $$(110)$$, $$(111)$$ | $$2/\sqrt{6}$$ | 35.26° |
| $$(111)$$, $$(11\bar{1})$$ | $$1/3$$ | 70.53° |

2. 마지막 값 70.53°의 보각 109.47°는 정사면체의 결합각이다. $$\{111\}$$ 법선 여덟 개 가운데 하나 걸러 고른 네 개가 정사면체의 꼭짓점 방향이기 때문이다.

### C. 그림 2의 각

1. 그림은 화살표 두 개의 좌표에서 각을 직접 계산한다. 3.C.3의 식과 같은지 확인한다.

| $$b/a$$ | $$2ab/(a^2 + b^2)$$ | $$\phi$$ |
|---|---|---|
| 1.0 | 1 | 0.0° |
| 1.3 | 0.9665 | 14.9° |
| 1.6 | 0.8989 | 26.0° |

### D. 네 지수의 합

1. 그림 3의 여섯 면 모두에서 $$h + k + i = 0$$인지 확인한다. 예: $$(\bar{1}2\bar{1}0)$$은 $$-1 + 2 - 1 = 0$$이다.
2. 그림에서 $$\mathbf a_3$$ 축 위 동그라미가 $$\mathbf a_3/i$$에 놓이는지 확인한다. $$(11\bar{2}0)$$면은 $$\mathbf a_3$$ 축을 $$-\mathbf a_3/2$$에서 자른다.

## 5. 종료

### A. 결과 정리

1. Miller 지수 $$(hkl)$$은 원점에 가장 가까운 면의 축 절편 $$a/h, b/k, c/l$$의 분모다.
2. 방향 $$[uvw]$$는 격자 벡터의 성분이다. 면 안에 놓일 조건 $$hu + kv + lw = 0$$은 모든 결정계에서 성립하지만, $$[hkl] \perp (hkl)$$은 입방정에서만 성립한다.
3. 육방정의 네 번째 지수 $$i = -(h + k)$$는 대칭으로 같은 면을 같은 숫자 조합으로 적기 위한 것이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | NaCl 격자 상수 | $$a = 5.6402$$ Å, 26 °C (Swanson & Fuyat 1953, NBS Circular 539 Vol. II, p. 41) |
| <span id="ref-2">[2]</span> | IUCr 사전, Miller indices | IUCr Online Dictionary of Crystallography, "Miller indices". 정의, 서로소 조건, Laue 지수와의 구분. <https://dictionary.iucr.org/Miller_indices> |
| <span id="ref-3">[3]</span> | IUCr 사전, Bravais-Miller indices | 같은 사전, "Bravais-Miller indices". $$h + k + i = 0$$. <https://dictionary.iucr.org/Bravais-Miller_indices> |
| <span id="ref-4">[4]</span> | IUCr 사전, Weiss zone law | 같은 사전, "Weiss zone law", "Zone axis". $$hu + kv + lw = 0$$과 정대축의 행렬식 표현. <https://dictionary.iucr.org/Weiss_zone_law> |
| <span id="ref-5">[5]</span> | Miller | Miller, W. H. (1839). *A Treatise on Crystallography*. Cambridge. 이 표기를 체계적으로 쓴 책. <span class="ref-unverified">(원문 미확인, 출판사 표기 미확인)</span> |
| <span id="ref-6">[6]</span> | Cullity & Stock | Cullity, B. D. & Stock, S. R. *Elements of X-Ray Diffraction*, 3rd ed. (Prentice Hall, 2001), 2장(결정의 기하). 면과 방향의 지수, 면간 거리와 면 사이 각의 식. <span class="ref-unverified">(식이 실린 부록 번호 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-10-01 | [Bragg 법칙]({{ '/notes/bragg-law/' | relative_url }}). 면간 거리 $$d_{hkl}$$가 반사각을 정한다. 한 면 가족 전체를 그린 그림이 3.C에 있다 |
| NOTE 44-10-02 | [역격자와 Ewald 구]({{ '/notes/reciprocal-lattice-ewald-sphere/' | relative_url }}). $$(hkl)$$면의 법선은 역격자 벡터 $$\mathbf G_{hkl}$$이고 $$d = 1/\lvert\mathbf G_{hkl}\rvert$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-crystal.js' | relative_url }}"></script>
