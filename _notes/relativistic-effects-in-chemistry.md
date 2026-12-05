---
note: "31-15-01"
subject: Chemistry
order: 47
date: 2026-12-03
title: "상대론적 효과"
tags: [Chemistry, Physical Chemistry, Relativistic Effects, Dirac Equation, Gold, Mercury, Spin-Orbit Coupling, Inert Pair Effect, JavaScript, Simulation]
description: "원자 번호 Z인 핵 가까이에서 1s 전자의 속력은 빛의 속력의 Zα배이고, 금(Z = 79)에서 0.58c다. 이 속력에서 s 궤도와 p₁/₂ 궤도는 수축하며 안정해지고, 그 가림을 받는 d·f 궤도는 팽창하며, 궤도 각운동량이 있는 준위는 스핀-궤도 결합으로 갈라진다. 빛의 속력을 무한대에서 실제 값까지 바꾸는 원자 계산으로 금의 6s 궤도가 17 % 수축함을 확인하고, 금의 색, 수은의 낮은 녹는점, 비활성 전자쌍 효과를 측정값과 맞춰 본다. 란타넘족 수축과는 원인이 다르다."
prerequisites: [special-relativity, schrodinger-equation]
related: [bohr-model, lorentz-transformation, length-contraction-and-time-dilation, rutherford-scattering-nuclear-vs-plum-pudding, planck-constant, bloch-theorem]
---

NOTE 31-15-01 · 상대론적 효과
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 무거운 원자의 안쪽 전자가 빛의 속력에 견줄 만큼 빠르다는 것을 Bohr 모형에 상대론적 운동량을 넣어 보인다.

$$\frac{v}{c} = Z\alpha, \qquad \gamma = \frac{1}{\sqrt{1 - (Z\alpha)^2}}, \qquad r = \frac{a_0}{Z\gamma}$$

2. Dirac 방정식의 수소꼴 해에서 1s 궤도의 수축과 $$n = 2$$ 준위의 갈라짐을 계산한다.
3. 다전자 원자에서 나타나는 세 가지 효과(s·p 궤도의 수축, d·f 궤도의 팽창, 스핀-궤도 갈라짐)를 구분하고, 빛의 속력을 바꾸는 원자 계산으로 크기를 확인한다.
4. 금의 색, 수은의 녹는점, 비활성 전자쌍 효과를 측정값에 대어 보고, 란타넘족 수축과의 차이를 밝힌다.
5. H에서 Ra까지 25개 원자를 같은 방법으로 계산해, 효과가 원자 번호에 따라 커지는 모습을 가벼운 원소부터 비교한다.

### B. 적용 범위

1. 3.A~3.C는 전자 하나와 점 핵으로 된 수소꼴 이온이다. 닫힌 꼴의 식이 있어 수치로 바로 확인할 수 있다.
2. 3.D 이후의 다전자 원자는 Hartree-Fock 계산과 측정값으로 다룬다. Dirac 방정식의 유도, 4성분 파동함수의 구조, 전자 상관은 다루지 않는다.
3. 3.D의 계산은 스핀에 의존하지 않는 상대론 항만 넣은 것이다. 스핀-궤도 갈라짐은 3.C의 수소꼴 식과 3.I의 측정값으로 따로 다룬다.
4. 고체와 액체의 성질(금의 반사율, 수은의 녹는점)은 원자 한 개의 계산에서 바로 나오지 않는다. 이 노트는 원자 수준의 원인을 계산하고, 응집 상태의 정량 결과는 문헌 값을 인용한다.
5. 특수상대성이론만 쓴다. 원자 안에서 중력의 효과는 무시할 만큼 작다.

### C. 결과 요약

1. 수소꼴 이온의 1s 전자는 $$v/c = Z\alpha$$로 움직인다. 금에서 0.576, 수은에서 0.584다. 이때 $$\gamma$$는 각각 1.224, 1.232이고 Bohr 궤도 반지름은 $$1/\gamma$$배(0.817, 0.812)로 줄어든다(그림 1).
2. Dirac 방정식의 1s 해에서 평균 반지름은 Schrödinger 값의 $$(1 + 2/\gamma)/3$$배다. 금에서 0.878이다(그림 2). 결합 에너지는 금에서 84.9 keV가 93.5 keV로 10.1 % 커진다.
3. $$n = 2$$ 준위는 $$j = 1/2$$(2s₁/₂, 2p₁/₂)과 $$j = 3/2$$(2p₃/₂)로 갈라진다. 갈라짐은 $$(Z\alpha)^4mc^2/32$$에서 시작해 $$Z^4$$보다 빠르게 커지고, $$Z = 79$$에서 2.24 keV다(그림 3).
4. 금 원자의 Hartree-Fock 계산에서 빛의 속력을 무한대에서 실제 값으로 바꾸면 6s 궤도의 평균 반지름은 3.69 $$a_0$$에서 3.06 $$a_0$$로 17 % 줄고, 궤도 에너지는 −6.04 eV에서 −7.95 eV로 내려간다. 5d 궤도는 2.6 % 팽창하고 −14.17 eV에서 −12.34 eV로 올라간다(그림 4).
5. 같은 계산에서 11족과 12족의 이온화 에너지는 상대론을 넣어야 6주기에서 다시 커진다. 측정값은 Ag 7.58 eV, Au 9.23 eV, Cd 8.99 eV, Hg 10.44 eV다(그림 5).
6. 금의 반사율은 광자 에너지 2.47 eV(파장 502 nm)에서 0.5 아래로 떨어지고, 은은 3.78 eV(328 nm, 자외선)까지 0.5 위에 머문다(그림 6). 금 원자의 5d–6s 간격이 상대론으로 좁아진 결과다.
7. 13족 바닥 항의 스핀-궤도 갈라짐은 B의 0.0019 eV에서 Tl의 0.966 eV까지 대략 $$Z^{2.2}$$로 커진다(그림 7).
8. 상대론을 빼고 계산하면 금의 6s 반지름(3.69 $$a_0$$)은 은의 5s 반지름(3.66 $$a_0$$)과 거의 같다. 여기까지가 란타넘족 수축이 하는 일이고, 금이 은보다 작아지는 것은 상대론적 수축 때문이다(3.J).
9. H에서 Ra까지 25개 원자의 계산에서 원자가 s 궤도의 수축은 Li 0.007 %, Na 0.13 %, K 0.37 %, Rb 1.5 %, Cs 3.5 %, Fr 10.5 %로 대략 $$Z^2$$에 비례해 커진다. Cu 2.1 %, Ag 5.5 %, Au 16.9 %는 같은 주기의 1족보다 네 배에서 여섯 배 크다(그림 8). 1s 궤도 에너지의 변화는 수소꼴 식을 따라 Ra에서 13.5 %에 이른다(그림 9).

## 2. 준비 정보

### A. 필요한 개념

1. Lorentz 인자 $$\gamma = 1/\sqrt{1 - \beta^2}$$, $$\beta = v/c$$(NOTE 48-10-01의 3.D).
2. 상대론적 운동량과 에너지 $$\mathbf{p} = \gamma m\mathbf{v}$$, $$E = \gamma mc^2$$, $$E^2 = (pc)^2 + (mc^2)^2$$(NOTE 48-10-01의 3.E).
3. Schrödinger 방정식과 정상 상태(NOTE 46-07-01의 3.C, 3.G). 그 방정식은 $$E = p^2/2m + V$$에서 출발하므로 $$v \ll c$$에서만 쓴다(NOTE 46-07-01의 4.C.2).
4. 수소 원자의 궤도 이름. 주양자수 $$n$$, 궤도 각운동량 $$l$$(s, p, d, f는 $$l = 0, 1, 2, 3$$), 스핀 $$1/2$$. 전체 각운동량 양자수는 $$j = l \pm 1/2$$이고 아래 첨자로 적는다(2p₁/₂, 2p₃/₂).
5. 미세 구조 상수와 원자 단위.

$$\alpha = \frac{e^2}{4\pi\varepsilon_0\hbar c} = 7.297\,352\,5643\times10^{-3} \approx \frac{1}{137.036}, \qquad a_0 = \frac{\hbar}{m\alpha c} = 0.529\,177\ \text{Å}$$

Rydberg 에너지는 $$\alpha^2mc^2/2 = 13.6057$$ eV, Hartree 에너지는 그 두 배인 27.2114 eV다.

