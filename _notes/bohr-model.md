---
note: "31-10-03"
subject: Chemistry
order: 48
date: 2026-12-03
title: "Bohr 모형"
tags: [Chemistry, Physics, Atomic Structure, Bohr Model, Hydrogen Spectrum, Rydberg Formula, Balmer Series, JavaScript, Simulation]
description: "수소의 가시광선 선 네 개는 Balmer의 1885년 식 λ = h·m²/(m² − 4)에 10만분의 1 수준으로 맞는다. Bohr는 1913년에 전자가 정해진 궤도에서는 복사하지 않고, 궤도 사이를 옮길 때만 에너지 차이를 진동수 하나의 빛으로 낸다고 가정해 이 식을 유도했다. 각운동량을 ħ의 정수배로 두면 궤도 반지름은 n²a₀(a₀ = 52.9 pm), 에너지는 −13.606 eV/n²이고, 선의 파장은 1/λ = R(1/n₁² − 1/n₂²)이다. 핵의 질량을 넣은 계산은 NIST의 수소 파장과 10만분의 1, 수소와 중수소의 선 간격 0.179 nm와는 그보다 잘 맞는다. 궤도라는 그림과 바닥 상태의 각운동량은 뒤의 양자역학에서 바뀌었다."
prerequisites: [planck-constant, rutherford-scattering-nuclear-vs-plum-pudding]
related: [millikan-oil-drop-experiment, schrodinger-equation, relativistic-effects-in-chemistry, blackbody-radiation]
---

NOTE 31-10-03 · Bohr 모형
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 수소의 선 스펙트럼이 따르는 Balmer 식을 1885년 논문의 수치로 확인한다.
2. 핵 둘레를 도는 전자가 고전 전자기학으로는 안정할 수 없음을 계산한다.
3. Bohr의 가정에서 궤도 반지름, 속력, 에너지 준위를 유도하고, 준위 차이에서 Rydberg 식을 얻는다.

$$r_n = \frac{n^2a_0}{Z}, \qquad v_n = \frac{Z\alpha c}{n}, \qquad E_n = -\frac{hcR_\infty Z^2}{n^2}, \qquad \frac{1}{\lambda} = RZ^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$$

4. 계산한 파장을 NIST의 측정값과 맞춰 보고, 핵의 질량이 만드는 차이(수소와 중수소, 수소와 He⁺)를 계산한다.
5. 모형에서 지금도 맞는 것과 양자역학이 바꾼 것을 나눈다.

### B. 적용 범위

