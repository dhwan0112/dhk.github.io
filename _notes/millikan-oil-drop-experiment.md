---
note: "31-10-02"
subject: Chemistry
order: 30
date: 2026-12-02
title: "Millikan 기름방울 실험"
tags: [Chemistry, Physics, Atomic Structure, Elementary Charge, Electron, Stokes Law, JavaScript, Simulation]
description: "기름방울 하나가 중력으로 떨어지는 시간과 전기장 속에서 올라가는 시간을 재면 방울의 전하가 나온다. Millikan의 1913년 논문에 실린 6번 방울의 전하 13개는 모두 4.991×10⁻¹⁰ esu의 16~25배이고, 58개 방울을 Stokes 법칙의 보정이 0인 쪽으로 외삽하면 e = 4.774×10⁻¹⁰ esu(1.592×10⁻¹⁹ C)다. 2019년 SI의 정의값 1.602 176 634×10⁻¹⁹ C보다 0.61 % 작다."
related: [rutherford-scattering-nuclear-vs-plum-pudding, planck-constant, bohr-model]
---

NOTE 31-10-02 · Millikan 기름방울 실험
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 기름방울이 떨어지는 속력 $$v_1$$과 전기장 속에서 올라가는 속력 $$v_2$$에서 방울의 전하를 구하는 식을 유도한다.

$$e_n = \frac{4}{3}\pi\left(\frac{9\eta}{2}\right)^{3/2}\left(\frac{1}{g(\sigma - \rho)}\right)^{1/2}\frac{(v_1 + v_2)\,v_1^{1/2}}{F}$$

