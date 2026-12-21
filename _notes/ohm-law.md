---
note: "41-05-01"
subject: Physics
order: 61
date: 2026-12-10
title: "Ohm 법칙"
tags: [Physics, Electromagnetism, Circuits, Ohm's Law, Resistivity, Drude Model, Joule Heating, JavaScript, Simulation, Lean]
description: "도체에 건 전압과 흐르는 전류의 비가 전압과 무관하게 일정하다는 것이 Ohm 법칙이다. 균일한 도선에서는 R = ρL/A이고, 한 점에서는 J = σE다. 전자가 충돌 사이에 전기장으로 가속된다고 보는 Drude 모형에서 σ = ne²τ/m이 나온다. 지름 1 mm, 길이 1 m인 구리선의 저항은 21.4 mΩ이고, 1 A가 흐를 때 전자의 유동 속력은 0.094 mm/s다. 내부 저항 r인 전원이 부하에 주는 전력은 R = r에서 ε²/4r로 가장 크다."
prerequisites: [derivative-definition]
related: [resistors-in-series-and-parallel, kirchhoff-laws, fermi-dirac-distribution, nabla-operator, biot-savart-current-element]
---

NOTE 41-05-01 · Ohm 법칙
{: .amm-id}

도선에 거는 전압을 2배로 올리면 전류도 2배가 될까? 온도가 일정한 금속 도선에서는 그렇고, 다이오드에서는 그렇지 않다. Ohm 법칙은 이 "그렇다"에 붙은 이름이다. 이 노트는 그 비례가 무엇을 뜻하는지에서 출발해, 도선의 저항이 왜 길이에 비례하고 단면적에 반비례하는지, 그리고 그 비례가 금속 속 전자의 운동에서 어떻게 나오는지를 차례로 다룬다.

## 1. 일반 사항

### A. 목적

1. 전류, 전압, 저항을 정의하고 Ohm 법칙을 적는다. $$V$$는 도체 양 끝의 전위차, $$I$$는 흐르는 전류, $$R$$은 저항이다.

$$V = IR, \qquad R\text{은 } V\text{와 무관한 상수}$$

2. 균일한 도선의 저항을 재료의 비저항 $$\rho$$와 모양으로 나타내고, 한 점에서 성립하는 꼴 $$\mathbf{J} = \sigma\mathbf{E}$$와 연결한다.

$$R = \rho\,\frac{L}{A}$$

3. 금속 속 전자의 운동에서 전도도 $$\sigma = ne^2\tau/m$$을 유도한다(Drude 모형).
4. 저항에서 소모되는 전력 $$P = IV = I^2R$$을 유도하고, 내부 저항이 있는 전원이 부하에 줄 수 있는 최대 전력을 구한다.

### B. 적용 범위

1. 시간에 따라 변하지 않는 정상 전류(직류)만 다룬다. 교류와 임피던스는 다루지 않는다.
2. 도체는 균일하고 등방적이며 온도가 일정하다고 본다. 온도 의존성은 3.B의 일차 근사만 쓴다.
3. Drude 모형은 전자를 고전 입자로 본다. 유동 속력과 전도도의 꼴은 이 모형으로 충분하지만, 전자의 열운동 속력과 평균 자유 거리는 Fermi-Dirac 통계로 고쳐야 한다(NOTE 45-20-01).
4. 저항이 여럿 연결된 회로는 NOTE 41-05-02와 NOTE 41-05-03에서 다룬다.

### C. 결과 요약

1. 저항 $$R \equiv V/I$$는 어떤 소자에도 정의할 수 있다. Ohm 법칙은 이 비가 전압에 따라 변하지 않는다는 진술이다. 저항기는 따르고 다이오드는 따르지 않는다(그림 1).
2. 길이 $$L$$, 단면적 $$A$$인 균일한 도선에서 $$R = \rho L/A$$다. 지름 1 mm, 길이 1 m인 구리선은 20 °C에서 21.4 mΩ이다. 길이를 2배로 하면 2배, 지름을 2배로 하면 1/4배가 된다(그림 2).
3. Drude 모형에서 $$\sigma = ne^2\tau/m$$이다. 구리의 비저항에서 거꾸로 구한 충돌 사이 평균 시간은 $$\tau = 2.49\times10^{-14}$$ s다.
4. 위 구리선에 1 A가 흐를 때 전자의 유동 속력은 $$9.36\times10^{-5}$$ m/s다. 1 m를 가는 데 2.97시간이 걸린다. 유동은 훨씬 빠른 무작위 운동 위에 얹힌 작은 치우침이다(그림 3).
5. 저항에서 소모되는 전력은 $$P = IV = I^2R = V^2/R$$이다.
6. 기전력 $$\varepsilon$$, 내부 저항 $$r$$인 전원이 부하 $$R$$에 주는 전력은 $$R = r$$에서 최대 $$\varepsilon^2/4r$$이고, 이때 전원이 내는 전력의 절반만 부하에 간다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. 전하와 전위. 전위차 $$V$$인 두 점 사이를 전하 $$q$$가 옮겨 가면 전기 퍼텐셜 에너지가 $$qV$$만큼 변한다.
2. 균일한 전기장 $$E$$ 안에서 거리 $$L$$만큼 떨어진 두 점의 전위차는 $$V = EL$$이다.
3. 미분(NOTE 11-15-01). 전류의 정의와 3.E의 최댓값 계산에 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~4. 그림 3의 전자 운동은 페이지를 열 때 계산한다 |
| Node.js 22 | 4절의 표. 그림과 같은 함수를 불러 값을 계산했다 |
| Lean 4 (Mathlib) | 3절의 식 (3), (4), (5)의 대수 관계를 형식 증명으로 확인했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-circuit.js`]({{ '/assets/js/notesviz-circuit.js' | relative_url }}) | `ohm-vi`, `ohm-wire`, `ohm-drift`, `ohm-power` 장면과 계산 함수 |
| [`CircuitNotes.lean`]({{ '/assets/lean/CircuitNotes.lean' | relative_url }}) | `drude_conductivity`, `power_forms`, `max_power_bound`, `max_power_at_match` |

## 3. 절차

### A. 전류, 전압, 저항

Ohm 법칙을 말하려면 전류, 전압, 저항이 먼저 정해져 있어야 한다. 전류는 단면을 단위 시간에 지나는 전하량이고, 단위는 암페어(A = C/s)다.

$$I = \frac{dQ}{dt}$$

전류의 방향은 양전하가 움직이는 방향으로 정한다. 그런데 금속에서 실제로 움직이는 것은 음전하인 전자이므로, 전자의 운동 방향은 전류와 반대다.

저항은 소자의 두 단자 사이 전위차 $$V$$와 그때 흐르는 전류 $$I$$의 비다. 단위는 옴(Ω = V/A)이다.

$$R \equiv \frac{V}{I}$$

이 식은 정의이므로 어떤 소자에도 쓸 수 있다. 그렇다면 Ohm 법칙은 이 식에 무엇을 더 말하는가? 금속 도선에서는 넓은 범위의 전압에서 $$R$$이 전압과 무관하다는 실험 사실이다. Ohm[[2]](#ref-2)이 1827년에 발표했다. 정의는 비를 $$R$$이라 부르자는 약속일 뿐이고, 그 비가 변하지 않는다는 것이 법칙의 내용이다.

그래프로 보면 차이가 분명하다. $$V$$-$$I$$ 그래프가 원점을 지나는 직선인 소자를 옴성(ohmic) 소자라 하는데, 이 직선의 기울기 $$I/V$$가 $$1/R$$이다. 전압의 방향을 바꾸면 전류도 같은 크기로 방향만 바뀐다.

직선이 아닌 소자도 많다. 다이오드가 그 예이고, 다이오드에 흐르는 전류는 Shockley 식[[4]](#ref-4)으로 근사된다. 여기서 $$V_T = k_BT/e$$는 300 K에서 25.85 mV다.

$$I = I_s\left(e^{V/V_T} - 1\right)$$

$$I_s = 1$$ pA로 두고 $$V/I$$를 계산하면 0.5 V에서 1.99 kΩ, 0.6 V에서 50.0 Ω, 0.65 V에서 7.8 Ω이고, 역방향 −0.2 V에서는 $$2.0\times10^{11}$$ Ω이다. 전압마다 값이 달라서 다이오드에는 하나의 값으로 된 저항이 없다. $$V/I$$는 정의할 수 있지만 Ohm 법칙은 성립하지 않는 경우다.

<figure>
<div class="nv-player" data-nv="ohm-vi" aria-label="Animation: two graphs of current against voltage; on the left three straight lines through the origin for resistors of 2, 4 and 8 ohms, with a marker moving along the 4 ohm line from minus 6 volts to plus 6 volts while the ratio of voltage to current stays 4.00 ohms; on the right the exponential curve of a diode, where the ratio falls from more than a million ohms below 0.3 volts to about 8 ohms at 0.65 volts"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 저항기와 다이오드의 전류-전압 관계. 왼쪽의 세 직선은 2 Ω, 4 Ω, 8 Ω 저항기다. 4 Ω 직선 위의 점은 어디에서나 \(V/I = 4\) Ω이다. 오른쪽은 \(I_s = 1\) pA, 300 K의 Shockley 식이다. 전압이 0.5 V에서 0.65 V로 가는 동안 \(V/I\)가 약 250분의 1로 줄어든다.</figcaption>
</figure>

### B. 비저항과 도선의 저항

같은 구리로 만든 도선이라도 길거나 가늘면 저항이 크다. 저항은 재료와 모양이 함께 정하기 때문이다. 재료의 몫만 떼어 내려면 도선 전체가 아니라 한 점에서의 관계를 봐야 한다. 전류 밀도 $$\mathbf{J}$$는 단위 단면적을 지나는 전류이고, 옴성 재료에서는 전기장에 비례한다.

$$\displaystyle \mathbf{J} = \sigma\mathbf{E}, \qquad \rho = \frac{1}{\sigma} \tag{1}$$

$$\sigma$$는 전도도, $$\rho$$는 비저항이다. 비저항의 단위는 Ω·m다.

이제 모양을 넣는다. 길이 $$L$$, 단면적 $$A$$인 균일한 도선에 전위차 $$V$$를 걸면 도선 안의 전기장은 $$E = V/L$$로 균일하고 전류 밀도는 $$J = I/A$$다. 이 둘을 식 (1)에 넣는다.

$$\frac{I}{A} = \sigma\,\frac{V}{L} \quad\Longrightarrow\quad V = I\,\frac{\rho L}{A}$$

$$V = IR$$과 비교하면 도선의 저항이 나온다. 재료의 몫 $$\rho$$와 모양의 몫 $$L/A$$가 곱으로 갈라지고, 저항은 길이에 비례하고 단면적에 반비례한다.

$$R = \rho\,\frac{L}{A}$$

구리로 값을 구해 본다. 구리의 비저항은 20 °C에서 $$1.68\times10^{-8}$$ Ω·m다[[1]](#ref-1). 지름 1 mm인 도선의 단면적은 0.785 mm²이므로 길이 1 m의 저항은 21.4 mΩ이다.

비저항은 온도에 따라서도 변한다. 금속의 비저항은 온도가 오르면 커지고, 좁은 온도 범위에서는 일차식으로 근사한다[[1]](#ref-1).

$$\rho \approx \rho_0\left[1 + \alpha\,(T - T_0)\right]$$

구리는 $$\alpha = 0.0039$$ /°C이므로 100 °C에서 $$\rho = 2.20\times10^{-8}$$ Ω·m로 20 °C 값의 1.31배다.

백열전구의 필라멘트가 이 효과를 잘 보여 준다. 전류가 커지면 필라멘트의 온도가 올라 저항이 커진다. 그래서 재료는 옴성 금속인데도 소자의 $$V$$-$$I$$ 그래프는 직선에서 벗어난다. Ohm 법칙은 온도가 일정하다는 조건 아래의 진술이다.

<figure>
<div class="nv-player" data-nv="ohm-wire" aria-label="Animation: a copper wire drawn as a cylinder, 1 metre long and 1 millimetre in diameter, with a bar showing its resistance of 21.4 milliohms; the wire is stretched to 2 metres and the bar grows to 42.8 milliohms; the diameter is then doubled to 2 millimetres and the bar shrinks to 10.7 milliohms"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 20 °C 구리선의 저항. 길이를 1 m에서 2 m로 늘리면 21.4 mΩ에서 42.8 mΩ으로 2배가 되고, 지름을 1 mm에서 2 mm로 키우면 단면적이 4배가 되어 10.7 mΩ으로 줄어든다. 도선의 지름은 길이보다 훨씬 크게 과장해 그렸다.</figcaption>
</figure>

### C. Drude 모형

식 (1)은 실험에서 얻은 관계다. 그런데 전기장 속의 전자는 힘을 계속 받는다. 그렇다면 속도가 끝없이 늘어야 할 텐데, 왜 전류는 전기장에 비례하는 일정한 값에 머무는가?

Drude[[3]](#ref-3)가 1900년에 내놓은 답은 충돌이다. 그는 금속 속 전도 전자를 기체처럼 다뤘다. 전자는 충돌과 충돌 사이에는 자유롭게 움직이고, 짧은 시간 $$dt$$ 동안 충돌할 확률은 $$dt/\tau$$다. 충돌한 전자는 무작위 방향으로 다시 출발하므로 충돌 직후의 평균 속도는 0이다. 전기장에서 얻은 속도를 충돌할 때마다 잃는 셈이다.

전기장이 없을 때부터 보자. 전자 하나하나는 빠르게 움직이지만 방향이 고르게 흩어져 있어서, 평균 속도는 0이고 알짜 전류도 없다. 여기에 전기장 $$\mathbf{E}$$를 걸면 전자(전하 $$-e$$, 질량 $$m$$)는 충돌 사이에 $$-e\mathbf{E}/m$$으로 가속되고, 그만큼 평균 속도 $$\mathbf{v}_d$$가 생긴다. 가속은 이 평균 속도를 키우고 충돌은 줄인다. 두 효과를 한 식에 적으면 다음과 같다.

$$m\,\frac{d\mathbf{v}_d}{dt} = -e\mathbf{E} - \frac{m\mathbf{v}_d}{\tau}$$

시간이 조금 지나면 우변의 두 항이 비겨서 평균 속도가 더 변하지 않는다. 이 정상 상태의 평균 속도를 유동 속도(drift velocity)라 한다. 좌변을 0으로 두면 바로 구해진다.

$$\displaystyle \mathbf{v}_d = -\frac{e\tau}{m}\,\mathbf{E} \tag{2}$$

처음 질문의 답이 이 식에 있다. 전자는 끝없이 빨라지지 않고, 전기장에 비례하는 일정한 속도로 전기장 반대쪽으로 밀려 간다. 이제 속도를 전류로 바꾸기만 하면 된다. 전자 밀도가 $$n$$이면 전류 밀도는 $$\mathbf{J} = -ne\mathbf{v}_d$$이므로, 식 (2)를 넣으면 식 (1)의 꼴이 그대로 나오고 전도도가 정해진다.

$$\displaystyle \mathbf{J} = \frac{ne^2\tau}{m}\,\mathbf{E}, \qquad \sigma = \frac{ne^2\tau}{m} \tag{3}$$

실험 사실로 받아들였던 $$\mathbf{J} = \sigma\mathbf{E}$$가 모형에서 나왔다. 다만 조건이 하나 붙는다. $$\tau$$가 전기장과 무관해야 $$\sigma$$가 상수이고 Ohm 법칙이 성립한다. 이 조건은 유동 속력이 무작위 운동의 속력보다 훨씬 작을 때 만족된다. 충돌 빈도를 정하는 것이 무작위 운동이기 때문이다.

실제 금속에서 이 조건이 얼마나 잘 맞는지 구리로 확인한다. 구리는 원자당 전도 전자 1개로 $$n = 8.49\times10^{28}$$ m⁻³이다(NOTE 45-20-01). 식 (3)을 뒤집어 비저항에서 $$\tau$$를 구한다.

$$\tau = \frac{m}{ne^2\rho} = 2.49\times10^{-14}\ \text{s}$$

지름 1 mm 구리선에 1 A가 흐르면 $$J = 1.27\times10^6$$ A/m², $$E = \rho J = 0.0214$$ V/m이고, 유동 속력은 다음과 같다.

$$v_d = \frac{I}{neA} = 9.36\times10^{-5}\ \text{m/s}$$

1초에 0.1 mm도 가지 못하는 빠르기다. 전자의 무작위 운동은 이보다 훨씬 빠르다. Drude가 쓴 고전 열운동 속력 $$\sqrt{3k_BT/m}$$은 20 °C에서 $$1.15\times10^5$$ m/s이고, 양자 통계로 구한 구리의 Fermi 속력은 $$1.57\times10^6$$ m/s다(NOTE 45-20-01). 유동 속력은 그 $$10^{-9}$$~$$10^{-10}$$배이므로, 위의 조건은 넉넉히 만족된다.

전자가 이렇게 느리다면 스위치를 켜자마자 전구가 켜지는 것은 어떻게 된 일인가? 전자가 빨리 달려서가 아니다. 도선 전체에 전기장이 빛의 속력에 가까운 빠르기로 퍼지고, 도선 곳곳의 전자가 거의 동시에 유동을 시작한다[[1]](#ref-1).

<figure>
<div class="nv-player" data-nv="ohm-drift" aria-label="Animation: electrons moving at random among fixed ions in a strip of metal, one of them drawn in a different colour with a trail; for the first 6 seconds there is no field and the mean displacement plotted below stays near zero; then a field pointing to the right is switched on, the electrons keep moving at random but the cloud slides to the left, and the mean displacement falls along the straight line predicted from the acceleration and the collision time"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. Drude 모형의 전자 400개를 계산하고 그중 36개를 그렸다. 흐린 원은 격자 이온이다. 6초까지는 전기장이 없어 평균 변위가 0 근처에 머문다. 전기장(오른쪽 방향)을 켜면 전자의 움직임은 여전히 무작위로 보이지만 평균 변위는 파선 \(-a\tau t\)를 따라 왼쪽으로 간다. 이 그림에서 유동 속력은 무작위 운동 속력의 10분의 1이다. 실제 금속에서는 3.C에서 구한 비율이어서 유동이 눈에 보이지 않는다.</figcaption>
</figure>

### D. 전력

저항에 전류가 흐르면 열이 난다. 그 양을 정하려면 전하가 소자를 지나면서 잃는 에너지를 세면 된다. 전하 $$dQ$$가 전위차 $$V$$인 소자를 지나면 전기 퍼텐셜 에너지가 $$V\,dQ$$만큼 줄어든다. 단위 시간에 소자에 전달되는 이 에너지가 전력이다.

$$P = \frac{V\,dQ}{dt} = IV$$

이 식은 모든 소자에 성립하고, 단위는 와트(W = V·A)다. 저항에서는 $$V = IR$$을 넣어 세 가지 꼴로 쓸 수 있다.

$$\displaystyle P = IV = I^2R = \frac{V^2}{R} \tag{4}$$

저항에서 이 에너지는 열이 된다(Joule 열). Drude 모형의 말로 하면, 전자가 충돌 사이에 전기장에서 얻은 운동 에너지를 충돌 때 격자에 넘겨주는 과정이다.

식 (4)의 세 꼴은 값이 같지만 쓰임이 다르다. 같은 전류가 흐르는 저항끼리는 $$I^2R$$로, 같은 전압이 걸린 저항끼리는 $$V^2/R$$로 비교한다. 앞의 경우는 저항이 큰 쪽이, 뒤의 경우는 저항이 작은 쪽이 더 많은 전력을 쓴다. "저항이 클수록 열이 많이 난다"는 말은 그래서 전류가 같을 때만 맞다.

3.B의 구리선에 1 A가 흐르면 21.4 mW가 열로 나온다. 한 점에서 보면 단위 부피당 전력은 $$\mathbf{J}\cdot\mathbf{E} = \sigma E^2$$이다.

### E. 내부 저항과 최대 전력

건전지에 부하를 연결해 전류를 많이 끌어 쓸수록 단자 전압은 내려간다. 실제 전원이 이상적인 전원과 다른 점이다. 이 성질은 기전력 $$\varepsilon$$인 이상적인 전원과 내부 저항 $$r$$이 직렬로 이어진 것으로 보면 설명된다. 전류 $$I$$가 흐를 때의 단자 전압은 다음과 같다.

$$V = \varepsilon - Ir$$

이 전원에 부하 저항 $$R$$을 연결하면 $$V = IR$$이므로 전류와 단자 전압이 정해진다.

$$I = \frac{\varepsilon}{R + r}, \qquad V = \varepsilon\,\frac{R}{R + r}$$

그러면 부하가 받는 전력은 $$R$$의 함수가 된다.

$$P(R) = I^2R = \frac{\varepsilon^2R}{(R + r)^2}$$

이 전력은 양쪽 끝에서 모두 0이다. $$R \to 0$$이면 전압이 0이고 $$R \to \infty$$이면 전류가 0이기 때문이다. 그 사이 어딘가에 최댓값이 있을 텐데, 어디인가? 부등식 $$(R + r)^2 - 4Rr = (R - r)^2 \ge 0$$에서 바로 나온다. 분모 $$(R + r)^2$$을 그보다 작거나 같은 $$4Rr$$로 바꾸면

$$\displaystyle P(R) = \frac{\varepsilon^2R}{(R + r)^2} \le \frac{\varepsilon^2R}{4Rr} = \frac{\varepsilon^2}{4r} \tag{5}$$

이고, 등호는 $$R = r$$일 때 성립한다. 부하 저항이 내부 저항과 같을 때 부하가 가장 큰 전력을 받는다. 미분으로도 같은 결과를 얻는다. $$dP/dR = \varepsilon^2(r - R)/(R + r)^3$$이므로 $$R = r$$에서 0이고 부호가 양에서 음으로 바뀐다.

그렇다고 $$R = r$$이 가장 좋은 조건이라는 뜻은 아니다. 전원이 내는 전력 $$\varepsilon I$$ 가운데 부하에 가는 비율은 $$R/(R + r)$$이고, $$R = r$$에서 50 %다. 나머지 절반은 전원 안에서 열이 된다. 전력이 최대인 조건과 효율이 높은 조건은 다르며, 효율을 높이려면 $$R \gg r$$로 둔다.

$$\varepsilon = 1.5$$ V, $$r = 0.5$$ Ω이면 최대 전력은 $$R = 0.5$$ Ω에서 1.125 W다(그림 4, 4.C).

<figure>
<div class="nv-player" data-nv="ohm-power" aria-label="Animation: two graphs against load resistance from 0 to 4 ohms for a 1.5 volt source with 0.5 ohm internal resistance; above, the terminal voltage rises from zero toward the dashed line at 1.5 volts; below, the power in the load rises to a peak of 1.125 watts where the load equals the internal resistance and then falls, while the dashed curve for the power lost inside the source falls steadily; a marker sweeps across and the readout lists current, voltage, power and the share reaching the load"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 기전력 1.5 V, 내부 저항 0.5 Ω인 전원에 부하 \(R\)을 연결했을 때의 단자 전압(위)과 전력(아래). 부하가 받는 전력은 \(R = r\)에서 1.125 W로 가장 크고, 그때 내부 저항에서도 같은 전력이 열로 나온다. \(R\)이 커지면 단자 전압은 기전력에 가까워지고 부하에 가는 비율이 올라가지만 전력 자체는 줄어든다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 구리선의 값

지름 1 mm 구리선에 대해 3.B와 3.C의 식을 계산했다. 상수는 CODATA 2022 [[5]](#ref-5)의 값이다.

| 양 | 식 | 값 |
|---|---|---|
| 단면적 | $$\pi d^2/4$$ | 0.785 mm² |
| 길이 1 m의 저항 | $$\rho L/A$$ | 21.4 mΩ |
| 전도도 | $$1/\rho$$ | $$5.95\times10^7$$ S/m |
| 전자 밀도 | 원자당 1개 | $$8.49\times10^{28}$$ m⁻³ |
| 충돌 사이 평균 시간 | $$m/ne^2\rho$$ | $$2.49\times10^{-14}$$ s |
| 1 A일 때 유동 속력 | $$I/neA$$ | $$9.36\times10^{-5}$$ m/s |
| 10 A일 때 유동 속력 | $$I/neA$$ | $$9.36\times10^{-4}$$ m/s |
| 1 A일 때 전기장 | $$\rho I/A$$ | 0.0214 V/m |
| 1 A일 때 길이 1 m의 발열 | $$I^2R$$ | 21.4 mW |

1. 전도도 $$5.95\times10^7$$ S/m는 OpenStax 표[[1]](#ref-1)의 구리 값과 같다.
2. 유동 속력으로 1 m를 가는 데 1 A에서 2.97시간이 걸린다.
3. 충돌 사이에 가는 거리는 속력에 따라 다르다. 고전 열운동 속력으로는 2.9 nm, Fermi 속력으로는 39 nm다. Drude 모형의 값이 실제보다 짧게 나오는 까닭이다(NOTE 45-20-01).

### B. 유동 속력의 모의실험

그림 3의 계산이다. 전자는 충돌 직후 속력 1.2로 무작위 방향으로 출발하고, 한 단계마다 확률 1/12로 충돌하며($$\tau = 12$$ 단계), 전기장을 켠 뒤에는 단계마다 $$a = 0.01$$씩 가속된다. 길이의 단위는 화면 픽셀이고 화면 한 장은 4단계다. 예측값은 $$a\tau = 0.12$$ /단계, 화면 한 장에 0.48이다.

| 전자 수 | 전기장을 켜기 전 평균 변위 | 켠 뒤 평균 속도 (화면당) | 예측 $$-a\tau$$ (화면당) |
|---|---|---|---|
| 400 (그림 3) | −3.3 | −0.469 | −0.480 |
| 20 000 | 0.2 | −0.480 | −0.480 |

1. 전기장이 없는 120장 동안 400개 전자의 평균 변위는 ±4.0 안에 머문다. 같은 시간에 전자 하나가 움직인 경로의 길이는 576이다.
2. 전기장을 켠 뒤 200장 동안의 평균 속도는 예측과 400개에서 2.3 %, 20 000개에서 0.1 % 안으로 맞는다. 400개에서의 차이는 표본 수가 적어서 생기는 요동이다.

### C. 부하 전력

$$\varepsilon = 1.5$$ V, $$r = 0.5$$ Ω에서 3.E의 식을 계산했다.

| $$R$$ (Ω) | $$I$$ (A) | 단자 전압 (V) | 부하 전력 (W) | 내부 손실 (W) | 부하에 가는 비율 |
|---|---|---|---|---|---|
| 0.1 | 2.500 | 0.250 | 0.625 | 3.125 | 17 % |
| 0.25 | 2.000 | 0.500 | 1.000 | 2.000 | 33 % |
| 0.5 | 1.500 | 0.750 | 1.125 | 1.125 | 50 % |
| 1 | 1.000 | 1.000 | 1.000 | 0.500 | 67 % |
| 2 | 0.600 | 1.200 | 0.720 | 0.180 | 80 % |
| 4 | 0.333 | 1.333 | 0.444 | 0.056 | 89 % |

1. 부하 전력은 $$R = r = 0.5$$ Ω에서 가장 크고, 값은 $$\varepsilon^2/4r = 1.125$$ W다.
2. $$R = 0.25$$ Ω과 $$R = 1$$ Ω의 부하 전력이 1.000 W로 같다. $$P(R) = P(r^2/R)$$이기 때문이다.
3. 모든 행에서 부하 전력과 내부 손실의 합은 $$\varepsilon I$$와 같다.

### D. 형식 검증

다음 관계를 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C의 파일에 있다.

| 정리 | 내용 |
|---|---|
| `drude_conductivity` | $$mv/\tau = eE$$이면 $$nev = (ne^2\tau/m)E$$ (식 (2), (3)) |
| `power_forms` | $$V = IR$$, $$R \ne 0$$이면 $$IV = I^2R = V^2/R$$ (식 (4)) |
| `max_power_bound` | $$R, r > 0$$이면 $$\varepsilon^2R/(R + r)^2 \le \varepsilon^2/4r$$ (식 (5)) |
| `max_power_at_match` | $$R = r$$에서 등호 (식 (5)) |

### E. 주요 오개념

1. "$$V = IR$$이 Ohm 법칙이다." 이 식은 저항의 정의로도 읽힌다. 법칙의 내용은 $$R$$이 전압과 무관하다는 것이다(3.A). 다이오드에도 $$V/I$$는 있지만 Ohm 법칙은 성립하지 않는다.
2. "전자는 도선 속을 빛처럼 빠르게 흐른다." 유동 속력은 1 A에서 0.1 mm/s 정도다. 빠르게 전달되는 것은 전기장이다(3.C).
3. "저항이 클수록 열이 많이 난다." 전류가 같을 때만 맞다. 같은 전압에 연결하면 저항이 작은 쪽이 더 많은 열을 낸다(3.D).
4. "굵은 도선은 전자가 지나갈 길이 넓으니 전자가 더 빨리 간다." 같은 전류라면 굵은 도선에서 유동 속력이 더 느리다. $$v_d = I/neA$$다.
5. "부하 전력이 최대일 때가 가장 효율적이다." 그때 효율은 50 %다(3.E).

## 5. 종료

### A. 결과 정리

1. Ohm 법칙은 옴성 소자에서 $$V/I$$가 전압과 무관하다는 실험 법칙이다. 한 점에서는 $$\mathbf{J} = \sigma\mathbf{E}$$다.
2. 균일한 도선의 저항은 $$R = \rho L/A$$다.
3. Drude 모형에서 $$\sigma = ne^2\tau/m$$이다. 유동 속력은 무작위 운동의 속력보다 훨씬 작고, 그래서 $$\tau$$가 전기장과 무관하다.
4. 저항의 소모 전력은 $$P = IV = I^2R = V^2/R$$이다.
5. 내부 저항 $$r$$인 전원이 부하에 주는 전력은 $$R = r$$에서 $$\varepsilon^2/4r$$로 최대다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax UP 2권 | Ling, S. J., Moebs, W. & Sanny, J. (2016). *University Physics Volume 2*. OpenStax. 9.2 Model of Conduction in Metals(유동 속도, 신호의 빠르기), 9.3 Resistivity and Resistance(표 9.1: 구리 $$\rho = 1.68\times10^{-8}$$ Ω·m, $$\sigma = 5.95\times10^7$$ (Ω·m)⁻¹, $$\alpha = 0.0039$$ /°C; 식 9.7), 9.4 Ohm's Law, 9.5 Electrical Energy and Power, 10.1 Electromotive Force |
| <span id="ref-2">[2]</span> | Ohm | Ohm, G. S. (1827). *Die galvanische Kette, mathematisch bearbeitet*. Berlin: T. H. Riemann <span class="ref-unverified">(출판사와 본문 미확인)</span> |
| <span id="ref-3">[3]</span> | Drude | Drude, P. (1900). Zur Elektronentheorie der Metalle. *Ann. Phys.* 306(3), 566–613. doi:10.1002/andp.19003060312 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-4">[4]</span> | Shockley | Shockley, W. (1949). The Theory of *p-n* Junctions in Semiconductors and *p-n* Junction Transistors. *Bell Syst. Tech. J.* 28(3), 435–489. doi:10.1002/j.1538-7305.1949.tb03645.x <span class="ref-unverified">(본문 미확인. $$I_s = 1$$ pA는 이 노트에서 정한 예시 값)</span> |
| <span id="ref-5">[5]</span> | CODATA 2022 | Mohr, P. J., Newell, D. B., Taylor, B. N. & Tiesinga, E. (2025). CODATA recommended values of the fundamental physical constants: 2022. *Rev. Mod. Phys.* 97, 025002. doi:10.1103/RevModPhys.97.025002. $$e$$, $$k_B$$, $$m_e$$, $$N_A$$ |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 11-15-01 | [미분의 정의]({{ '/notes/derivative-definition/' | relative_url }}). 3.E의 도함수 |
| NOTE 41-05-02 | [저항의 직렬과 병렬 연결]({{ '/notes/resistors-in-series-and-parallel/' | relative_url }}). 저항 여럿을 하나로 바꾸는 규칙 |
| NOTE 41-05-03 | [Kirchhoff 법칙]({{ '/notes/kirchhoff-laws/' | relative_url }}). 직렬과 병렬로 줄일 수 없는 회로 |
| NOTE 45-20-01 | [Fermi-Dirac 분포]({{ '/notes/fermi-dirac-distribution/' | relative_url }}). 구리의 전자 밀도와 Fermi 속력 |
| NOTE 11-60-02 | [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }}). $$\mathbf{J}$$가 들어가는 Maxwell 방정식 |
| NOTE 41-10-01 | [Biot-Savart 법칙]({{ '/notes/biot-savart-current-element/' | relative_url }}). 전류가 만드는 자기장 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-circuit.js' | relative_url }}"></script>
