---
note: "44-20-01"
subject: Chemistry
order: 20
date: 2026-11-30
title: "분말 X선 회절"
tags: [Chemistry, Crystallography, X-ray Diffraction, PXRD, Scherrer, JavaScript, Simulation]
description: "무작위 방향의 결정 20,000개에 X선을 쬐면 각 역격자점이 반지름 1/d인 구로 퍼지고, Ewald 구와 만나는 원을 따라 회절 원뿔이 생겨 검출기에 Debye–Scherrer 고리가 그려진다. 고리를 한 바퀴 더하면 1차원 패턴이 되고, 세어 본 세기는 m|F|²P/sinθ와 2~7 % 안에서 맞는다. 봉우리 폭에서 결정 크기를 구하는 Scherrer 식의 상수는 원자면 기둥 모형에서 0.886이다."
prerequisites: [bragg-law, structure-factor-systematic-absences, cylindrical-and-spherical-coordinates]
related: [reciprocal-lattice-ewald-sphere]
---

NOTE 44-20-01 · 분말 X선 회절
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 작은 결정이 무작위 방향으로 모인 분말 시료에서 단결정의 회절점이 어떻게 고리가 되고, 고리가 어떻게 1차원 패턴 $$I(2\theta)$$가 되는지를 보인다.
2. 분말 패턴의 상대 세기에 들어가는 다중도와 Lorentz-편광 인자가 어디서 오는지를 시뮬레이션으로 확인한다.
3. 봉우리 폭과 결정 크기를 잇는 Scherrer 식[[4]](#ref-4)을 유도하고 상수 $$K$$를 수치로 구한다.

$$\beta = \frac{K\lambda}{L\cos\theta}$$

### B. 적용 범위

1. 시료는 NaCl, X선은 Cu Kα1 단색광으로 둔다. 2θ 60° 이하의 반사 다섯 개(111, 200, 220, 311, 222)만 그린다.
2. 결정 방향은 완전히 무작위라고 가정한다. 우선 배향(preferred orientation)과 흡수는 넣지 않는다.
3. 봉우리 폭은 결정 크기만으로 생긴다고 본다. 장비 폭과 미세 변형(strain)에 의한 폭은 4.C에서 언급만 한다.

### C. 결과 요약

1. 무작위 방향의 결정이 많아지면 회절점이 반각 2θ인 원뿔 위에 놓여, 평판 검출기에 동심원 고리가 그려진다(그림 1).
2. 결정 20,000개에서 회절점 3,786개가 생겼다. 고리마다 더한 세기는 기댓값 $$m\lvert F\rvert^2 P/\sin\theta$$와 0.93~1.04배로 맞는다. 가장 벗어난 (111)은 점 772개로, 통계 오차(약 3.6 %)의 2배 정도다.
3. 원자면 $$N$$장으로 된 기둥의 봉우리 반치폭에서 구한 Scherrer 상수는 $$N \ge 20$$에서 0.886~0.887이다(그림 2).
4. 예: NaCl (200) 봉우리의 결정 크기 폭이 0.20°면 결정 크기는 약 41 nm다.

## 2. 준비 정보

### A. 필요한 개념

1. Bragg 법칙(NOTE 44-10-01), 역격자와 Ewald 구(NOTE 44-10-02), 구조 인자(NOTE 44-10-03).
2. 구면 좌표에서 입체각과 원뿔.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 무작위 결정 20,000개의 회절점과 봉우리 모양을 페이지를 열 때 계산해 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-xrd.js`]({{ '/assets/js/notesviz-xrd.js' | relative_url }}) | `powder-rings`, `scherrer-width` 장면이 이 노트의 계산이다. 결정 방향 난수의 시드가 고정되어 있어 매번 같은 결과가 나온다. |

## 3. 절차

### A. 회절점에서 고리로

<figure>
<div class="nv-player" data-nv="powder-rings" aria-label="Animation: the number of randomly oriented NaCl crystallites grows from 1 to 20,000; left, a slice of reciprocal space where G vectors spread over circles of radius 1/d that cross the Ewald circle; right, a flat detector where isolated spots merge into Debye–Scherrer rings; below, the weighted spot count per 2θ bin converges to the expected ring totals"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 왼쪽 위: 빔을 지나는 역격자 단면. 결정이 늘수록 각 \(\mathbf G\)가 반지름 \(1/d\)인 원(실제로는 구) 위에 퍼지고, 빨간 점이 그 구와 Ewald 구(파랑)의 교선이다. 오른쪽 위: 시료 뒤 평판 검출기. 고리 반지름은 \(D\tan 2\theta\)이고 진한 점일수록 그 반사의 \(\lvert F\rvert^2\)이 크다. 아래: 2θ 0.25° 칸마다 더한 회절점 세기(막대)와 기댓값(빨간 원).</figcaption>
</figure>

1. 단결정에서는 Ewald 구 위에 놓인 역격자점만 반사한다. 회절점은 띄엄띄엄 생긴다(NOTE 44-10-02).
2. 분말에서는 결정마다 방향이 다르다. 같은 $$\{hkl\}$$의 $$\mathbf G$$ 벡터들이 결정 수만큼 여러 방향을 향해, 반지름 $$\lvert\mathbf G\rvert = 1/d$$인 구 위에 고르게 퍼진다.
3. 이 구와 Ewald 구가 만나는 곳은 원이다. 그 원 위의 점마다 $$\mathbf k = \mathbf k_0 + \mathbf G$$가 입사 방향과 $$2\theta$$를 이루므로, 회절 X선은 반각이 $$2\theta$$인 원뿔(Debye–Scherrer 원뿔 [[3]](#ref-3))을 이룬다.
4. 빔에 수직인 평판 검출기는 원뿔을 반지름 $$D\tan 2\theta$$인 고리로 자른다($$D$$는 시료와 검출기 거리).
5. 고리 위의 위치(방위각)는 결정의 방향 정보다. 분말에서는 이것이 무작위라 버리고, 고리를 한 바퀴 더하거나(2차원 검출기), 고리의 일부를 가로지르며 세어(회절계) $$I(2\theta)$$만 남긴다.

### B. 시뮬레이션 방법

1. 결정 $$N_g = 20{,}000$$개에 균일한 무작위 회전(단위 사원수, Shoemake 방법)을 하나씩 준다.
2. 결정마다 다섯 반사 가족의 $$\mathbf G$$ 58개($$8+6+12+24+8$$)를 회전시킨다.
3. $$\lvert\mathbf k_0 + \mathbf G\rvert$$가 $$1/\lambda$$와 $$\varepsilon = 0.0016$$ Å⁻¹ 안에서 같으면 회절점 하나로 센다. $$\varepsilon$$은 실제 장비의 파장 폭과 빔 발산을 대신하는 두께다.
4. 회절점마다 무게 $$\lvert F\rvert^2 P$$를 준다. 편광 인자는 편광되지 않은 입사광에서 $$P = (1 + \cos^2 2\theta)/2$$다.

### C. 세기의 기댓값

1. 방향이 무작위인 $$\mathbf G$$가 Ewald 구 둘레 두께 $$2\varepsilon$$ 껍질에 들어갈 확률은 $$\varepsilon/\lvert\mathbf G\rvert$$다. 반사 가족 하나에 $$m$$개의 $$\mathbf G$$가 있으므로 고리 하나의 기댓값은 다음과 같다.

$$I_{\text{ring}} \propto N_g\, m\,\frac{\varepsilon}{\lvert\mathbf G\rvert}\,\lvert F\rvert^2 P$$

$$\frac{\varepsilon}{\lvert\mathbf G\rvert} = \frac{\varepsilon\lambda}{2\sin\theta}$$

2. 다중도 $$m$$과 $$1/\sin\theta$$는 따로 넣은 값이 아니라, 결정 방향을 무작위로 놓고 세기만 하면 저절로 생긴다.
3. 회절계(Bragg–Brentano)는 반지름이 정해진 원 위에서 고리의 일정한 길이만 센다. 고리 둘레가 $$\sin 2\theta$$에 비례하므로 한 번 더 나눈다.

$$\frac{1}{\sin\theta\,\sin 2\theta} = \frac{1}{2\sin^2\theta\cos\theta}$$

4. 3.C.3에 편광 인자를 곱한 것이 NOTE 44-10-03에서 쓴 Lorentz-편광 인자 $$(1+\cos^2 2\theta)/(\sin^2\theta\cos\theta)$$다(상수배 제외).

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
교재는 보통 Lorentz 인자를 결정 하나가 반사 위치를 지나는 시간($$1/\sin 2\theta$$), 반사 위치에 있는 결정의 비율($$\cos\theta$$), 고리 둘레($$1/\sin 2\theta$$) 세 부분으로 나눠 설명한다. 3.C는 앞의 두 부분이 껍질 두께 $$\varepsilon$$ 하나로 한꺼번에 나온다는 것을 보인다.
</div>

### D. 봉우리 폭과 Scherrer 식

<figure>
<div class="nv-player" data-nv="scherrer-width" aria-label="Animation: a column of NaCl (200) planes shrinks from 60 planes to 4; the computed (200) peak broadens, with its full width at half maximum compared with the Scherrer equation using K = 0.886"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 위: NaCl (200)면 \(N\)장으로 된 결정 기둥. 아래: 그 기둥의 (200) 봉우리(파랑)와 \(N = 60\)일 때의 봉우리(회색), 빨간 화살표가 반치폭(FWHM)이다. 숫자는 계산한 반치폭과 \(K = 0.886\)인 Scherrer 식의 값이다.</figcaption>
</figure>

1. 면 $$N$$장의 반사 세기는 NOTE 44-10-01, 3.B.1의 식이다. 면간 위상차는 $$\varphi = 2\pi\cdot 2d\sin\theta/\lambda$$다.
2. 봉우리 근처에서 $$\varphi = 2\pi + \delta$$로 두면 세기는 $$\sin^2(N\delta/2)/(N\delta/2)^2$$에 가깝다. 이 함수가 0.5가 되는 곳은 $$N\delta/2 = 1.3916$$이다.
3. $$d\varphi/d\theta = 4\pi d\cos\theta/\lambda$$로 각도로 바꾸고 2θ로 두 배 하면 반치폭은 다음과 같다. $$L = Nd$$는 기둥 길이다.

$$\beta_{2\theta} = \frac{4 \times 1.3916}{2\pi}\cdot\frac{\lambda}{L\cos\theta} = 0.886\,\frac{\lambda}{L\cos\theta}$$

4. 그래서 이 모형의 Scherrer 상수는 $$K = 0.886$$이다. 결정 모양(정육면체, 구 등), 크기의 정의(기둥 길이, 부피 가중 평균 등), 폭의 정의(반치폭, 적분 폭)에 따라 $$K$$가 달라지며, 실무에서는 흔히 0.9 근처의 값을 쓴다. 어떤 $$K$$를 썼는지 함께 적어야 한다.
5. 측정한 폭으로 크기를 구한다. NaCl (200), 2θ = 31.70°에서 결정 크기 때문에 생긴 폭이 0.20°(라디안으로 바꿔 넣는다)면 다음과 같다.

$$L = \frac{0.886 \times 1.5406\ \text{Å}}{0.003491 \times \cos 15.85^\circ}$$

   계산하면 $$L = 406$$ Å, 약 41 nm다.

6. $$K = 0.9$$를 쓰면 41.3 nm, 0.94를 쓰면 43.1 nm다. Scherrer 크기는 $$K$$ 선택만으로도 수 % 달라지는 어림값이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
측정한 봉우리 폭에는 장비 폭과 미세 변형에 의한 폭이 섞여 있다. 결정 크기만의 폭을 얻으려면 표준 시료(예: 결정이 크고 변형이 없는 Si, LaB₆ 분말)로 장비 폭을 재서 빼야 한다. 크기가 대략 100~200 nm를 넘으면 크기에 의한 폭이 장비 폭보다 작아져 Scherrer 식으로 구하기 어렵다.
</div>

## 4. 시험 및 검사

### A. 고리 세기 (그림 1)

| hkl | $$m$$ | 2θ (°) | 회절점 수 | 센 세기 / 기댓값 |
|---|---|---|---|---|
| 111 | 8 | 27.37 | 772 | 0.926 |
| 200 | 6 | 31.70 | 541 | 0.999 |
| 220 | 12 | 45.45 | 759 | 0.991 |
| 311 | 24 | 53.87 | 1,280 | 0.980 |
| 222 | 8 | 56.47 | 434 | 1.041 |

1. 결정 20,000개에서 회절점이 모두 3,786개 생겼다. 3.C.1로 예상한 수(결정당 0.19개)와 맞는다.
2. 각 고리의 센 세기와 기댓값의 차이를 회절점 수의 통계 오차 $$1/\sqrt{n}$$(2.8~4.8 %)과 비교한다. (111)이 2.1배로 가장 크고, 나머지 네 고리는 1배 안이다.
3. 막대 높이는 결정 수로 나눠 그렸으므로, 결정이 늘수록 기댓값(빨간 원)에 가까워지는지 확인한다.

### B. Scherrer 상수 (그림 2)

| $$N$$ | $$L$$ (nm) | 반치폭 (°) | $$K = \beta L\cos\theta/\lambda$$ |
|---|---|---|---|
| 4 | 1.13 | 7.410 | 0.911 |
| 10 | 2.82 | 2.895 | 0.890 |
| 20 | 5.64 | 1.443 | 0.887 |
| 60 | 16.92 | 0.481 | 0.886 |

1. $$N$$이 클수록 $$K$$가 3.D.3의 0.886에 다가간다. $$N$$이 작으면 봉우리가 넓어 3.D.2의 근사가 덜 맞는다.
2. 반치폭은 봉우리 양쪽에서 세기 0.5인 곳을 이분법으로 찾아 구했다.

### C. 실제와 다른 점

1. 실제 분말 시료에는 결정이 훨씬 많아 고리가 고르게 보인다. 결정이 크고 적으면 고리가 점박이(spotty)가 되는데, 그림 1의 앞부분이 그 모습이다.
2. 실제 패턴에는 Kα2 봉우리, 배경, 흡수, 우선 배향, 열진동에 의한 세기 감소가 겹친다.
3. 실제 결정은 기둥이 아니라 3차원 모양이고 크기도 고르지 않다. 그래서 3.D.4처럼 $$K$$와 크기의 정의를 함께 밝혀야 한다.

## 5. 종료

### A. 결과 정리

1. 분말에서는 각 역격자점이 반지름 $$1/d$$인 구로 퍼지고, Ewald 구와의 교선이 회절 원뿔과 Debye–Scherrer 고리를 만든다.
2. 고리를 더한 1차원 패턴의 세기에는 다중도와 Lorentz-편광 인자가 들어가며, 이 둘은 무작위 방향을 세는 것만으로 나온다.
3. 봉우리 반치폭은 결정 크기에 반비례하고, 원자면 기둥 모형의 Scherrer 상수는 0.886이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 다중도 $$m$$ (입방정) | {111} 8, {200} 6, {220} 12, {311} 24, {222} 8 |
| <span id="ref-2">[2]</span> | NaCl 격자 상수 | 5.6402 Å (Swanson & Fuyat 1953, NBS Circular 539 Vol. II) |
| <span id="ref-3">[3]</span> | Debye & Scherrer | Debye, P. & Scherrer, P. (1916). Interferenzen an regellos orientierten Teilchen im Röntgenlicht. *Phys. Z.* 17, 277–283. (원문 미확인, 서지만 기재) |
| <span id="ref-4">[4]</span> | Scherrer | Scherrer, P. (1918). Bestimmung der Größe und der inneren Struktur von Kolloidteilchen mittels Röntgenstrahlen. *Nachr. Ges. Wiss. Göttingen, Math.-Phys. Kl.* 1918, 98–100. |
| <span id="ref-5">[5]</span> | Patterson | Patterson, A. L. (1939). The Scherrer formula for X-ray particle size determination. *Phys. Rev.* 56, 978–982. doi:10.1103/PhysRev.56.978 |
| <span id="ref-6">[6]</span> | Langford & Wilson | Langford, J. I. & Wilson, A. J. C. (1978). Scherrer after sixty years: a survey and some new results in the determination of crystallite size. *J. Appl. Cryst.* 11, 102–113. doi:10.1107/S0021889878012844 |
| <span id="ref-7">[7]</span> | Cullity & Stock | Cullity, B. D. & Stock, S. R. *Elements of X-Ray Diffraction*, 3rd ed. (Prentice Hall, 2001), 4장 Diffraction II: Intensities, 5장 Diffraction III: Real Samples. |
| <span id="ref-8">[8]</span> | Swanson & Fuyat | Swanson, H. E. & Fuyat, R. K. (1953). *Standard X-ray Diffraction Powder Patterns*, NBS Circular 539, Vol. II, pp. 41–43. |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-10-03 | [구조 인자와 소멸 규칙]({{ '/notes/structure-factor-systematic-absences/' | relative_url }}). NaCl의 $$F_{hkl}$$, 분말 세기 식 |
| NOTE 44-10-02 | [역격자와 Ewald 구]({{ '/notes/reciprocal-lattice-ewald-sphere/' | relative_url }}). $$\mathbf k - \mathbf k_0 = \mathbf G$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-xrd.js' | relative_url }}"></script>
