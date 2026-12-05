---
note: "41-20-01"
subject: Physics
order: 13
date: 2026-11-29
title: "Ampère 법칙"
tags: [Physics, Electromagnetism, Magnetostatics, Line Integral, JavaScript, Simulation]
description: "전류 +2와 −1이 흐르는 도선 둘 주위에서 원, 별, 타원, 빈 고리를 따라 ∮B·dl을 수치로 적분한다. 결과는 2.0000, 1.9999, 1.0000, 0.0000으로, 경로 모양과 상관없이 감싼 전류만으로 정해진다."
prerequisites: [biot-savart-current-element]
related: [maxwell-equations-fdtd, nabla-operator]
---

NOTE 41-20-01 · Ampère 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 Ampère 법칙 $$\oint \mathbf B\cdot d\boldsymbol\ell = \mu_0 I_{\text{enc}}$$를 여러 모양의 닫힌 경로에서 수치로 확인한다.
2. 적분 도중의 값은 경로마다 다르지만 한 바퀴를 돈 값은 감싼 전류로만 정해지는 이유를 보인다.

### B. 적용 범위

1. 종이면에 수직인 무한 직선 도선 두 개와, 종이면 위의 닫힌 경로만 다룬다.
2. 정상 전류만 다룬다. 전기장이 시간에 따라 변하면 변위 전류 항이 더해진다(NOTE 41-30-01).

### C. 결과 요약

1. 도선 1(+2)만 감싼 원과 별: 2.0000, 1.9999.
2. 두 도선(+2, −1)을 감싼 타원: 1.0000.
3. 아무 도선도 감싸지 않은 고리: 0.0000. (모두 $$\mu_0 = 1$$ 단위)

## 2. 준비 정보

### A. 필요한 개념

1. 무한 직선 도선의 자기장 $$B = \mu_0 I/2\pi r$$ (NOTE 41-10-01 의 극한).
2. 선적분을 짧은 선분의 합으로 근사하는 방법.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 자기장과 선적분을 그 자리에서 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }}) | 애니메이션 코드. `ampere` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 왜 모양이 상관없는가

1. 종이 밖으로 흐르는 전류 $$I$$의 자기장은 도선을 중심으로 한 원을 따라 돈다.

$$\mathbf B = \frac{\mu_0 I}{2\pi r}\,\hat{\boldsymbol\phi}$$

2. 경로 위 짧은 조각 $$d\boldsymbol\ell$$ 중 $$\hat{\boldsymbol\phi}$$ 방향 성분은 $$r\,d\phi$$다. 그래서 $$r$$이 약분된다.

$$\mathbf B\cdot d\boldsymbol\ell = \frac{\mu_0 I}{2\pi}\,d\phi$$

3. 한 바퀴 돌 때 $$\phi$$가 늘어난 양만 남는다. 도선을 감싸면 $$2\pi$$, 감싸지 않으면 갔다가 되돌아오므로 0이다.

$$\oint \mathbf B\cdot d\boldsymbol\ell = \mu_0 \sum_{\text{감싼 도선}} I_i$$

### B. 수치 확인

1. 도선 1($$I_1 = +2$$, 종이 밖)을 $$(-0.9, 0)$$에, 도선 2($$I_2 = -1$$, 종이 안)를 $$(0.9, 0.15)$$에 둔다.
2. 경로 네 개를 각각 720개 선분으로 나눈다. 원(도선 1 둘레), 별(같은 중심, 다섯 갈래), 타원(두 도선 모두 둘레), 빈 고리(위쪽, 도선 없음).
3. 각 선분 가운데에서 $$\mathbf B$$를 계산해 $$\mathbf B\cdot\Delta\boldsymbol\ell$$을 더한다. 시계 반대 방향으로 돈다.
4. 적분 도중의 값을 경로 길이 비율에 대해 그려, 경로마다 중간 값이 어떻게 다른지 본다.

<figure>
<div class="nv-player" data-nv="ampere" aria-label="Animation: two wires carrying +2 and −1 units of current with field arrows; an Amperian loop changes from a circle to a star to an ellipse around both wires to an empty loop, and a tracer integrates B dot dl around each, giving 2, 2, 1 and 0"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위: 두 도선의 자기장(화살표)과 적분 경로. 점이 경로를 따라 돌며 적분한다. 아래: 적분 도중의 값. 앞서 끝난 경로의 곡선은 흐리게 남겨 두었다. 별 모양은 원과 중간 값이 다르지만 같은 2에서 끝난다.</figcaption>
</figure>

## 4. 시험 및 검사

| 경로 | 수치 적분 | $$I_{\text{enc}}$$ |
|---|---|---|
| 원 (도선 1 둘레) | 2.00001 | 2 |
| 별 (도선 1 둘레) | 1.99994 | 2 |
| 타원 (두 도선 둘레) | 1.00001 | 1 |
| 빈 고리 | −0.0000002 | 0 |

1. 네 경로 모두 감싼 전류와 $$10^{-4}$$ 안에서 같다. 남은 차이는 720개 선분 근사의 오차다.
2. 별 경로는 도선에 가까운 곳과 먼 곳을 번갈아 지나 적분 도중의 곡선이 물결치지만, 끝 값은 원과 같다.

## 5. 종료

### A. 결과 정리

1. 닫힌 경로를 따라 적분한 자기장은 경로 모양이 아니라 경로가 감싼 전류의 합으로 정해진다.
2. 감싸지 않은 전류도 경로 위 자기장을 바꾸지만, 한 바퀴 돌면 그 몫은 0이 된다.
3. 전기장이 변하는 곳(충전 중인 축전기 사이 등)에서는 이 법칙에 변위 전류 항을 더해야 한다. 그 결과가 Maxwell의 방정식이다(NOTE 41-30-01).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Griffiths | Griffiths, D. J. *Introduction to Electrodynamics*, 5장 (Ampère 법칙). |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
