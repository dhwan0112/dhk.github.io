---
note: "44-10-01"
subject: Chemistry
order: 17
date: 2026-11-30
title: "Bragg 법칙"
tags: [Chemistry, Crystallography, X-ray Diffraction, JavaScript, Simulation]
description: "평행한 원자면에서 반사된 X선 두 줄기의 경로차가 2d sinθ이고, 이것이 파장의 정수배일 때만 보강 간섭이 일어난다. NaCl (200)면(d = 2.820 Å)에 Cu Kα1을 쬐면 2θ = 31.70°, 66.23°, 110.06°에서 1~3차 반사가 나온다. Miller 지수로 면을 이름 붙이고 입방정에서 면간 거리를 구한다."
prerequisites: [miller-indices]
related: [maxwell-equations-fdtd]
---

NOTE 44-10-01 · Bragg 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 결정 속 평행한 원자면들에서 반사된 X선이 어떤 각도에서만 서로 보강되는지를 경로차로 유도한다.

$$n\lambda = 2d\sin\theta$$

2. Miller 지수 $$(hkl)$$로 원자면을 이름 붙이고, 입방정에서 면간 거리 $$d_{hkl}$$를 구한다.
3. 계산한 $$d$$와 2θ를 NaCl 분말 시료의 실측값(NBS Circular 539)과 맞춰 본다.

### B. 적용 범위

1. 단색 X선과 완전한 결정을 가정한다. 원자면 하나하나가 입사 X선의 일부만 반사하고 나머지는 통과시킨다고 본다(운동학적 근사).
2. 반사가 일어나는 각도(방향)만 다룬다. 반사의 세기는 NOTE 44-10-03, 분말 시료는 NOTE 44-20-01에서 다룬다.
3. 굴절에 의한 아주 작은 각도 보정은 다루지 않는다.

### C. 결과 요약

