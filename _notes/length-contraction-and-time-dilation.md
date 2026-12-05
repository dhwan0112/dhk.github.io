---
note: "48-10-03"
subject: Physics
order: 45
date: 2026-12-02
title: "길이 수축과 시간 팽창"
tags: [Physics, Relativity, Special Relativity, Time Dilation, Length Contraction, Muon, JavaScript, Simulation]
description: "움직이는 시계의 두 눈금 사이 시간은 정지한 관성계에서 γ배로 길고(Δt = γΔτ), 움직이는 막대의 길이는 운동 방향으로 1/γ배로 짧다(L = L₀/γ). 두 효과는 같은 사실을 서로 다른 관성계에서 적은 것이다. 0.9952c의 뮤온이 1907 m를 내려오는 동안 살아남는 비율은 지상에서 보면 수명이 10.2배 늘어나서, 뮤온에서 보면 거리가 187 m로 줄어서 똑같이 0.752가 된다. 팽창이 없다면 0.055다."
prerequisites: [lorentz-transformation]
related: [special-relativity, general-relativity, cherenkov-radiation, exponential-function, relativistic-effects-in-chemistry]
---

NOTE 48-10-03 · 길이 수축과 시간 팽창
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 빛 시계에서 시간 팽창을 유도한다.

$$\Delta t = \gamma\,\Delta\tau, \qquad \gamma = \frac{1}{\sqrt{1 - \beta^2}}$$

2. Lorentz 변환(NOTE 48-10-02)에서 같은 식을 다시 얻고, 두 관성계가 서로 상대의 시계를 느리다고 재는 것이 모순이 아님을 보인다.
3. 길이 수축을 유도한다.

$$L = \frac{L_0}{\gamma}$$

4. 대기 중 뮤온의 붕괴를 두 관성계에서 계산해, 두 효과가 같은 결과를 줌을 확인한다.

### B. 적용 범위

1. 관성계 S와 S′은 표준 배치에 있다(NOTE 48-10-01, 1.B.3). 중력은 없다.
2. 길이 수축은 운동 방향의 길이에만 적용한다. 운동에 수직인 길이는 바뀌지 않는다.
3. "잰다"는 것은 그 관성계에서 맞춘 시계와 자로 사건의 좌표를 기록한다는 뜻이다. 움직이는 물체가 눈이나 사진기에 어떻게 보이는지는 다루지 않는다(4.E.1).
4. 높이에 따른 시계의 차이(중력 시간 팽창)는 NOTE 48-20-01에서 다룬다.

### C. 결과 요약