1. 전자가 하나인 원자와 이온(H, D, He⁺)만 다룬다. 전자가 둘 이상인 원자의 준위는 다루지 않는다.
2. 궤도는 원으로 둔다. 타원 궤도를 넣은 Sommerfeld의 확장, 미세 구조, 자기장 속의 갈라짐은 4.C에서 언급만 한다.
3. 선의 세기와 선폭은 다루지 않는다. 모형은 선의 위치만 준다.
4. 식은 SI 단위로 쓴다. Bohr[[3]](#ref-3)의 1913년 논문은 cgs 정전 단위를 썼고, 그 수치를 인용할 때는 원문의 단위를 그대로 적는다.
5. X선 스펙트럼의 Moseley 법칙은 다루지 않는다.

### C. 결과 요약

1. Balmer의 식은 Ångström이 잰 네 선을 $$2.4\times10^{-5}$$ 안에서 맞춘다. 식의 상수 $$h = 3645.6\times10^{-7}$$ mm는 선들이 모여드는 계열 한계다(그림 1).
2. 고전 전자기학에서 반지름 $$a_0$$의 원 궤도를 도는 전자는 복사로 에너지를 잃고 $$1.56\times10^{-11}$$초 만에 핵에 닿는다. 그 사이 회전 진동수가 연속으로 변하므로 선 스펙트럼도 나올 수 없다(그림 2).
3. 각운동량이 $$n\hbar$$인 원 궤도는 반지름 $$n^2a_0$$, 속력 $$\alpha c/n$$, 주기 $$n^3\times0.152$$ fs, 에너지 $$-13.606/n^2$$ eV다(그림 3).
4. 준위 $$n_2$$에서 $$n_1$$로 옮길 때 나오는 빛은 $$1/\lambda = R(1/n_1^2 - 1/n_2^2)$$를 따른다. $$n_1 = 2$$가 Balmer 계열이고 가시광선에 드는 선은 네 개다(그림 4, 그림 5).
5. Rydberg 상수는 $$R_\infty = m_ee^4/8\varepsilon_0^2h^3c = 10\,973\,731.568$$ m⁻¹로, 다른 실험에서 잰 상수만으로 정해진다. Bohr가 1913년의 상수로 계산한 값은 관측값보다 6 % 작았고 당시 상수의 불확도 안이었다.
6. 핵의 질량을 넣으면 수소의 $$R_H = 10\,967\,758.34$$ m⁻¹다. 이 값으로 계산한 파장은 NIST의 값과 $$1\times10^{-5}$$ 안에서 맞는다. 남는 차이는 모형에 없는 미세 구조의 크기다.
7. 같은 식에서 중수소의 Hα는 수소보다 0.179 nm 짧고, He⁺의 $$n = 6 \to 4$$ 선은 0.267 nm 짧다(그림 6).
8. $$n$$이 크면 $$n \to n - 1$$ 전이의 빛 진동수가 전자의 회전 진동수와 같아진다. $$n = 1000$$에서 차이는 0.15 %다(그림 7).
9. 각운동량 조건은 궤도 둘레가 de Broglie 파장의 정수배라는 조건과 같다(그림 8).

## 2. 준비 정보

### A. 필요한 개념

1. Coulomb 힘. 전하 $$Ze$$인 핵이 거리 $$r$$의 전자를 당기는 힘은 $$Ze^2/4\pi\varepsilon_0r^2$$, 퍼텐셜 에너지는 $$-Ze^2/4\pi\varepsilon_0r$$다.
2. 등속 원운동. 속력 $$v$$, 반지름 $$r$$인 원운동의 가속도는 중심을 향하고 크기가 $$v^2/r$$다. 각운동량은 $$mvr$$다.
3. 광자의 에너지. 진동수 $$\nu$$인 빛은 $$h\nu$$의 덩어리로 방출되고 흡수된다(NOTE 46-05-03의 3.F.1). 파장으로 쓰면 $$E = hc/\lambda$$이고, $$hc = 1239.84$$ eV·nm다.
4. 가속하는 전하의 복사. 가속도 $$a$$인 전하 $$e$$는 일률 $$P = e^2a^2/6\pi\varepsilon_0c^3$$로 전자기파를 낸다(Larmor 식). 이 노트에서는 유도하지 않고 받아 쓴다.
5. 미세 구조 상수 $$\alpha = e^2/4\pi\varepsilon_0\hbar c = 1/137.036$$. 차원이 없는 수다.
6. 공기 중 파장. 분광기는 대개 공기 중에서 재므로 가시광선의 파장은 진공 값보다 굴절률만큼 짧게 적힌다. 656 nm에서 비는 1.000 276이다(NIST ASD[[13]](#ref-13)의 두 값의 비).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 상수에서 궤도, 준위, 파장을 페이지를 열 때 계산해 SVG로 그린다 |
| Python | 4.A의 대조 계산과 NIST 표와의 비교. 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-bohr.js`]({{ '/assets/js/notesviz-bohr.js' | relative_url }}) | `bohr-balmer`, `bohr-collapse`, `bohr-orbits`, `bohr-transitions`, `bohr-series`, `bohr-isotope`, `bohr-correspondence`, `bohr-standing` 장면. Balmer 1885 [[2]](#ref-2)의 표와 CODATA 2022 [[14]](#ref-14) 상수가 들어 있다 |

## 3. 절차

### A. Balmer 식

Balmer 1885 [[2]](#ref-2)의 80~82쪽이다. 파장의 단위는 원문의 $$10^{-7}$$ mm(지금의 Å)다.

1. 수소 기체에 방전을 일으키면 연속 스펙트럼이 아니라 몇 개의 선만 나온다. 1885년에 가시광선 영역에서 정밀하게 잰 선은 Ångström의 네 개였다.
2. Balmer는 네 파장이 한 수 $$h$$에 간단한 분수를 곱한 값임을 찾았다. 원문은 이 $$h$$를 수소의 기본수(Grundzahl)라 불렀다. Planck 상수와는 관계없는 기호다.

$$h = 3645.6\times10^{-7}\ \mathrm{mm}, \qquad \text{계수}\ \ \tfrac{9}{5},\ \tfrac{4}{3},\ \tfrac{25}{21},\ \tfrac{9}{8}$$

3. 둘째와 넷째 분수의 분자와 분모에 4를 곱하면 $$16/12$$, $$36/32$$다. 네 분수의 분자는 $$3^2, 4^2, 5^2, 6^2$$이고 분모는 분자보다 4 작다.

$$\lambda = h\,\frac{m^2}{m^2 - 4}, \qquad m = 3, 4, 5, 6$$

4. 원문의 표다. 차이는 가장 큰 Hδ에서 $$2.4\times10^{-5}$$이다.

| 선 | $$m$$ | 식의 값 | Ångström의 측정 |
|---|---|---|---|
| Hα | 3 | 6562.08 | 6562.10 |
| Hβ | 4 | 4860.8 | 4860.74 |
| Hγ | 5 | 4340 | 4340.1 |
| Hδ | 6 | 4101.3 | 4101.2 |

5. 식은 다섯째 선을 예측한다. $$m = 7$$에서 $$\tfrac{49}{45}\times3645.6 = 3969.65$$다. Balmer는 이 선을 몰랐고, Hagenbach에게 물어 Vogel과 Huggins가 자외선에서 잰 수소선들이 식에 맞는다는 답을 받았다고 적었다.
6. $$m$$이 커지면 분수가 1로 가므로 선은 $$h$$를 향해 점점 촘촘해지고 $$h$$보다 짧은 파장에는 선이 없다. $$h$$가 계열 한계다.
7. Balmer는 분모의 4를 $$n^2$$으로 바꾼 식 $$m^2/(m^2 - n^2)$$도 적었다. $$n = 2$$가 위의 계열이고, $$n = 1$$의 계수 $$4/3, 9/8, 16/15, \ldots$$도 적혀 있다. $$n = 1$$의 선은 진공 자외선에 있어 그때 관측된 적이 없었다.
8. 파장의 역수로 쓰면 두 항의 차가 된다. Rydberg는 이 꼴이 다른 원소의 계열에도 나타남을 보였다(Rydberg [[5]](#ref-5)) <span class="ref-unverified">(원문 미확인)</span>.

$$\frac{1}{\lambda} = \frac{4}{h}\left(\frac{1}{2^2} - \frac{1}{m^2}\right), \qquad \frac{4}{h} = 1.0972\times10^7\ \mathrm{m^{-1}}$$

9. 식은 측정값을 정리한 것이다. 왜 정수가 나오는지, 상수 $$h$$가 무엇으로 정해지는지는 식에 없다.

<figure>
<div class="nv-player" data-nv="bohr-balmer" aria-label="Animation: on a dark strip running from 3500 to 6800 in units of ten to the minus seven millimetres, the four visible hydrogen lines appear one at a time, red H alpha at 6562, blue-green H beta at 4861, violet H gamma at 4340 and H delta at 4101; a table below fills in for each line the number m, the fraction m squared over m squared minus four, the product with 3645.6 and Angstrom's measured value; a fifth predicted line at 3969.65 follows, then the lines for m up to 22 crowd toward a dashed line at 3645.6"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. Balmer 식이 주는 수소선. 표의 수치는 Balmer 1885에 실린 값이다. \(m = 7\)부터는 식으로 계산한 위치이고, 파선은 \(m \to \infty\)의 한계 \(h = 3645.6\)이다. 선의 색은 파장에 해당하는 색을 어림한 것이다.</figcaption>
</figure>

### B. 고전 전자기학의 예측

1. Rutherford의 핵 모형에서 전자는 핵 둘레를 돈다(NOTE 31-10-01). 반지름 $$r$$인 원 궤도라면 Coulomb 힘이 구심력이다.

$$\frac{mv^2}{r} = \frac{e^2}{4\pi\varepsilon_0r^2}$$

2. 운동 에너지는 퍼텐셜 에너지 크기의 절반이고, 전체 에너지는 음수다.

$$E = \frac{1}{2}mv^2 - \frac{e^2}{4\pi\varepsilon_0r} = -\frac{e^2}{8\pi\varepsilon_0r}$$

3. 이 식만으로는 $$r$$이 정해지지 않는다. 어떤 반지름도 허용되므로 원자의 크기가 일정한 이유가 없다.
4. 원운동하는 전자는 가속도 $$a = v^2/r = e^2/4\pi\varepsilon_0mr^2$$로 가속하므로 Larmor 식(2.A.4)의 일률로 복사한다. 에너지를 잃으면 3.B.2에서 $$r$$이 줄어든다.

$$\frac{dE}{dt} = \frac{e^2}{8\pi\varepsilon_0r^2}\frac{dr}{dt} = -\frac{e^2}{6\pi\varepsilon_0c^3}\left(\frac{e^2}{4\pi\varepsilon_0mr^2}\right)^2$$

5. 고전 전자 반지름 $$r_e = e^2/4\pi\varepsilon_0mc^2 = 2.818\times10^{-15}$$ m로 정리한다.

$$\frac{dr}{dt} = -\frac{4}{3}\frac{r_e^2c}{r^2}$$

6. $$r^2\,dr$$를 적분하면 $$r^3$$이 시간에 따라 직선으로 줄어든다. $$r = a_0$$에서 출발해 $$r = 0$$에 이르는 시간은 다음과 같다.

$$r(t) = a_0\left(1 - \frac{t}{\tau}\right)^{1/3}, \qquad \tau = \frac{a_0^3}{4r_e^2c} = 1.56\times10^{-11}\ \mathrm{s}$$

7. 회전 진동수는 $$r^{-3/2}$$에 비례해 계속 커진다. 고전 전자기학에서 복사의 진동수는 회전 진동수이므로 스펙트럼은 연속이어야 한다. 떨어지는 동안의 회전 수는 $$2\tau/T_1 = 2.0\times10^5$$번이다($$T_1$$은 3.D.6의 주기).
8. 실제 수소 원자는 크기가 일정하고 선 스펙트럼을 낸다. Bohr 1913 [[3]](#ref-3)은 이 모순을 첫머리에 적었다. 궤도가 점점 작아지며 진동수가 커지는 계는 "자연에 있는 원자계와 매우 다르게 행동한다"는 것이다. $$\tau$$의 값은 이 노트의 계산이고 원문에는 수치가 없다.

<figure>
<div class="nv-player" data-nv="bohr-collapse" aria-label="Animation: an electron starts on a dashed circle of radius a zero around a nucleus and spirals inward, slowly at first and then faster; the graph on the right traces the radius against time as one minus t over tau to the one-third power, falling steeply to zero at 15.6 picoseconds; the readout gives the time, the radius and the orbital frequency, which rises from 6.6 times ten to the fifteenth hertz"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 고전 전자기학에서 \(r = a_0\)의 원 궤도를 돌던 전자의 경로(왼쪽)와 반지름의 변화(오른쪽). 실제로는 약 20만 번 돌며 떨어진다. 왼쪽 그림은 회전 수를 12번으로 줄여 그렸고, 반지름과 시간은 계산값이다.</figcaption>
</figure>

### C. Bohr의 가정

Bohr 1913 [[3]](#ref-3)의 7쪽에 적힌 두 가정과 15쪽의 각운동량 조건이다.

1. 정상 상태. 원자에는 복사하지 않는 상태들이 있다. 이 상태 안에서 전자의 운동은 보통의 역학으로 계산할 수 있다. 상태 사이를 옮기는 과정은 역학으로 다룰 수 없다.
2. 진동수 조건. 에너지 $$E_i$$인 상태에서 $$E_f$$인 상태로 옮길 때 진동수가 하나인 빛이 나오고, 그 진동수는 Planck의 관계를 따른다.

$$h\nu = E_i - E_f$$

3. 정상 상태를 고르는 조건. 원 궤도에서 전자의 각운동량은 $$h/2\pi$$의 정수배다.

$$mvr = n\hbar, \qquad n = 1, 2, 3, \ldots$$

4. 첫 가정은 3.B의 붕괴를 금지하는 선언이다. 왜 복사하지 않는지는 설명하지 않는다. 원문도 둘째 가정이 "전자기학의 통상적인 생각과 분명히 어긋나지만 실험 사실을 설명하려면 필요해 보인다"고 적었다.
5. 3.B에서는 빛의 진동수가 전자의 회전 진동수였다. 둘째 가정에서는 빛의 진동수가 두 상태의 에너지 차이로 정해지고, 어느 한 궤도의 회전 진동수와도 같지 않다(3.H).
6. 원문의 순서는 교과서와 다르다. Bohr는 5쪽에서 먼 곳에 멈춰 있던 전자가 궤도에 묶이며 내는 빛의 진동수가 최종 궤도 회전 진동수의 절반이고 그 에너지가 $$h\nu$$의 정수배라고 두어 정상 상태를 구했다. 13쪽에서 이 가정을 큰 $$n$$의 극한 논증(3.H)으로 바꿨고, 15쪽에서 결과를 각운동량 조건으로 다시 적었다. 세 길은 같은 식에 이른다. 이 노트는 각운동량 조건에서 출발한다.

### D. 궤도와 에너지 준위

핵전하를 $$Ze$$로 둔다. 수소는 $$Z = 1$$이다. 핵은 움직이지 않는다고 둔다(핵의 운동은 3.G).

1. 힘의 식과 각운동량 조건이다.

$$\frac{mv^2}{r} = \frac{Ze^2}{4\pi\varepsilon_0r^2}, \qquad mvr = n\hbar$$

2. 첫 식의 양변에 $$r^2$$을 곱하면 좌변이 $$(mvr)v = n\hbar v$$다. 속력이 바로 나온다.

$$v_n = \frac{Ze^2}{4\pi\varepsilon_0\,n\hbar} = \frac{Z\alpha c}{n}$$

3. 각운동량 조건에 넣으면 반지름이다. $$a_0$$를 Bohr 반지름이라 한다.

$$r_n = \frac{n\hbar}{mv_n} = \frac{n^2a_0}{Z}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_ee^2} = \frac{\hbar}{m_e\alpha c} = 52.918\ \mathrm{pm}$$

4. 에너지는 3.B.2에서 $$-\tfrac{1}{2}mv^2$$이다.

$$E_n = -\frac{1}{2}m_e\alpha^2c^2\,\frac{Z^2}{n^2} = -\frac{m_ee^4}{8\varepsilon_0^2h^2}\,\frac{Z^2}{n^2} = -13.606\ \mathrm{eV}\times\frac{Z^2}{n^2}$$

5. $$n = 1$$이 에너지가 가장 낮은 바닥 상태다. 전자를 떼어 내는 데 13.606 eV가 든다. $$n \to \infty$$에서 $$E \to 0$$이고 $$E > 0$$이면 전자가 묶여 있지 않다.
6. 한 바퀴 도는 시간은 $$T_n = 2\pi r_n/v_n$$으로 $$n^3$$에 비례한다.

$$T_n = \frac{2\pi a_0}{\alpha c}\,\frac{n^3}{Z^2} = 1.520\times10^{-16}\ \mathrm{s}\times\frac{n^3}{Z^2}$$

7. 수소의 값이다.

| $$n$$ | $$r_n$$ (pm) | $$v_n$$ (km/s) | $$T_n$$ (fs) | $$E_n$$ (eV) |
|---|---|---|---|---|
| 1 | 52.92 | 2187.7 | 0.152 | −13.606 |
| 2 | 211.67 | 1093.8 | 1.216 | −3.401 |
| 3 | 476.26 | 729.2 | 4.104 | −1.512 |
| 4 | 846.68 | 546.9 | 9.727 | −0.850 |
| 5 | 1322.94 | 437.5 | 18.998 | −0.544 |
| 6 | 1905.04 | 364.6 | 32.828 | −0.378 |

8. 바닥 상태의 속력은 $$\alpha c$$로 빛의 속력의 137분의 1이다. 수소에서는 상대론 보정이 $$\alpha^2 = 5\times10^{-5}$$ 수준으로 작다. 핵전하가 크면 $$v = Z\alpha c$$가 빛의 속력에 가까워진다(NOTE 31-15-01의 3.A).
9. 반지름이 $$n^2$$으로 커지므로 높은 준위의 원자는 매우 크다. Bohr는 이것으로 진공관에서는 Balmer 선이 12개까지만 보이고 별의 스펙트럼에서는 33개가 보이는 까닭을 설명했다. $$n = 12$$의 지름은 $$1.5\times10^{-6}$$ cm(원문 $$1.6\times10^{-6}$$), $$n = 33$$은 $$1.2\times10^{-5}$$ cm(원문과 같다)로, 기체가 그만큼 희박해야 그 궤도가 이웃 분자에 방해받지 않는다.

<figure>
<div class="nv-player" data-nv="bohr-orbits" aria-label="Animation: four concentric circles of radii 1, 4, 9 and 16 Bohr radii around a nucleus; an electron runs on each in turn on one common time scale, almost five turns on the first in 0.75 femtoseconds, about one turn on the second in 1.4 femtoseconds, a third of a turn on the third and a seventh of a turn on the fourth; the panel on the right lists for the current orbit the radius in picometres, the speed in kilometres per second, the period in femtoseconds and the energy in electronvolts"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 수소의 궤도 \(n = 1\)~4. 반지름의 비는 1 : 4 : 9 : 16으로 실제 비율이고, 네 궤도 모두 화면의 1초가 0.25 fs다. 굵은 호는 그 궤도에 머문 동안 전자가 지나간 각이다. 주기가 \(n^3\)에 비례하므로 바깥 궤도일수록 같은 시간에 도는 각이 작다.</figcaption>
</figure>

### E. Rydberg 식의 유도

1. 진동수 조건(3.C.2)에 3.D.4의 준위를 넣는다. 높은 준위를 $$n_2$$, 낮은 준위를 $$n_1$$이라 한다.

$$h\nu = E_{n_2} - E_{n_1} = \frac{m_ee^4Z^2}{8\varepsilon_0^2h^2}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$$

2. $$\nu = c/\lambda$$로 바꾸면 Balmer 식의 역수 꼴(3.A.8)이다.

$$\frac{1}{\lambda} = R_\infty Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad R_\infty = \frac{m_ee^4}{8\varepsilon_0^2h^3c} = \frac{\alpha^2m_ec}{2h}$$

3. Balmer의 정수 $$m$$은 전자가 출발한 준위의 번호이고, 분모의 4는 도착한 준위 $$n_1 = 2$$의 제곱이다. Balmer가 적은 일반식의 $$n$$(3.A.7)은 도착 준위다.
4. 3.A.9의 물음에 답이 생긴다. Balmer의 상수는 $$4/R$$이고, $$R$$은 전자의 질량과 전하, Planck 상수, 빛의 속력으로 정해진다. 넷 다 분광학과 무관한 실험에서 잰 양이다.

$$R_\infty = 10\,973\,731.568\ \mathrm{m^{-1}}, \qquad cR_\infty = 3.289\,842\times10^{15}\ \mathrm{Hz}, \qquad hcR_\infty = 13.605\,693\ \mathrm{eV}$$

5. Bohr는 $$e = 4.7\times10^{-10}$$ esu, $$e/m = 5.31\times10^{17}$$ esu/g, $$h = 6.5\times10^{-27}$$ erg·s를 넣어 진동수 꼴의 상수 $$2\pi^2me^4/h^3$$을 계산하고 관측값 $$3.290\times10^{15}$$ s⁻¹과 견주었다. 같은 상수로 다시 계산하면 $$3.10\times10^{15}$$ s⁻¹으로 6 % 작다. 상수가 $$e^5$$과 $$h^{-3}$$에 비례하므로, $$e$$가 지금 값보다 2.1 % 작아 10 % 줄고 $$h$$가 1.9 % 작아 6 % 늘어난 결과다. 원문은 차이가 상수의 실험 오차 안이라고 적었다.
6. 같은 상수로 Bohr가 얻은 바닥 상태의 값은 지름 $$2a = 1.1\times10^{-8}$$ cm, 회전 진동수 $$6.2\times10^{15}$$ s⁻¹, 이온화 전위 13 V다. 원자의 크기, 빛의 진동수, 이온화 전위가 한 모형에서 모두 맞는 자릿수로 나왔다.
7. 전자가 $$n_2$$에서 $$n_1$$로 내려오면 빛을 내고(방출), 같은 진동수의 빛을 흡수하면 $$n_1$$에서 $$n_2$$로 올라간다(흡수). 상온의 수소 원자는 거의 모두 $$n = 1$$에 있으므로 흡수 스펙트럼에는 $$n_1 = 1$$의 선만 나타난다.

<figure>
<div class="nv-player" data-nv="bohr-transitions" aria-label="Animation: on the left six orbits of radii proportional to n squared; the electron circles on n equals 3, drops to n equals 2 and a red wave packet leaves the atom; on the right an energy-level diagram drawn to scale from minus 13.6 electronvolts to zero gets a red arrow from level 3 to level 2, and on the visible strip below a red line appears at 656.47 nanometres; the same happens from n equals 4 with a blue-green line at 486.27, from 5 with a violet line at 434.17 and from 6 at 410.29; finally the electron drops from 2 to 1, a long arrow of 10.2 electronvolts, and the line at 121.57 nanometres lies off the strip in the ultraviolet"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. \(n = 2\)로 내려오는 전이 네 개가 가시광선의 Balmer 선 네 개다. 궤도의 반지름과 오른쪽 준위의 간격은 실제 비율이고, 파장은 \(R_H\)로 계산한 진공 값이다. 궤도 위에서 도는 빠르기와 파동 묶음의 모양은 실제 비율이 아니다. \(n = 2 \to 1\)은 에너지가 10.2 eV로 커서 자외선이다.</figcaption>
</figure>

### F. 계열

1. 도착 준위 $$n_1$$이 같은 선들이 한 계열이다. 계열의 첫 선은 $$n_2 = n_1 + 1$$, 한계는 $$n_2 \to \infty$$의 $$\lambda = n_1^2/R$$이다.
2. 수소의 값을 $$R_H$$(3.G.3)로 계산했다. 파장은 진공 값이다.

| 계열 | $$n_1$$ | 첫 선 (nm) | 둘째 선 (nm) | 셋째 선 (nm) | 한계 (nm) | 영역 | 논문 |
|---|---|---|---|---|---|---|---|
| Lyman [[6]](#ref-6) | 1 | 121.568 | 102.573 | 97.255 | 91.176 | 자외선 | 1906 |
| Balmer [[2]](#ref-2) | 2 | 656.470 | 486.274 | 434.173 | 364.705 | 가시광선, 근자외선 | 1885 |
| Paschen [[7]](#ref-7) | 3 | 1875.63 | 1282.17 | 1094.12 | 820.59 | 적외선 | 1908 |
| Brackett [[8]](#ref-8) | 4 | 4052.28 | 2625.88 | 2166.13 | 1458.82 | 적외선 | 1922 |
| Pfund [[9]](#ref-9) | 5 | 7459.88 | 4653.79 | 3740.57 | 2279.41 | 적외선 | 1924 |
| Humphreys [[10]](#ref-10) | 6 | 12371.9 | 7502.51 | 5908.23 | 3282.35 | 적외선 | 1953 |

3. 표의 연도는 6.A에 적은 논문의 발행 연도다. 각 논문이 어느 선을 처음 쟀는지는 원문으로 확인하지 못했다 <span class="ref-unverified">(원문 미확인)</span>.
4. Bohr 1913 [[3]](#ref-3)은 $$n_1 = 2$$가 Balmer 계열, $$n_1 = 3$$이 Paschen[[7]](#ref-7)이 관측한 적외선 계열이라고 적고, $$n_1 = 1$$과 $$n_1 = 4, 5, \ldots$$의 계열은 "관측되지 않았지만 있으리라 기대할 수 있다"고 적었다. 뒤의 세 계열은 그 뒤에 발표되었다.
5. 한 계열 안에서 선의 간격은 한계 쪽으로 갈수록 좁아진다. 계열 한계보다 짧은 파장의 빛은 전자를 떼어 내고 남는 에너지가 전자의 운동 에너지가 되므로, 흡수에서는 한계 너머로 연속 스펙트럼이 이어진다.
6. 가시광선(380~750 nm)에 드는 수소선은 Balmer 계열의 Hα, Hβ, Hγ, Hδ 네 개다. Hε(397.12 nm)부터는 근자외선이다.
7. 광자 에너지로는 Lyman 계열이 10.20~13.60 eV, Balmer 계열이 1.89~3.40 eV, Paschen 계열이 0.66~1.51 eV다.

<figure>
<div class="nv-player" data-nv="bohr-series" aria-label="Animation: an energy-level diagram with levels n equals 1 to 7 and infinity, spaced so the upper levels stay apart, gets downward arrows in four groups, five ending on level 1 labelled Lyman, five on level 2 labelled Balmer, four on level 3 labelled Paschen and three on level 4 labelled Brackett; each arrow adds a line on a dark strip with a logarithmic wavelength axis from 80 to 5000 nanometres, the Lyman lines between 91 and 122, the Balmer lines between 365 and 656 partly inside the band marked visible, the Paschen lines between 821 and 1876 and the Brackett lines between 1459 and 4052; dashed lines mark the four series limits"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 수소의 네 계열. 위 그림의 준위는 위쪽 준위가 겹치지 않도록 \(1/n\)에 비례하는 높이에 그렸다. 에너지에 비례하는 간격은 그림 4에 있다. 아래 띠의 가로축은 로그 눈금이다. Paschen 계열과 Brackett 계열은 파장 범위가 겹친다.</figcaption>
</figure>

### G. 핵의 질량

1. 3.D는 핵이 멈춰 있다고 두었다. 실제로는 전자와 핵이 둘의 질량 중심 둘레를 같은 각속도로 돈다. 핵의 질량을 $$M$$이라 하면, 두 입자의 운동은 질량이 $$\mu$$인 입자 하나가 고정된 중심 둘레를 도는 문제와 같다.

$$\mu = \frac{m_eM}{m_e + M} = \frac{m_e}{1 + m_e/M}$$

2. 3.D의 식에서 $$m_e$$를 $$\mu$$로 바꾸면 에너지가 $$\mu/m_e$$배가 된다. Rydberg 상수도 같은 비로 준다.

$$R_M = \frac{R_\infty}{1 + m_e/M}$$

3. 세 핵의 값이다. $$R_\infty$$는 핵이 한없이 무거울 때의 값이다.

| 핵 | $$M/m_e$$ | $$R_M$$ (m⁻¹) | $$R_M/R_H$$ |
|---|---|---|---|
| ¹H | 1836.153 | 10 967 758.34 | 1 |
| ²H (D) | 3670.483 | 10 970 742.66 | 1.000 272 |
| ⁴He | 7294.300 | 10 972 227.35 | 1.000 407 |

4. 중수소의 선은 수소보다 $$2.72\times10^{-4}$$만큼 짧은 파장에 있다. Hα에서 0.1786 nm, Hβ에서 0.1323 nm, Hγ에서 0.1181 nm, Hδ에서 0.1116 nm다. Urey 등은 1932년에 수소의 Balmer 선 옆 이 위치에서 약한 선을 찾아 질량수 2인 수소를 발견했다(Urey 외 [[11]](#ref-11)) <span class="ref-unverified">(관측한 선과 수치는 원문 미확인)</span>.
5. He⁺는 $$Z = 2$$이므로 $$1/\lambda = 4R_{He}(1/n_1^2 - 1/n_2^2)$$다. $$n_1 = 4$$로 두면 $$R_{He}(1/2^2 - 1/(n_2/2)^2)$$이어서, $$n_2$$가 짝수인 선은 수소의 Balmer 선과 거의 같은 자리에 온다. 별 ζ Puppis에서 Pickering이 찾은 계열이 이것이다. 그때까지 수소의 선으로 여겨졌고, Bohr 1913 [[3]](#ref-3)은 헬륨의 선이라고 고쳐 적었다. 수소의 선과 정확히 겹치지 않는다는 지적에는 핵의 질량을 넣은 비 $$4R_{He}/R_H = 4.0016$$으로 답했다고 알려져 있다(Bohr 1913b [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인)</span>.

| He⁺ 전이 | 파장 (nm) | 가까운 수소선 (nm) | 차이 (nm) |
|---|---|---|---|
| 6 → 4 | 656.202 | Hα 656.470 | 0.267 |
| 7 → 4 | 541.312 | 없음 | |
| 8 → 4 | 486.076 | Hβ 486.274 | 0.198 |
| 9 → 4 | 454.294 | 없음 | |
| 10 → 4 | 433.996 | Hγ 434.173 | 0.177 |

6. 질량이 다른 핵은 선의 위치를 1만분의 몇만큼 옮긴다. 전하가 같은 동위원소를 분광학으로 가려낼 수 있는 까닭이다.

<figure>
<div class="nv-player" data-nv="bohr-isotope" aria-label="Animation: three dark strips for hydrogen, deuterium and singly ionized helium share one wavelength axis from 380 to 700 nanometres; the Balmer lines of hydrogen and deuterium look identical and every second helium-ion line of the series ending on n equals 4 falls on them; the axis then zooms in on the red line by a factor of about 570 until the window is 0.56 nanometres wide and three separate lines appear, hydrogen at 656.470, deuterium at 656.291 and the helium ion at 656.202"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 6. 수소, 중수소, He⁺의 선을 같은 파장 축에 놓고 Hα 근처를 확대한다. 380~700 nm 전체에서는 세 원자의 붉은 선이 한 선으로 보이고, 축을 약 570배 늘리면 핵의 질량 차이로 0.179 nm와 0.267 nm 떨어진 세 선으로 갈라진다.</figcaption>
</figure>

### H. 큰 n의 극한

Bohr 1913 [[3]](#ref-3)의 12~14쪽 논증이다.

1. 3.D.6에서 궤도 $$n$$의 회전 진동수는 다음과 같다.

$$f_n = \frac{1}{T_n} = \frac{2cR}{n^3}$$

2. 이웃한 궤도 사이의 전이 $$n \to n - 1$$에서 나오는 빛의 진동수는 3.E.1에서 나온다.

$$\nu = cR\left(\frac{1}{(n-1)^2} - \frac{1}{n^2}\right) = cR\,\frac{2n - 1}{n^2(n-1)^2}$$

3. 두 진동수의 비는 $$n$$만의 함수다. 빛의 진동수는 언제나 출발 궤도와 도착 궤도의 회전 진동수 사이에 있다.

$$\frac{\nu}{f_n} = \frac{n(2n-1)}{2(n-1)^2}, \qquad \frac{\nu}{f_{n-1}} = \frac{(2n-1)(n-1)}{2n^2}$$

| $$n$$ | $$\nu/f_n$$ | $$\nu/f_{n-1}$$ |
|---|---|---|
| 2 | 3.0000 | 0.3750 |
| 10 | 1.1728 | 0.8550 |
| 100 | 1.0152 | 0.9850 |
| 1000 | 1.0015 | 0.9985 |

4. $$n$$이 크면 두 비가 모두 1로 간다. 궤도가 크고 느린 영역에서는 진동수 조건이 주는 빛이 고전 전자기학이 말하는 회전 진동수의 빛과 같아진다. 낮은 진동수에서 고전 계산이 실험과 맞는다는 사실과 어긋나지 않는다.
5. Bohr는 이 요구를 거꾸로 썼다. 준위가 $$1/n^2$$ 꼴이라는 것(Balmer 식)과 큰 $$n$$에서 두 진동수가 같아야 한다는 것만으로 3.E.2의 $$R$$이 정해진다. 3.C.6의 "절반" 가정이 이 논증으로 대체된다.
6. $$n \to n - k$$의 전이는 큰 $$n$$에서 $$\nu \approx kf_n$$을 준다. 고전적으로 주기 운동이 내는 복사의 배진동에 해당한다.

<figure>
<div class="nv-player" data-nv="bohr-correspondence" aria-label="Animation: a graph with n from 2 to 1000 on a logarithmic horizontal axis and the ratio of the light frequency to the orbital frequency from 0 to 3.2 on the vertical axis; pairs of points appear for n equals 2, 3, 5, 10, 30, 100, 300 and 1000, the upper one for the orbit before the jump falling from 3 toward 1 and the lower one for the orbit after the jump rising from 0.375 toward 1; both meet the dashed line at 1, and the readout gives the two ratios and the three frequencies in hertz"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 7. \(n \to n - 1\) 전이에서 나오는 빛의 진동수를 출발 궤도와 도착 궤도의 회전 진동수로 나눈 값. \(n\)이 커지면 둘 다 1로 간다.</figcaption>
</figure>

### I. de Broglie의 정상파

1. Bohr 모형이 나오고 11년 뒤, de Broglie[[12]](#ref-12)는 운동량 $$p$$인 입자에 파장 $$\lambda = h/p$$의 파동이 따른다고 제안했다(NOTE 46-07-01의 3.A.2).
2. 각운동량 조건(3.C.3)에 $$mv = h/\lambda$$를 넣는다.

$$mvr = \frac{h}{\lambda}\,r = \frac{nh}{2\pi} \quad\Longrightarrow\quad 2\pi r = n\lambda$$

3. 궤도 둘레가 파장의 정수배다. 둘레를 한 바퀴 돈 파동이 제 꼬리와 같은 위상으로 이어지는 조건이다. 정수배가 아니면 바퀴마다 위상이 어긋나 서로 지운다.
4. 수소에서 $$\lambda_n = 2\pi r_n/n = 2\pi na_0$$다. $$n = 1$$에서 0.3325 nm로 궤도 둘레와 같다. 파장이 궤도의 크기와 같은 정도이므로, 전자의 위치를 궤도 위의 한 점으로 그리는 것 자체가 무리다(4.C.2).
5. 이 해석은 조건의 꼴을 바꿔 쓴 것이고 새 예측을 내지는 않는다. 파동이 따르는 방정식은 Schrödinger가 1926년에 세웠다(NOTE 46-07-01).

<figure>
<div class="nv-player" data-nv="bohr-standing" aria-label="Animation: a wave is wrapped around a dashed circular orbit for two successive laps, the first lap in one colour and the second in another, and the same two laps are drawn unrolled in a box on the right; when the circumference is exactly 3, 4, 5 or 6 wavelengths the two laps coincide and the readout says the wave closes on itself with angular momentum 3, 4, 5 or 6 h-bar; while the number of wavelengths slides between whole numbers the second lap separates from the first"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 8. 원 궤도를 따라 두 바퀴 감은 파동. 둘레가 파장의 정수배일 때만 둘째 바퀴가 첫 바퀴와 겹친다. 오른쪽은 같은 두 바퀴를 펴서 그린 것이다. 파동의 진폭은 보기 좋게 정한 값이다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 수치 대조

| 양 | 이 노트의 계산 | 기준값 |
|---|---|---|
| $$a_0$$ | $$5.291\,772\,105\times10^{-11}$$ m | $$5.291\,772\,105\,44\times10^{-11}$$ (CODATA 2022 [[14]](#ref-14)) |
| $$R_\infty$$ | 10 973 731.568 m⁻¹ | 10 973 731.568 157 (CODATA 2022 [[14]](#ref-14)) |
| $$hcR_\infty$$ | 13.605 693 123 eV | 13.605 693 122 990 (CODATA 2022 [[14]](#ref-14)) |
| $$1/\alpha$$ | 137.035 999 18 | 137.035 999 177 (CODATA 2022 [[14]](#ref-14)의 $$\alpha$$에서) |
| 수소의 이온화 에너지 $$hcR_H$$ | 13.598 287 eV | 13.598 434 6 (NIST ASD [[13]](#ref-13)) |
| Hα, 진공 | 656.4696 nm | 656.4632 (NIST ASD [[13]](#ref-13), $$n = 3 \to 2$$ 평균 Ritz 값) |
| Hβ, 진공 | 486.2738 nm | 486.2691 (같음) |
| Hγ, 진공 | 434.1730 nm | 434.1691 (같음) |
| Paschen α, 진공 | 1875.627 nm | 1875.6096 (같음) |
| Brackett α, 진공 | 4052.282 nm | 4052.269 (같음) |
| Hα의 H − D 간격 | 0.1786 nm | 0.178 569 (NIST ASD [[13]](#ref-13), 2p₁/₂–3d₃/₂ 성분끼리) |
| Bohr의 상수로 계산한 $$2a$$ | $$1.09\times10^{-8}$$ cm | $$1.1\times10^{-8}$$ (Bohr 1913 [[3]](#ref-3)) |
| 같은 상수의 회전 진동수 | $$6.21\times10^{15}$$ s⁻¹ | $$6.2\times10^{15}$$ (Bohr 1913 [[3]](#ref-3)) |
| 같은 상수의 $$W/e$$ | 12.9 V | 13 (Bohr 1913 [[3]](#ref-3)) |

1. 처음 네 줄은 $$h$$, $$c$$, $$e$$, $$m_e$$, $$\varepsilon_0$$에서 3.D와 3.E의 식으로 계산했다. 기준값과 끝자리까지 같다. CODATA의 $$R_\infty$$와 $$a_0$$가 같은 식으로 묶여 있으므로 당연한 일치이고, 식을 옳게 옮겼다는 확인이다.
2. 파장과 이온화 에너지는 NIST 값과 $$3\times10^{-6}$$에서 $$1.1\times10^{-5}$$까지 다르다. 계산값이 항상 길다. 모형에 없는 미세 구조(상대론과 스핀)가 준위를 $$\alpha^2 = 5\times10^{-5}$$의 몇 분의 1만큼 낮추고, 낮은 준위일수록 더 낮추기 때문이다. $$n = 1$$의 이온화 에너지에서 차이는 $$1.08\times10^{-5}$$, 0.147 meV다.
3. NIST ASD[[13]](#ref-13)는 미세 구조로 갈라진 성분을 따로 싣고, 주양자수만으로 묶은 평균값도 싣는다. 표의 기준값은 평균값이다. 같은 미세 구조 성분끼리 비교한 H − D 간격은 미세 구조가 상쇄되어 넷째 자리까지 맞는다.
4. 마지막 세 줄은 전사본에서 빠진 Bohr의 식 (3)을 $$W = 2\pi^2me^4/h^2$$, $$\omega = 4\pi^2me^4/h^3$$, $$2a = h^2/2\pi^2me^2$$으로 두고 원문의 상수를 넣은 값이다. 원문의 세 수치와 맞으므로 식을 옳게 복원한 것으로 본다.
5. 그림의 JavaScript는 같은 상수에서 같은 값을 계산한다. Node.js에서 `NotesViz.bohr`의 함수를 불러 표의 계산값과 대조했다.

### B. Balmer의 상수

1. Balmer의 $$h = 3645.6$$ Å을 지금의 값과 견준다. $$4/R_H = 364.705$$ nm는 진공 값이고, 공기 중에서는 364.60 nm다(굴절률 1.000 285는 가까운 수소선의 NIST 진공·공기 파장 비에서 이어 잡은 어림값).
2. Balmer의 값은 이보다 $$1.1\times10^{-4}$$ 작다. 식의 잘못이 아니라 파장 눈금의 차이다. Balmer가 쓴 Ångström의 네 파장을 NIST의 공기 중 관측값(656.279, 486.135, 434.047, 410.173 nm)으로 나누면 0.99989, 0.99987, 0.99991, 0.99987이다. 네 선 모두 같은 비율로 짧게 적혀 있다.
3. 눈금의 차이는 네 선에 똑같이 들어가므로 식의 꼴과는 무관하다. 식과 Ångström의 측정은 $$2.4\times10^{-5}$$ 안에서 맞는다(3.A.4).

### C. 모형의 한계

1. 바닥 상태의 각운동량. 모형은 $$n = 1$$에 궤도 각운동량 $$\hbar$$를 준다. 양자역학에서 수소의 바닥 상태(1s)는 궤도 각운동량이 0이다. 에너지 식은 같고 각운동량의 배정이 다르다.
2. 궤도. 양자역학에는 전자의 경로가 없고 확률 밀도가 있다. 1s 상태에서 전자를 발견할 확률이 가장 큰 거리는 $$a_0$$이고 거리의 평균은 $$1.5a_0$$다. $$a_0$$는 원자 크기의 눈금으로 남았다.
3. 준위의 수. 모형은 $$n$$마다 궤도 하나를 준다. 실제로는 에너지가 같은 상태가 $$n^2$$개(스핀까지 $$2n^2$$개) 있고, 이것이 주기율표의 주기 길이를 정한다.
4. 미세 구조. Hα는 0.02 nm 안에 여러 성분이 모인 선이다(NIST ASD[[13]](#ref-13)에는 일곱 성분이 실려 있다). 상대론과 스핀에서 오는 갈라짐이고 Dirac 방정식이 준다(NOTE 31-15-01의 3.C).
5. 선의 세기. 어느 전이가 강하고 어느 전이가 금지되는지 모형은 말하지 않는다.
6. 전자가 둘 이상인 원자. 헬륨의 준위부터 맞지 않는다. 전자 사이의 반발과 스핀을 다룰 방법이 모형에 없다.
7. 가정의 근거. 정상 상태에서 왜 복사하지 않는지, 전이가 언제 어떻게 일어나는지는 가정으로만 주어진다. Bohr 1913 [[3]](#ref-3)도 계산에 "역학적 기초가 있다고 할 수 없다"고 적었다.
8. 그래도 남은 것이 있다. 에너지 준위가 불연속이라는 것, 빛의 진동수가 준위의 차이로 정해진다는 것($$h\nu = E_i - E_f$$), 수소꼴 원자의 준위 식 $$E_n = -hcRZ^2/n^2$$, 큰 양자수에서 고전 결과로 이어져야 한다는 요구는 양자역학에서도 그대로 성립한다. Schrödinger는 1926년의 첫 논문에서 파동 방정식으로 같은 준위 식을 얻었다(NOTE 46-07-01의 3.I.2).

## 5. 종료

### A. 결과 정리

1. 수소의 선 스펙트럼은 Balmer 식 $$\lambda = h\,m^2/(m^2 - 4)$$를 따르고, 식의 상수는 계열 한계다.
2. 고전 전자기학에서 핵 둘레의 전자는 $$1.56\times10^{-11}$$초에 핵으로 떨어지며 연속 스펙트럼을 낸다. 실제 원자와 맞지 않는다.
3. 정상 상태, 진동수 조건, 각운동량 $$n\hbar$$의 세 가정에서 $$r_n = n^2a_0$$, $$v_n = \alpha c/n$$, $$E_n = -13.606\ \mathrm{eV}/n^2$$이 나온다.
4. 준위의 차이가 Rydberg 식을 주고, Rydberg 상수가 $$m_ee^4/8\varepsilon_0^2h^3c$$로 정해진다. 핵의 질량을 넣으면 NIST의 파장과 $$10^{-5}$$ 안에서 맞고, 수소와 중수소, 수소와 He⁺의 선 간격을 준다.
5. 큰 $$n$$에서 전이의 진동수는 회전 진동수와 같아진다. 각운동량 조건은 궤도 둘레가 de Broglie 파장의 정수배라는 조건과 같다.
6. 궤도의 그림, 바닥 상태의 각운동량, 미세 구조, 선의 세기, 다전자 원자는 모형 밖이다. 준위 식과 진동수 조건은 양자역학에 그대로 남았다.

### B. 후속 작업

1. 구좌표에서 Schrödinger 방정식을 풀어 얻는 수소 원자의 궤도. 4.C.1~4.C.3의 내용이 나온다.
2. 전자 충돌로 준위의 불연속을 직접 보인 Franck-Hertz 실험.
3. 특성 X선의 진동수가 $$(Z - 1)^2$$에 비례한다는 Moseley 법칙. 3.E의 식을 무거운 원자의 안쪽 전자에 쓴 것이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | LaTeX 노트 | 필자의 강의 노트 `chem/basic/emwave-chem`(원자 스펙트럼, Bohr의 원자 모델)과 `chem/basic/atomic-structure`(Bohr의 원자 모델, de Broglie의 물질파). 3.D와 3.E의 유도 순서 |
| <span id="ref-2">[2]</span> | Balmer | Balmer, J. J. (1885). Notiz über die Spectrallinien des Wasserstoffs. *Ann. Phys.* 261(5), 80–87. doi:10.1002/andp.18852610506. archive.org의 스캔본(Wied. Ann. 25권 5호)으로 80~82쪽을 읽었다. 3.A의 식과 수치 |
| <span id="ref-3">[3]</span> | Bohr 1913 | Bohr, N. (1913). On the constitution of atoms and molecules. *Phil. Mag.* (6) 26(151), 1–25. doi:10.1080/14786441308634955. 서지는 Crossref에서 확인. 본문은 chemteam.info의 전사본(Chem-History/Bohr/Bohr-1913a.html)으로 읽었다. 전사본에는 수식이 빠져 있어, 식 (3)과 식 (4)는 본문에 적힌 수치를 다시 계산해 맞는 것을 확인했다(4.A) |
| <span id="ref-4">[4]</span> | Bohr 1913b | Bohr, N. (1913). The Spectra of Helium and Hydrogen. *Nature* 92(2295), 231–232. doi:10.1038/092231d0. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.G.5의 내용은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Rydberg | Rydberg, J. R. (1890). On the structure of the line-spectra of the chemical elements. *Phil. Mag.* (5) 29(179), 331–337. doi:10.1080/14786449008619945. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | Lyman | Lyman, T. (1906). The Spectrum of Hydrogen in the Region of Extremely Short Wave-Lengths. *Astrophys. J.* 23, 181. doi:10.1086/141330. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Paschen | Paschen, F. (1908). Zur Kenntnis ultraroter Linienspektra. I. *Ann. Phys.* 332(13), 537–570. doi:10.1002/andp.19083321303. 서지는 Crossref에서 확인. Bohr 1913이 이 논문의 적외선 계열을 $$n_1 = 3$$으로 인용한 것을 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | Brackett | Brackett, F. S. (1922). Visible and Infra-Red Radiation of Hydrogen. *Astrophys. J.* 56, 154. doi:10.1086/142697. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-9">[9]</span> | Pfund | Pfund, A. H. (1924). The Emission of Nitrogen and Hydrogen in the Infrared. *J. Opt. Soc. Am.* 9(3), 193. doi:10.1364/JOSA.9.000193. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-10">[10]</span> | Humphreys | Humphreys, C. J. (1953). The sixth series in the spectrum of atomic hydrogen. *J. Res. Natl. Bur. Stand.* 50(1), 1. doi:10.6028/jres.050.001. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-11">[11]</span> | Urey 외 | Urey, H. C., Brickwedde, F. G. & Murphy, G. M. (1932). A Hydrogen Isotope of Mass 2. *Phys. Rev.* 39(1), 164–165. doi:10.1103/PhysRev.39.164. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.G.4의 내용은 원문 미확인)</span> |
| <span id="ref-12">[12]</span> | de Broglie | de Broglie, L. (1925). Recherches sur la théorie des Quanta. *Ann. Phys. (Paris)* 10(3), 22–128. doi:10.1051/anphys/192510030022. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-13">[13]</span> | NIST ASD | Kramida, A., Ralchenko, Yu., Reader, J. & NIST ASD Team. *NIST Atomic Spectra Database*, physics.nist.gov/asd. H I과 D I의 선 파장(Ritz 값), H의 이온화 에너지를 2026-12-03에 조회했다 <span class="ref-unverified">(저자 표기와 판 번호 미확인)</span> |
| <span id="ref-14">[14]</span> | CODATA 2022 | $$h = 6.626\,070\,15\times10^{-34}$$ J·s, $$c = 299\,792\,458$$ m/s, $$e = 1.602\,176\,634\times10^{-19}$$ C(셋은 정의값), $$m_e = 9.109\,383\,7139\times10^{-31}$$ kg, $$\varepsilon_0 = 8.854\,187\,8188\times10^{-12}$$ F/m, $$a_0 = 5.291\,772\,105\,44\times10^{-11}$$ m, $$R_\infty = 10\,973\,731.568\,157$$ m⁻¹, $$hcR_\infty = 13.605\,693\,122\,990$$ eV, $$\alpha = 7.297\,352\,5643\times10^{-3}$$, $$m_p/m_e = 1836.152\,673\,426$$, $$m_d/m_e = 3670.482\,967\,655$$, $$m_\alpha/m_e = 7294.299\,541\,71$$. NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). Bohr가 출발점으로 삼은 핵 모형 |
| NOTE 31-10-02 | [Millikan 기름방울 실험]({{ '/notes/millikan-oil-drop-experiment/' | relative_url }}). $$e$$의 측정. 1913년 무렵의 값 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). $$h$$의 도입과 $$E = h\nu$$ |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). de Broglie 관계와, 이 모형을 대신한 파동 방정식 |
| NOTE 31-15-01 | [상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}). 3.A가 이 노트의 두 조건에 상대론적 운동량을 넣은 계산이다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-bohr.js' | relative_url }}"></script>
