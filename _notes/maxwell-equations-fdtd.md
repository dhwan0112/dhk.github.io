---
note: "41-30-01"
subject: Physics
order: 14
date: 2026-11-29
title: "Maxwell 방정식"
tags: [Physics, Electromagnetism, Electromagnetic Waves, FDTD, JavaScript, Simulation]
description: "1차원 Yee 격자에서 Faraday 법칙과 Ampère-Maxwell 법칙만 번갈아 풀어 전자기파 펄스를 보낸다. 굴절률 2인 판에서 반사 −0.334(이론 −1/3), 투과 0.667(2/3), 판 안 속도 0.502c(c/2)가 나온다."
prerequisites: [ampere-circuital-law, nabla-operator]
related: [special-relativity, lorentz-transformation]
---

NOTE 41-30-01 · Maxwell 방정식
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 Maxwell 방정식 가운데 두 회전 방정식(Faraday 법칙, Ampère-Maxwell 법칙)만으로 전자기파가 스스로 나아감을 수치로 보인다.
2. 유전체 판에 수직으로 들어간 펄스의 반사·투과 비율과 속도를 이론값과 맞춘다.

### B. 적용 범위

1. 1차원(파동이 $$x$$ 방향으로만 진행)과 비자성·무손실 매질만 다룬다.
2. 단위는 $$c = 1$$, 진공의 $$\varepsilon_0 = \mu_0 = 1$$로 둔다.

### C. 결과 요약

1. 반사파의 진폭 비는 −0.334다. 이론값 $$(1-n)/(1+n) = -1/3$$.
2. 판 안 펄스의 최대 진폭은 0.667이다. 이론값 $$2/(1+n) = 2/3$$.
3. 판 안에서 펄스의 속도는 0.502c다. 이론값 $$c/n = 0.5c$$.

## 2. 준비 정보

### A. 필요한 개념

1. Ampère 법칙(NOTE 41-20-01)과 Faraday 유도 법칙.
2. 편미분을 격자 위 차분으로 근사하는 방법.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 페이지를 열 때 1,500단계 FDTD를 계산하고 결과를 재생 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }}) | 애니메이션 코드. `maxwell-fdtd` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 방정식

1. 전기장이 $$y$$ 방향, 자기장이 $$z$$ 방향이고 $$x$$에만 의존하면, 두 회전 방정식은 다음 두 줄이 된다.

$$\frac{\partial B_z}{\partial t} = -\frac{\partial E_y}{\partial x} \qquad \text{(Faraday)}$$

$$\varepsilon_r\,\frac{\partial E_y}{\partial t} = -\frac{\partial B_z}{\partial x} \qquad \text{(Ampère-Maxwell)}$$

2. 두 번째 식의 왼쪽 항이 Maxwell이 Ampère 법칙에 더한 변위 전류다. 이 항이 없으면 $$E$$가 시간에 따라 바뀔 수 없어 파동이 생기지 않는다.
3. 두 식을 합치면 속도 $$1/\sqrt{\varepsilon_r} = c/n$$인 파동 방정식이 된다.

### B. Yee 격자

1. 공간을 900칸으로 나누고, $$E_y$$는 칸의 경계에, $$B_z$$는 칸의 가운데에 엇갈려 놓는다. 시간도 반 단계씩 엇갈려 번갈아 갱신한다.

$$B_z^{\,i+1/2} \leftarrow B_z^{\,i+1/2} - S\left(E_y^{\,i+1} - E_y^{\,i}\right)$$

$$E_y^{\,i} \leftarrow E_y^{\,i} - \frac{S}{\varepsilon_r^{\,i}}\left(B_z^{\,i+1/2} - B_z^{\,i-1/2}\right)$$

2. Courant 수 $$S = c\,\Delta t/\Delta x = 1$$로 둔다. 진공에서는 이 값에서 수치 분산이 없다.
3. 양 끝에는 1차 Mur 흡수 경계[[3]](#ref-3)를 둔다. $$S = 1$$인 진공에서는 바깥으로 나가는 파를 그대로 내보낸다.
4. 520–760번 칸에 $$\varepsilon_r = 4$$(굴절률 $$n = 2$$)인 판을 둔다.
5. 160번 칸을 중심으로 폭 28칸인 Gauss 펄스를 놓고, 오른쪽으로만 가도록 $$B_z = E_y$$로 시작한다.
6. 380번 칸(판 왼쪽)에서 $$E_y$$를 매 단계 기록한다.

<figure>
<div class="nv-player" data-nv="maxwell-fdtd" aria-label="Animation: one-dimensional FDTD simulation of an electromagnetic pulse in E and B hitting a dielectric slab of refractive index 2; part reflects inverted and part enters at half speed; the probe signal is plotted below"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 위: 같은 순간의 E_y(x)와 c B_z(x). 음영은 굴절률 2인 판이다. 아래: 탐침 위치의 E_y 기록. 처음 양의 펄스가 지나가고, 판에서 뒤집혀 돌아온 반사파가 −⅓ 근처에 닿는다. 판 안에서는 E가 작아지고 B가 커진다(c B = n E).</figcaption>
</figure>

### C. 경계 조건으로 구한 이론값

1. 판의 경계에서 $$E_y$$와 $$B_z$$는 연속이다. 매질 안에서 진행파는 $$B_z = nE_y$$, 반사파는 부호가 반대다.
2. 입사 진폭을 1, 반사를 $$r$$, 투과를 $$t$$라 하면 두 조건은 다음과 같다.

$$1 + r = t, \qquad 1 - r = n t$$

3. 풀면 다음과 같다.

$$r = \frac{1-n}{1+n} = -\frac13, \qquad t = \frac{2}{1+n} = \frac23$$

## 4. 시험 및 검사

| 항목 | 계산값 | 이론값 |
|---|---|---|
| 반사 진폭 비 $$r$$ | −0.334 | −0.333 |
| 투과 진폭 $$t$$ | 0.667 | 0.667 |
| 판 안 속도 | 0.502c | 0.500c |

1. 반사와 투과는 0.2 % 안에서 이론값과 같다.
2. 판 안 속도가 0.4 % 빠른 것은 판 안의 실효 Courant 수가 0.5로 떨어져 생기는 수치 분산 때문으로 본다. 격자를 더 촘촘히 하면 줄어든다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
4.2 의 원인은 FDTD 수치 분산의 일반적 성질에서 추정한 것이다. 격자 간격을 바꿔 다시 계산하는 것으로 확인할 수 있다.
</div>

## 5. 종료

### A. 결과 정리

1. Faraday 법칙과 Ampère-Maxwell 법칙을 번갈아 풀기만 해도 전자기파가 생기고 나아간다.
2. 변위 전류 항이 $$E$$의 변화를 $$B$$에, $$B$$의 변화를 $$E$$에 잇는다.
3. 유전체 경계의 반사·투과와 굴절률만큼 느려지는 속도가 같은 계산에서 그대로 나온다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Griffiths | Griffiths, D. J. *Introduction to Electrodynamics*, 7.3절 (Maxwell의 변위 전류), 9.3절 (수직 입사의 반사와 투과). |
| <span id="ref-2">[2]</span> | Yee | Yee, K. S. (1966). Numerical solution of initial boundary value problems involving Maxwell's equations in isotropic media. *IEEE Trans. Antennas Propag.* 14(3), 302–307. |
| <span id="ref-3">[3]</span> | Mur | Mur, G. (1981). Absorbing boundary conditions for the finite-difference approximation of the time-domain electromagnetic-field equations. *IEEE Trans. Electromagn. Compat.* 23(4), 377–382. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