6. Hartree-Fock 방법과 Koopmans 정리. 전자 하나가 나머지 전자의 평균 장 안에서 움직인다고 보고 궤도를 구한다. 채워진 궤도의 에너지 $$\varepsilon$$에 대해 $$-\varepsilon$$이 그 전자를 떼어 내는 이온화 에너지의 근사값이다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 수소꼴 식(그림 1~3)을 페이지를 열 때 계산하고, 원자 계산 결과와 측정값(그림 4~7)을 SVG로 그린다 |
| Python, PySCF [[17]](#ref-17) 2.15.1 | 3.D와 3.K의 원자 Hartree-Fock 계산. 노트 작성 때 한 번 계산 |
| Python, NumPy, SciPy | 4.A의 대조 계산(Dirac 1s 해의 대입, 수치 적분) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-relchem.js`]({{ '/assets/js/notesviz-relchem.js' | relative_url }}) | `rc-speed`, `rc-radial`, `rc-levels`, `rc-light-speed`, `rc-ionization`, `rc-reflectance`, `rc-spin-orbit`, `rc-trend-valence`, `rc-trend-core` 장면과 그 자료 |
| [`x2c_sweep.py`]({{ '/files/blog/relativistic-effects-in-chemistry/x2c_sweep.py' | relative_url }}) | 빛의 속력을 바꿔 가며 원자 Hartree-Fock 계산을 하는 스크립트 |
| [`hf_orbitals.json`]({{ '/files/blog/relativistic-effects-in-chemistry/hf_orbitals.json' | relative_url }}) | 3.D의 여섯 원자와 3.K의 25개 원자의 궤도 에너지, 평균 반지름, 전체 에너지 |

## 3. 절차

### A. 1s 전자의 속력

1. 전하 $$Ze$$인 핵 둘레를 전자 하나가 원 궤도로 돈다고 둔다. Bohr 모형의 두 조건(NOTE 31-10-03의 3.D.1)을 쓰되, 운동량에 $$p = \gamma mv$$를 넣는다(2.A.2).
2. 원운동에서 운동량의 변화율은 크기가 $$pv/r$$이다. 이것이 Coulomb 힘과 같다.

$$\frac{\gamma mv^2}{r} = \frac{Ze^2}{4\pi\varepsilon_0r^2}$$

3. 각운동량은 $$\hbar$$의 정수배다.

$$\gamma mvr = n\hbar, \qquad n = 1, 2, 3, \ldots$$

4. 첫 식의 양변에 $$r^2$$을 곱하면 좌변이 $$(\gamma mvr)v = n\hbar v$$다. 속력에서 $$\gamma$$와 $$m$$이 빠진다.

$$v = \frac{Ze^2}{4\pi\varepsilon_0\,n\hbar} = \frac{Z\alpha c}{n}$$

속력은 비상대론적 Bohr 모형과 같은 값이다. $$n = 1$$에서 $$\beta = Z\alpha$$다.

5. 반지름은 3의 식에서 나온다. 비상대론 값 $$n^2a_0/Z$$의 $$1/\gamma$$배다.

$$r = \frac{n\hbar}{\gamma mv} = \frac{n^2a_0}{Z\gamma}$$

6. 에너지는 $$E = \gamma mc^2$$에 퍼텐셜 에너지를 더한 것이다. 2의 식에서 퍼텐셜 에너지는 $$-\gamma mv^2$$이다.

$$E = \gamma mc^2 - \gamma mv^2 = \gamma mc^2(1 - \beta^2) = \frac{mc^2}{\gamma} = mc^2\sqrt{1 - (Z\alpha)^2} \qquad (n = 1)$$

7. $$n = 1$$의 값을 원소별로 적는다.

| $$Z$$ | 원소 | $$v/c = Z\alpha$$ | $$\gamma$$ | $$r/r_\text{NR} = 1/\gamma$$ |
|---|---|---|---|---|
| 1 | H | 0.0073 | 1.0000 | 1.0000 |
| 29 | Cu | 0.2116 | 1.0232 | 0.9774 |
| 47 | Ag | 0.3430 | 1.0646 | 0.9393 |
| 79 | Au | 0.5765 | 1.2238 | 0.8171 |
| 80 | Hg | 0.5838 | 1.2317 | 0.8119 |
| 118 | Og | 0.8611 | 1.9667 | 0.5085 |

8. $$\gamma$$가 1에서 1 % 벗어나는 속력은 $$\beta = 0.14$$다(NOTE 48-10-01의 3.D.4). $$Z\alpha = 0.14$$는 $$Z = 19$$에 해당한다. 칼륨보다 무거운 원자의 1s 전자에서는 Schrödinger 방정식의 전제 $$v \ll c$$가 1 % 수준에서 이미 어긋난다.
9. $$Z\alpha \ge 1$$, 곧 $$Z \ge 138$$이면 $$\gamma$$에 실수 값이 없다. 점 핵 모형의 한계다(4.B.1).

<figure>
<div class="nv-player" data-nv="rc-speed" aria-label="Animation: a marker sweeps the atomic number Z from 1 to 118; the upper graph shows the speed of the 1s electron in units of the speed of light, a straight line Z alpha reaching 0.86 at Z equals 118, and the Lorentz factor gamma rising from 1 to 1.97; the lower graph shows the ratio of the relativistic to the non-relativistic radius, a dashed curve 1 over gamma for the Bohr orbit and a solid curve for the mean radius of the Dirac 1s state, which lies above it; the readout gives Z, the element symbol, the speed, gamma and the two ratios, for gold 0.576, 1.224, 0.817 and 0.878"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 수소꼴 이온에서 1s 전자의 속력 \(v/c = Z\alpha\)와 \(\gamma\)(위), 상대론을 넣었을 때 반지름이 줄어드는 비(아래). 파선은 Bohr 궤도의 \(1/\gamma\), 실선은 Dirac 1s 상태의 평균 반지름의 비 \((1 + 2/\gamma)/3\)다(3.B.5).</figcaption>
</figure>

### B. Dirac 방정식의 1s 해

1. Bohr 모형은 궤도를 가정한 모형이다. 전자의 상대론적 파동 방정식은 Dirac 방정식이다(Dirac 1928 [[1]](#ref-1)). 이 노트에서는 유도하지 않고, 점 핵의 Coulomb 퍼텐셜에서 알려진 해를 받아 쓴 뒤 4.A에서 방정식에 넣어 확인한다.
2. 아래에서 $$s = \sqrt{1 - (Z\alpha)^2}$$로 쓴다. 3.A의 $$1/\gamma$$와 같은 양이다.
3. 1s 상태(1s₁/₂)의 에너지는 정지 에너지를 포함해 다음과 같다. 3.A.6의 Bohr 값과 정확히 같다.

$$E_{1s} = mc^2\,s = mc^2\sqrt{1 - (Z\alpha)^2}$$

$$Z\alpha$$가 작을 때 전개하면 첫 항이 정지 에너지, 둘째 항이 Schrödinger 값, 셋째 항이 상대론 보정이다.

$$E_{1s} = mc^2 - \frac{(Z\alpha)^2}{2}\,mc^2 - \frac{(Z\alpha)^4}{8}\,mc^2 - \cdots$$

4. 반지름 방향의 확률 밀도는 Schrödinger 해의 $$r^2$$ 자리에 $$r^{2s}$$가 들어간 꼴이다. $$\Gamma$$는 감마 함수다.

$$P_\text{Dirac}(r) = \frac{(2Z/a_0)^{2s + 1}}{\Gamma(2s + 1)}\,r^{2s}\,e^{-2Zr/a_0}, \qquad P_\text{NR}(r) = 4\left(\frac{Z}{a_0}\right)^3 r^2\,e^{-2Zr/a_0}$$

$$s < 1$$이므로 밀도가 핵 쪽으로 옮겨 간다. $$c \to \infty$$이면 $$s \to 1$$이고 두 식이 같아진다.

5. 밀도가 가장 큰 반지름과 평균 반지름은 다음과 같다.

$$r_\text{peak} = \frac{s\,a_0}{Z}, \qquad \langle r\rangle = \frac{(1 + 2s)\,a_0}{2Z}, \qquad \frac{\langle r\rangle}{\langle r\rangle_\text{NR}} = \frac{1 + 2s}{3}$$

봉우리의 위치는 Bohr 궤도와 같은 비 $$s$$로 줄지만, 평균 반지름은 그보다 덜 준다.

6. 원소별 값이다. 결합 에너지는 $$mc^2 - E_{1s}$$다.

| $$Z$$ | 원소 | $$\langle r\rangle/\langle r\rangle_\text{NR}$$ | 결합 에너지, Schrödinger (keV) | 결합 에너지, Dirac (keV) | 비 |
|---|---|---|---|---|---|
| 1 | H | 1.0000 | 0.0136 | 0.0136 | 1.0000 |
| 29 | Cu | 0.9849 | 11.442 | 11.573 | 1.0115 |
| 47 | Ag | 0.9596 | 30.055 | 30.995 | 1.0313 |
| 79 | Au | 0.8781 | 84.913 | 93.460 | 1.1007 |
| 80 | Hg | 0.8746 | 87.076 | 96.116 | 1.1038 |
| 118 | Og | 0.6723 | 189.45 | 251.18 | 1.3259 |

이 값은 전자가 하나뿐인 이온의 것이다. 중성 원자에서는 다른 전자의 가림 때문에 1s 결합 에너지가 이보다 작다.

<figure>
<div class="nv-player" data-nv="rc-radial" aria-label="Animation: radial probability density of the 1s state of a hydrogen-like ion against the scaled radius Z r over a0; the dashed curve is the Schrödinger density, which peaks at 1 and has mean radius 1.5 on this scale for every Z; the filled solid curve is the Dirac density, which starts on top of the dashed curve at Z equals 1 and moves towards the nucleus and grows taller as Z rises to 118; a dotted line marks the Dirac mean radius moving from 1.5 to 1.01; the readout gives Z, the element, Z alpha, and the peak position and mean radius, for gold 0.817 and 1.317"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 수소꼴 이온 1s 상태의 반지름 방향 확률 밀도. 가로축은 \(Zr/a_0\)여서 Schrödinger 해(파선)는 \(Z\)와 무관하게 같은 곡선이다. Dirac 해(실선)는 \(Z\)가 커질수록 핵 쪽으로 옮겨 간다. 세로 점선은 각 해의 평균 반지름이다.</figcaption>
</figure>

### C. 스핀-궤도 갈라짐

1. Schrödinger 방정식에서 수소꼴 이온의 에너지는 $$n$$에만 의존한다. $$n = 2$$의 2s와 2p는 에너지가 같다.

$$E_n^\text{NR} = -\frac{Z^2}{n^2}\cdot 13.6057\ \text{eV}$$

2. Dirac 방정식에서 에너지는 $$n$$과 $$j$$에 의존한다. $$n = 2$$의 값은 다음과 같다.

$$E(2s_{1/2}) = E(2p_{1/2}) = mc^2\sqrt{\frac{1 + s}{2}}, \qquad E(2p_{3/2}) = mc^2\sqrt{1 - \frac{(Z\alpha)^2}{4}}$$

3. 2p 준위는 $$j = 1/2$$과 $$j = 3/2$$로 갈라진다. 전자의 스핀과 궤도 운동이 결합해 생기는 차이여서 스핀-궤도 갈라짐이라 한다. 전개의 첫 항은 다음과 같다.

$$E(2p_{3/2}) - E(2p_{1/2}) = \frac{(Z\alpha)^4}{32}\,mc^2 + \cdots$$

4. 결합 에너지에 대한 갈라짐의 비는 $$(Z\alpha)^2$$ 정도다. 가벼운 원자에서는 스펙트럼선의 미세 구조로만 보이고, 무거운 원자에서는 결합 에너지 자체와 견줄 만해진다.

| $$Z$$ | 원소 | Schrödinger $$n = 2$$ (keV) | 2s₁/₂, 2p₁/₂ (keV) | 2p₃/₂ (keV) | 갈라짐 (eV) | $$(Z\alpha)^4mc^2/32$$ (eV) |
|---|---|---|---|---|---|---|
| 1 | H | −0.0034 | −0.0034 | −0.0034 | 0.000 045 | 0.000 045 |
| 29 | Cu | −2.861 | −2.902 | −2.869 | 33.0 | 32.0 |
| 47 | Ag | −7.514 | −7.808 | −7.570 | 238.6 | 221.0 |
| 79 | Au | −21.228 | −23.925 | −21.689 | 2236.5 | 1763.8 |
| 80 | Hg | −21.769 | −24.622 | −22.254 | 2368.5 | 1854.8 |
| 118 | Og | −47.361 | −67.215 | −49.787 | 17 428 | 8779 |

5. 두 가지를 읽을 수 있다. $$j = 1/2$$ 준위(2s₁/₂, 2p₁/₂)가 $$j = 3/2$$ 준위보다 훨씬 많이 내려간다. 그리고 높은 $$Z$$에서 갈라짐은 첫 항 $$Z^4$$보다 빠르게 커진다.
6. 수소꼴 이온에서 2s₁/₂과 2p₁/₂의 에너지가 같은 것은 Dirac 방정식과 점 핵 Coulomb 퍼텐셜의 성질이다. 다전자 원자에서는 가림 때문에 s와 p의 에너지가 처음부터 다르다.

<figure>
<div class="nv-player" data-nv="rc-levels" aria-label="Animation: energies of the n equals 2 levels of a hydrogen-like ion divided by Z squared times 13.6 electronvolts, against Z from 1 to 118; the Schrödinger value is a dashed horizontal line at minus 0.25; the Dirac 2p three-halves level falls slowly to minus 0.263 and the 2s one-half and 2p one-half level falls faster to minus 0.355; a marker sweeps Z and a level diagram on the right shows the two Dirac levels moving apart below the dashed line; the readout gives the two energies in kiloelectronvolts and their difference, 2237 electronvolts at Z equals 79"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 수소꼴 이온의 \(n = 2\) 준위를 \(Z^2 \times 13.6\) eV로 나눈 값. Schrödinger 방정식에서는 모든 \(Z\)에서 \(-0.25\)다(파선). Dirac 방정식에서는 \(j = 1/2\) 준위와 \(j = 3/2\) 준위가 서로 다른 빠르기로 내려간다. 오른쪽은 같은 세로 눈금의 준위 그림이다.</figcaption>
</figure>

### D. 다전자 원자의 세 가지 효과

1. Dirac은 1929년에 상대론이 높은 속력의 입자에서만 문제가 되므로 원자와 분자의 구조, 보통의 화학 반응을 다루는 데는 중요하지 않다고 썼다(Dirac 1929 [[2]](#ref-2)). 화학 결합에 참여하는 원자가 전자는 느리다는 판단이었다. 무거운 원소에서 이 판단은 맞지 않는다.
2. 다전자 원자에서 상대론이 궤도에 주는 영향은 세 가지로 나눈다(Pyykkö 1988 [[4]](#ref-4)).

| 효과 | 받는 궤도 | 결과 |
|---|---|---|
| 직접 효과 | s, p₁/₂ | 수축하고 에너지가 내려간다 |
| 간접 효과 | d, f | 팽창하고 에너지가 올라간다 |
| 스핀-궤도 갈라짐 | $$l \ge 1$$인 모든 궤도 | $$j = l - 1/2$$과 $$j = l + 1/2$$로 갈라진다 |

3. 직접 효과는 3.A~3.B와 같은 원인이다. 핵 가까이에서 전자가 빨라지는 영역에 밀도가 있는 궤도가 받는다. 6s 같은 원자가 s 궤도도 안쪽 마디를 거쳐 핵 근처까지 들어가므로, 주양자수가 커도 이 효과가 남는다.
4. 간접 효과는 가림에서 온다. 안쪽의 s, p 궤도가 수축하면 핵전하를 더 잘 가린다. d, f 궤도는 원심 장벽 때문에 핵 근처에 밀도가 거의 없어 직접 효과는 작고, 줄어든 유효 핵전하의 영향을 더 크게 받는다.
5. 계산으로 확인한다. 원자의 Hartree-Fock 방정식에서 한 전자 부분을 Dirac 방정식에서 스핀에 무관한 항만 남긴 꼴(spin-free X2C-1e)로 바꾸고, 프로그램 안의 빛의 속력을 $$c = c_0/\sqrt{\lambda}$$로 둔다. $$c_0$$는 실제 값이다. $$\lambda = 0$$은 $$c \to \infty$$인 비상대론 계산이고 $$\lambda = 1$$이 실제 세계다.
6. Cu, Ag, Au(d¹⁰s¹)와 Zn, Cd, Hg(d¹⁰s²)의 원자가 s 궤도 결과다. $$-\varepsilon$$은 Koopmans 정리에 따른 이온화 에너지의 근사값이다(2.A.6).

| 원자 | 궤도 | $$-\varepsilon$$, $$c \to \infty$$ (eV) | $$-\varepsilon$$, $$c = c_0$$ (eV) | $$\langle r\rangle$$, $$c \to \infty$$ ($$a_0$$) | $$\langle r\rangle$$, $$c = c_0$$ ($$a_0$$) | 반지름의 비 |
|---|---|---|---|---|---|---|
| Cu | 4s | 6.520 | 6.692 | 3.325 | 3.256 | 0.979 |
| Ag | 5s | 6.011 | 6.479 | 3.658 | 3.458 | 0.945 |
| Au | 6s | 6.040 | 7.954 | 3.688 | 3.063 | 0.831 |
| Zn | 4s | 7.960 | 8.124 | 2.898 | 2.849 | 0.983 |
| Cd | 5s | 7.209 | 7.656 | 3.237 | 3.090 | 0.955 |
| Hg | 6s | 7.110 | 8.902 | 3.329 | 2.851 | 0.856 |

7. 가장 바깥의 채워진 d 궤도 결과다. Cu, Ag, Au의 값은 두 스핀의 평균이다.

| 원자 | 궤도 | $$\varepsilon$$, $$c \to \infty$$ (eV) | $$\varepsilon$$, $$c = c_0$$ (eV) | $$\langle r\rangle$$, $$c \to \infty$$ ($$a_0$$) | $$\langle r\rangle$$, $$c = c_0$$ ($$a_0$$) | 반지름의 비 |
|---|---|---|---|---|---|---|
| Cu | 3d | −13.37 | −13.06 | 0.992 | 0.998 | 1.006 |
| Ag | 4d | −14.64 | −13.93 | 1.370 | 1.386 | 1.012 |
| Au | 5d | −14.17 | −12.34 | 1.544 | 1.584 | 1.026 |
| Zn | 3d | −21.29 | −20.72 | 0.875 | 0.880 | 1.006 |
| Cd | 4d | −20.78 | −19.61 | 1.252 | 1.266 | 1.011 |
| Hg | 5d | −19.45 | −16.45 | 1.433 | 1.471 | 1.026 |

8. s 궤도는 수축하며 내려가고 d 궤도는 팽창하며 올라간다. 크기는 4주기에서 2 % 안팎, 5주기에서 5 %, 6주기에서 15 % 안팎이다. 주기가 내려갈 때마다 두세 배씩 커진다.
9. 금의 6s 수축(17 %)은 수은(14 %)보다 크다. 6주기에서 6s 궤도의 수축은 금 부근에서 가장 크다고 알려져 있다(Pyykkö & Desclaux [[3]](#ref-3)) <span class="ref-unverified">(원문 미확인)</span>.
10. 금에서 $$\lambda$$를 0에서 1까지 0.1 간격으로 바꾼 결과다.

| $$\lambda = (c_0/c)^2$$ | $$c/c_0$$ | $$\varepsilon(6s)$$ (eV) | $$\varepsilon(5d)$$ (eV) | $$\langle r\rangle_{6s}$$ ($$a_0$$) | $$\langle r\rangle_{5d}$$ ($$a_0$$) |
|---|---|---|---|---|---|
| 0 | ∞ | −6.040 | −14.174 | 3.688 | 1.544 |
| 0.2 | 2.236 | −6.310 | −13.824 | 3.574 | 1.551 |
| 0.4 | 1.581 | −6.624 | −13.464 | 3.453 | 1.558 |
| 0.6 | 1.291 | −6.993 | −13.096 | 3.328 | 1.566 |
| 0.8 | 1.118 | −7.431 | −12.719 | 3.197 | 1.575 |
| 1 | 1 | −7.954 | −12.337 | 3.063 | 1.584 |

두 궤도 에너지의 간격은 8.13 eV에서 4.38 eV로 좁아진다. 이 간격은 Hartree-Fock 궤도 에너지의 차이이고 측정되는 들뜸 에너지가 아니다. 변화의 방향과 크기만 읽는다(4.B.3).

<figure>
<div class="nv-player" data-nv="rc-light-speed" aria-label="Animation: Hartree-Fock results for a gold atom as the parameter lambda, the square of the true speed of light over the speed of light used in the calculation, goes from 0, an infinite speed of light, to 1, the true value; in the upper graph the 6s orbital energy falls from minus 6.04 to minus 7.95 electronvolts along a curve that steepens, and the 5d orbital energy rises almost linearly from minus 14.17 to minus 12.34 electronvolts, a bar between them showing the gap shrinking from 8.13 to 4.38 electronvolts; in the lower graph the mean radius of the 6s orbital falls from 3.69 to 3.06 bohr and that of the 5d orbital rises slightly from 1.54 to 1.58 bohr"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 금 원자의 Hartree-Fock 계산에서 빛의 속력을 \(c = c_0/\sqrt{\lambda}\)로 바꿨을 때의 6s, 5d 궤도 에너지(위)와 평균 반지름(아래). 왼쪽 끝이 비상대론 계산, 오른쪽 끝이 실제 빛의 속력이다. 세로 막대는 두 궤도 에너지의 간격이다.</figcaption>
</figure>

### E. 11족과 12족의 이온화 에너지

1. 같은 족에서 아래로 갈수록 원자가 전자가 핵에서 멀어지므로 이온화 에너지가 작아지는 것이 보통이다. 1족의 측정값은 K 4.341 eV, Rb 4.177 eV, Cs 3.894 eV다(NIST ASD [[14]](#ref-14)).
2. 11족과 12족에서는 6주기에서 이 순서가 뒤집힌다.

| 족 | 4주기 | 5주기 | 6주기 |
|---|---|---|---|
| 11족 | Cu 7.726 eV | Ag 7.576 eV | Au 9.226 eV |
| 12족 | Zn 9.394 eV | Cd 8.994 eV | Hg 10.438 eV |

3. 3.D.6의 계산에서 비상대론 값($$c \to \infty$$)은 11족이 6.52, 6.01, 6.04 eV, 12족이 7.96, 7.21, 7.11 eV다. 6주기에서 커지지 않는다. 상대론을 넣으면 6.69, 6.48, 7.95 eV와 8.12, 7.66, 8.90 eV가 되어 측정값과 같은 꺾임이 나온다.
4. 계산값이 측정값보다 1.0~1.5 eV 낮은 것은 Hartree-Fock 계산에 전자 상관이 빠져 있기 때문이다. 이 차이는 여섯 원자에서 비슷하므로 주기에 따른 경향을 비교하는 데는 지장이 없다(4.A).
5. 1족에서도 7주기에서 순서가 뒤집힌다. Fr의 이온화 에너지 4.073 eV는 Cs의 3.894 eV보다 크다(NIST ASD [[14]](#ref-14)).
6. 금의 전자 친화도 2.309 eV는 은 1.304 eV, 구리 1.236 eV의 거의 두 배다 <span class="ref-unverified">(세 값은 2차 자료의 표로 확인, 1차 문헌 미확인)</span>. 안정해진 6s 궤도가 전자를 하나 더 받기 쉽기 때문이다.

<figure>
<div class="nv-player" data-nv="rc-ionization" aria-label="Animation: first ionization energies in electronvolts for periods 4, 5 and 6; filled points joined by solid lines are the measured values, copper 7.73, silver 7.58, gold 9.23 for group 11 and zinc 9.39, cadmium 8.99, mercury 10.44 for group 12, both lines dipping at period 5 and rising at period 6; open points joined by dashed lines are Hartree-Fock orbital energies, which at first, for an infinite speed of light, fall from period 4 to 5 and stay flat to period 6; as the speed of light is brought to its true value the period 6 points rise by 1.9 and 1.8 electronvolts and the dashed lines take the same shape as the measured ones, about 1.3 electronvolts lower"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 11족과 12족의 첫 이온화 에너지. 채운 점은 측정값(NIST ASD), 빈 점은 Hartree-Fock 계산의 \(-\varepsilon(ns)\)다. 빈 점은 \(c \to \infty\)의 값에서 출발해 \(c = c_0\)의 값으로 옮겨 간다.</figcaption>
</figure>

### F. 금의 색

1. 금속은 자유 전자 때문에 가시광선을 거의 다 반사한다. 은이 흰빛인 것은 가시광선 전 범위에서 반사율이 고르게 높기 때문이다.
2. 채워진 d 띠의 전자가 Fermi 준위 위의 빈 상태로 올라갈 수 있는 광자 에너지부터는 빛이 흡수되고 반사율이 떨어진다. 이 문턱이 가시광선 안에 있으면 금속에 색이 생긴다.
3. Johnson[[13]](#ref-13)과 Christy가 잰 광학 상수 $$n$$, $$k$$에서 수직 입사 반사율을 계산한다.

$$R = \frac{(n - 1)^2 + k^2}{(n + 1)^2 + k^2}$$

| 파장 (nm) | 광자 에너지 (eV) | Cu | Ag | Au |
|---|---|---|---|---|
| 650 (빨강) | 1.91 | 0.93 | 0.99 | 0.96 |
| 550 (초록) | 2.25 | 0.62 | 0.98 | 0.79 |
| 450 (파랑) | 2.76 | 0.54 | 0.98 | 0.41 |

4. 반사율이 0.5 아래로 떨어지는 에너지는 금 2.47 eV(502 nm), 은 3.78 eV(328 nm)다. 금은 파랑과 보라를 흡수하고 빨강과 노랑을 반사한다. 은의 문턱은 자외선에 있다.
5. 원자에서 같은 차이를 볼 수 있다. d 전자 하나를 s 궤도로 올리는 들뜸 $$d^{10}s^1 \to d^9s^2$$(²S₁/₂ → ²D₅/₂)의 에너지는 Ag 3.750 eV, Au 1.136 eV다(NIST ASD [[14]](#ref-14)). 금에서 6s가 내려가고 5d가 올라가 간격이 좁아진 것이다(3.D.10).
6. 3.D의 계산에서 궤도 에너지 간격 $$\varepsilon(ns) - \varepsilon((n-1)d)$$는 비상대론일 때 Ag 8.63 eV, Au 8.13 eV로 비슷하다. 상대론을 넣으면 Ag 7.45 eV, Au 4.38 eV가 된다. 상대론이 없다면 금의 흡수 문턱은 은처럼 자외선에 있었을 것이다. 금속 금의 띠 계산에서도 같은 결론이 보고되어 있다(Glantschnig & Ambrosch-Draxl [[11]](#ref-11)) <span class="ref-unverified">(원문 미확인)</span>.
7. 구리의 색은 원인이 다르다. 구리의 같은 들뜸은 1.389 eV이고(NIST ASD [[14]](#ref-14)), 계산의 간격은 비상대론에서도 6.85 eV로 은보다 좁다. 3d 궤도가 원래 높은 데 있기 때문이며 상대론의 기여는 작다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
원자의 들뜸 에너지와 금속의 흡수 문턱은 같은 값이 아니다. 금속에서는 원자 준위가 띠로 퍼지고, 흡수는 5d 띠의 꼭대기에서 Fermi 준위까지의 간격에서 시작한다. 원자 준위는 그 간격이 왜 금에서 좁은지를 보이는 데 쓴다.
</div>

<figure>
<div class="nv-player" data-nv="rc-reflectance" aria-label="Animation: reflectance at normal incidence of silver, gold and copper against photon energy from 1.2 to 4.6 electronvolts, computed from the optical constants of Johnson and Christy; a coloured band along the bottom marks the visible range between 750 and 380 nanometres; silver stays above 0.95 across the visible range and drops to 0.06 near 3.9 electronvolts in the ultraviolet; gold is above 0.93 below 2 electronvolts and drops to 0.4 between 2.0 and 2.6 electronvolts, inside the visible range; copper drops from 0.9 to 0.6 between 2.0 and 2.3 electronvolts; a marker sweeps the photon energy and the readout gives the wavelength and the three reflectances"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 6. 구리, 은, 금의 수직 입사 반사율. 점은 Johnson과 Christy의 측정 에너지다. 아래쪽 띠는 가시광선 범위(380~750 nm)다. 금의 반사율은 가시광선 안에서, 은의 반사율은 자외선에서 떨어진다.</figcaption>
</figure>

### G. 수은의 녹는점

1. 12족의 녹는점은 아연 692.68 K(ITS-90 [[16]](#ref-16)), 카드뮴 594.22 K <span class="ref-unverified">(출처 미확인)</span>, 수은 234.32 K(ITS-90 [[16]](#ref-16))다. 수은만 실온에서 액체다.
2. 12족 원자는 원자가 s 껍질이 차 있다(d¹⁰s²). 금속 결합을 하려면 s 전자가 p 궤도와 섞여야 한다. s 궤도가 깊고 작을수록 섞이기 어렵고 결합이 약하다.
3. 수은의 6s 궤도는 상대론으로 14 % 수축하고 1.8 eV 내려간다(3.D.6). 이온화 에너지 10.44 eV는 금속 원소 가운데 가장 큰 축에 든다.
4. s 전자 하나를 p로 올리는 들뜸 $$ns^2 \to ns\,np$$(¹S₀ → ³P₁)의 에너지는 Zn 4.030 eV, Cd 3.801 eV, Hg 4.887 eV다(NIST ASD [[14]](#ref-14)). 수은에서 s와 p가 가장 멀다.
5. 수은의 낮은 녹는점을 6s² 전자쌍의 안정화로 설명하는 논의는 Norrby의 글에 정리되어 있다(Norrby [[7]](#ref-7)). 수은 결정을 직접 모의한 계산에서는 상대론을 넣었을 때 녹는점이 105 K 낮아졌다(Calvo 외 [[8]](#ref-8)). 그 계산의 녹는점은 상대론을 뺐을 때 355 K, 넣었을 때 250 K로 보고되었다 <span class="ref-unverified">(두 값은 2차 자료로만 확인)</span>. 상대론이 없다면 수은은 실온에서 고체다.
6. 같은 족의 7주기 원소 코페르니슘(Cn)에서는 이 경향이 더 나아간다. 계산으로 예측한 녹는점은 283 ± 11 K, 끓는점은 340 ± 10 K이고, 응집 상태에서 6.4 eV의 띠 간격을 가져 금속보다 비활성 기체에 가깝다. 비상대론 극한에서는 보통의 12족 금속이 된다(Mewes 외 [[9]](#ref-9)).

### H. 비활성 전자쌍 효과

1. 13족과 14족의 무거운 원소는 족 번호에서 예상되는 산화수보다 2 작은 산화수를 잘 가진다. 탈륨은 +3보다 +1이, 납은 +4보다 +2가 흔하다. 원자가 s² 전자쌍이 결합에 잘 참여하지 않는다는 뜻에서 비활성 전자쌍 효과라 한다.
2. s 전자 둘을 떼는 데 드는 에너지를 본다. 13족에서는 둘째와 셋째 이온화 에너지의 합, 14족에서는 셋째와 넷째의 합이다(NIST ASD [[14]](#ref-14)).

| 13족 | $$IE_2 + IE_3$$ (eV) | 14족 | $$IE_3 + IE_4$$ (eV) |
|---|---|---|---|
| B | 63.09 | | |
| Al | 47.28 | | |
| Ga | 51.24 | Ge | 79.77 |
| In | 46.92 | Sn | 71.25 |
| Tl | 50.28 | Pb | 74.27 |

3. 6주기에서 값이 다시 커진다. 탈륨은 인듐보다 3.4 eV, 납은 주석보다 3.0 eV 더 든다. 6s 전자가 상대론으로 깊어진 것과 방향이 같다(3.D.6의 Hg는 Tl⁺와 전자 배치가 같다).
4. 4주기의 갈륨도 알루미늄보다 값이 크다. 이것은 상대론이 아니라 3d 껍질이 처음 채워지며 핵전하를 덜 가리는 데서 온다. 이온화 에너지의 꺾임만으로 상대론의 기여를 가려낼 수는 없고, 3.D처럼 빛의 속력을 바꾼 계산이 있어야 나눌 수 있다.
5. 납 축전지가 그 예다. 고체 반응물의 에너지를 비상대론, 스칼라 상대론, 완전 상대론 수준에서 계산한 결과, 표준 전압의 계산값 2.13 V(측정 2.11 V) 가운데 1.7~1.8 V가 상대론에서 온다. 주된 기여는 PbO₂다(Ahuja 외 [[10]](#ref-10)). 납(IV)이 6s 전자를 되찾으려는 경향이 큰 것이다.

### I. 무거운 원소의 스핀-궤도 갈라짐

1. 13족 원자의 바닥 상태는 원자가 p 전자가 하나다($$ns^2np^1$$). 바닥 항 ²P는 ²P₁/₂과 ²P₃/₂으로 갈라지고, 그 간격이 원자가 p 궤도의 스핀-궤도 갈라짐이다(NIST ASD [[14]](#ref-14)).

| 원자 | $$Z$$ | 갈라짐 (cm⁻¹) | 갈라짐 (eV) | 298 K의 $$kT$$에 대한 비 |
|---|---|---|---|---|
| B | 5 | 15.287 | 0.0019 | 0.07 |
| Al | 13 | 112.061 | 0.0139 | 0.54 |
| Ga | 31 | 826.190 | 0.1024 | 3.99 |
| In | 49 | 2212.599 | 0.2743 | 10.7 |
| Tl | 81 | 7792.7 | 0.9662 | 37.6 |

2. 로그 눈금에서 직선으로 맞추면 갈라짐은 $$Z^{2.23}$$에 비례한다. 수소꼴 이온의 $$Z^4$$(3.C.3)보다 완만하다. 원자가 전자는 안쪽 전자에 가려져 있어, 핵 가까이에 머무는 짧은 구간에서만 전체 핵전하를 느끼기 때문이다.
3. 탈륨의 0.97 eV는 화학 결합 에너지(수 eV)와 견줄 만한 크기다. 이 크기에서는 궤도 각운동량과 스핀을 따로 더하는 방식($$LS$$ 결합)이 맞지 않는다. 납 원자의 바닥 배치 6p²의 준위는 NIST 목록에서 전자마다 $$j$$를 먼저 정하는 $$jj$$ 결합 기호 (1/2, 1/2)₀, (3/2, 1/2)₁로 적혀 있고, 그 둘의 간격이 0.969 eV다.
4. 6p 껍질은 6p₁/₂(전자 2개)과 6p₃/₂(전자 4개)의 두 껍질로 나뉜다. 6p₁/₂은 3.C.5처럼 6s와 함께 깊어진다. 납의 6p² 바닥 상태가 (1/2, 1/2)인 것은 두 전자가 모두 6p₁/₂에 든다는 뜻이다.

<figure>
<div class="nv-player" data-nv="rc-spin-orbit" aria-label="Animation: on logarithmic axes, the splitting between the two levels of the ground term of the group 13 atoms in inverse centimetres against atomic number: boron 15.3, aluminium 112, gallium 826, indium 2213 and thallium 7793; the points lie near a dashed line of slope 2.23; a dotted horizontal line marks the thermal energy at 298 kelvin, 207 inverse centimetres; the points are highlighted one at a time, and a level diagram on the right, on a linear scale from 0 to 1 electronvolt, shows the upper level rising from almost zero for boron to 0.97 electronvolts for thallium"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 7. 13족 원자 바닥 항의 스핀-궤도 갈라짐(NIST ASD). 왼쪽은 로그 눈금이고 파선은 최소제곱 직선이다. 오른쪽은 같은 값을 선형 눈금(eV)으로 그린 준위다. 가로 점선은 298 K의 \(kT\)다.</figcaption>
</figure>

### J. 란타넘족 수축과의 구분

1. 란타넘족 수축은 La에서 Lu까지 4f 껍질이 채워지는 동안 원자와 이온의 반지름이 줄어드는 현상이다. 4f 전자가 핵전하를 잘 가리지 못해, 핵전하가 14만큼 느는 동안 바깥 전자가 느끼는 유효 핵전하가 커진다. 그 결과 5주기와 6주기 전이 금속의 크기가 비슷해진다.
2. 란타넘족 수축은 껍질 구조와 가림에서 오므로 비상대론 계산에도 나타난다. 3.D.6에서 $$c \to \infty$$로 둔 값이 그것이다. 은의 5s는 3.658 $$a_0$$, 금의 6s는 3.688 $$a_0$$다. 껍질이 하나 더 있는데도 반지름이 0.8 %밖에 크지 않다.
3. 상대론적 수축은 그 위에 더해진다. $$c = c_0$$에서 은의 5s는 3.458 $$a_0$$, 금의 6s는 3.063 $$a_0$$다. 금이 11 % 더 작다.

| 원인 | 받는 궤도 | $$c \to \infty$$ 계산에 | 금과 은의 비교 |
|---|---|---|---|
| 란타넘족 수축 | 4f 뒤의 모든 바깥 궤도 | 나타난다 | 금을 은과 같은 크기로 만든다 |
| 상대론적 수축 | s, p₁/₂ (d, f는 팽창) | 나타나지 않는다 | 금을 은보다 작게 만든다 |

4. 실험에서도 금이 은보다 작다. 같은 리간드를 가진 2배위 착물 [M(PMes₃)₂]⁺에서 M–P 거리는 금이 은보다 0.09(1) Å 짧다(Bayler 외 [[12]](#ref-12)) <span class="ref-unverified">(초록을 옮긴 자료로만 확인)</span>.
5. 두 수축은 독립이 아니다. 란타넘족 수축의 크기 자체에도 상대론의 기여가 있다는 보고가 있다(Pyykkö 1988 [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인)</span>. 이 노트의 계산은 4f 껍질을 뺀 가상의 원자를 다루지 않았으므로 그 몫을 따로 나누지 못한다.

### K. 가벼운 원소에서 무거운 원소까지

1. 3.D의 계산을 H에서 Ra까지 25개 원자로 넓힌다. 원자가 s 껍질이 하나 또는 둘 찬 1족, 2족, 11족, 12족과 비활성 기체(18족)를 골랐다. 이 원자들은 전자 밀도가 구대칭이어서 같은 방법으로 계산할 수 있다.
2. 각 원자를 $$c \to \infty$$와 $$c = c_0$$에서 한 번씩 계산해 세 가지를 비교한다. 가장 바깥 s 궤도의 평균 반지름, 1s 궤도 에너지, 원자의 전체 에너지다.

| $$Z$$ | 원자 | 족 | 궤도 | $$\langle r\rangle$$, $$c \to \infty$$ ($$a_0$$) | $$\langle r\rangle$$, $$c = c_0$$ ($$a_0$$) | 수축 (%) | $$-\varepsilon$$, $$c \to \infty$$ (eV) | $$-\varepsilon$$, $$c = c_0$$ (eV) | 1s 궤도 에너지의 변화 (%) | 전체 에너지의 변화 (%) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | H | 1 | 1s | 1.500 | 1.500 | 0.0027 | 13.605 | 13.605 | 0.0020 | 0.0012 |
| 2 | He | 18 | 1s | 0.927 | 0.927 | 0.0061 | 24.979 | 24.979 | 0.0022 | 0.0035 |
| 3 | Li | 1 | 2s | 3.873 | 3.873 | 0.0072 | 5.343 | 5.344 | 0.0057 | 0.0091 |
| 4 | Be | 2 | 2s | 2.650 | 2.649 | 0.016 | 8.416 | 8.417 | 0.012 | 0.017 |
| 10 | Ne | 18 | 2s | 0.892 | 0.891 | 0.17 | 52.530 | 52.671 | 0.12 | 0.11 |
| 11 | Na | 1 | 3s | 4.208 | 4.203 | 0.13 | 4.958 | 4.964 | 0.15 | 0.13 |
| 12 | Mg | 2 | 3s | 3.253 | 3.248 | 0.15 | 6.886 | 6.896 | 0.17 | 0.15 |
| 18 | Ar | 18 | 3s | 1.422 | 1.416 | 0.41 | 34.759 | 35.004 | 0.40 | 0.34 |
| 19 | K | 1 | 4s | 5.241 | 5.222 | 0.37 | 4.018 | 4.033 | 0.45 | 0.38 |
| 20 | Ca | 2 | 4s | 4.219 | 4.203 | 0.38 | 5.321 | 5.342 | 0.50 | 0.43 |
| 29 | Cu | 11 | 4s | 3.325 | 3.256 | 2.07 | 6.520 | 6.692 | 1.13 | 0.87 |
| 30 | Zn | 12 | 4s | 2.898 | 2.849 | 1.68 | 7.960 | 8.124 | 1.21 | 0.93 |
| 36 | Kr | 18 | 4s | 1.629 | 1.601 | 1.74 | 31.375 | 32.313 | 1.77 | 1.32 |
| 37 | Rb | 1 | 5s | 5.627 | 5.541 | 1.54 | 3.758 | 3.817 | 1.87 | 1.39 |
| 38 | Sr | 2 | 5s | 4.633 | 4.565 | 1.47 | 4.856 | 4.932 | 1.98 | 1.46 |
| 47 | Ag | 11 | 5s | 3.658 | 3.458 | 5.47 | 6.011 | 6.479 | 3.13 | 2.22 |
| 48 | Cd | 12 | 5s | 3.237 | 3.090 | 4.52 | 7.209 | 7.656 | 3.28 | 2.31 |
| 54 | Xe | 18 | 5s | 1.983 | 1.907 | 3.83 | 25.698 | 27.478 | 4.24 | 2.93 |
| 55 | Cs | 1 | 6s | 6.302 | 6.081 | 3.50 | 3.371 | 3.495 | 4.41 | 3.04 |
| 56 | Ba | 2 | 6s | 5.257 | 5.085 | 3.26 | 4.287 | 4.438 | 4.59 | 3.15 |
| 79 | Au | 11 | 6s | 3.688 | 3.063 | 16.9 | 6.040 | 7.954 | 10.3 | 6.42 |
| 80 | Hg | 12 | 6s | 3.329 | 2.851 | 14.4 | 7.109 | 8.902 | 10.6 | 6.60 |
| 86 | Rn | 18 | 6s | 2.158 | 1.923 | 10.9 | 23.810 | 29.171 | 12.7 | 7.76 |
| 87 | Fr | 1 | 7s | 6.624 | 5.928 | 10.5 | 3.215 | 3.609 | 13.1 | 7.97 |
| 88 | Ra | 2 | 7s | 5.572 | 5.042 | 9.50 | 4.050 | 4.508 | 13.5 | 8.19 |

3. 가장 바깥 s 궤도의 수축은 2주기에서 0.007~0.17 %, 3주기에서 0.13~0.41 %, 4주기에서 0.37~2.1 %, 5주기에서 1.5~5.5 %, 6주기에서 3.3~16.9 %, 7주기(Fr, Ra)에서 10 % 안팎이다. $$Z \le 4$$의 값은 계산의 정밀도 한계에 가깝다(4.A.5).
4. 같은 족 안에서는 수축이 대략 $$Z^2$$로 커진다. 로그 눈금에서 맞춘 기울기는 1족(Na~Fr) 2.13, 2족(Mg~Ra) 2.09, 11족 2.10, 18족(Ne~Rn) 1.94다.
5. 족 사이에는 차이가 크다. 같은 4주기에서 K는 0.37 %, Cu는 2.07 %다. 6주기에서 Cs는 3.5 %, Au는 16.9 %다. 원자 번호가 더 큰 Fr(10.5 %)과 Ra(9.5 %)도 Au와 Hg(14.4 %)에 못 미친다. d 껍질과 4f 껍질이 채워진 뒤의 s 전자는 덜 가려진 핵전하를 느끼며 핵 근처에 더 오래 머물기 때문이다. 3.D.9의 금 부근 최대가 이 표에서 보인다.
6. 그림 8의 파선은 같은 $$Z$$의 수소꼴 이온에서 1s 궤도가 수축하는 비율이다(3.B.5). 3주기부터 1족과 2족의 s 궤도는 이 선의 0.5~0.7배, 18족은 0.7~1.0배를 따라가고, 11족과 12족은 선 위로 올라간다. 금의 6s 수축(16.9 %)은 수소꼴 금 이온의 1s 수축(12.2 %)보다 크다.
7. 1s 궤도 에너지는 다전자 원자에서도 수소꼴 식을 따른다. 궤도 에너지가 깊어지는 비율은 Ne 0.12 %, Ar 0.40 %, Kr 1.77 %, Xe 4.24 %, Rn 12.7 %이고, 3.B.3의 식에서 나오는 값은 0.13, 0.44, 1.79, 4.22, 12.5 %다. $$Z \ge 29$$에서 둘의 차이는 0.3 %포인트 안이다.
8. 원자의 전체 에너지는 H에서 0.001 %, Ne에서 0.11 %, Kr에서 1.3 %, Ra에서 8.2 % 낮아진다. 절댓값으로는 Ne 0.14 $$E_h$$(3.7 eV), Kr 36 $$E_h$$(0.99 keV), Au 1147 $$E_h$$(31.2 keV), Ra 1890 $$E_h$$(51.4 keV)이고 대략 $$Z^{4.4}$$로 커진다. 이 에너지의 대부분은 안쪽 껍질의 것이어서 화학 결합에서는 거의 상쇄된다. 화학에 남는 것은 3과 5의 원자가 궤도 변화다.
9. 1족의 $$-\varepsilon(ns)$$는 3.E.5의 측정값과 같은 순서를 낸다. $$c \to \infty$$에서는 Cs 3.371 eV, Fr 3.215 eV로 Fr이 더 작고, $$c = c_0$$에서는 Cs 3.495 eV, Fr 3.609 eV로 Fr이 더 크다. 측정값은 Cs 3.894 eV, Fr 4.073 eV다(NIST ASD [[14]](#ref-14)).
10. 화학에서 상대론을 무시해도 되는 범위를 이 표로 가늠할 수 있다. 원자가 s 궤도의 변화가 1 %를 넘는 것은 4주기의 Cu부터이고, 10 %를 넘는 것은 6주기의 Au부터다.

<figure>
<div class="nv-player" data-nv="rc-trend-valence" aria-label="Animation: on logarithmic axes, the relativistic contraction in percent of the mean radius of the outermost s orbital against atomic number for 25 atoms from hydrogen to radium, from Hartree-Fock calculations; filled and open circles in one colour are groups 1 and 2, filled and open circles in a second colour are groups 11 and 12, squares are the noble gases, and thin lines join the atoms of one group; the points rise from below 0.01 percent for hydrogen to lithium, through 0.1 to 0.2 percent in period 3, to 10 percent for francium, roughly along straight lines of slope 2; copper, silver and gold at 2.1, 5.5 and 16.9 percent and zinc, cadmium and mercury lie well above the other groups; a dashed curve gives the contraction of the 1s orbital of a hydrogen-like ion, which passes above the group 1, 2 and 18 points and below the group 11 and 12 points; a marker steps through the atoms and the readout gives the radius and the orbital energy before and after"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 8. 가장 바깥 s 궤도의 평균 반지름이 상대론으로 줄어드는 비율(Hartree-Fock 계산, 두 축 모두 로그 눈금). 원은 1족·2족과 11족·12족, 네모는 18족이고, 같은 족의 원자를 가는 선으로 이었다. 파선은 같은 \(Z\)의 수소꼴 이온에서 1s 궤도가 줄어드는 비율 \(1 - (1 + 2s)/3\)다.</figcaption>
</figure>

<figure>
<div class="nv-player" data-nv="rc-trend-core" aria-label="Animation: on logarithmic axes, two relativistic changes in percent against atomic number for the same 25 atoms; open circles in one colour give the lowering of the 1s orbital energy, which follows the dashed curve of the hydrogen-like Dirac formula closely from neon to radium, 0.12 percent at neon and 13.5 percent at radium; open circles in a second colour give the lowering of the total energy of the atom, which runs below it, 0.11 percent at neon and 8.2 percent at radium; a marker steps through the atoms and the readout gives the 1s orbital energy in kiloelectronvolts and the total energy in hartree before and after"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 9. 같은 25개 원자에서 1s 궤도 에너지와 원자의 전체 에너지가 상대론으로 낮아지는 비율(두 축 모두 로그 눈금). 파선은 수소꼴 이온의 Dirac 식에서 나오는 1s 결합 에너지의 비율 \(2(1 - s)/(Z\alpha)^2 - 1\)다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 수치 대조

| 항목 | 계산 | 기준 |
|---|---|---|
| 3.B의 1s 해를 반지름 방향 Dirac 방정식에 넣은 잔차, $$Z = 1, 47, 79, 118$$ | 항 크기의 $$3.4\times10^{-10}$$ 이하 | 0 |
| $$\int P_\text{Dirac}\,dr$$, 같은 네 $$Z$$ | $$1 \pm 10^{-12}$$ | 1 |
| 수치 적분한 $$Z\langle r\rangle/a_0$$, $$Z = 79$$ | 1.317 103 | $$(1 + 2s)/2 = 1.317\,104$$ |
| 수치 적분한 $$Z\langle r\rangle/a_0$$, $$Z = 118$$ | 1.008 457 | 1.008 457 |
| 수소의 2p 갈라짐 | $$4.53\times10^{-5}$$ eV | $$\alpha^4mc^2/32 = 4.53\times10^{-5}$$ eV |
| Au 6s 궤도 에너지, $$c \to \infty$$ / $$c = c_0$$ | −0.2220 / −0.2923 $$E_h$$ | −0.2208 / −0.2917 $$E_h$$ (Desclaux [[6]](#ref-6)) <span class="ref-unverified">(원문 미확인)</span> |
| Au 5d 궤도 에너지, $$c \to \infty$$ / $$c = c_0$$ | −0.5209 / −0.4534 $$E_h$$ | −0.5210 / −0.4546 $$E_h$$ (Desclaux [[6]](#ref-6), 5d₃/₂과 5d₅/₂의 가중 평균) <span class="ref-unverified">(원문 미확인)</span> |
| Hg 6s 궤도 에너지, $$c \to \infty$$ / $$c = c_0$$ | −0.2613 / −0.3271 $$E_h$$ | −0.2610 / −0.3280 $$E_h$$ (Desclaux [[6]](#ref-6)) <span class="ref-unverified">(원문 미확인)</span> |
| $$-\varepsilon(ns)$$와 측정 이온화 에너지의 차, 여섯 원자 | −1.03 ~ −1.54 eV | 0 |

1. 잔차는 $$G = r^se^{-Zr}$$, $$F = -\sqrt{(1 - s)/(1 + s)}\,G$$를 반지름 방향 Dirac 방정식(원자 단위, $$\kappa = -1$$, $$E = c^2s$$)의 두 식에 넣고, $$0.02 \le Zr \le 8$$에서 중앙 차분으로 구한 값을 $$\lvert G'\rvert$$의 최댓값으로 나눈 것이다. 남은 크기는 차분 오차 수준이다.

$$\frac{dG}{dr} + \frac{\kappa}{r}G = \frac{E + c^2 - V}{c}\,F, \qquad \frac{dF}{dr} - \frac{\kappa}{r}F = -\frac{E - c^2 - V}{c}\,G, \qquad V = -\frac{Z}{r}$$

2. Desclaux의 값은 스핀-궤도 결합까지 넣은 Dirac-Fock 계산이고 이 노트의 값은 스핀에 무관한 항만 넣은 계산이다. s 궤도에는 스핀-궤도 갈라짐이 없으므로 직접 비교할 수 있고, d 궤도는 갈라진 두 준위의 가중 평균과 비교했다. 차이는 0.002 $$E_h$$(0.05 eV) 안이다. 다만 Desclaux의 값은 원문을 확인하지 못했다.
3. $$-\varepsilon(ns)$$와 측정값의 차는 Cu −1.03, Ag −1.10, Au −1.27, Zn −1.27, Cd −1.34, Hg −1.54 eV다. 모두 같은 부호이고 주기에 따른 변화(0.3 eV)는 6주기의 상대론 효과(1.8~1.9 eV)보다 훨씬 작다.
4. 그림 1~3의 JavaScript 함수와 Python 계산은 표에 적은 자릿수까지 같은 값을 낸다.
5. 3.K의 가벼운 원자에서는 상대론 효과가 계산의 정밀도와 같은 크기다. 수소의 1s 수축은 계산에서 0.0027 %이고 3.B.5의 정확한 값은 0.0018 %다. 바닥 에너지는 $$c \to \infty$$에서 −0.499 984 $$E_h$$로, 정확한 값 −0.5 $$E_h$$와 0.003 % 다르다. $$Z \le 4$$의 수축 값은 자릿수만 읽는다.

### B. 계산의 한계

1. 3.A~3.C는 점 핵을 가정한다. 실제 핵은 크기가 있어 $$Z$$가 큰 원자의 1s 에너지가 표의 값에서 조금 벗어나고, $$Z\alpha \ge 1$$에서 식이 끝나는 문제도 생기지 않는다.
2. 3.D의 계산은 스핀-궤도 결합을 뺀 것이다. 5d₃/₂과 5d₅/₂의 갈라짐, 6p₁/₂의 수축은 이 계산에 없다. 금의 5d 갈라짐은 원자의 ²D₅/₂과 ²D₃/₂ 준위 차이 1.52 eV에서 볼 수 있다(NIST ASD [[14]](#ref-14)).
3. Hartree-Fock 계산에는 전자 상관이 없고, Koopmans 정리는 전자를 떼어 낸 뒤 남은 궤도가 다시 자리 잡는 것을 무시한다. 궤도 에너지의 차이는 들뜸 에너지가 아니다.
4. $$\langle r\rangle$$는 X2C 변환 뒤의 궤도에서 연산자 $$r$$을 변환하지 않고 구했다. 이 차이는 핵 근처의 궤도에서 크고 원자가 궤도에서는 작다.
5. 전자 사이의 상호작용은 Coulomb 항만 넣었다. 전자 사이의 상대론 보정(Breit 항)과 양자전기역학 보정은 넣지 않았다.
6. 빛의 속력을 바꾸는 것은 계산 안에서만 할 수 있는 조작이다. 측정으로 확인할 수 있는 것은 $$\lambda = 1$$의 값뿐이다.

### C. 주요 오개념

1. 궤도의 수축은 길이 수축이 아니다. 길이 수축은 한 물체를 서로 다른 관성계에서 잴 때의 차이다(NOTE 48-10-03의 3.C). 궤도의 수축은 핵이 정지한 한 관성계 안에서, 운동량과 속도의 관계가 $$p = mv$$에서 $$p = \gamma mv$$로 바뀌어 운동 자체가 달라지는 것이다.
2. "전자의 질량이 $$\gamma$$배 늘어 Bohr 반지름이 준다"는 설명은 $$p = \gamma mv$$를 $$m$$이 늘어난 것처럼 읽은 표현이다. 3.A.5의 결과는 같지만, 질량 $$m$$은 변하지 않는 양이고 바뀌는 것은 운동량의 식이다.
3. 원자가 전자는 느리므로 상대론과 무관하다는 판단은 평균 속력만 본 것이다. 원자가 s 전자는 핵 근처를 지나는 동안 빨라지고, 그 구간이 궤도의 에너지와 크기를 바꾼다(3.D.3).
4. 상대론이 모든 궤도를 수축시키는 것은 아니다. d, f 궤도는 팽창한다(3.D.7).
5. 란타넘족 수축과 상대론적 수축은 원인이 다르다(3.J).
6. 금의 색을 원자의 6s와 5d 준위 차이가 가시광선 에너지와 같기 때문이라고 하는 것은 줄인 설명이다. 금속에서 흡수가 시작되는 에너지는 띠 구조가 정한다(3.F의 참고).

## 5. 종료

### A. 결과 정리

1. 핵전하 $$Z$$인 수소꼴 이온의 1s 전자는 $$v/c = Z\alpha$$로 움직인다. 금에서 0.58이다.
2. Dirac 방정식의 1s 해는 Schrödinger 해보다 핵 쪽으로 옮겨 가고 더 깊다. 평균 반지름의 비는 $$(1 + 2s)/3$$, 에너지는 $$mc^2s$$다($$s = \sqrt{1 - (Z\alpha)^2}$$).
3. 다전자 원자에서 s, p₁/₂ 궤도는 수축하고 d, f 궤도는 팽창하며, $$l \ge 1$$인 궤도는 스핀-궤도 결합으로 갈라진다. 6주기에서 크기는 15 % 안팎이다.
4. 금의 6s와 5d 간격이 좁아져 흡수 문턱이 가시광선 안(2.5 eV)으로 들어온다. 수은의 6s² 전자쌍이 깊어져 금속 결합이 약해진다. 탈륨과 납의 6s² 전자쌍이 결합에 덜 참여한다.
5. 란타넘족 수축은 비상대론 계산에도 나타나는 가림의 효과이고, 금을 은과 같은 크기로 만드는 데까지 설명한다. 금이 은보다 작은 것은 상대론적 수축이다.
6. 원자가 s 궤도의 수축은 같은 족 안에서 대략 $$Z^2$$로 커진다. 3주기까지는 0.5 % 아래이고, 1 %를 넘는 것은 Cu부터, 10 %를 넘는 것은 Au부터다.

### B. 후속 작업

1. 구좌표에서 Schrödinger 방정식을 풀어 얻는 수소 원자의 궤도. 2.A.4의 양자수와 3.B.4의 비상대론 밀도가 나온다.
2. Dirac 방정식의 구조와 스핀. 3.B와 3.C가 결과만 받아 쓴 해의 유도다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Dirac 1928 | Dirac, P. A. M. (1928). The quantum theory of the electron. *Proc. R. Soc. Lond. A* 117(778), 610–624. doi:10.1098/rspa.1928.0023. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Dirac 1929 | Dirac, P. A. M. (1929). Quantum mechanics of many-electron systems. *Proc. R. Soc. Lond. A* 123(792), 714–733. doi:10.1098/rspa.1929.0094. 3.D.1의 인용은 Crossref에 실린 초록에서 확인 |
| <span id="ref-3">[3]</span> | Pyykkö & Desclaux | Pyykkö, P. & Desclaux, J. P. (1979). Relativity and the periodic system of elements. *Acc. Chem. Res.* 12(8), 276–281. doi:10.1021/ar50140a002. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Pyykkö 1988 | Pyykkö, P. (1988). Relativistic effects in structural chemistry. *Chem. Rev.* 88(3), 563–594. doi:10.1021/cr00085a006. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.D.2의 세 효과 분류는 이 총설을 옮긴 2차 자료로만 확인)</span> |
| <span id="ref-5">[5]</span> | Pyykkö 2012 | Pyykkö, P. (2012). Relativistic Effects in Chemistry: More Common Than You Thought. *Annu. Rev. Phys. Chem.* 63, 45–64. doi:10.1146/annurev-physchem-032511-143755. 초록을 Crossref에서 확인 |
| <span id="ref-6">[6]</span> | Desclaux | Desclaux, J. P. (1973). Relativistic Dirac-Fock expectation values for atoms with Z = 1 to Z = 120. *At. Data Nucl. Data Tables* 12(4), 311–406. doi:10.1016/0092-640X(73)90020-X. 서지는 Crossref에서 확인 <span class="ref-unverified">(4.A의 대조 값은 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Norrby | Norrby, L. J. (1991). Why is mercury liquid? Or, why do relativistic effects not get into chemistry textbooks? *J. Chem. Educ.* 68(2), 110. doi:10.1021/ed068p110. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | Calvo 외 | Calvo, F., Pahl, E., Wormit, M. & Schwerdtfeger, P. (2013). Evidence for Low-Temperature Melting of Mercury owing to Relativity. *Angew. Chem. Int. Ed.* 52(29), 7583–7585. doi:10.1002/anie.201302742. 서지는 Crossref에서 확인. 105 K는 초록을 옮긴 자료에서 확인 <span class="ref-unverified">(355 K와 250 K는 2차 자료로만 확인)</span> |
| <span id="ref-9">[9]</span> | Mewes 외 | Mewes, J.-M., Smits, O. R., Kresse, G. & Schwerdtfeger, P. (2019). Copernicium: A Relativistic Noble Liquid. *Angew. Chem. Int. Ed.* 58(50), 17964–17968. doi:10.1002/anie.201906966. 3.G.6의 값은 Crossref에 실린 초록에서 확인 |
| <span id="ref-10">[10]</span> | Ahuja 외 | Ahuja, R., Blomqvist, A., Larsson, P., Pyykkö, P. & Zaleski-Ejgierd, P. (2011). Relativity and the Lead-Acid Battery. *Phys. Rev. Lett.* 106, 018301. doi:10.1103/PhysRevLett.106.018301. 3.H.5의 값은 arXiv:1008.4872의 초록에서 확인 |
| <span id="ref-11">[11]</span> | Glantschnig & Ambrosch-Draxl | Glantschnig, K. & Ambrosch-Draxl, C. (2010). Relativistic effects on the linear optical properties of Au, Pt, Pb and W. *New J. Phys.* 12, 103048. doi:10.1088/1367-2630/12/10/103048. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.F.6의 내용은 원문 미확인)</span> |
| <span id="ref-12">[12]</span> | Bayler 외 | Bayler, A., Schier, A., Bowmaker, G. A. & Schmidbaur, H. (1996). Gold Is Smaller than Silver. Crystal Structures of [Bis(trimesitylphosphine)gold(I)] and [Bis(trimesitylphosphine)silver(I)] Tetrafluoroborate. *J. Am. Chem. Soc.* 118(29), 7006–7007. doi:10.1021/ja961363v. 서지는 Crossref에서 확인 <span class="ref-unverified">(0.09(1) Å은 초록을 옮긴 자료로만 확인)</span> |
| <span id="ref-13">[13]</span> | Johnson & Christy | Johnson, P. B. & Christy, R. W. (1972). Optical Constants of the Noble Metals. *Phys. Rev. B* 6(12), 4370–4379. doi:10.1103/PhysRevB.6.4370. 표의 $$n$$, $$k$$ 값은 refractiveindex.info 데이터베이스(CC0)에 옮겨진 것을 썼다 |
| <span id="ref-14">[14]</span> | NIST ASD | Kramida, A., Ralchenko, Yu., Reader, J. & NIST ASD Team. *NIST Atomic Spectra Database*, physics.nist.gov/asd. 이온화 에너지와 원자 준위를 2026-12-03에 조회했다 <span class="ref-unverified">(저자 표기와 판 번호 미확인)</span> |
| <span id="ref-15">[15]</span> | CODATA 2022 | $$\alpha = 7.297\,352\,5643\times10^{-3}$$, $$m_ec^2 = 0.510\,998\,950\,69$$ MeV, Rydberg 에너지 13.605 693 122 990 eV, Hartree 에너지 27.211 386 245 981 eV, $$a_0 = 5.291\,772\,105\,44\times10^{-11}$$ m. NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |
| <span id="ref-16">[16]</span> | ITS-90 | 1990년 국제 온도 눈금의 정의 고정점. 수은의 삼중점 234.3156 K, 아연의 응고점 692.677 K. NIST의 ITS-90 자료에서 확인 |
| <span id="ref-17">[17]</span> | PySCF | Sun, Q. 외 (2020). Recent developments in the PySCF program package. *J. Chem. Phys.* 153(2), 024109. doi:10.1063/5.0006074. 서지는 Crossref에서 확인 |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). Lorentz 인자, 상대론적 운동량과 에너지 |
| NOTE 48-10-02 | [Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }}). 좌표 변환식과 저속 극한 |
| NOTE 48-10-03 | [길이 수축과 시간 팽창]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}). 4.C.1에서 궤도 수축과 구분하는 길이 수축 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 비상대론적 파동 방정식과 그 한계 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). $$E = h\nu$$, 광자 에너지와 파장의 환산 |
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). 전하 $$Ze$$가 한 점에 모인 핵 |
| NOTE 31-10-03 | [Bohr 모형]({{ '/notes/bohr-model/' | relative_url }}). 3.A가 받아 쓰는 두 조건(Coulomb 힘과 각운동량 $$n\hbar$$)과 비상대론 결과 $$r_n = n^2a_0/Z$$, $$v_n = Z\alpha c/n$$ |
| NOTE 45-10-01 | [Bloch 정리]({{ '/notes/bloch-theorem/' | relative_url }}). 3.F에서 쓰는 고체의 에너지 띠 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-relchem.js' | relative_url }}"></script>