2. Millikan[[1]](#ref-1)의 1913년 논문에 실린 측정값으로 계산을 다시 한다. 방울 하나의 전하가 한 값의 정수배임을 보이고, 58개 방울에서 기본 전하 $$e$$를 구한다.
3. 그 값이 지금의 값과 다른 정도와 원인을 확인한다.

### B. 적용 범위

1. 수치는 모두 Millikan 1913 [[1]](#ref-1)에서 읽었다. 단위는 원문의 cgs 정전 단위(esu)를 쓰고, 결과에만 SI 값을 같이 적는다.
2. 1909~1911년의 초기 실험(물방울, 대기압에서만 잰 기름방울)은 1913년 논문이 인용한 값만 언급한다.
3. Brown 운동, 방울의 증발, 대류를 없애는 장치의 세부는 다루지 않는다.

### C. 결과 요약

1. 떨어지는 시간 $$t_g$$와 올라가는 시간 $$t_F$$를 같은 거리에서 재면 방울의 전하는 $$1/t_g + 1/t_F$$에 비례한다. 비례 상수는 방울 하나에서 일정하다.
2. 6번 방울은 45분 동안 13번 올라갔고 그 사이 전하가 여러 번 바뀌었다. 13개의 전하는 모두 $$e_1 = 4.991\times10^{-10}$$ esu의 16, 17, 18, 20, 21, 22, 24, 25배에서 $$0.08\,e_1$$ 안에 있다(그림 2).
3. $$e_1$$은 방울이 작을수록, 기압이 낮을수록 크게 나온다. Stokes 법칙이 작은 방울에서 맞지 않기 때문이다. 58개 방울의 $$e_1^{2/3}$$은 $$1/pa$$에 대해 직선이고, 절편은 $$61.13\times10^{-8}$$, 기울기와 절편의 비는 $$b = 6.25\times10^{-4}$$ cm·cmHg다(그림 3).
4. Millikan의 최종값은 $$e = (4.774 \pm 0.009)\times10^{-10}$$ esu, SI로 $$1.592\times10^{-19}$$ C다. 지금의 정의값보다 0.61 % 작고, 차이는 Millikan이 적은 불확도 0.2 %의 세 배다.
5. $$e \propto \eta^{3/2}$$이므로 공기의 점성 계수가 0.41 % 크면 지금의 값이 된다.

## 2. 준비 정보

### A. 필요한 개념

1. Stokes 법칙. 반지름 $$a$$인 구가 점성 계수 $$\eta$$인 유체 속을 속력 $$v$$로 움직일 때 받는 저항력은 $$6\pi\eta a v$$다.
2. 종단 속도. 저항력이 다른 힘의 합과 같아지면 속력이 일정해진다. 기름방울은 움직이기 시작하자마자 이 상태가 된다.
3. 평행판 사이의 전기장 $$F = V/d$$. 정전 단위에서 1 statvolt는 299.79 V다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 6번 방울의 전하, 58개 방울의 직선 맞춤을 페이지를 열 때 계산해 SVG로 그린다 |
| Python, NumPy | 4.A의 대조 계산과 표 XX의 열 사이 일관성 검사. 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-millikan.js`]({{ '/assets/js/notesviz-millikan.js' | relative_url }}) | `millikan-drop`, `millikan-multiples`, `millikan-stokes` 장면. 표 IV의 $$1/t_F$$ 13개와 표 XX의 $$1/pa$$, $$e_1^{2/3}$$ 58쌍이 들어 있다 |

## 3. 절차

### A. 장치와 측정량

Millikan 1913 [[1]](#ref-1)의 8~9절과 표 IV에 적힌 조건이다.

1. 수평인 금속판 두 장을 16.00 mm 떨어뜨려 놓는다. 위판의 작은 구멍으로 분무기에서 나온 기름방울이 들어온다. 기름은 23 °C에서 밀도 $$\sigma = 0.9199$$ g/cm³인 시계 기름이다.
2. 두 판에 약 5,000 V(축전지 최대 5,300 V)를 걸거나, 두 판을 이어 전기장을 없앤다.
3. 방울 하나를 망원경으로 보면서 눈금 두 줄 사이 10.21 mm를 지나는 시간을 잰다. 전기장이 없을 때 떨어지는 시간이 $$t_g$$, 전기장 속에서 올라가는 시간이 $$t_F$$다. 시계는 0.002초까지 읽는다.
4. 분무기에서 나온 방울은 대개 전하를 띠고 있다. 공기에 X선을 쬐어 이온을 만들면 방울이 이온을 붙잡아 전하가 바뀐다. 같은 방울을 수십 분 동안 오르내리게 하면서 전하를 여러 번 바꾼다.
5. 장치 전체를 40 L의 기름 항온조에 담가 온도 변화를 0.02 °C 안으로 막는다. 공기가 조금만 흘러도 방울의 속력이 달라지기 때문이다.
6. 용기의 기압 $$p$$를 4.46 cmHg에서 76.27 cmHg까지 바꿔 가며 잰다. 기압을 바꾸는 이유는 3.D에 있다.

<figure>
<div class="nv-player" data-nv="millikan-drop" aria-label="Animation: an oil drop between two horizontal plates falls 10.21 millimetres between two cross-hairs in 11.88 seconds with the field off, then rises the same distance with 5085 volts across the plates; it rises in 22.37 seconds with 24 charges, in 29.29 seconds with 22 charges and in 42.30 seconds with 20 charges; arrows show the weight, the electric force and the drag, and a list records each timing"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 6번 방울의 측정을 실제 시간의 8배 빠르기로 그렸다. 전기장이 없으면 무게와 저항력이 비겨 11.88초에 10.21 mm를 떨어진다. 전기장을 걸면 전기력이 무게보다 커서 올라가고, 전하가 적을수록 느리게 올라간다. 화살표의 길이는 무게를 단위로 한 힘의 크기다.</figcaption>
</figure>

### B. 속력에서 전하로

1. 방울의 질량에서 밀어낸 공기의 질량을 뺀 값을 $$m$$이라 한다. $$\rho$$는 공기의 밀도다.

$$m = \frac{4}{3}\pi a^3(\sigma - \rho)$$

2. 전기장이 없을 때 방울은 무게와 저항력이 같아지는 속력 $$v_1$$로 떨어진다.

$$mg = 6\pi\eta a\,v_1$$

3. 전기장 $$F$$ 속에서 전하 $$e_n$$인 방울은 속력 $$v_2$$로 올라간다.

$$e_nF - mg = 6\pi\eta a\,v_2$$

4. 두 식을 나누면 저항력의 계수가 사라진다(Millikan 1913 [[1]](#ref-1), 식 6). 이 단계는 속력이 힘에 비례한다는 것만 쓴다.

$$\frac{v_1}{v_2} = \frac{mg}{e_nF - mg}, \qquad e_n = \frac{mg}{F}\,\frac{v_1 + v_2}{v_1}$$

5. 같은 거리 $$d$$를 지나는 시간으로 쓰면 다음과 같다(식 11). 방울 하나에서 $$mg\,t_g/F$$는 일정하므로 전하는 괄호 안의 양에 비례한다.

$$e_n = \frac{mg\,t_g}{F}\left(\frac{1}{t_g} + \frac{1}{t_F}\right)$$

6. 질량은 직접 잴 수 없다. 3.B.2에 3.B.1을 넣어 반지름을 떨어지는 속력으로 쓴다.

$$a = \left(\frac{9\eta\,v_1}{2g(\sigma - \rho)}\right)^{1/2}$$

7. 이 반지름을 3.B.4에 넣으면 1.A.1의 식이 된다(식 1). 전하가 $$a^3$$에 비례하고 $$a^2$$이 $$\eta$$에 비례하므로 $$\eta$$는 3/2제곱으로 들어간다. 점성 계수의 오차 1 %가 전하의 오차 1.5 %가 된다.

### C. 방울 하나의 전하

표 IV의 6번 방울로 계산한다. 조건은 $$d = 1.021$$ cm, 판 사이 1.6 cm, 전압 5,088.8 V에서 5,081.2 V, 22.82 °C, 75.62 cmHg, $$\eta = 1.825\times10^{-4}$$ poise다.

1. 떨어지는 시간 22개의 평균은 $$t_g = 11.880$$ s다. $$1/t_g = 0.08418$$ s⁻¹이다.
2. 올라가는 시간은 19.7초에서 500초까지 13가지로 나왔다. 각각의 $$1/t_g + 1/t_F$$를 구한다.

| $$t_F$$ (s) | $$1/t_g + 1/t_F$$ (s⁻¹) | $$n$$ | $$n$$으로 나눈 값 (s⁻¹) |
|---|---|---|---|
| 500.0 | 0.08618 | 16 | 0.005386 |
| 139.0, 137.6 | 0.09137, 0.09144 | 17 | 0.005375, 0.005379 |
| 80.9, 79.7, 77.8 | 0.09654, 0.09672, 0.09703 | 18 | 0.005363, 0.005373, 0.005390 |
| 42.3 | 0.10782 | 20 | 0.005391 |
| 34.8, 34.7 | 0.11288, 0.11302 | 21 | 0.005375, 0.005382 |
| 29.3 | 0.11832 | 22 | 0.005378 |
| 22.4, 22.2 | 0.12888, 0.12925 | 24 | 0.005370, 0.005385 |
| 19.7 | 0.13497 | 25 | 0.005399 |

3. 13개의 값은 0.00538 s⁻¹의 정수배에 모여 있다. 정수 $$n$$은 16에서 25 사이이고 19와 23은 이 방울에서 나오지 않았다. 원문의 평균은 0.005384 s⁻¹이다.
4. 정수배에서 벗어난 정도는 가장 큰 것이 0.08단위다. 잰 순서대로 보면 나눈 값이 0.005366에서 0.005392로 조금씩 커진다. 방울이 천천히 증발해 가벼워지기 때문이라고 원문은 설명한다.
5. $$n$$이 20 안팎으로 클 때는 전하가 바뀔 때의 차이를 같이 쓴다. 한 번에 붙는 전하는 1~9단위로 작아서 $$1/t_F$$의 차이를 나누는 정수가 분명하다(식 13).
6. 단위 하나에 해당하는 전하를 식 (1)로 계산한다. $$v_1 = 1.021/11.880 = 0.08594$$ cm/s, $$F = 5085/(299.79\times1.6) = 10.60$$ statvolt/cm, $$(v_1 + v_2)_0 = 1.021\times0.005384 = 0.005497$$ cm/s다.

$$e_1 = 4.99\times10^{-10}\ \mathrm{esu}$$

7. 원문의 값은 $$4.991\times10^{-10}$$ esu다. 이 방울의 반지름은 $$a = 2.76\times10^{-4}$$ cm(2.76 μm), 질량은 $$8.1\times10^{-11}$$ g이다. 전기력은 $$n = 16$$일 때 무게의 1.02배, $$n = 25$$일 때 1.60배였다.

<figure>
<div class="nv-player" data-nv="millikan-multiples" aria-label="Animation: thirteen dots, one for each ascent of drop number 6, are placed on an axis of charge from 76 to 128 in units of ten to the minus ten electrostatic units; dashed lines at 16 to 25 times 4.991 then appear and every dot sits on one of them, three at 18, two each at 17, 21 and 24, one each at 16, 20, 22 and 25, none at 19 and 23"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 6번 방울이 13번 올라갈 때의 전하. 점 하나가 올라간 시간 하나에서 식 (1)로 계산한 전하다. 파선은 \(e_1 = 4.991\times10^{-10}\) esu의 정수배이고 위의 숫자는 \(n\)이다.</figcaption>
</figure>

### D. Stokes 법칙의 보정

1. $$e_1$$이 기본 전하라면 어느 방울에서나 같아야 한다. 실제로는 1번 방울(반지름 5.86 μm, 75.80 cmHg)에서 $$4.877\times10^{-10}$$, 58번 방울(1.66 μm, 약 9 cmHg)에서 $$7.810\times10^{-10}$$ esu로 60 % 차이가 난다.
2. Stokes 법칙은 유체를 연속체로 본다. 방울의 반지름이 기체 분자의 평균 자유 거리 $$l$$에 가까워지면 분자 사이로 미끄러져 같은 힘에서 더 빨리 움직인다. Millikan은 $$l/a$$의 1차 보정항을 넣었다(식 2). $$A$$는 측정으로 정하는 상수다.

$$v_1 = \frac{2}{9}\,\frac{g a^2(\sigma - \rho)}{\eta}\left(1 + A\,\frac{l}{a}\right)$$

3. 보정 없이 구한 $$e_1$$과 실제 전하 $$e$$의 관계는 다음과 같다(식 3).

$$e\left(1 + A\,\frac{l}{a}\right)^{3/2} = e_1$$

4. 평균 자유 거리는 기압에 반비례하므로 $$A\,l/a = b/pa$$로 쓴다. 양변을 2/3제곱하면 직선의 식이다(식 14).

$$e_1^{2/3} = e^{2/3}\left(1 + \frac{b}{pa}\right)$$

5. 방울마다 $$e_1^{2/3}$$을 $$1/pa$$에 대해 그리면 절편이 $$e^{2/3}$$이고 기울기를 절편으로 나눈 값이 $$b$$다. $$1/pa = 0$$은 방울이 한없이 크거나 기체가 한없이 촘촘해서 Stokes 법칙이 정확한 극한이다.
6. 대기압에서 방울 크기만 바꾸면 $$1/pa$$의 범위가 좁고, 작은 방울은 느려서 대류와 Brown 운동의 영향을 크게 받는다. 3.A.6에서 기압을 낮춘 것은 큰 방울로 $$1/pa$$를 넓게 바꾸기 위해서다.
7. 표 XX의 58개 방울은 $$1/pa$$가 22.5에서 620.2까지 28배, 방울이 지닌 전하가 1단위에서 136단위까지 퍼져 있다. 이 58개 점에 최소 제곱 직선을 맞추면 다음과 같다.

$$e^{2/3} = 61.13\times10^{-8}, \qquad b = 6.25\times10^{-4}\ \mathrm{cm\cdot cmHg}$$

8. 원문이 그래프에서 읽은 값은 $$61.13\times10^{-8}$$, $$b = 6.254\times10^{-4}$$이다. 원문은 직선에서 0.5 %만큼 벗어난 방울이 하나뿐이라고 적었다.
9. 보정의 크기는 6번 방울에서 $$b/pa = 0.030$$, 전하로는 4.5 %다. $$4.991/1.030^{3/2} = 4.774$$로 이 방울 하나에서도 최종값과 같은 수가 나온다.

<figure>
<div class="nv-player" data-nv="millikan-stokes" aria-label="Animation: the 58 drops of Millikan's Table XX are plotted one by one as the two-thirds power of the apparent charge against one over pressure times radius, from 22.5 to 620.2; a least-squares line through the points shown so far is redrawn as points are added and its intercept at zero settles at 61.13 with a slope to intercept ratio of 6.25 times ten to the minus four"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 표 XX의 58개 방울. 가로축은 \(1/pa\), 세로축은 보정 없이 구한 전하의 2/3제곱이다. 점을 원문의 번호 순서로 더해 가며 그때까지의 점에 최소 제곱 직선을 맞춘다. 열린 원은 직선의 절편 \(e^{2/3}\)이다.</figcaption>
</figure>

### E. 최종값과 다른 상수

Millikan 1913 [[1]](#ref-1)의 10~13절이다.

1. Millikan은 보정이 1.3~5.6 %로 작은 처음 23개 방울(대기압)의 평균 $$e^{2/3} = 61.12\times10^{-8}$$을 최종값의 바탕으로 삼았다. $$b$$가 3 % 틀려도 결과는 0.1 %만 바뀌는 범위다. 58개 전체의 평균 61.138과는 3,400분의 1 차이다.
2. 표의 계산은 $$\eta = 1.825\times10^{-4}$$으로 했고 채택값은 $$1.824\times10^{-4}$$ poise다. 이를 반영하면 $$61.085\times10^{-8}$$이다.

$$e = (61.085\times10^{-8})^{3/2} = 4.774\times10^{-10}\ \mathrm{esu}$$

3. 불확도는 점성 계수, 판 사이 거리, 전압, 눈금 사이 거리가 각각 0.1 %씩이라고 보고 제곱해 더해 0.2 %로 적었다.

$$e = (4.774 \pm 0.009)\times10^{-10}\ \mathrm{esu} = 1.592\times10^{-19}\ \mathrm{C}$$

4. Faraday 상수는 전하 1몰이다. $$N\,e = 9650\times2.9990\times10^{10}$$ esu/mol에서 Avogadro 수가 나온다.

$$N = (6.062 \pm 0.012)\times10^{23}\ \mathrm{mol^{-1}}$$

5. $$k = R/N$$에서 Boltzmann 상수는 $$1.372\times10^{-16}$$ erg/K다.
6. 이 $$k$$와 Stefan-Boltzmann 상수의 측정값을 Planck의 복사 공식에 넣으면 $$h = 6.620\times10^{-27}$$ erg·s다. NOTE 46-05-03의 3.D.2를 $$h$$에 대해 푼 식이다. Planck는 반대로 복사 측정에서 $$k$$를 먼저 구하고 거기서 $$e = 4.69\times10^{-10}$$ esu를 얻었다(NOTE 46-05-03의 3.E.7).

| 양 | Millikan 1913 [[1]](#ref-1) | 지금 | 차이 |
|---|---|---|---|
| $$e$$ | $$4.774\times10^{-10}$$ esu | $$4.8032\times10^{-10}$$ | −0.61 % |
| $$N$$ | $$6.062\times10^{23}$$ mol⁻¹ | $$6.0221\times10^{23}$$ | +0.66 % |
| $$k$$ | $$1.372\times10^{-16}$$ erg/K | $$1.3806\times10^{-16}$$ | −0.63 % |
| $$h$$ | $$6.620\times10^{-27}$$ erg·s | $$6.6261\times10^{-27}$$ | −0.09 % |

### F. 그 뒤의 값

1. 이전 논문(Millikan 1911 [[2]](#ref-2))의 값은 $$4.891\times10^{-10}$$ esu로 지금의 값보다 1.8 % 컸다. 1913년 논문은 그 차이가 주로 광학계의 결함에서 왔다고 적었다. 초점 심도가 깊은 망원경으로는 눈금 사이의 실제 거리를 정확히 정할 수 없었다.
2. 1913년의 값은 0.61 % 작다. 방울 사이의 흩어짐은 0.5 % 안이고 처음 23개 평균의 확률 오차는 그보다 훨씬 작으므로, 모든 방울에 똑같이 들어가는 상수에서 온 차이다.
3. $$e \propto \eta^{3/2}$$이므로 $$\eta$$가 0.41 % 커서 $$1.8314\times10^{-4}$$ poise이면 지금의 값이 된다. Millikan의 $$1.824\times10^{-4}$$은 그때까지의 측정 다섯 개를 평균한 값이었고, 뒤에 공기의 점성 계수가 더 크게 측정되면서 차이가 설명되었다고 알려져 있다(Bearden [[3]](#ref-3)) <span class="ref-unverified">(뒤의 측정값과 경위는 원문 미확인)</span>.
4. Millikan은 이 측정과 광전 효과 연구로 1923년 Nobel 물리학상을 받았다(Nobel 1923 [[7]](#ref-7)). 광전 효과에서 구한 $$h$$는 NOTE 46-05-03의 3.F.2에 있다.
5. 2019년 5월 20일부터 SI는 기본 전하의 값을 고정한다. 암페어가 이 값으로 정의된다.

$$e = 1.602\,176\,634\times10^{-19}\ \mathrm{C} = 4.803\,204\,7\times10^{-10}\ \mathrm{esu}$$

## 4. 시험 및 검사

### A. 수치 대조

| 양 | 이 노트의 계산 | 기준값 |
|---|---|---|
| 6번 방울의 $$e_1$$ | $$4.994\times10^{-10}$$ esu | $$4.991\times10^{-10}$$ (Millikan 1913 [[1]](#ref-1), 표 IV) |
| 6번 방울의 $$(1/t_g + 1/t_F)_0$$ | 0.005381 s⁻¹ (최소 제곱) | 0.005384 (표 IV, 평균) |
| 6번 방울의 $$e$$ | $$4.774\times10^{-10}$$ esu | $$4.774\times10^{-10}$$ (최종값) |
| 58개 방울 직선의 절편 | $$61.13\times10^{-8}$$ | $$61.13\times10^{-8}$$ (10절) |
| 58개 방울 직선의 $$b$$ | $$6.251\times10^{-4}$$ | $$6.254\times10^{-4}$$ (10절) |
| 표 XX 마지막 열의 평균, 58개 | 61.139 | 61.138 (표 XX) |
| 표 XX 마지막 열의 평균, 처음 23개 | 61.120 | 61.120 (표 XX) |
| $$(61.085\times10^{-8})^{3/2}$$ | $$4.7742\times10^{-10}$$ | $$4.774\times10^{-10}$$ (10절) |

1. 첫 줄의 계산은 $$g = 980.3$$ cm/s², $$\rho = 0.00119$$ g/cm³을 썼다. 이 두 값은 1913년 논문에 적혀 있지 않아 이 노트에서 넣은 값이다. $$v_1$$을 원문의 0.08584 cm/s로 바꾸면 $$4.991\times10^{-10}$$이 된다. 원문의 $$v_1$$은 $$1.021/11.880 = 0.08594$$보다 0.12 % 작고, 시계 보정이 들어간 값으로 보인다.
2. 직선의 절편과 $$b$$는 표 XX에서 옮겨 적은 $$1/pa$$와 $$e_1^{2/3}$$ 58쌍에 최소 제곱법을 쓴 결과다. Millikan은 그래프에서 읽었는데도 두 값이 같다. 옮겨 적은 값이 맞다는 확인도 된다.
3. 그림 2와 그림 3의 JavaScript는 같은 값을 계산한다.

### B. 원문 표에서 맞지 않는 곳

1. 표 XX의 28번 방울은 $$a = 4.69\times10^{-5}$$ cm, $$p = 75.83$$ cmHg로 적혀 있다. 이 두 값으로는 $$1/pa = 281$$인데 같은 줄의 $$1/pa$$는 130.3이다. 떨어지는 시간 84.27초에서 Stokes 법칙으로 구한 반지름은 $$1.05\times10^{-4}$$ cm이고, 130.3과 맞는 값은 $$1.01\times10^{-4}$$ cm다. 인쇄된 4.69가 틀린 것으로 보인다. 본문 9절도 가장 작은 방울을 $$4.69\times10^{-5}$$ cm로 적고 있다.
2. 이 노트의 그림 3은 $$1/pa$$ 열을 그대로 썼으므로 영향이 없다.
3. 원문 10절은 $$p$$의 단위를 mmHg로 적었지만 표 XX의 값과 맞는 것은 cmHg다.

### C. 실험과 해석의 한계

1. 이 실험이 직접 보이는 것은 방울이 주고받는 전하가 한 값의 정수배라는 사실이다. 그 값의 절대 크기는 점성 계수, 기름의 밀도, 전압, 거리의 측정에 달려 있다. 1913년 값의 0.61 % 차이는 앞의 사실이 아니라 뒤의 상수에서 왔다.
2. 원문은 58개 방울이 "골라낸 것이 아니라 60일 동안 실험한 모든 방울"이라고 적었다(10절). Millikan의 실험 노트에는 발표하지 않은 방울이 더 있다는 것이 뒤에 알려졌고, 제외가 결과에 준 영향을 두고 논의가 있다(Holton [[5]](#ref-5), Franklin [[4]](#ref-4)) <span class="ref-unverified">(노트의 방울 수와 재계산 결과는 원문 미확인)</span>.
3. 보정식은 $$l/a$$의 1차항까지다. 원문은 $$l/a = 0.4$$까지 직선에서 벗어남이 없다고 했고, 그 너머의 방울 하나가 벗어나기 시작한다고 적었다.

## 5. 종료

### A. 결과 정리

1. 방울 하나가 떨어지는 시간과 올라가는 시간에서 전하가 $$1/t_g + 1/t_F$$에 비례해 나온다. 6번 방울의 전하 13개는 모두 한 값의 16~25배다.
2. 그 한 값은 방울의 크기와 기압에 따라 달라 보인다. Stokes 법칙의 보정이 0인 쪽으로 58개 방울을 외삽하면 한 점 $$e^{2/3} = 61.13\times10^{-8}$$에 모인다.
3. Millikan의 값 $$4.774\times10^{-10}$$ esu($$1.592\times10^{-19}$$ C)는 지금의 정의값보다 0.61 % 작고, 점성 계수가 0.41 % 크면 일치한다.
4. 같은 측정이 Avogadro 수, Boltzmann 상수, Planck 상수의 값도 정했다. 흑체 복사에서 $$e$$를 구한 Planck의 계산(NOTE 46-05-03)과 방향이 반대다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Millikan 1913 | Millikan, R. A. (1913). On the Elementary Electrical Charge and the Avogadro Constant. *Phys. Rev.* 2, 109–143. doi:10.1103/PhysRev.2.109. Caltech 도서관의 스캔본(authors.library.caltech.edu/6438)으로 전문을 읽었다. 식 (1)~(14), 표 I, IV, XX, XXI, 10절과 13절의 수치 |
| <span id="ref-2">[2]</span> | Millikan 1911 | Millikan, R. A. (1911). The Isolation of an Ion, a Precision Measurement of its Charge, and the Correction of Stokes's Law. *Phys. Rev.* (Series I) 32, 349–397. doi:10.1103/PhysRevSeriesI.32.349. 이전 값 $$4.891\times10^{-10}$$ esu는 Millikan 1913의 10절에서 인용한 것을 썼다 <span class="ref-unverified">(원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Bearden | Bearden, J. A. (1939). A Precision Determination of the Viscosity of Air. *Phys. Rev.* 56, 1023–1040. doi:10.1103/PhysRev.56.1023 <span class="ref-unverified">(3.F.3의 내용은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Franklin | Franklin, A. D. (1981). Millikan's Published and Unpublished Data on Oil Drops. *Hist. Stud. Phys. Sci.* 11, 185–201. doi:10.2307/27757478 <span class="ref-unverified">(4.C.2의 내용은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Holton | Holton, G. (1978). Subelectrons, Presuppositions, and the Millikan-Ehrenhaft Dispute. *Hist. Stud. Phys. Sci.* 9, 161–224. doi:10.2307/27757378 <span class="ref-unverified">(4.C.2의 내용은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | CODATA 2022 | Mohr, P. J., Newell, D. B., Taylor, B. N. & Tiesinga, E. (2025). CODATA recommended values of the fundamental physical constants: 2022. *Rev. Mod. Phys.* 97, 025002. doi:10.1103/RevModPhys.97.025002. $$e$$, $$N_A$$, $$k_B$$, $$h$$의 값은 NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |
| <span id="ref-7">[7]</span> | Nobel 1923 | Nobel Prize in Physics 1923 (nobelprize.org/prizes/physics/1923/summary). 수상 사유 "for his work on the elementary charge of electricity and on the photoelectric effect" |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). 같은 시기에 원자의 구조를 정한 실험 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). Planck가 흑체 복사에서 구한 $$k$$와 $$e$$, 3.E의 $$h$$ 계산에 쓰는 식 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-millikan.js' | relative_url }}"></script>
