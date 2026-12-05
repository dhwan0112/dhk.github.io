---
note: "44-10-02"
subject: Chemistry
order: 18
date: 2026-11-30
title: "역격자와 Ewald 구"
tags: [Chemistry, Crystallography, X-ray Diffraction, Single Crystal, JavaScript, Simulation]
description: "원자면 가족 (hkl) 하나를 역격자 벡터 G 하나로 바꾸면, 방향은 면의 법선이고 길이는 1/d다. 회절 조건은 k − k₀ = G가 되고, 반지름 1/λ인 Ewald 구 위에 역격자점이 놓일 때 반사가 나온다. 단결정을 180° 돌리는 2차원 모형에서 한계 구 안의 점 120개가 모두 한 번씩 구를 지나며 반사 120개를 남긴다."
prerequisites: [miller-indices, bragg-law]
---

NOTE 44-10-02 · 역격자와 Ewald 구
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 원자면 가족을 역격자의 점 하나로 바꿔, Bragg 법칙을 벡터 한 줄로 다시 쓴다.

$$\mathbf k - \mathbf k_0 = \mathbf G_{hkl}, \qquad \lvert\mathbf k\rvert = \lvert\mathbf k_0\rvert = \frac{1}{\lambda}$$

2. Ewald 구로 어떤 반사가 어느 방향에 나오는지를 그림으로 정한다.
3. 단결정 회절에서 결정을 돌려 가며 반사를 모으는 이유와, 측정할 수 있는 가장 작은 면간 거리 $$\lambda/2$$를 보인다.

### B. 적용 범위

1. 결정학 관례대로 $$\lvert\mathbf k\rvert = 1/\lambda$$, $$\mathbf a^*\cdot\mathbf a = 1$$로 둔다. 물리학 교재는 $$2\pi$$를 곱해 $$\lvert\mathbf k\rvert = 2\pi/\lambda$$, $$\mathbf a^*\cdot\mathbf a = 2\pi$$로 쓰기도 한다. 두 관례는 $$2\pi$$배 차이일 뿐 결과는 같다.
2. 그림은 2차원 격자로 그린다. 3차원에서도 같은 논리가 성립한다.
3. 단색광, 완전 결정을 가정한다. 실제 회절점이 퍼지는 원인(모자이크, 빔 발산)은 다루지 않는다.

### C. 결과 요약

