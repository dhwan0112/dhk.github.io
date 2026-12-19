---
note: "41-10-02"
subject: Physics
order: 12
date: 2026-11-29
title: "원형 전류 고리와 자기 쌍극자"
tags: [Physics, Electromagnetism, Magnetostatics, Elliptic Integrals, JavaScript, Simulation]
description: "원형 전류 고리의 자기장을 타원 적분으로 정확히 계산하고, 같은 모멘트 m = Iπa²의 점 쌍극자와 겹쳐 본다. 축 위에서 두 값의 차이는 z = 3a에서 14.6 %, z = 10a에서 1.5 %, z = 40a에서 0.09 %다."
prerequisites: [biot-savart-current-element, cylindrical-and-spherical-coordinates]
related: [earth-magnetic-field-and-poles, stern-gerlach-experiment]
---

NOTE 41-10-02 · 원형 전류 고리와 자기 쌍극자
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 반지름 $$a$$인 원형 전류 고리의 자기장을 공간 전체에서 정확히 계산한다.
2. 같은 자기 모멘트를 가진 점 쌍극자의 자기장과 비교해, 고리에서 멀어질수록 둘이 같아짐을 확인한다.
3. 이 결과는 지구 자기장을 쌍극자로 근사하는 근거가 된다(NOTE 22-10-01).

### B. 적용 범위

1. 정상 전류가 흐르는 가는 원형 고리 하나만 다룬다.
2. 자기력선 그림은 고리 축을 포함하는 단면(자오면)에 그린다. 축대칭이므로 이 단면이 공간 전체를 대표한다.

### C. 결과 요약

1. 타원 적분 공식의 값은 20,000조각으로 직접 한 Biot-Savart 합과 상대 차이 $$10^{-13}$$ 이하로 같다.
2. 축 위에서 고리와 쌍극자의 차이는 $$1 - [z^2/(a^2+z^2)]^{3/2}$$이다. $$z = 10a$$에서 1.48 %다.

## 2. 준비 정보

### A. 필요한 개념

1. Biot-Savart 법칙(NOTE 41-10-01).
2. 제1종·제2종 완전 타원 적분 $$K(m)$$, $$E(m)$$. 매개변수 $$m = k^2$$를 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 타원 적분(산술-기하 평균), 자기장 계산, 자기력선 추적(4차 Runge-Kutta)을 그 자리에서 수행 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }}) | 애니메이션 코드. `ellipKE`, `loopB` 함수와 `loop-dipole` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 축 위의 자기장

1. 고리 위 모든 조각이 축 위의 점까지 같은 거리 $$\sqrt{a^2+z^2}$$에 있고, 축에 수직인 성분은 서로 상쇄된다. Biot-Savart 적분이 바로 끝난다.

$$B_z(0, z) = \frac{\mu_0 I a^2}{2\,(a^2 + z^2)^{3/2}}$$

### B. 축 밖의 자기장

1. 원통 좌표 $$(\rho, z)$$에서 다음 매개변수를 정의한다.

$$m = \frac{4a\rho}{(a+\rho)^2 + z^2}$$

2. 고리의 자기장은 완전 타원 적분으로 닫힌 꼴이 된다.

$$B_z = \frac{\mu_0 I}{2\pi}\,\frac{1}{\sqrt{(a+\rho)^2+z^2}}\left[K(m) + \frac{a^2-\rho^2-z^2}{(a-\rho)^2+z^2}\,E(m)\right]$$

$$B_\rho = \frac{\mu_0 I}{2\pi}\,\frac{z}{\rho\sqrt{(a+\rho)^2+z^2}}\left[-K(m) + \frac{a^2+\rho^2+z^2}{(a-\rho)^2+z^2}\,E(m)\right]$$

3. $$K$$와 $$E$$는 산술-기하 평균(AGM)으로 계산한다. $$a_0 = 1$$, $$b_0 = \sqrt{1-m}$$에서 시작해 $$a_{n+1} = (a_n+b_n)/2$$, $$b_{n+1} = \sqrt{a_n b_n}$$, $$c_{n+1} = (a_n-b_n)/2$$를 반복하면 다음과 같다.