1. 두 거울 사이를 빛이 오가는 시계가 속력 $$v$$로 움직이면, 빛이 비스듬한 경로를 가므로 한 번 오가는 시간이 $$\gamma$$배가 된다. $$\beta = 0.6$$이면 정지한 시계가 5번 갈 때 움직이는 시계는 4번 간다(그림 1).
2. 한 시계가 자기 자리에서 잰 시간 $$\Delta\tau$$를 고유 시간이라 한다. 두 사건 사이의 시간은 두 사건이 같은 자리에서 일어나는 관성계에서 가장 짧다.
3. S는 S′의 시계가 느리다고 재고, S′은 S의 시계가 느리다고 잰다. 두 관성계의 동시선이 다르기 때문이고, 한 도표에 함께 그릴 수 있다(그림 2).
4. 막대가 정지한 관성계에서 잰 길이 $$L_0$$를 고유 길이라 한다. 막대가 움직이는 관성계에서는 양 끝의 위치를 같은 시각에 재어야 하고, 그 결과가 $$L_0/\gamma$$다(그림 3).
5. $$\beta = 0.9952$$($$\gamma = 10.22$$)인 뮤온이 1907 m를 내려오는 데 지상 시계로 6.39 μs가 걸린다. 평균 수명 2.197 μs로는 0.055만 남아야 하지만 팽창을 넣으면 0.752가 남는다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. Lorentz 변환과 시공간 도표(NOTE 48-10-02, 3.A–3.C).
2. 동시성의 상대성(NOTE 48-10-01, 3.C).
3. Pythagoras 정리.
4. 지수 감쇠 $$N(t) = N_0e^{-t/\tau}$$(NOTE 12-30-01, 3.D).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1–4를 페이지를 열 때 계산해 SVG로 그린다 |
| Python | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-relativity.js`]({{ '/assets/js/notesviz-relativity.js' | relative_url }}) | `light-clock`, `time-dilation-diagram`, `length-contraction`, `muon-survival` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 빛 시계와 시간 팽창

1. 간격 $$D$$인 두 거울 사이를 빛이 오간다. 빛이 한 번 갔다 오는 것을 한 눈금으로 삼는다(빛 시계).
2. 시계가 정지한 관성계 S′에서 한 눈금의 시간은 다음과 같다. 이 값이 시계의 고유 시간이다.

$$\Delta\tau = \frac{2D}{c}$$

3. S에서 시계는 거울에 나란한 방향으로 $$v$$로 움직인다. 운동에 수직인 간격 $$D$$는 두 관성계에서 같다(NOTE 48-10-02, 3.A.7).
4. S에서 한 눈금의 시간을 $$\Delta t$$라 둔다. 빛이 한쪽 거울에서 다른 거울까지 가는 $$\Delta t/2$$ 동안 시계는 $$v\,\Delta t/2$$만큼 옆으로 간다. 빛의 경로는 직각삼각형의 빗변이다.
5. S에서도 빛의 속력은 $$c$$다. 빗변의 길이는 $$c\,\Delta t/2$$이므로 다음이 성립한다.

$$\left(\frac{c\,\Delta t}{2}\right)^2 = D^2 + \left(\frac{v\,\Delta t}{2}\right)^2$$

6. $$\Delta t$$에 대해 푼다.

$$\Delta t = \frac{2D}{c\sqrt{1 - v^2/c^2}} = \gamma\,\Delta\tau$$

7. 움직이는 시계의 한 눈금은 S의 시계로 $$\gamma$$배 길다. S에서 시간 $$t$$가 흐르는 동안 움직이는 시계는 $$t/\gamma$$만큼만 간다.
8. 빛 시계에만 해당하는 결과가 아니다. 빛 시계 옆에 다른 시계를 함께 실으면, S′에서 두 시계는 늘 같은 눈금을 가리킨다. 상대성 원리에 따라 이 일치는 S에서 보아도 깨지지 않으므로, 함께 움직이는 모든 시계와 모든 과정이 같은 배율로 느려진다.

<figure>
<div class="nv-player" data-nv="light-clock" aria-label="Animation: two light clocks, one at rest and one moving to the right at 0.6 c; in the clock at rest the light pulse goes straight up and down, in the moving clock it follows a zigzag whose slanted legs are longer by the factor 1.25; two bars count the ticks, and after 5 ticks of the clock at rest the moving clock has made 4"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 정지한 빛 시계(왼쪽)와 \(\beta = 0.6\)으로 움직이는 빛 시계를 한 관성계에서 본 것. 두 빛은 같은 속력으로 움직인다. 움직이는 시계의 빛은 비스듬한 경로를 가므로 한 번 오가는 데 \(\gamma = 1.25\)배의 시간이 든다. 첫 반 눈금의 직각삼각형에 3.A.5의 세 변을 적었다.</figcaption>
</figure>

### B. Lorentz 변환으로 본 시간 팽창과 대칭성

1. S′의 원점에 놓인 시계가 두 번 똑딱인다. 두 사건은 S′에서 $$\Delta x' = 0$$, $$\Delta t' = \Delta\tau$$다. 역변환(NOTE 48-10-02, 3.A.9)에 넣는다.

$$\Delta t = \gamma\left(\Delta t' + \frac{v\,\Delta x'}{c^2}\right) = \gamma\,\Delta\tau$$

2. 거꾸로 S의 원점에 놓인 시계가 두 번 똑딱인다. 두 사건은 S에서 $$\Delta x = 0$$, $$\Delta t = \Delta\tau$$다.

$$\Delta t' = \gamma\left(\Delta t - \frac{v\,\Delta x}{c^2}\right) = \gamma\,\Delta\tau$$

3. S는 S′의 시계가 느리다고 재고, S′은 S의 시계가 느리다고 잰다. 두 결과는 모순이 아니다. 비교하는 사건의 쌍이 다르기 때문이다.
4. S가 S′의 시계를 잴 때는, 그 시계가 지나가는 두 자리에 놓인 S의 시계 두 개를 쓴다. S′에서 보면 이 두 시계는 서로 맞지 않는다(동시성의 상대성). S′의 측정에서도 같은 일이 반대로 일어난다.
5. 시공간 도표에서 확인한다. S′ 시계가 1을 가리키는 사건 P는 $$(x, ct) = (\gamma\beta, \gamma)$$다. P와 S에서 동시인 사건은 $$ct = \gamma$$인 수평선 위에 있다.
6. S 시계가 1을 가리키는 사건 Q는 $$(0, 1)$$이다. Q와 S′에서 동시인 사건은 $$x'$$축에 나란한 직선 $$ct = 1 + \beta x$$ 위에 있다. 이 직선은 $$ct'$$축과 $$ct' = \gamma$$에서 만난다.
7. 두 관성계가 "지금"으로 묶는 사건이 다르므로, 서로 상대의 시계가 1일 때 자기 시계는 $$\gamma$$라고 한다.

<figure>
<div class="nv-player" data-nv="time-dilation-diagram" aria-label="Animation: a spacetime diagram in which the ct-prime and x-prime axes tilt as beta grows from 0 to 0.8; event P, where the moving clock reads 1, slides along the hyperbola ct squared minus x squared equals 1 and a horizontal dashed line shows that it lies at ct = gamma; event Q, where the clock at rest reads 1, is joined by a dashed line parallel to the x-prime axis to the point ct-prime = gamma on the ct-prime axis"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. P는 움직이는 시계가 1을 가리키는 사건, Q는 정지한 시계가 1을 가리키는 사건이다. P는 쌍곡선 \((ct)^2 - x^2 = 1\) 위에 있다. 붉은 점선은 S의 동시선이고 \(ct\)축과 \(ct = \gamma\)에서 만난다. 푸른 점선은 S′의 동시선이고 \(ct'\)축과 \(ct' = \gamma\)에서 만난다.</figcaption>
</figure>

### C. 길이 수축

1. 막대가 S′에 정지해 있다. 양 끝은 $$x' = 0$$과 $$x' = L_0$$에 있다. $$L_0$$가 고유 길이다.
2. S에서 막대는 움직인다. 움직이는 막대의 길이는 양 끝의 위치를 같은 시각 $$t$$에 재어 뺀 값으로 정한다. 두 측정 사건은 S에서 $$\Delta t = 0$$, $$\Delta x = L$$이다.
3. Lorentz 변환에 넣는다. 막대는 S′에 정지해 있으므로 두 사건의 $$\Delta x'$$은 언제 재든 $$L_0$$다.

$$L_0 = \Delta x' = \gamma\,(\Delta x - v\,\Delta t) = \gamma L \quad\Longrightarrow\quad L = \frac{L_0}{\gamma}$$

4. S에서 동시에 잰 두 사건은 S′에서 동시가 아니다. $$\Delta t' = -\gamma vL/c^2$$이므로 S′에서 보면 S는 앞쪽 끝을 먼저, 뒤쪽 끝을 나중에 쟀다. S′은 그 사이에 S의 자가 움직였다고 설명한다.
5. 같은 결과를 시간 팽창에서 얻을 수 있다. 길이 $$L_0$$인 막대가 S에 정지해 있고, S′의 시계 하나가 막대를 따라 $$v$$로 지나간다. S에서 걸리는 시간은 $$L_0/v$$이고, 지나가는 시계는 $$L_0/(\gamma v)$$만큼만 간다.
6. S′에서는 막대가 $$v$$로 지나간다. 자기 시계로 $$L_0/(\gamma v)$$ 동안 지나갔으므로 막대의 길이는 $$v \times L_0/(\gamma v) = L_0/\gamma$$다. 한 관성계의 시간 팽창이 다른 관성계의 길이 수축이다.
7. 수축은 운동 방향의 길이에만 일어난다. 정육면체는 운동 방향으로만 납작해지고, 부피는 $$1/\gamma$$배가 된다.

<figure>
<div class="nv-player" data-nv="length-contraction" aria-label="Animation: a spacetime diagram of a rod at rest in the moving frame; the shaded strip between the world lines of its two ends tilts as beta grows from 0 to 0.8; the thick red segment cut out of the strip by the x axis is the length L measured in S and shrinks to 0.6 L0, while the thick blue segment cut out by the x-prime axis is the rest length L0 on the primed unit grid"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. S′에 정지한 막대의 양 끝이 그리는 세계선(검은 선)과 그 사이의 띠. 띠를 \(x\)축(S의 동시선)으로 자른 붉은 선분이 S에서 잰 길이 \(L\)이고, \(x'\)축(S′의 동시선)으로 자른 푸른 선분이 고유 길이 \(L_0\)다. 푸른 선분은 종이 위에서 더 길게 보이지만 S′의 격자로는 세 칸이다(NOTE 48-10-02, 3.C.6).</figcaption>
</figure>

### D. 뮤온의 붕괴

1. 뮤온은 우주선이 대기 상층에서 만드는 입자다. 정지한 뮤온의 평균 수명은 $$\tau = 2.197\ \mathrm{\mu s}$$이고, 시간 $$t$$ 뒤에 남는 비율은 $$e^{-t/\tau}$$다.
2. 빛의 속력으로 가도 $$\tau$$ 동안 가는 거리는 $$c\tau = 659$$ m다. 팽창이 없다면 높은 곳에서 생긴 뮤온은 대부분 지상에 닿기 전에 붕괴한다.
3. 높이 $$h = 1907$$ m의 산꼭대기를 $$\beta = 0.9952$$로 지나 내려오는 뮤온을 생각한다(Frisch & Smith의 조건). $$\gamma = 10.22$$다.
4. 지상의 관성계에서 계산한다. 내려오는 데 걸리는 시간은 $$t = h/(\beta c) = 6.39\ \mathrm{\mu s}$$다. 움직이는 뮤온의 수명은 $$\gamma\tau = 22.45\ \mathrm{\mu s}$$로 늘어난다.

$$\frac{N}{N_0} = \exp\left(-\frac{t}{\gamma\tau}\right) = \exp\left(-\frac{6.39}{22.45}\right) = 0.752$$

5. 뮤온의 관성계에서 계산한다. 뮤온은 정지해 있고 수명은 $$\tau$$ 그대로다. 산이 $$\beta c$$로 올라오고, 산의 높이는 $$h/\gamma = 187$$ m로 줄어 있다. 산이 지나가는 데 걸리는 시간은 $$187\ \mathrm m/(\beta c) = 0.626\ \mathrm{\mu s}$$다.

$$\frac{N}{N_0} = \exp\left(-\frac{0.626}{2.197}\right) = 0.752$$

6. 두 관성계의 설명은 다르지만 살아남는 비율은 같다. 뮤온이 붕괴했는지는 사건이고, 사건이 일어났는지는 관성계에 따라 달라지지 않는다.
7. 팽창이 없다면 $$\exp(-6.39/2.197) = 0.055$$다. 두 예측은 14배 차이가 나므로 계수기로 구별할 수 있다.

<figure>
<div class="nv-player" data-nv="muon-survival" aria-label="Animation: fraction of muons left against the distance fallen from 0 to 1907 metres at 0.9952 c; the solid curve with the dilated lifetime falls only to 0.752 at the bottom, while the dashed curve with the rest lifetime falls to 0.055; a cursor follows the muons and the readout lists the ground time, the muon time and both fractions"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. \(\beta = 0.9952\)인 뮤온이 1907 m를 내려오는 동안 남는 비율. 실선은 수명을 \(\gamma\tau\)로, 점선은 \(\tau\)로 계산한 것이다. 읽음 줄의 두 시계는 지상에서 잰 시간과 뮤온의 고유 시간이다.</figcaption>
</figure>

### E. 경로에 따라 달라지는 고유 시간

1. 속력이 변하는 시계의 고유 시간은 순간마다의 $$1/\gamma$$를 더해 얻는다. 적분은 한 관성계의 시간 $$t$$로 한다.

$$\Delta\tau = \int\sqrt{1 - \frac{v(t)^2}{c^2}}\;dt$$

2. 같은 두 사건을 잇는 세계선이 다르면 고유 시간이 다르다. 두 사건 사이를 등속으로 간 시계의 고유 시간이 가장 길다.
3. 쌍둥이 한 명이 $$\beta = 0.8$$로 4광년 떨어진 곳까지 갔다가 같은 속력으로 돌아온다. 지구에서는 $$2 \times 4/0.8 = 10$$년이 흐른다. 여행한 쪽은 $$10/\gamma = 6$$년이 흐른다.
4. 두 쌍둥이의 상황은 대칭이 아니다. 지구에 남은 쪽은 한 관성계에 머물렀고, 여행한 쪽은 되돌아오는 순간 관성계를 바꿨다. 3.B.3의 대칭성은 두 시계가 각각 한 관성계에 머물 때만 성립한다.
5. Hafele와 Keating은 세슘 원자시계를 여객기에 싣고 지구를 동쪽과 서쪽으로 한 바퀴씩 돌았다. 지상 시계와의 차이는 예측과 맞았다(4.C).

## 4. 시험 및 검사

### A. 배율의 값

| $$\beta$$ | $$\gamma$$ | 움직이는 시계가 1 s 갈 때 정지한 관성계의 시간 | 고유 길이 1 m인 막대의 길이 |
|---|---|---|---|
| 0.1 | 1.0050 | 1.0050 s | 0.9950 m |
| 0.5 | 1.1547 | 1.1547 s | 0.8660 m |
| 0.6 | 1.2500 | 1.2500 s | 0.8000 m |
| 0.8 | 1.6667 | 1.6667 s | 0.6000 m |
| 0.9 | 2.2942 | 2.2942 s | 0.4359 m |
| 0.99 | 7.0888 | 7.0888 s | 0.1411 m |
| 0.9952 | 10.218 | 10.218 s | 0.0979 m |

### B. 뮤온 계산의 대조

| 양 | 지상의 관성계 | 뮤온의 관성계 |
|---|---|---|
| 거리 | 1907 m | 186.6 m |
| 걸린 시간 | 6.392 μs | 0.6255 μs |
| 평균 수명 | 22.45 μs | 2.197 μs |
| 시간/수명 | 0.2847 | 0.2847 |
| 남는 비율 | 0.752 | 0.752 |

1. 두 관성계에서 시간과 수명의 비가 같다. 한쪽은 분모에, 다른 쪽은 분자에 $$\gamma$$가 들어간다.

### C. 실험 근거

| 실험 | 조건 | 결과 |
|---|---|---|
| Rossi & Hall (1941) [[2]](#ref-2) | 대기 중 뮤온, 운동량이 다른 두 무리 | 운동량이 큰 뮤온이 더 느리게 붕괴 |
| Frisch & Smith (1963) [[3]](#ref-3) | Mt. Washington 꼭대기와 해수면, 0.9950–0.9954 $$c$$ | 측정한 팽창 배율 8.8 ± 0.8. 검출 조건을 반영해 계산한 값은 8.4 ± 2 |
| Bailey 외 (1977) [[4]](#ref-4) | CERN 저장 고리의 뮤온, $$\gamma = 29.33$$ | 계산값 $$\gamma\tau = 64.4\ \mathrm{\mu s}$$와 측정 수명이 0.2 % 안에서 일치 <span class="ref-unverified">(측정값 미대조)</span> |
| Hafele & Keating (1972) [[5]](#ref-5) | 여객기에 실은 세슘 시계, 지구 일주 | 동쪽 일주 −59 ± 10 ns(예측 −40 ± 23), 서쪽 일주 +273 ± 7 ns(예측 +275 ± 21) |

1. Frisch & Smith의 계산값 8.4가 3.D의 10.2보다 작은 것은 뮤온이 공기 속에서 느려지고, 검출기가 받아들이는 속력 범위가 있기 때문이다.
2. Hafele & Keating의 예측에는 속력에 의한 효과와 높이에 의한 효과(NOTE 48-20-01, 3.B)가 함께 들어 있다. 동쪽과 서쪽의 부호가 다른 것은 지구 자전 때문에 지구 중심의 관성계에서 본 속력이 다르기 때문이다.

### D. 그림 확인

1. 그림 1의 끝에서 정지한 시계가 5.00, 움직이는 시계가 4.00 눈금인지 본다.
2. 그림 2에서 $$\beta = 0.80$$일 때 두 읽음 줄이 모두 1.667인지 본다.
3. 그림 3에서 $$\beta = 0.60$$일 때 $$L = 0.800\,L_0$$인지, 푸른 선분이 S′ 격자 세 칸인지 본다.
4. 그림 4의 끝에서 남는 비율이 0.752와 0.055인지, 뮤온 시계가 0.63 μs인지 본다.

### E. 주요 오개념

1. 길이 수축은 눈에 보이는 모양이 아니다. 눈이나 사진기에는 물체의 각 부분에서 서로 다른 시각에 떠난 빛이 함께 도착한다. 이 효과를 넣으면 빠르게 지나가는 물체는 납작하게 보이지 않고 돌아간 것처럼 보인다(Terrell [[6]](#ref-6)).
2. 움직이는 시계가 고장 나거나 부품이 느려지는 것이 아니다. 시계와 함께 움직이는 관성계에서는 아무 변화가 없다. 달라지는 것은 두 관성계가 동시라고 묶는 사건이다.
3. 막대가 눌려서 줄어드는 것이 아니다. 막대에는 수축에 해당하는 응력이 없다.
4. 시간 팽창과 길이 수축을 한 관성계에서 함께 적용하면 안 된다. 뮤온 계산에서 지상의 관성계는 시간 팽창만, 뮤온의 관성계는 길이 수축만 쓴다(4.B).
5. $$\Delta t = \gamma\,\Delta\tau$$는 한 시계가 같은 자리에서 잰 두 사건에만 쓴다. 일반적인 두 사건에는 Lorentz 변환 전체를 쓴다(NOTE 48-10-02, 4.E.2).
6. 무거운 원자에서 전자 궤도가 작아지는 것은 길이 수축이 아니다. 핵이 정지한 한 관성계 안에서 운동량의 식이 $$p = \gamma mv$$로 바뀌어 생기는 변화다([NOTE 31-15-01]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}), 4.C.1).

## 5. 종료

### A. 결과 정리

1. 빛의 속력이 모든 관성계에서 같으므로, 움직이는 빛 시계의 빛은 더 긴 경로를 같은 속력으로 간다. 한 눈금은 $$\gamma$$배로 늘어난다.
2. 움직이는 막대의 길이는 양 끝을 같은 시각에 잰 값이고, 고유 길이의 $$1/\gamma$$배다.
3. 두 효과는 서로 대칭이며, 관성계마다 동시선이 다르다는 사실에서 나온다.
4. 한 관성계의 시간 팽창과 다른 관성계의 길이 수축은 같은 측정 결과를 준다. 뮤온의 생존 비율이 그 예다.

### B. 후속 작업

1. 높이에 따라 시계가 달라지는 효과와 위성 시계의 보정: [NOTE 48-20-01 일반상대성이론]({{ '/notes/general-relativity/' | relative_url }}).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Einstein | Einstein, A. (1905). Zur Elektrodynamik bewegter Körper. *Ann. Phys.* 322(10), 891–921. doi:10.1002/andp.19053221004 |
| <span id="ref-2">[2]</span> | Rossi & Hall | Rossi, B. & Hall, D. B. (1941). Variation of the Rate of Decay of Mesotrons with Momentum. *Phys. Rev.* 59(3), 223–228. doi:10.1103/PhysRev.59.223 |
| <span id="ref-3">[3]</span> | Frisch & Smith | Frisch, D. H. & Smith, J. H. (1963). Measurement of the Relativistic Time Dilation Using μ-Mesons. *Am. J. Phys.* 31(5), 342–355. doi:10.1119/1.1969508. 속력 0.9950–0.9954 $$c$$, 측정한 팽창 배율 8.8 ± 0.8(초록에서 확인) <span class="ref-unverified">(높이 1907 m는 원문에서 대조하지 못함)</span> |
| <span id="ref-4">[4]</span> | Bailey 외 | Bailey, J. et al. (1977). Measurements of relativistic time dilatation for positive and negative muons in a circular orbit. *Nature* 268, 301–305. doi:10.1038/268301a0 <span class="ref-unverified">(γ = 29.33과 측정 수명 값은 원문에서 대조하지 못함)</span> |
| <span id="ref-5">[5]</span> | Hafele & Keating | Hafele, J. C. & Keating, R. E. (1972). Around-the-World Atomic Clocks: Predicted Relativistic Time Gains; Observed Relativistic Time Gains. *Science* 177, 166–168; 168–170. doi:10.1126/science.177.4044.166, doi:10.1126/science.177.4044.168. 예측과 관측 값(초록에서 확인) |
| <span id="ref-6">[6]</span> | Terrell | Terrell, J. (1959). Invisibility of the Lorentz Contraction. *Phys. Rev.* 116, 1041–1045. doi:10.1103/PhysRev.116.1041 |
| <span id="ref-7">[7]</span> | OpenStax | Ling, S. J., Sanny, J. & Moebs, W. *University Physics Volume 3* (OpenStax, 2016), 5.3 Time Dilation, 5.4 Length Contraction. openstax.org <span class="ref-unverified">(저자와 발행 연도 미확인, 절 제목은 목차에서 확인)</span> |
| <span id="ref-8">[8]</span> | PDG | 뮤온의 평균 수명 $$\tau_\mu = 2.196\,981\,1\ \mathrm{\mu s}$$. Navas, S. et al. (Particle Data Group) (2024). Review of Particle Physics. *Phys. Rev. D* 110, 030001 <span class="ref-unverified">(수명 값은 입자 목록에서 다시 대조하지 못함)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). 두 가정, 동시성의 상대성, Lorentz 인자 |
| NOTE 48-10-02 | [Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }}). 변환식과 시공간 도표 |
| NOTE 12-30-01 | [지수함수]({{ '/notes/exponential-function/' | relative_url }}). 같은 시간마다 같은 비율로 줄어드는 양 |
| NOTE 48-20-01 | [일반상대성이론]({{ '/notes/general-relativity/' | relative_url }}). 높이에 따른 시계의 차이 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-relativity.js' | relative_url }}"></script>