1. 역격자 벡터 $$\mathbf G_{hkl} = h\mathbf a^* + k\mathbf b^* + l\mathbf c^*$$는 $$(hkl)$$면에 수직이고 길이가 $$1/d_{hkl}$$이다(그림 1).
2. $$\mathbf k - \mathbf k_0 = \mathbf G$$의 크기를 비교하면 $$2\sin\theta/\lambda = 1/d$$, 곧 Bragg 법칙이다.
3. 2차원 모형에서 결정을 180° 돌리면 한계 구($$2/\lambda$$) 안의 점 120개가 모두 Ewald 구를 한 번씩 지나며 반사 120개가 기록된다(그림 2).
4. 반사가 나오려면 $$\lvert\mathbf G\rvert \le 2/\lambda$$, 곧 $$d \ge \lambda/2$$여야 한다. Cu Kα1 [[2]](#ref-2)에서 0.770 Å이다.

## 2. 준비 정보

### A. 필요한 개념

1. Bragg 법칙과 Miller 지수(NOTE 44-10-01).
2. 벡터의 내적, 외적, 평행육면체의 부피 $$V = \mathbf a\cdot(\mathbf b\times\mathbf c)$$.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 역격자 벡터와 Ewald 구 교차를 페이지를 열 때 계산해 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-xrd.js`]({{ '/assets/js/notesviz-xrd.js' | relative_url }}) | `real-reciprocal`, `ewald-rotation` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 역격자

1. 실격자 기본 벡터 $$\mathbf a, \mathbf b, \mathbf c$$에서 역격자 기본 벡터를 6.A의 정의[[1]](#ref-1)로 만든다. 이 정의는 다음 관계와 같다.

$$\mathbf a^*\cdot\mathbf a = 1, \qquad \mathbf a^*\cdot\mathbf b = \mathbf a^*\cdot\mathbf c = 0$$

   $$\mathbf b^*$$, $$\mathbf c^*$$도 같은 방식이다.

2. 역격자점은 $$\mathbf G_{hkl} = h\mathbf a^* + k\mathbf b^* + l\mathbf c^*$$다.
3. $$\mathbf G_{hkl}$$이 $$(hkl)$$면에 수직임을 보인다. 원점에 가장 가까운 $$(hkl)$$면은 세 점 $$\mathbf a/h, \mathbf b/k, \mathbf c/l$$을 지난다. 이 면 위의 두 벡터 $$\mathbf b/k - \mathbf a/h$$, $$\mathbf c/l - \mathbf a/h$$와 $$\mathbf G$$의 내적은 3.A.1에 의해 $$1 - 1 = 0$$이다.
4. 면간 거리는 원점에서 그 면까지의 거리, 곧 $$\mathbf a/h$$를 법선 방향에 투영한 길이다.

$$d_{hkl} = \frac{\mathbf a}{h}\cdot\frac{\mathbf G}{\lvert\mathbf G\rvert} = \frac{1}{\lvert\mathbf G_{hkl}\rvert}$$

5. 입방정에서는 $$\mathbf a^* = \hat{\mathbf x}/a$$ 등이므로 $$\lvert\mathbf G\rvert = \sqrt{h^2+k^2+l^2}/a$$, NOTE 44-10-01의 식과 같다.

<figure>
<div class="nv-player" data-nv="real-reciprocal" aria-label="Animation: an oblique two-dimensional lattice with plane families (1 0), (0 1), (1 1), (1 −1), (2 1) and (1 2) drawn in turn above, and the matching reciprocal lattice vector G growing from the origin below; G is parallel to the plane normal and its length is 1/d"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위: 축이 직교하지 않는 2차원 격자(\(a = 1\), \(b = 1.3\), \(\gamma = 108°\))의 면 가족. 빨간 화살표는 원점에서 가장 가까운 면까지의 법선(길이 \(d\))이다. 아래: 같은 격자의 역격자. 빨간 화살표 \(\mathbf G\)가 위 법선과 같은 방향이고 길이가 \(1/d\)다. 축이 직교하지 않아 \(\mathbf a^*\)는 \(\mathbf a\)와 평행하지 않다.</figcaption>
</figure>

### B. Laue 조건과 Ewald 구 {#b-라우에-조건과-에발트-구}

1. 입사 X선의 파동 벡터를 $$\mathbf k_0$$, 산란된 X선을 $$\mathbf k$$로 둔다. 탄성 산란이므로 $$\lvert\mathbf k\rvert = \lvert\mathbf k_0\rvert = 1/\lambda$$다.
2. 격자점 하나하나에서 산란된 파가 모두 같은 위상이려면, 모든 격자 벡터 $$\mathbf r$$에 대해 $$(\mathbf k - \mathbf k_0)\cdot\mathbf r$$이 정수여야 한다. 이를 만족하는 벡터가 바로 역격자 벡터다(Laue 조건).

$$\mathbf k - \mathbf k_0 = \mathbf G_{hkl}$$

3. 양변의 크기를 비교한다. $$\mathbf k$$와 $$\mathbf k_0$$ 사이 각이 $$2\theta$$이므로 $$\lvert\mathbf k - \mathbf k_0\rvert = 2\sin\theta/\lambda$$다.

$$\frac{2\sin\theta}{\lambda} = \frac{1}{d_{hkl}} \quad\Longleftrightarrow\quad \lambda = 2d_{hkl}\sin\theta$$

4. Ewald 작도 [[3]](#ref-3): 역격자 원점 O에서 $$-\mathbf k_0$$만큼 떨어진 점 C를 중심으로 반지름 $$1/\lambda$$인 구를 그린다. O는 구 위에 있다.
5. 역격자점 $$\mathbf G$$가 이 구 위에 있으면 C에서 그 점으로 가는 벡터가 $$\mathbf k$$다. 반사는 C에서 그 점을 향하는 방향으로 나간다.
6. 결정을 돌리면 역격자도 원점 O를 중심으로 같이 돈다. 점이 구 표면을 지나는 순간마다 반사가 하나씩 나온다.

### C. 회전법과 한계 구

<figure>
<div class="nv-player" data-nv="ewald-rotation" aria-label="Animation: a square two-dimensional reciprocal lattice rotates about the origin through 180 degrees; whenever a point crosses the Ewald circle it turns red and a diffracted ray is drawn from the circle centre through it, and a counter records the reflections"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 원점 O를 중심으로 도는 정사각 역격자(\(1/\lambda = 3.15\,a^*\))와 고정된 Ewald 원(파랑), 반지름 \(2/\lambda\)인 한계 원(점선). 점이 Ewald 원을 지나는 순간 빨갛게 바뀌고, C에서 그 점을 지나는 빨간 선이 회절 X선이다. 아래 줄은 회전각 ω와 지금까지 기록된 반사 수다. 한계 원 밖의 점은 그리지 않았다.</figcaption>
</figure>

1. 결정이 정지해 있으면 Ewald 구 위에 우연히 놓인 점만 반사한다. 대개 거의 없다.
2. 단결정 회절계는 결정을 한 축(또는 여러 축) 둘레로 돌리며 검출기에 반사를 기록한다. 기록된 각 반사는 $$(hkl)$$ 하나와 그 세기 하나다.
3. 원점 O를 중심으로 돌 때 Ewald 구와 만날 수 있는 점은 O에서 $$2/\lambda$$(구의 지름) 이내의 점뿐이다. 이 범위를 한계 구(limiting sphere)라 한다.

$$\lvert\mathbf G\rvert \le \frac{2}{\lambda} \quad\Longleftrightarrow\quad d \ge \frac{\lambda}{2}$$

4. 한 바퀴(360°) 돌리면 한계 구 안의 점은 구를 두 번 지난다. 그림 2의 2차원 모형은 180°만 돌려서 각 점이 평균 한 번씩 지난다.
5. 파장이 짧을수록 한계 구가 커져 더 작은 $$d$$, 곧 더 높은 분해능까지 측정할 수 있다. Mo Kα(약 0.709 Å)를 단결정 구조 분석에 많이 쓰는 이유 가운데 하나다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
단결정 회절에서는 반사마다 $$(hkl)$$과 세기 $$\lvert F_{hkl}\rvert^2$$을 따로 얻는다. 분말 회절은 방향 정보가 섞여 $$\lvert\mathbf G\rvert$$(곧 $$d$$)만 남는다(NOTE 44-20-01). 세기에서 원자 위치를 되찾는 데에는 위상 문제(phase problem)가 남는데, 이 노트에서는 다루지 않는다.
</div>

## 4. 시험 및 검사

### A. 역격자의 성질 (그림 1)

1. 각 $$(hk)$$에 대해 빨간 법선과 $$\mathbf G$$의 방향이 같은지 확인한다.
2. 그림 아래 두 줄에 표시된 $$d$$와 $$\lvert\mathbf G\rvert$$의 곱이 1인지 확인한다.

### B. 회전 모형 (그림 2)

1. 한계 원 안의 역격자점(원점 제외)을 센다. $$\sqrt{h^2+k^2} < 6.3$$인 점은 120개다.
2. 180° 회전 동안 기록된 반사 수가 120개인지 확인한다. 각 점이 정확히 한 번씩 구를 지났다는 뜻이다.
3. 모든 반사에서 $$\lvert\mathbf G\rvert = 2\sin\theta/\lambda$$가 성립한다. 코드가 2θ를 $$\mathbf k = \mathbf k_0 + \mathbf G$$의 방향으로 계산하므로, 이 식과 Bragg 식이 같은 내용임을 수치로 다시 보이는 것이다.

### C. 실제와 다른 점

1. 실제 결정은 3차원이고, 회전축 하나로 돌리면 축 방향 근처의 반사는 구를 지나지 않는다(맹점, blind region). 그래서 회절계는 여러 축으로 결정을 돌린다.
2. 실제 반사는 결정의 모자이크 구조, 빔 발산, 파장 폭 때문에 회전각으로 약간 퍼져 있다. 그림은 점이 구를 지나는 한 순간만 기록했다.

## 5. 종료

### A. 결과 정리

1. $$(hkl)$$면 가족은 역격자점 $$\mathbf G_{hkl}$$ 하나로 대표되며, $$\mathbf G$$는 면의 법선 방향이고 길이가 $$1/d$$다.
2. Bragg 법칙은 $$\mathbf k - \mathbf k_0 = \mathbf G$$와 같고, Ewald 구 위의 역격자점이 반사를 낸다.
3. 결정을 돌려야 여러 반사를 얻으며, 측정 가능한 범위는 $$d \ge \lambda/2$$다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 역격자 정의 | $$\mathbf a^* = (\mathbf b\times\mathbf c)/V$$, $$\mathbf b^* = (\mathbf c\times\mathbf a)/V$$, $$\mathbf c^* = (\mathbf a\times\mathbf b)/V$$ |
| <span id="ref-2">[2]</span> | Cu Kα1 파장 | 1.540593 Å (International Tables Vol. C, Table 4.2.2.1) |
| <span id="ref-3">[3]</span> | Ewald | Ewald, P. P. (1921). Das „reziproke Gitter“ in der Strukturtheorie. *Z. Kristallogr.* 56, 129–156. doi:10.1524/zkri.1921.56.1.129 |
| <span id="ref-4">[4]</span> | Cullity & Stock | Cullity, B. D. & Stock, S. R. *Elements of X-Ray Diffraction*, 3rd ed. (Prentice Hall, 2001), 3장 Diffraction I: Geometry. |
| <span id="ref-5">[5]</span> | Prince | Prince, E. (ed.) *International Tables for Crystallography*, Vol. C, Table 4.2.2.1 (Cu Kα1 파장). |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-10-01 | [Bragg 법칙]({{ '/notes/bragg-law/' | relative_url }}). $$n\lambda = 2d\sin\theta$$, Miller 지수 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-xrd.js' | relative_url }}"></script>