1. 이웃한 두 원자면에서 반사된 X선의 경로차는 $$2d\sin\theta$$다. 이것이 $$\lambda$$의 정수배일 때만 모든 면의 반사가 같은 위상으로 더해진다.
2. NaCl (200)면($$d = 2.820$$ Å)과 Cu Kα1($$\lambda = 1.540593$$ Å) [[1]](#ref-1)에서 1차 반사는 2θ = 31.70°다. 실측 2.821 Å과 맞는다.
3. $$n$$차 반사는 면간 거리가 $$d/n$$인 $$(nh\ nk\ nl)$$면의 1차 반사와 같다. 그래서 회절에서는 $$n$$을 따로 쓰지 않고 $$(200)$$, $$(400)$$, $$(600)$$처럼 지수에 넣는다.

## 2. 준비 정보

### A. 필요한 개념

1. 파동의 위상과 간섭. 경로차가 $$\lambda$$의 정수배면 보강, 반정수배면 상쇄된다.
2. 결정 격자와 단위 세포(격자 상수 $$a, b, c$$).
3. X선은 파장이 약 1 Å인 전자기파다. 원자 사이 거리와 같은 규모라서 결정이 회절격자 역할을 한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 그림. 경로차, 위상, 면 5개의 합을 페이지를 열 때 계산해 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-xrd.js`]({{ '/assets/js/notesviz-xrd.js' | relative_url }}) | 결정학 노트의 그림 코드. `bragg-path`, `miller-planes` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 경로차

<figure>
<div class="nv-player" data-nv="bragg-path" aria-label="Animation: X-ray waves reflecting from five NaCl (200) planes as the angle increases; the extra path of the second wave is highlighted, an inset shows the two waves and their sum, and the plot below traces the intensity summed over the five planes, peaking at the first, second and third orders"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위: NaCl (200)면 5장과 두 X선(파랑, 주황). 빨간 굵은 선이 둘째 X선이 더 가는 길 \(2d\sin\theta\)다. 오른쪽 상자: 두 파동과 그 합. 아래: 면 5장의 반사를 더한 세기. 면이 5장뿐이라 봉우리가 넓고, 사이에 작은 봉우리 3개가 있다. 실제 결정은 면이 수천 장 이상이라 봉우리가 훨씬 좁다(NOTE 44-20-01).</figcaption>
</figure>

1. 간격이 $$d$$인 평행한 원자면에 X선이 면과 각 $$\theta$$(빗각, glancing angle)를 이루며 들어온다고 둔다. 면에 수직인 선과 이루는 각이 아니다.
2. 위쪽 면의 원자 A에서 반사된 X선과, 바로 아래 면의 원자 B에서 반사된 X선을 비교한다.
3. A에서 아래 X선에 수선을 내리면, 아래 X선은 들어올 때 $$d\sin\theta$$, 나갈 때 $$d\sin\theta$$만큼 더 간다.

$$\Delta = 2d\sin\theta$$

4. 반사각이 입사각과 같으므로 같은 면 안의 원자들끼리는 경로차가 없다. 그래서 면 하나를 거울 하나처럼 다룰 수 있다.
5. 모든 면의 반사가 같은 위상이 되려면 $$\Delta$$가 파장의 정수배여야 한다.

$$n\lambda = 2d\sin\theta, \qquad n = 1, 2, 3, \dots$$

6. 검출기는 입사 방향에서 $$2\theta$$만큼 꺾인 곳에 있다. 회절 패턴의 가로축이 $$2\theta$$인 이유다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
"반사"는 비유다. 실제로는 각 원자의 전자들이 X선을 모든 방향으로 산란하고, 그 산란파들이 특정 방향에서만 보강된다. 보강되는 방향이 마침 거울 반사의 방향과 같아서 이렇게 부른다. 거울과 달리 아무 각도에서나 반사되지 않고, Bragg 조건을 만족하는 각도에서만 반사된다.
</div>

### B. 면 여러 장의 합

1. 면 $$N$$장의 반사를 더한다. 이웃한 면 사이의 위상차를 $$\varphi = 2\pi \cdot 2d\sin\theta/\lambda$$라 두면 다음과 같다.

$$\frac{I}{I_{\max}} = \frac{1}{N^2}\left|\sum_{j=0}^{N-1} e^{ij\varphi}\right|^2 = \frac{\sin^2(N\varphi/2)}{N^2\sin^2(\varphi/2)}$$

2. $$\varphi$$가 $$2\pi$$의 정수배일 때(Bragg 조건) 값이 1이고, 그 사이에서는 거의 0이다.
3. $$N$$이 클수록 봉우리가 좁아진다. 이 폭에서 결정 크기를 구하는 방법이 Scherrer 식이다(NOTE 44-20-01).

### C. Miller 지수 {#c-밀러-지수}

<figure>
<div class="nv-player" data-nv="miller-planes" aria-label="Animation: a square lattice viewed along c with plane families (1 0 0), (1 1 0), (2 1 0) and (2 0 0) drawn in turn; the intercepts of the first plane, the plane normal of length d and the d-spacing for NaCl are shown"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. c축 방향에서 본 정사각 격자와 면 가족 (100), (110), (210), (200). 빨간 면이 원점에서 가장 가까운 면이고, 동그라미가 그 면의 축 절편, 파란 화살표가 길이 \(d\)인 면의 법선이다. 아래 줄의 \(d\)는 NaCl(\(a = 5.6402\) Å) 값이다.</figcaption>
</figure>

1. 한 면 가족에서 원점에 가장 가까운 면이 세 축을 자르는 점을 $$a/h,\ b/k,\ c/l$$로 쓴다.
2. 절편을 격자 상수로 나눈 값의 역수 $$(h, k, l)$$을 정수로 맞춘 것이 Miller 지수다. 축과 평행하면 절편이 무한대라 지수는 0이다.
3. 음수 지수는 숫자 위에 줄을 그어 $$(1\bar{1}0)$$처럼 쓴다.
4. 입방정($$a = b = c$$, 축이 모두 직교)에서 면간 거리는 다음과 같다.

$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$

5. 직교 축을 가진 정방정·사방정에서는 다음과 같다.

$$\frac{1}{d_{hkl}^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2} + \frac{l^2}{c^2}$$

6. 축이 직교하지 않는 결정계의 일반식은 역격자로 한 줄에 쓸 수 있다(NOTE 44-10-02, $$d = 1/\lvert\mathbf G_{hkl}\rvert$$).

### D. 고차 반사

1. Bragg 식을 $$n$$으로 나누면 $$\lambda = 2(d/n)\sin\theta$$다.
2. 면간 거리 $$d/n$$은 지수를 $$n$$배 한 $$(nh\ nk\ nl)$$면의 면간 거리다. 예: $$d_{200} = d_{100}/2$$.
3. 따라서 $$(100)$$면의 2차 반사를 $$(200)$$ 반사라 부르고 $$n = 1$$로 다룬다. 그림 1의 세 봉우리가 $$(200)$$, $$(400)$$, $$(600)$$이다.
4. 그림 2의 $$(200)$$에서 점선 면은 이 단순 격자에서 원자가 없는 면이다. NaCl에서는 이 면에도 원자가 있다. 어떤 $$(hkl)$$ 반사가 실제로 보이는지는 단위 세포 안 원자 배치가 정하며, 이것이 구조 인자다(NOTE 44-10-03).

## 4. 시험 및 검사

### A. NaCl 분말 패턴과 비교

1. $$a = 5.6402$$ Å [[2]](#ref-2)과 3.C.4의 식으로 $$d$$를, Cu Kα1과 Bragg 식으로 2θ를 계산한다.
2. 같은 문헌의 실측 $$d$$와 비교한다. NBS 측정은 Cu 1.5405 Å으로 했고, 표의 $$d$$는 파장과 무관한 값이다.

| hkl | 계산 $$d$$ (Å) | 실측 $$d$$ (Å) | 계산 2θ (°) |
|---|---|---|---|
| 111 | 3.2564 | 3.258 | 27.37 |
| 200 | 2.8201 | 2.821 | 31.70 |
| 220 | 1.9941 | 1.994 | 45.45 |
| 311 | 1.7006 | 1.701 | 53.87 |
| 222 | 1.6282 | 1.628 | 56.47 |
| 400 | 1.4101 | 1.410 | 66.23 |

3. 모든 줄이 0.002 Å 안에서 맞는다. 실측 $$a$$ 자체가 이 선들에서 구한 값이므로, 이 비교는 식과 지수 붙이기의 확인이지 독립 검증은 아니다.
4. $$(100)$$, $$(110)$$, $$(210)$$은 표에 없다. Bragg 식으로는 각도가 나오지만 NaCl에서는 세기가 0이다. 그 이유는 NOTE 44-10-03에서 다룬다.

### B. 그림 1의 계산

1. 봉우리 위치가 $$2\theta = 31.70°$$, $$66.23°$$, $$110.06°$$인지 확인한다. Bragg 식에 $$n = 1, 2, 3$$을 넣은 값과 같다.
2. 면 5장의 합에서 주 봉우리 사이에 작은 봉우리가 $$N - 2 = 3$$개 있는지 확인한다.

### C. 실제와 다른 점

1. 그림 1은 원자면 5장만 그렸다. 실제 결정에서는 X선이 수 μm 이상 들어가므로 수천 장이 넘는 면이 함께 반사한다. 깊이는 흡수와 이미 반사된 만큼의 감쇠로 정해진다.
2. X선 관에서 나오는 Cu Kα는 Kα1과 파장이 약간 긴 Kα2(약 1.544 Å)가 섞여 있어 고각에서 봉우리가 둘로 갈라져 보인다. 이 노트는 Kα1만 다룬다.

## 5. 종료

### A. 결과 정리

1. 이웃한 원자면의 경로차 $$2d\sin\theta$$가 $$\lambda$$의 정수배일 때만 반사가 일어난다.
2. Miller 지수는 면 가족의 이름이고, 입방정의 면간 거리는 $$a/\sqrt{h^2+k^2+l^2}$$다.
3. 고차 반사는 지수를 곱한 면의 1차 반사로 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Cu Kα1 파장 | 1.540593 Å (International Tables for Crystallography Vol. C, Table 4.2.2.1) |
| <span id="ref-2">[2]</span> | NaCl 격자 상수 | $$a = 5.6402$$ Å, 26 °C (Swanson & Fuyat 1953, NBS Circular 539 Vol. II, p. 41) |
| <span id="ref-3">[3]</span> | 입방정 면간 거리 | $$d_{hkl} = a/\sqrt{h^2 + k^2 + l^2}$$ |
| <span id="ref-4">[4]</span> | Bragg & Bragg | Bragg, W. H. & Bragg, W. L. (1913). The reflection of X-rays by crystals. *Proc. R. Soc. Lond. A* 88, 428–438. doi:10.1098/rspa.1913.0040 |
| <span id="ref-5">[5]</span> | Cullity & Stock | Cullity, B. D. & Stock, S. R. *Elements of X-Ray Diffraction*, 3rd ed. (Prentice Hall, 2001), 2장(결정의 기하), 3장 Diffraction I: Geometry. |
| <span id="ref-6">[6]</span> | Swanson & Fuyat | Swanson, H. E. & Fuyat, R. K. (1953). *Standard X-ray Diffraction Powder Patterns*, NBS Circular 539, Vol. II, pp. 41–43 (Sodium chloride). |
| <span id="ref-7">[7]</span> | Prince | Prince, E. (ed.) *International Tables for Crystallography*, Vol. C, Table 4.2.2.1 (Cu Kα1 파장). |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-05-01 | [Miller 지수]({{ '/notes/miller-indices/' | relative_url }}). 면의 지수 $$(hkl)$$의 정의, 방향의 지수, 육방정의 네 지수 |
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 전자기파의 진행과 경계면 반사. X선도 같은 방정식을 따른다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-xrd.js' | relative_url }}"></script>
