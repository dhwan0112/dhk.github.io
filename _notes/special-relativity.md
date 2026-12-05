---
note: "48-10-01"
subject: Physics
order: 43
date: 2026-12-02
title: "특수상대성이론"
tags: [Physics, Relativity, Special Relativity, Simultaneity, JavaScript, Simulation]
description: "모든 관성계에서 물리 법칙이 같고 진공 속 빛의 속력이 같다는 두 가정을 받아들이면, 한 관성계에서 동시인 두 사건이 다른 관성계에서는 동시가 아니다. β = 0.6인 열차 가운데에서 낸 빛은 열차 안에서 양 끝에 함께 닿지만, 승강장에서는 뒤쪽에 0.50 a/c, 앞쪽에 2.00 a/c에 닿는다. 시간 팽창, 길이 수축, 속도 덧셈은 모두 Lorentz 인자 γ = 1/√(1 − β²)로 적힌다."
prerequisites: [maxwell-equations-fdtd]
related: [lorentz-transformation, length-contraction-and-time-dilation, general-relativity, cherenkov-radiation, relativistic-effects-in-chemistry]
---

NOTE 48-10-01 · 특수상대성이론
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. Galilei 변환의 속도 덧셈이 Maxwell 방정식의 빛의 속력과 맞지 않는 지점을 확인한다.
2. Einstein[[1]](#ref-1)의 두 가정(상대성 원리, 광속 불변)을 적는다.
3. 두 가정에서 동시성이 관성계마다 달라짐을 유도한다(동시성의 상대성).
4. Lorentz 인자를 정의하고, 이 인자로 적히는 결과들이 어느 노트에서 유도되는지 정리한다.

$$\gamma = \frac{1}{\sqrt{1 - \beta^2}}, \qquad \beta = \frac{v}{c}$$

### B. 적용 범위

1. 관성계만 다룬다. 관성계는 힘을 받지 않는 물체가 등속 직선 운동을 하는 좌표계다.
2. 중력은 다루지 않는다. 중력이 있는 경우는 NOTE 48-20-01에서 다룬다.
3. 두 관성계 S와 S′의 축은 서로 나란하다. S′은 S에 대해 $$+x$$ 방향으로 일정한 속력 $$v$$로 움직이고, $$t = t' = 0$$에 두 원점이 겹친다(표준 배치).
4. 좌표 변환식의 유도는 NOTE 48-10-02, 시간 팽창과 길이 수축의 유도는 NOTE 48-10-03으로 넘긴다. 상대론적 에너지와 운동량은 3.E에 식만 적고 유도하지 않는다.

### C. 결과 요약

1. Galilei 변환에서는 속도가 그대로 더해지므로 빛의 속력이 관성계마다 달라야 한다. Maxwell 방정식이 주는 빛의 속력에는 기준이 되는 관성계가 들어 있지 않다(3.A).
2. Michelson과 Morley의 간섭계(팔 길이 11 m)에서 Galilei 변환이 예상한 무늬 이동은 0.37 무늬 간격이다. 관측된 이동은 이보다 훨씬 작았다(4.A).
3. 두 가정을 받아들이면, 움직이는 열차 가운데에서 낸 빛이 양 끝에 닿는 두 사건은 열차에서는 동시이고 승강장에서는 동시가 아니다. $$\beta = 0.6$$에서 승강장 시계로 뒤쪽 0.50 $$a/c$$, 앞쪽 2.00 $$a/c$$다(그림 1).
4. 상대론적 효과의 크기는 $$\gamma$$가 정한다. $$\beta = 0.1$$에서 $$\gamma = 1.005$$, $$\beta = 0.6$$에서 1.25, $$\beta = 0.99$$에서 7.09다(그림 2).
5. 느린 속력에서 $$\gamma - 1 \approx \beta^2/2$$다. 시속 900 km의 여객기에서 $$3.5 \times 10^{-13}$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 좌표계, 속도, 등속 직선 운동.
2. 진공에서 전자기파의 속력이 $$c = 1/\sqrt{\varepsilon_0\mu_0}$$로 정해진다는 사실(NOTE 41-30-01).
3. 제곱근과 이항 근사 $$(1 - s)^{-1/2} \approx 1 + s/2$$.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1, 그림 2를 페이지를 열 때 계산해 SVG로 그린다 |
| Python | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-relativity.js`]({{ '/assets/js/notesviz-relativity.js' | relative_url }}) | `sr-simultaneity`, `sr-gamma` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. Galilei 변환과 빛의 속력

1. Newton 역학에서 두 관성계의 좌표는 Galilei 변환으로 이어진다. 시간은 모든 관성계에서 같다고 둔다.

$$x' = x - vt, \qquad y' = y, \qquad z' = z, \qquad t' = t$$

2. 양변을 시간으로 미분하면 속도는 그대로 빼진다. S에서 속도 $$u$$인 물체는 S′에서 $$u' = u - v$$다.
3. 가속도는 두 관성계에서 같다. 그래서 $$F = ma$$는 모든 관성계에서 같은 꼴이다(Galilei 상대성).
4. Maxwell 방정식은 진공 속 전자기파의 속력을 $$c = 1/\sqrt{\varepsilon_0\mu_0}$$로 준다(NOTE 41-30-01). 이 값은 두 상수로만 정해지고, 어느 관성계에서 잰 속력인지가 식에 없다.
5. 2를 빛에 적용하면 S′에서 빛의 속력은 $$c - v$$여야 한다. 그러면 Maxwell 방정식은 한 관성계(에테르가 정지한 계)에서만 성립해야 한다.
6. 지구는 태양 둘레를 약 30 km/s로 돈다. 에테르에 대한 지구의 속력을 이 값으로 두면, 간섭계의 두 팔을 오가는 빛의 시간 차가 장치를 돌릴 때 달라져야 한다. Michelson과 Morley는 그 변화를 찾지 못했다(4.A).

### B. 두 가정

1. 상대성 원리: 물리 법칙은 모든 관성계에서 같은 꼴이다. 역학뿐 아니라 전자기학에도 적용한다.
2. 광속 불변: 진공 속 빛의 속력은 모든 관성계에서 $$c$$이고, 광원의 운동과 무관하다.
3. 두 가정은 Galilei 변환의 $$u' = u - v$$와 함께 성립할 수 없다. Einstein은 두 가정을 남기고 $$t' = t$$를 버렸다.
4. $$t' = t$$를 버리면 "같은 시각"의 뜻부터 다시 정해야 한다. 한 관성계에서 떨어진 두 시계는 빛 신호로 맞춘다. 두 시계의 한가운데에서 낸 빛이 양쪽에 닿을 때 두 시계가 같은 시각을 가리키면 두 시계는 맞은 것이다.

### C. 동시성의 상대성

1. 길이 $$2a$$인 열차가 S′에 정지해 있다. 열차 가운데의 등이 한 번 번쩍인다.
2. S′에서 빛은 양쪽으로 $$c$$로 나아가고 양 끝까지의 거리는 같다. 빛은 양 끝에 같은 시각 $$t' = a/c$$에 닿는다.
3. 승강장 S에서 열차는 $$+x$$ 방향으로 $$v$$로 움직인다. S에서 잰 열차의 반 길이를 $$\ell$$이라 둔다.
4. S에서도 빛은 양쪽으로 $$c$$로 나아간다(가정 2). 뒤쪽 끝은 빛을 향해 다가오고, 앞쪽 끝은 빛에서 달아난다.

$$t_{\text{뒤}} = \frac{\ell}{c + v}, \qquad t_{\text{앞}} = \frac{\ell}{c - v}$$

5. 두 시각의 차는 $$\ell$$의 값과 무관하게 0이 아니다.

$$t_{\text{앞}} - t_{\text{뒤}} = \frac{2\ell v}{c^2 - v^2}$$

6. S′에서 동시인 두 사건이 S에서는 동시가 아니다. 동시성은 사건들만으로 정해지지 않고 관성계에 따라 달라진다.
7. S에서 잰 반 길이는 $$\ell = a/\gamma$$다(NOTE 48-10-03). 이 값을 넣으면 다음과 같다.

$$t_{\text{뒤}} = \frac{a}{\gamma c\,(1 + \beta)}, \qquad t_{\text{앞}} = \frac{a}{\gamma c\,(1 - \beta)}, \qquad t_{\text{앞}} - t_{\text{뒤}} = \frac{2\gamma\beta a}{c}$$

8. $$\beta = 0.6$$이면 $$\gamma = 1.25$$이고, $$t_{\text{뒤}} = 0.50\,a/c$$, $$t_{\text{앞}} = 2.00\,a/c$$다.

<figure>
<div class="nv-player" data-nv="sr-simultaneity" aria-label="Animation in two panels: in the train frame a lamp at the middle of a car flashes and the two light pulses reach both ends at the same time a/c; in the platform frame the car moves to the right at 0.6 c, the pulses still travel at c both ways, and the rear end is hit at 0.50 a/c while the front end is hit at 2.00 a/c"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 열차 가운데에서 낸 빛이 양 끝에 닿는 과정. 위는 열차가 정지한 관성계 S′, 아래는 열차가 \(\beta = 0.6\)으로 움직이는 승강장의 관성계 S다. 두 그림의 시계는 각 관성계의 시각이고, 단위는 \(a/c\)다. S에서 열차는 \(1/\gamma = 0.8\)배로 짧다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
동시성이 달라지는 것은 빛이 눈에 도착하는 데 걸리는 시간 때문에 생기는 착시가 아니다. 각 관성계는 3.B.4의 방법으로 맞춘 시계를 모든 자리에 두고, 사건이 일어난 자리의 시계로 시각을 기록한다고 본다.
</div>

### D. Lorentz 인자

1. 특수상대성이론의 식에는 다음 인자가 되풀이해 나온다(NOTE 48-10-02, 3.A).

$$\gamma = \frac{1}{\sqrt{1 - \beta^2}}$$

2. $$\beta = 0$$에서 $$\gamma = 1$$이고, $$\beta \to 1$$이면 $$\gamma \to \infty$$다. $$\beta \ge 1$$에서는 실수 값이 없다.
3. $$\beta \ll 1$$이면 이항 근사로 $$\gamma \approx 1 + \beta^2/2$$다. 일상의 속력에서 $$\gamma - 1$$은 다음과 같다.

| 대상 | 속력 | $$\beta$$ | $$\gamma - 1$$ |
|---|---|---|---|
| 자동차 | 30 m/s | $$1.0 \times 10^{-7}$$ | $$5.0 \times 10^{-15}$$ |
| 여객기 | 250 m/s | $$8.3 \times 10^{-7}$$ | $$3.5 \times 10^{-13}$$ |
| GPS 위성 | 3.87 km/s | $$1.3 \times 10^{-5}$$ | $$8.3 \times 10^{-11}$$ |
| 지구의 공전 | 29.8 km/s | $$9.9 \times 10^{-5}$$ | $$4.9 \times 10^{-9}$$ |

4. $$\gamma$$가 1에서 1 % 벗어나는 속력은 $$\beta = 0.14$$다. 그보다 느린 운동에서는 Galilei 변환과의 차이가 1 % 아래다.

<figure>
<div class="nv-player" data-nv="sr-gamma" aria-label="Animation: the Lorentz factor gamma and its reciprocal plotted against beta from 0 to 1; gamma stays close to 1 at low speed, is 1.25 at beta 0.6 and 1.667 at beta 0.8, and grows without bound as beta approaches 1, while 1/gamma falls to zero; a cursor sweeps beta and the readout lists both values"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. \(\beta\)에 따른 \(\gamma\)와 \(1/\gamma\). \(\gamma\)는 시간 팽창의 배율이고 \(1/\gamma\)는 길이 수축의 배율이다.</figcaption>
</figure>

### E. 두 가정에서 나오는 결과

두 가정에서 나오는 결과와, 각 결과를 유도하는 노트는 다음과 같다.

| 결과 | 식 | 유도 |
|---|---|---|
| 좌표 변환 | $$x' = \gamma(x - vt),\quad t' = \gamma\left(t - vx/c^2\right)$$ | NOTE 48-10-02, 3.A |
| 시공간 간격의 불변 | $$(c\,\Delta t)^2 - (\Delta x)^2$$이 모든 관성계에서 같다 | NOTE 48-10-02, 3.B |
| 속도 덧셈 | $$u = \dfrac{u' + v}{1 + u'v/c^2}$$ | NOTE 48-10-02, 3.E |
| 시간 팽창 | $$\Delta t = \gamma\,\Delta\tau$$ | NOTE 48-10-03, 3.A |
| 길이 수축 | $$L = L_0/\gamma$$ | NOTE 48-10-03, 3.C |
| 운동량과 에너지 | $$\mathbf p = \gamma m\mathbf v,\quad E = \gamma mc^2,\quad E^2 = (pc)^2 + (mc^2)^2$$ | 이 노트 묶음에서 유도하지 않는다(OpenStax [[4]](#ref-4) 5.8, 5.9) |

1. 정지한 물체의 에너지는 $$E_0 = mc^2$$이고, 운동 에너지는 $$T = (\gamma - 1)mc^2$$이다. $$\beta \ll 1$$에서 $$T \approx mv^2/2$$로 돌아간다.
2. 질량이 있는 물체를 $$\beta = 1$$로 만들려면 에너지가 끝없이 필요하다. 진공 속 빛의 속력은 물체와 신호가 넘지 못하는 한계다.
3. 매질 속에서 빛의 위상 속도 $$c/n$$은 이 한계가 아니다. 전하가 $$c/n$$보다 빠르면 Cherenkov 복사가 나오고, 그 문턱 에너지는 $$T = (\gamma - 1)mc^2$$로 계산한다([NOTE 41-40-01]({{ '/notes/cherenkov-radiation/' | relative_url }}), 3.E).

## 4. 시험 및 검사

### A. Michelson–Morley 간섭계에서 예상된 무늬 이동

1. 에테르에 대해 속력 $$v$$로 움직이는 간섭계에서 길이 $$L$$인 팔을 Galilei 변환으로 계산한다. 운동 방향의 팔을 왕복하는 시간은 $$2L/[c(1 - \beta^2)]$$, 수직인 팔은 $$2L/[c\sqrt{1 - \beta^2}]$$다.
2. 두 시간의 차는 $$\beta^2$$의 1차까지 $$L\beta^2/c$$다. 장치를 90° 돌리면 두 팔의 역할이 바뀌므로 무늬는 다음만큼 움직여야 한다.

$$\Delta N = \frac{2L\beta^2}{\lambda}$$

3. $$L = 11$$ m, $$v = 30$$ km/s($$\beta = 1.0 \times 10^{-4}$$), $$\lambda = 590$$ nm를 넣으면 $$\Delta N = 0.37$$이다.
4. 두 가정에서는 빛의 속력이 두 팔에서 같으므로 $$\Delta N = 0$$이다.

### B. Lorentz 인자의 값

| $$\beta$$ | $$\gamma$$ | $$1/\gamma$$ | $$1 + \beta^2/2$$ |
|---|---|---|---|
| 0.1 | 1.0050 | 0.9950 | 1.0050 |
| 0.3 | 1.0483 | 0.9539 | 1.0450 |
| 0.5 | 1.1547 | 0.8660 | 1.1250 |
| 0.6 | 1.2500 | 0.8000 | 1.1800 |
| 0.8 | 1.6667 | 0.6000 | 1.3200 |
| 0.9 | 2.2942 | 0.4359 | 1.4050 |
| 0.99 | 7.0888 | 0.1411 | 1.4901 |
| 0.999 | 22.366 | 0.0447 | 1.4990 |

1. 이항 근사는 $$\beta = 0.3$$에서 0.3 % 작고, $$\beta = 0.6$$에서 5.6 % 작다.

### C. 그림 확인

1. 그림 1의 아래 그림에서 뒤쪽 끝이 0.50, 앞쪽 끝이 2.00에 켜지는지 본다. 위 그림에서는 둘 다 1.00이다.
2. 그림 1의 두 그림에서 빛이 같은 시간 동안 같은 거리를 가는지 본다.
3. 그림 2에서 $$\beta = 0.8$$일 때 $$\gamma = 1.667$$, $$1/\gamma = 0.600$$인지 본다.

### D. 실험 근거

| 실험 | 확인한 것 |
|---|---|
| Michelson & Morley (1887) [[2]](#ref-2) | 장치의 방향에 따른 빛의 왕복 시간 차가 예상보다 훨씬 작다 |
| Ives & Stilwell (1938) [[3]](#ref-3) | 움직이는 원자가 내는 빛의 진동수에서 $$\gamma$$에 해당하는 이동(가로 Doppler 효과) |
| 뮤온의 수명 | 빠른 뮤온이 $$\gamma$$배 오래 산다(NOTE 48-10-03, 3.D와 4.C) |
| 항공기와 위성의 원자시계 | 속력과 높이에 따른 시계의 차이(NOTE 48-10-03 4.C, NOTE 48-20-01 3.F) |

### E. 주요 오개념

1. "빛보다 빠른 것은 없다"는 진공 속 속력 $$c$$에 대한 말이다. 매질 속 위상 속도 $$c/n$$은 입자가 넘을 수 있다(3.E.3).
2. 특수상대성이론은 가속하는 물체를 다룰 수 있다. 다루지 못하는 것은 중력이다. 가속하는 물체의 시간은 순간마다 그 물체와 함께 움직이는 관성계에서 계산한다(NOTE 48-10-03, 3.E).
3. 상대성 원리는 "모든 것이 상대적"이라는 뜻이 아니다. 빛의 속력, 시공간 간격, 물리 법칙의 꼴은 모든 관성계에서 같다.

## 5. 종료

### A. 결과 정리

1. Galilei 변환과 Maxwell 방정식은 빛의 속력에서 충돌한다. 특수상대성이론은 모든 관성계에서 물리 법칙과 빛의 속력이 같다고 두고 $$t' = t$$를 버린다.
2. 그 결과 동시성이 관성계마다 달라진다. 시간 팽창과 길이 수축은 이 사실에서 나온다.
3. 효과의 크기는 $$\gamma = 1/\sqrt{1 - \beta^2}$$가 정하고, $$\beta \ll 1$$에서 모든 식이 Newton 역학으로 돌아간다.

### B. 후속 작업

1. 좌표 변환식의 유도: [NOTE 48-10-02 Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }}).
2. 시간 팽창과 길이 수축: [NOTE 48-10-03]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}).
3. 중력을 포함한 이론: [NOTE 48-20-01 일반상대성이론]({{ '/notes/general-relativity/' | relative_url }}).
4. 무거운 원자의 전자에 $$\mathbf p = \gamma m\mathbf v$$를 적용한 결과: [NOTE 31-15-01 상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Einstein | Einstein, A. (1905). Zur Elektrodynamik bewegter Körper. *Ann. Phys.* 322(10), 891–921. doi:10.1002/andp.19053221004. 두 가정과 동시성의 정의 |
| <span id="ref-2">[2]</span> | Michelson & Morley | Michelson, A. A. & Morley, E. W. (1887). On the relative motion of the Earth and the luminiferous ether. *Am. J. Sci.* s3-34(203), 333–345. doi:10.2475/ajs.s3-34.203.333 <span class="ref-unverified">(팔 길이 11 m와 예상 이동 0.4 무늬는 원문에서 대조하지 못함)</span> |
| <span id="ref-3">[3]</span> | Ives & Stilwell | Ives, H. E. & Stilwell, G. R. (1938). An Experimental Study of the Rate of a Moving Atomic Clock. *J. Opt. Soc. Am.* 28(7), 215. doi:10.1364/JOSA.28.000215 |
| <span id="ref-4">[4]</span> | OpenStax | Ling, S. J., Sanny, J. & Moebs, W. *University Physics Volume 3* (OpenStax, 2016), 5장 Relativity: 5.1 Invariance of Physical Laws, 5.2 Relativity of Simultaneity, 5.8 Relativistic Momentum, 5.9 Relativistic Energy. openstax.org <span class="ref-unverified">(저자와 발행 연도 미확인, 절 제목은 목차에서 확인)</span> |
| <span id="ref-5">[5]</span> | Taylor & Wheeler | Taylor, E. F. & Wheeler, J. A. *Spacetime Physics*, 2nd ed. (W. H. Freeman, 1992) <span class="ref-unverified">(장 번호 미확인)</span> |
| <span id="ref-6">[6]</span> | SI | 진공 속 빛의 속력 $$c = 299\,792\,458$$ m/s (SI 정의값) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 두 회전 방정식에서 속력 $$c$$인 파동 방정식이 나온다 |
| NOTE 48-10-02 | [Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }}). 두 가정에서 좌표 변환식을 유도한다 |
| NOTE 48-10-03 | [길이 수축과 시간 팽창]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}) |
| NOTE 48-20-01 | [일반상대성이론]({{ '/notes/general-relativity/' | relative_url }}) |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-relativity.js' | relative_url }}"></script>
