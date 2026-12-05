---
note: "41-10-01"
subject: Physics
order: 11
date: 2026-11-29
title: "Biot-Savart 법칙"
tags: [Physics, Electromagnetism, Magnetostatics, JavaScript, Simulation]
description: "길이 4d인 곧은 도선을 40조각으로 나눠 점 P의 자기장을 하나씩 더한다. 합은 유한 도선의 해석해와 0.009 % 안에서 같고, 도선을 늘리면 무한 도선의 μ₀I/2πd에 다가간다."
related: [current-loop-magnetic-dipole, ampere-circuital-law, nabla-operator]
---

NOTE 41-10-01 · Biot-Savart 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 Biot-Savart 법칙을 "작은 전류 조각의 기여를 모두 더한다"는 절차로 직접 수행한다.
2. 곧은 도선 하나에 대해 수치 합과 해석해를 비교하고, 도선이 길어질 때 무한 도선의 결과로 수렴함을 확인한다.

### B. 적용 범위

1. 시간에 따라 변하지 않는 정상 전류만 다룬다. 전류가 변하면 Maxwell 방정식 전체가 필요하다(NOTE 41-30-01).
2. 도선의 굵기는 무시한다.

### C. 결과 요약

1. 40조각 중점 합은 1.73053, 유한 도선 해석해는 1.73037이다(단위 $$\mu_0 I/4\pi d$$). 차이는 0.009 %다.
2. 도선을 양쪽으로 ±32d까지 늘리면 해석해는 무한 도선 값의 99.95 %가 된다.

## 2. 준비 정보

### A. 필요한 개념

1. 벡터의 외적과, 적분을 작은 조각의 합으로 근사하는 방법(중점 규칙)을 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 조각별 기여를 그 자리에서 계산한다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }}) | 애니메이션 코드. `biot-savart` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 법칙

1. 전류 $$I$$가 흐르는 길이 $$d\boldsymbol\ell$$의 조각이 거리 $$\mathbf r$$ 떨어진 점에 만드는 자기장은 다음과 같다.

$$d\mathbf B = \frac{\mu_0 I}{4\pi}\,\frac{d\boldsymbol\ell \times \hat{\mathbf r}}{r^2}$$

2. 방향은 $$d\boldsymbol\ell$$과 $$\hat{\mathbf r}$$ 모두에 수직이다. 평면 위의 도선과 점 P에 대해서는 모든 조각의 $$d\mathbf B$$가 같은 방향(종이 밖)을 향하므로 크기만 더하면 된다.

### B. 곧은 도선

1. 도선을 $$x$$축 위 $$-2d \le s \le 2d$$에 두고, 점 P를 $$(0.7d,\ d)$$에 둔다. P를 가운데에서 비켜 놓아 양 끝의 기여가 다르게 한다.
2. 위치 $$s$$의 조각이 주는 기여의 크기는 다음과 같다.

$$\frac{dB}{ds} = \frac{\mu_0 I}{4\pi}\,\frac{d}{\left[(s - 0.7d)^2 + d^2\right]^{3/2}}$$

3. 이 식을 적분하면 유한 도선의 해석해가 나온다. $$\theta_1, \theta_2$$는 P에서 본 두 끝의 각도(수선 기준)다.

$$B = \frac{\mu_0 I}{4\pi d}\left(\sin\theta_2 - \sin\theta_1\right), \qquad \sin\theta = \frac{s - 0.7d}{\sqrt{(s - 0.7d)^2 + d^2}}$$

4. 도선을 40조각($$\Delta s = 0.1d$$)으로 나누고, 각 조각 가운데에서 3.B.2 를 계산해 더한다.
5. 도선을 양쪽으로 늘려 $$\theta_1 \to -90°$$, $$\theta_2 \to 90°$$가 되면 무한 도선의 결과가 된다.

$$B_\infty = \frac{\mu_0 I}{2\pi d}$$

<figure>
<div class="nv-player" data-nv="biot-savart" aria-label="Animation: a straight wire split into 40 current elements; each element's contribution at point P is added in turn and shown as bars, then the wire is extended toward the infinite-wire limit"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위: 조각 dℓ에서 P까지의 거리 r과, P의 자기장(⊙, 고리 반지름이 B에 비례). 아래: 조각별 기여 dB/ds. 점선은 연속 곡선, 막대는 지금까지 더한 조각이다. 뒷부분에서는 도선을 늘려 무한 도선 값에 다가가는 모습을 보여 준다. 단위는 μ₀I/4π = 1, d = 1.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 수치 합과 해석해

1. 40조각 합: 1.73053. 해석해: $$(1.3/\sqrt{2.69}) - (-2.7/\sqrt{8.29}) = 0.79262 + 0.93775 = 1.73037$$. 차이는 0.009 %다.
2. 중점 규칙의 오차는 조각 길이의 제곱에 비례한다. 80조각으로 나누면 차이가 0.0022 %로, 40조각의 약 4분의 1이 된다.

### B. 무한 도선 극한

1. 도선을 ±32d까지 늘리면 해석해는 $$B = 1.9990$$이고, $$B_\infty = 2$$(같은 단위)의 99.95 %다. 그림의 수치(1.9992)는 40조각 합에 늘린 부분의 해석값을 더한 것이라 4.A 의 차이만큼 크다.
2. P에서 먼 조각은 $$1/s^2$$로 작아져, 도선을 몇 배 늘려도 값은 거의 변하지 않는다.

## 5. 종료

### A. 결과 정리

1. Biot-Savart 법칙은 전류 조각마다 $$d\boldsymbol\ell \times \hat{\mathbf r}/r^2$$을 더하는 절차다.
2. 곧은 도선에서 수치 합은 해석해와 맞고, 길어질수록 $$\mu_0 I/2\pi d$$로 간다.
3. 같은 절차를 원형 고리에 쓰면 자기 쌍극자가 나온다(NOTE 41-10-02).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Griffiths | Griffiths, D. J. *Introduction to Electrodynamics*, 5장 (Biot-Savart 법칙, 곧은 도선 예제). |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