$$K = \frac{\pi}{2a_\infty}, \qquad E = K\left(1 - \sum_{n\ge 0} 2^{n-1} c_n^2\right), \quad c_0^2 = m$$

### C. 점 쌍극자와 비교

1. 고리의 자기 모멘트는 $$m_{\text{dip}} = I\pi a^2$$이다. 같은 모멘트의 점 쌍극자 자기장은 다음과 같다.

$$\mathbf B_{\text{dip}} = \frac{\mu_0}{4\pi}\,\frac{3(\mathbf m\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf m}{r^3}$$

2. 축 위에서는 $$B_{\text{dip}} = \mu_0 I a^2/(2z^3)$$이므로, 3.A 와의 비는 다음과 같다.

$$\frac{B_{\text{loop}}}{B_{\text{dip}}} = \left(\frac{z^2}{a^2+z^2}\right)^{3/2}$$

3. 쌍극자의 자기력선은 $$r = L\sin^2\theta$$다. 고리의 자기력선은 적도면의 같은 점 $$(\rho, z) = (L, 0)$$에서 출발해 $$\mathbf B$$ 방향을 4차 Runge-Kutta로 따라가 그린다.
4. 화면 폭을 고리 반지름의 2.4배에서 40배까지 넓히면서, 각 화면마다 같은 비율의 $$L$$로 두 자기력선을 다시 그린다.

<figure>
<div class="nv-player" data-nv="loop-dipole" aria-label="Animation: field lines of a current loop computed exactly with elliptic integrals, overlaid with point-dipole field lines, while the view zooms out from 2.4 to 40 loop radii; the on-axis difference is plotted below"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 실선은 고리의 자기력선(타원 적분), 점선은 같은 모멘트의 점 쌍극자다. 가까이에서는 고리 도선 주위를 감는 실선과 중심으로 모이는 점선이 다르지만, 화면을 넓힐수록 둘이 겹친다. 아래 그래프는 축 위 상대 차이와 현재 화면 크기의 위치다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 타원 적분

1. AGM으로 계산한 $$K(1/2) = 1.854075$$, $$E(1/2) = 1.350644$$가 Abramowitz[[2]](#ref-2)와 Stegun 17장 표값과 같다.

### B. 자기장 공식

1. $$\rho \to 0$$에서 3.B.2 의 $$B_z$$가 3.A 와 같아지는지 확인한다. $$z = 2a$$에서 둘 다 $$0.28099259\,(\mu_0 I/2\pi a)$$다.
2. 축 밖 두 점 $$(\rho, z) = (0.7a, 0.4a)$$, $$(2.5a, 1.3a)$$에서 고리를 20,000조각으로 나눈 Biot-Savart 합과 비교한다. 두 성분 모두 상대 차이 $$10^{-13}$$ 이하로 같다.

### C. 쌍극자와의 차이

| 축 위 거리 | 상대 차이 $$1 - B_{\text{loop}}/B_{\text{dip}}$$ |
|---|---|
| $$z = 3a$$ | 14.6 % |
| $$z = 10a$$ | 1.48 % |
| $$z = 40a$$ | 0.094 % |

1. 멀리서 차이는 $$\tfrac{3}{2}(a/z)^2$$으로 줄어든다. 거리가 열 배가 되면 차이는 백분의 일이 된다.

## 5. 종료

### A. 결과 정리

1. 원형 고리의 자기장은 완전 타원 적분으로 정확히 쓸 수 있다.
2. 고리 반지름의 열 배만 떨어져도 고리는 점 쌍극자와 1.5 % 안에서 같다.
3. 지구 외핵의 전류 분포는 원형 고리가 아니지만, 멀리서 보면 1차항(쌍극자)이 가장 크게 남는다는 점은 같다. 이것이 NOTE 22-10-01 의 쌍극자 근사로 이어진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Jackson | Jackson, J. D. (1999). *Classical Electrodynamics*, 3판, 5.5절 (원형 전류 고리의 벡터 퍼텐셜과 타원 적분). |
| <span id="ref-2">[2]</span> | Abramowitz | Abramowitz, M. & Stegun, I. A. (1964). *Handbook of Mathematical Functions*, 17장 (타원 적분, AGM). |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
