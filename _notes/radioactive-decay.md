---
note: "47-20-01"
subject: Physics
order: 49
date: 2026-12-03
title: "방사성 붕괴"
tags: [Physics, Nuclear Physics, Radioactive Decay, Half-life, Tunnelling, JavaScript, Simulation]
description: "불안정한 원자핵은 알파, 베타, 감마 붕괴로 다른 핵종이나 낮은 에너지 상태로 바뀐다. 원자핵 하나가 단위 시간에 붕괴할 확률 λ가 일정하다는 가정에서 N = N₀ exp(−λt)와 반감기 ln 2/λ가 나오고, 원자핵 수가 적을수록 이 곡선에서 √N 정도 벗어난다. 알파 붕괴의 반감기는 Coulomb 장벽의 터널링 확률로 정해져, Q가 4.1 MeV에서 9.8 MeV로 바뀌는 동안 24자리 넘게 변한다. 우라늄-238은 알파 붕괴 8번과 베타 붕괴 6번을 거쳐 납-206이 된다."
prerequisites: [chadwick-neutron-experiment, exponential-function, logarithmic-function]
related: [rutherford-scattering-nuclear-vs-plum-pudding, schrodinger-equation, special-relativity, cherenkov-radiation]
---

NOTE 47-20-01 · 방사성 붕괴
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 알파, 베타, 감마 붕괴에서 원자핵의 양성자 수 $$Z$$와 중성자 수 $$N$$이 어떻게 바뀌는지 정리하고, 원자 질량에서 붕괴 에너지 $$Q$$를 계산한다.
2. 원자핵 하나가 단위 시간에 붕괴할 확률이 일정하다는 가정에서 붕괴 법칙과 반감기를 유도한다.

$$N(t) = N_0\,e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}$$

3. 원자핵 수가 유한할 때 실제 개수가 이 곡선에서 얼마나 벗어나는지 모의 붕괴로 확인한다.
4. 알파 붕괴의 반감기가 핵종에 따라 수십 자리씩 다른 까닭을 Coulomb 장벽의 터널링으로 계산하고, 측정값과 비교한다.
5. 우라늄-238 붕괴 계열을 따라가고, 어미핵과 딸핵의 방사능이 시간에 따라 변하는 세 가지 경우를 계산한다.

### B. 적용 범위

1. 반감기, 붕괴 방식, 원자 질량, 준위 에너지는 IAEA LiveChart of Nuclides [[1]](#ref-1)에서 받은 값을 쓴다. 이 노트에서 새로 측정한 값은 없다.
2. 알파 붕괴 반감기는 각운동량이 0인 알파 입자가 네모난 우물과 Coulomb 장벽을 지나는 가장 단순한 Gamow 모형으로 계산한다. 알파 입자가 핵 안에 미리 만들어져 있을 확률, 핵의 변형, 껍질 구조는 넣지 않는다.
3. 베타 스펙트럼은 허용 전이의 위상 공간 인자만 쓴다. 딸핵의 전하가 전자를 끌어당기는 효과(Fermi 함수)와 양성자의 되튐은 넣지 않는다.
4. 약한 상호작용의 이론, 감마 전이의 선택 규칙, 내부 전환, 자발 핵분열, 방사선이 물질과 인체에 미치는 작용, 선량 단위는 다루지 않는다.

### C. 결과 요약

1. 알파 붕괴는 $$(Z, N)$$을 $$(Z-2, N-2)$$로, $$\beta^-$$ 붕괴는 $$(Z+1, N-1)$$로, $$\beta^+$$ 붕괴와 전자 포획은 $$(Z-1, N+1)$$로 옮긴다. 감마 붕괴는 $$Z$$와 $$N$$을 바꾸지 않는다(그림 1).
2. LiveChart[[1]](#ref-1)에 실린 바닥 상태 3,386개 가운데 안정으로 표시된 것은 244개다. 안정 핵종의 띠보다 중성자가 많은 쪽은 $$\beta^-$$, 적은 쪽은 전자 포획과 $$\beta^+$$, 무거운 쪽은 알파 붕괴가 차지한다(그림 2).
3. 원자 질량으로 계산한 $$\mathrm{^{238}U}$$의 알파 붕괴 에너지는 4.270 MeV이고, 그 가운데 알파 입자가 4.198 MeV를 가져간다. 측정된 알파 입자 에너지 4.198 MeV와 같다.
4. Gamow 모형으로 계산한 $$\mathrm{^{238}U}$$의 반감기는 $$4.6 \times 10^9$$ 년(측정 $$4.468 \times 10^9$$ 년), $$\mathrm{^{212}Po}$$는 63 ns(측정 294 ns)다. 짝수-짝수 알파 방출핵 75개에서 계산값과 측정값의 차이는 로그 눈금으로 평균 0.53자리, 제곱평균제곱근 0.64자리이고, 측정 반감기는 24.6자리에 걸쳐 있다(그림 3).
5. 자유 중성자의 베타 붕괴에서 전자는 0에서 782 keV 사이의 연속 에너지를 가진다. 위상 공간 인자만으로 계산한 평균은 303 keV다(그림 4).
6. 400개로 시작한 모의 붕괴에서 반감기 1, 2, 3배 시점에 남은 수는 193, 99, 59개다. 기댓값 200, 100, 50개와 표준편차 10.0, 8.7, 6.6개로 비교하면 모두 표준편차의 1.4배 안이다(그림 6).
7. $$\mathrm{^{238}U}$$는 알파 붕괴 8번, $$\beta^-$$ 붕괴 6번을 거쳐 $$\mathrm{^{206}Pb}$$가 되고, 그동안 51.7 MeV가 나온다. 계열 안의 반감기는 164 μs에서 $$4.468 \times 10^9$$ 년까지다(그림 8).
8. 어미핵의 반감기가 딸핵보다 길면 딸핵의 방사능은 어미핵의 방사능을 따라간다. $$\mathrm{^{140}Ba}$$와 $$\mathrm{^{140}La}$$에서 방사능의 비는 1.152로 수렴한다. 딸핵의 반감기가 더 길면 평형이 생기지 않는다(그림 9).

## 2. 준비 정보

### A. 필요한 개념

1. 원자핵의 구성과 표기. 양성자 수 $$Z$$, 중성자 수 $$N$$, 질량수 $$A = Z + N$$. 중성자의 발견(NOTE 47-10-01).
2. 지수함수와 자연로그(NOTE 12-30-01, 12-30-02). 같은 시간 폭마다 같은 비율로 줄어드는 양.
3. 질량과 에너지의 관계 $$E = mc^2$$. 원자 질량 단위 1 u는 931.494 MeV에 해당한다.
4. 변수 분리형 미분방정식 $$dN/dt = -\lambda N$$의 풀이.
5. 3.E의 터널링 계산에는 퍼텐셜 장벽 안에서 파동함수가 지수적으로 줄어든다는 것(NOTE 46-07-01)을 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 모의 붕괴, Gamow 반감기, 베타 스펙트럼, 어미핵과 딸핵의 방사능을 페이지를 열 때 계산해 SVG로 그린다 |
| Python | LiveChart [[1]](#ref-1) 자료의 정리와 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-decay.js`]({{ '/assets/js/notesviz-decay.js' | relative_url }}) | `decay-modes`, `decay-chart`, `decay-alpha-barrier`, `decay-beta-spectrum`, `decay-gamma-cascade`, `decay-stochastic`, `decay-sample-size`, `decay-chain-u238`, `decay-equilibrium` 장면이 이 노트의 그림이다. 핵종 도표의 붕괴 방식과 짝수-짝수 알파 방출핵 75개의 $$Q$$, 반감기가 파일 안에 들어 있다. |

## 3. 절차

### A. 방사선의 세 종류

1. 1896년 Becquerel은 우라늄 화합물이 외부 자극 없이도 사진 건판을 감광시키는 방사선을 낸다는 것을 발견했다. 1898년 Curie 부부는 우라늄 광석에서 방사능이 훨씬 센 폴로늄과 라듐을 분리했다.
2. Rutherford[[4]](#ref-4)는 1899년 우라늄 방사선이 투과력이 다른 두 성분으로 되어 있음을 보이고, 얇은 박에 막히는 쪽을 α, 더 멀리 가는 쪽을 β라고 불렀다. 그보다도 투과력이 큰 세 번째 성분은 γ라는 이름을 얻었다.
3. 세 방사선은 자기장에서 다르게 휜다. 질량 $$m$$, 전하 $$q$$, 속력 $$v$$인 입자가 자기장 $$B$$에 수직으로 들어가면 Lorentz 힘이 구심력이 되어 반지름 $$r$$인 원을 그린다.

$$qvB = \frac{mv^2}{r} \quad\Longrightarrow\quad r = \frac{mv}{qB}$$

4. α는 양전하를 띠고 조금 휘며, β는 음전하를 띠고 반대쪽으로 크게 휘고, γ는 휘지 않는다. 같은 속력이라면 반지름의 비는 $$r_\alpha/r_\beta = m_\alpha/(2m_e) = 3647$$이다. 실제 알파 입자와 베타 입자는 속력이 서로 다르므로 이 비는 질량과 전하의 차이만 보여 준다.
5. α는 헬륨-4의 원자핵(Rutherford[[6]](#ref-6)와 Royds, 1909), β는 전자, γ는 파장이 짧은 전자기파(광자)다.
6. Rutherford[[5]](#ref-5)와 Soddy는 1902년에서 1903년 사이, 방사능이 한 원소가 다른 원소로 바뀌는 과정에서 나오고 그 세기가 시간에 따라 지수적으로 줄어든다는 변환 이론을 세웠다. 3.H의 붕괴 법칙이 여기서 나왔다.

### B. 붕괴의 종류와 변위 법칙

1. 핵종을 $$\mathrm{^{A}_{Z}X}$$로 적는다. 붕괴 전의 핵을 어미핵, 붕괴 뒤의 핵을 딸핵이라 한다. 모든 붕괴에서 전하와 핵자 수 $$A$$는 보존된다.
2. 알파 붕괴에서는 헬륨-4 원자핵이 나온다.

$$\mathrm{^{A}_{Z}X} \to \mathrm{^{A-4}_{Z-2}Y} + \mathrm{^{4}_{2}He}$$

3. $$\beta^-$$ 붕괴에서는 핵 안의 중성자 하나가 양성자로 바뀌고 전자와 반중성미자가 나온다.

$$\mathrm{^{A}_{Z}X} \to \mathrm{^{A}_{Z+1}Y} + e^- + \bar{\nu}_e, \qquad n \to p + e^- + \bar{\nu}_e$$

4. $$\beta^+$$ 붕괴에서는 양성자 하나가 중성자로 바뀌고 양전자와 중성미자가 나온다. 자유 양성자는 중성자보다 가벼워서 이렇게 붕괴하지 못한다. 핵 안에서, 딸핵이 충분히 가벼울 때만 일어난다.

$$\mathrm{^{A}_{Z}X} \to \mathrm{^{A}_{Z-1}Y} + e^+ + \nu_e$$

5. 전자 포획(EC)에서는 핵이 원자의 안쪽 껍질 전자를 잡아 양성자 하나가 중성자로 바뀐다. $$Z$$와 $$N$$의 변화는 $$\beta^+$$ 붕괴와 같고, 중성미자만 나온다. 전자가 빠진 자리를 바깥 전자가 채우면서 특성 X선이 뒤따른다.

$$\mathrm{^{A}_{Z}X} + e^- \to \mathrm{^{A}_{Z-1}Y} + \nu_e$$

6. 감마 붕괴에서는 들뜬 상태의 핵이 더 낮은 상태로 내려가며 광자를 낸다. 핵종은 바뀌지 않는다.

$$\mathrm{^{A}_{Z}X^*} \to \mathrm{^{A}_{Z}X} + \gamma$$

| 붕괴 | 나오는 입자 | $$\Delta Z$$ | $$\Delta N$$ | $$\Delta A$$ | 예 |
|---|---|---|---|---|---|
| α | $$\mathrm{^4He}$$ 원자핵 | −2 | −2 | −4 | $$\mathrm{^{238}U} \to \mathrm{^{234}Th}$$ |
| $$\beta^-$$ | $$e^-$$, $$\bar{\nu}_e$$ | +1 | −1 | 0 | $$\mathrm{^{14}C} \to \mathrm{^{14}N}$$ |
| $$\beta^+$$ | $$e^+$$, $$\nu_e$$ | −1 | +1 | 0 | $$\mathrm{^{22}Na} \to \mathrm{^{22}Ne}$$ |
| 전자 포획 | $$\nu_e$$ | −1 | +1 | 0 | $$\mathrm{^{7}Be} \to \mathrm{^{7}Li}$$ |
| γ | 광자 | 0 | 0 | 0 | $$\mathrm{^{60}Ni^*} \to \mathrm{^{60}Ni}$$ |

7. 가로축을 $$N$$, 세로축을 $$Z$$로 둔 평면에서 알파 붕괴는 왼쪽 아래로 두 칸씩, $$\beta^-$$ 붕괴는 왼쪽 위로 한 칸씩, $$\beta^+$$ 붕괴와 전자 포획은 오른쪽 아래로 한 칸씩 옮긴다. 주기율표에서 보면 알파 붕괴는 두 칸 앞, $$\beta^-$$ 붕괴는 한 칸 뒤의 원소로 가는 것이고, 이를 변위 법칙이라 한다.
8. 이 밖에 아주 무거운 핵의 자발 핵분열, 양성자가 지나치게 많은 핵의 양성자 방출, 중성자가 지나치게 많은 핵의 중성자 방출이 있다.

<figure>
<div class="nv-player" data-nv="decay-modes" aria-label="Animation: a nuclide at the centre of a grid of neutron number N and proton number Z; alpha decay moves it two cells down and two cells left (uranium-238 to thorium-234), beta minus decay one cell up and one cell left (carbon-14 to nitrogen-14), beta plus decay and electron capture one cell down and one cell right (sodium-22 to neon-22), and gamma decay leaves it in the same cell (excited nickel-60 to nickel-60); beside the grid a nucleus emits the corresponding particles"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. \(N\)–\(Z\) 평면에서 본 네 가지 붕괴. 가운데 칸이 어미핵이고 색칠된 칸이 딸핵이다. 오른쪽은 핵에서 나오는 입자를 나타낸 것이며 크기와 속력은 실제 비율이 아니다.</figcaption>
</figure>

### C. 붕괴 에너지

1. 붕괴에서 나오는 에너지 $$Q$$는 붕괴 전후의 질량 차이다. $$Q > 0$$일 때만 붕괴가 저절로 일어난다. 질량표에는 전자를 포함한 중성 원자의 질량 $$M$$이 실려 있으므로 전자 수를 맞춰 적는다.
2. 알파 붕괴. 어미 원자의 전자 $$Z$$개는 딸 원자의 $$Z-2$$개와 헬륨 원자의 2개로 나뉘므로 원자 질량을 그대로 뺀다.

$$Q_\alpha = \left[M(\mathrm{^{A}_{Z}X}) - M(\mathrm{^{A-4}_{Z-2}Y}) - M(\mathrm{^{4}He})\right]c^2$$

3. $$\beta^-$$ 붕괴. 딸 원자는 전자가 하나 더 많고, 그 하나가 붕괴에서 나온 전자에 해당한다.

$$Q_{\beta^-} = \left[M(\mathrm{^{A}_{Z}X}) - M(\mathrm{^{A}_{Z+1}Y})\right]c^2$$

4. $$\beta^+$$ 붕괴. 딸 원자는 전자가 하나 적은데 양전자가 하나 더 나오므로 전자 질량 두 개가 남는다. $$2m_ec^2 = 1.022$$ MeV다.

$$Q_{\beta^+} = \left[M(\mathrm{^{A}_{Z}X}) - M(\mathrm{^{A}_{Z-1}Y}) - 2m_e\right]c^2$$

5. 전자 포획. 잡힌 전자의 결합 에너지를 무시하면 원자 질량의 차이가 그대로 $$Q$$다. 그래서 원자 질량의 차이가 1.022 MeV보다 작으면 $$\beta^+$$ 붕괴는 못 하고 전자 포획만 한다. $$\mathrm{^{7}Be}$$가 그런 예로, 질량 차이가 0.862 MeV다.

$$Q_{EC} = \left[M(\mathrm{^{A}_{Z}X}) - M(\mathrm{^{A}_{Z-1}Y})\right]c^2$$

6. $$\mathrm{^{238}U}$$의 알파 붕괴를 계산한다. 원자 질량은 238.050 786 94 u, 234.043 599 80 u, 4.002 603 25 u다.

$$Q_\alpha = (238.050\,786\,94 - 234.043\,599\,80 - 4.002\,603\,25) \times 931.494\ \mathrm{MeV} = 4.270\ \mathrm{MeV}$$

7. 정지한 핵이 둘로 갈라지면 두 조각의 운동량은 크기가 같고 방향이 반대다. 운동 에너지는 질량에 반비례해 나뉘므로 알파 입자가 대부분을 가져간다.

$$T_\alpha = \frac{M_Y}{M_Y + M_\alpha}\,Q \approx \frac{A - 4}{A}\,Q = \frac{234}{238} \times 4.270 = 4.198\ \mathrm{MeV}$$

8. 딸핵 $$\mathrm{^{234}Th}$$의 되튐 에너지는 0.072 MeV다. 알파 붕괴는 두 물체로 갈라지는 붕괴여서 알파 입자의 에너지가 한 값으로 정해진다. 측정된 $$\mathrm{^{238}U}$$의 알파 입자 에너지는 4.198 MeV(77.0 %)이고, 딸핵이 49.6 keV의 들뜬 상태로 남는 경우 4.151 MeV(22.9 %)다.
9. 같은 방법으로 $$\mathrm{^{14}C}$$의 $$\beta^-$$ 붕괴는 $$Q = 0.1565$$ MeV, 자유 중성자의 붕괴는 0.7823 MeV, $$\mathrm{^{22}Na}$$의 원자 질량 차이는 2.843 MeV다.

### D. 핵종 도표와 안정성

1. 알려진 핵종을 $$N$$–$$Z$$ 평면에 놓은 것이 핵종 도표다. LiveChart[[1]](#ref-1)의 바닥 상태 3,386개를 붕괴 방식에 따라 칠하면 그림 2가 된다. 이 가운데 178개는 반감기가 실려 있지 않아 측정되지 않은 것으로 분류했다.
2. 안정으로 표시된 핵종은 244개이고 좁은 띠를 이룬다. 가벼운 핵에서는 띠가 $$N = Z$$ 선을 따라가고, 무거워질수록 중성자가 많은 쪽으로 휜다. 양성자끼리의 Coulomb 반발이 $$Z$$가 클수록 커져서, 이를 묽히려면 중성자가 더 많이 필요하기 때문이다. $$\mathrm{^{208}Pb}$$에서 $$N/Z = 1.54$$다.
3. 띠보다 중성자가 많은 핵종(도표에서 띠의 오른쪽 아래)은 $$\beta^-$$ 붕괴로 중성자를 양성자로 바꾼다. 중성자가 적은 핵종(띠의 왼쪽 위)은 전자 포획이나 $$\beta^+$$ 붕괴로 양성자를 중성자로 바꾼다. 두 경우 모두 띠 쪽으로 간다.
4. $$Z > 82$$인 핵종 693개 가운데 378개가 알파 붕괴를 한다. 납보다 무거운 원소에는 안정으로 표시된 핵종이 없다. $$\mathrm{^{209}Bi}$$도 반감기 $$2.01 \times 10^{19}$$ 년으로 알파 붕괴를 한다.
5. 도표의 가장자리에서는 양성자 방출, 중성자 방출이, 가장 무거운 쪽에서는 자발 핵분열이 나타난다.

<figure>
<div class="nv-player" data-nv="decay-chart" aria-label="Animation: chart of the nuclides with neutron number N from 0 to 180 on the horizontal axis and proton number Z from 0 to 120 on the vertical axis; 244 stable nuclides appear first as a narrow band that bends below the line N equals Z, then 1253 beta minus emitters on the neutron-rich side, 1081 electron capture and beta plus emitters on the proton-rich side, 473 alpha emitters among the heavy nuclides, and 335 others; lead-208 with N over Z of 1.54 is marked"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 바닥 상태의 주된 붕괴 방식으로 칠한 핵종 도표. 점선은 \(N = Z\)다. 범례의 수는 각 방식에 속한 핵종의 개수이고, 마지막 항목은 자발 핵분열 51개, 양성자 방출 71개, 중성자 방출 17개와 반감기나 붕괴 방식이 실려 있지 않은 196개를 합한 것이다.</figcaption>
</figure>

### E. 알파 붕괴와 터널링

1. 알파 입자와 딸핵 사이의 퍼텐셜은 두 부분으로 나뉜다. 두 핵이 닿는 거리 $$R$$ 안쪽에서는 핵력이 깊은 우물을 만들고, 바깥쪽에서는 Coulomb 반발만 남는다. $$Z_d$$는 딸핵의 원자 번호다.

$$V(r) = \frac{2Z_d e^2}{4\pi\varepsilon_0\,r} \quad (r > R), \qquad \frac{e^2}{4\pi\varepsilon_0} = 1.440\ \mathrm{MeV\,fm}$$

2. $$\mathrm{^{238}U}$$에서 $$R = 1.2\,(234^{1/3} + 4^{1/3})$$ fm = 9.30 fm로 두면 장벽의 높이는 $$V(R) = 27.9$$ MeV다. 알파 입자의 에너지 $$Q = 4.27$$ MeV는 이보다 훨씬 낮다. 고전역학에서는 이 입자가 핵 밖으로 나올 수 없고, 반대로 4.27 MeV의 알파 입자를 밖에서 쏘면 $$b = 2Z_de^2/(4\pi\varepsilon_0 Q) = 60.7$$ fm에서 되돌아간다.
3. 1928년 Gamow[[8]](#ref-8), 그리고 Gurney[[9]](#ref-9)와 Condon은 이것을 양자역학의 터널링으로 설명했다. 장벽 안에서 파동함수는 0이 되지 않고 지수적으로 줄어들며, 장벽 바깥에 작은 진폭이 남는다. 장벽을 한 번 두드릴 때 빠져나갈 확률은 다음과 같다. $$\mu$$는 알파 입자와 딸핵의 환산 질량이다.

$$P = e^{-2G}, \qquad G = \frac{1}{\hbar}\int_R^b \sqrt{2\mu\,[V(r) - Q]}\;dr$$

4. Coulomb 퍼텐셜에서는 이 적분이 닫힌 꼴로 나온다. $$x = R/b = Q/V(R)$$이다.

$$G = \frac{b\sqrt{2\mu Q}}{\hbar}\left[\arccos\sqrt{x} - \sqrt{x(1-x)}\right]$$

5. 알파 입자가 핵 안에서 속력 $$v = \sqrt{2Q/\mu}$$로 오가며 벽을 두드리는 횟수를 $$f = v/2R$$로 어림하면, 붕괴 상수와 반감기가 나온다.

$$\lambda = fP, \qquad T_{1/2} = \frac{\ln 2}{f}\,e^{2G}$$

6. $$\mathrm{^{238}U}$$에서 $$2G = 88.0$$, $$f = 7.8 \times 10^{20}$$ s⁻¹이고 $$T_{1/2} = 1.46 \times 10^{17}$$ s $$= 4.6 \times 10^9$$ 년이다. 측정값은 $$4.468 \times 10^9$$ 년이다.
7. $$\mathrm{^{212}Po}$$는 $$Q = 8.954$$ MeV로, 장벽의 폭이 $$b - R = 17.4$$ fm로 줄고 $$2G = 32.3$$이다. 계산한 반감기는 63 ns, 측정값은 294 ns다. $$Q$$가 두 배쯤 되는 동안 측정 반감기는 $$5 \times 10^{23}$$분의 1이 된다. 지수 $$2G$$가 $$Q$$에 민감하기 때문이다.
8. 장벽이 두꺼울 때($$x \ll 1$$) $$G \approx \pi Z_d e^2\sqrt{2\mu/Q}\,/\,(4\pi\varepsilon_0\hbar)$$이므로 $$\log T_{1/2}$$는 $$Z_d/\sqrt{Q}$$에 대해 거의 직선이다. Geiger[[7]](#ref-7)와 Nuttall은 1911년 알파 입자의 비정이 긴 핵종일수록 반감기가 급격히 짧다는 경험 법칙을 찾았고, 오늘날에는 이 법칙을 위의 꼴로 적는다.

<figure>
<div class="nv-player" data-nv="decay-alpha-barrier" aria-label="Animation: potential energy of an alpha particle and a lead-208 daughter nucleus against distance, a well inside 9.0 fm and the Coulomb barrier 26.2 MeV high outside; as the decay energy Q sweeps from 4.6 to 9.4 MeV and back, the classically forbidden region between R and the outer turning point b narrows and widens; below, the half-life from the Gamow estimate against Q falls from about 10 to the 12 years to tens of nanoseconds, with the measured half-lives of twelve polonium isotopes marked"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 위: 알파 입자와 딸핵 \(\mathrm{^{208}Pb}\) 사이의 퍼텐셜과 에너지 \(Q\). 칠한 부분이 고전적으로 지날 수 없는 구간이고, 점선은 바깥쪽 되돌이점 \(b\)다. 우물의 깊이는 설명을 위한 것이다. 아래: Gamow 모형의 반감기(곡선, \(Z_d = 82\), \(A_d = 208\))와 폴로늄 동위원소 12개의 측정값(원). 곡선은 딸핵의 질량수를 208로 고정한 것이어서 가벼운 동위원소에서는 \(R\)이 조금 다르다.</figcaption>
</figure>

### F. 베타 붕괴와 중성미자

1. 베타 붕괴가 전자 하나만 내는 두 물체 붕괴라면, 3.C.7과 같은 이유로 전자의 에너지는 한 값이어야 한다. 실제로 측정한 전자의 에너지는 0에서 어떤 최댓값까지 연속으로 퍼져 있다.
2. 1927년 Ellis[[10]](#ref-10)와 Wooster는 라듐 E($$\mathrm{^{210}Bi}$$)의 붕괴에서 나오는 열을 재어, 붕괴 한 번에 나오는 평균 에너지가 스펙트럼의 최댓값이 아니라 평균값과 같다는 것을 보였다. 전자가 나오다 에너지를 잃는 것이 아니라 처음부터 에너지를 덜 가지고 나온다는 뜻이다.
3. 1930년 Pauli는 전하가 없고 아주 가벼운 입자가 전자와 함께 나와 나머지 에너지를 가져간다고 제안했다. Fermi[[11]](#ref-11)는 1934년 이 입자(중성미자)를 넣어 베타 붕괴의 이론을 세웠다. 중성미자는 1956년 Cowan[[12]](#ref-12)과 Reines의 원자로 실험에서 직접 검출되었다.
4. 세 물체로 갈라지면 에너지를 나누는 방법이 하나로 정해지지 않는다. 전자의 운동 에너지 $$T$$는 0에서 $$Q$$ 사이의 값을 가지고, 중성미자가 $$Q - T$$를 가져간다. 무거운 딸핵의 되튐 에너지는 무시할 수 있다.
5. 허용 전이에서 전자의 에너지 분포는 전자와 중성미자가 가질 수 있는 상태의 수에 비례한다. $$p$$와 $$E = T + m_ec^2$$은 전자의 운동량과 전체 에너지이고, $$(Q - T)^2$$은 질량을 0으로 둔 중성미자의 운동량의 제곱에서 온다.

$$\frac{dN}{dT} \propto p\,E\,(Q - T)^2$$

6. 자유 중성자는 $$n \to p + e^- + \bar{\nu}_e$$로 붕괴하고 $$Q = 782.3$$ keV, 반감기는 613.9 s다. 위 분포의 평균은 303 keV, 가장 흔한 값은 247 keV다. 전자가 $$Q$$를 거의 다 가져가는 붕괴는 드물다.

<figure>
<div class="nv-player" data-nv="decay-beta-spectrum" aria-label="Animation: beta decays of free neutrons one after another; each decay is a bar of fixed length Q equal to 782.3 keV divided at random between the electron and the antineutrino; below, a histogram of the electron kinetic energy in 25 keV bins builds up over 1500 decays and approaches the curve p E (Q minus T) squared, while a dashed line at Q marks the single energy that a two-body decay would give"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 자유 중성자의 베타 붕괴. 위: 붕괴마다 \(Q\)가 전자(파랑)와 반중성미자(회색)로 나뉜 모습. 왼쪽 수는 전자의 운동 에너지다. 아래: 전자 에너지의 히스토그램과 \(p\,E\,(Q-T)^2\) 곡선. 붉은 점선은 두 물체 붕괴였다면 모든 전자가 가졌을 에너지다.</figcaption>
</figure>

### G. 감마 붕괴

1. 알파 붕괴나 베타 붕괴 뒤의 딸핵은 바닥 상태가 아니라 들뜬 상태로 남는 일이 많다. 들뜬 핵은 준위 사이의 에너지 차이를 광자로 내고 내려간다. 핵의 준위 간격은 keV에서 MeV 단위여서, 원자의 바깥 전자 전이에서 나오는 빛(eV 단위)보다 에너지가 천 배에서 백만 배 크다.
2. $$\mathrm{^{60}Co}$$(반감기 5.271 년)는 99.88 %가 $$\beta^-$$ 붕괴로 $$\mathrm{^{60}Ni}$$의 2505.8 keV 준위로 간다. 원자 질량 차이 2822.8 keV에서 준위 에너지를 빼면 전자가 가질 수 있는 최대 에너지는 317.1 keV다.
3. 이 준위는 1332.5 keV 준위를 거쳐 바닥 상태로 내려가며 1173.2 keV와 1332.5 keV의 감마선을 차례로 낸다. 두 준위의 반감기는 3.3 ps와 0.7 ps여서, 붕괴 한 번마다 두 감마선이 사실상 동시에 나온다.
4. 들뜬 상태의 수명이 길어 따로 관측되는 경우를 핵 이성질체라 하고 질량수 뒤에 m을 붙인다. $$\mathrm{^{137}Cs}$$의 $$\beta^-$$ 붕괴에서 생기는 $$\mathrm{^{137m}Ba}$$는 반감기 2.552 분으로 661.7 keV의 감마선을 낸다.

<figure>
<div class="nv-player" data-nv="decay-gamma-cascade" aria-label="Animation: level scheme of the decay of cobalt-60; the ground state of cobalt-60, 2822.8 keV above the ground state of nickel-60, decays by beta minus emission to the 2505.8 keV level of nickel-60, which emits a 1173.2 keV gamma ray to the 1332.5 keV level and then a 1332.5 keV gamma ray to the ground state"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. \(\mathrm{^{60}Co}\)의 붕괴 도식. 세로 위치는 \(\mathrm{^{60}Ni}\) 바닥 상태에서 잰 에너지에 비례한다. 준위 옆의 기호는 스핀과 패리티다. 준위에 머무는 시간은 실제 비율이 아니다.</figcaption>
</figure>

### H. 붕괴 법칙

1. 가정은 하나다. 원자핵 하나가 짧은 시간 $$dt$$ 동안 붕괴할 확률은 $$\lambda\,dt$$이고, $$\lambda$$는 그 핵이 얼마나 오래 있었는지, 주위에 다른 핵이 얼마나 있는지와 무관하다. $$\lambda$$를 붕괴 상수라 한다.
2. 핵이 $$N$$개 있으면 $$dt$$ 동안 평균 $$\lambda N\,dt$$개가 붕괴한다.

$$\frac{dN}{dt} = -\lambda N$$

3. 변수를 나눠 적분한다. $$t = 0$$에서 $$N = N_0$$이다.

$$\int_{N_0}^{N}\frac{dN'}{N'} = -\lambda\int_0^t dt' \quad\Longrightarrow\quad \ln\frac{N}{N_0} = -\lambda t \quad\Longrightarrow\quad N(t) = N_0\,e^{-\lambda t}$$

4. 반감기 $$T_{1/2}$$는 $$N$$이 절반이 되는 시간이다. $$e^{-\lambda T_{1/2}} = 1/2$$에서 다음을 얻는다.

$$T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.6931}{\lambda}, \qquad N(t) = N_0\,2^{-t/T_{1/2}}$$

5. 핵 하나가 시간 $$t$$까지 살아남을 확률은 $$e^{-\lambda t}$$이고, $$t$$와 $$t + dt$$ 사이에 붕괴할 확률은 $$\lambda e^{-\lambda t}dt$$다. 수명의 평균을 평균 수명 $$\tau$$라 한다. $$\tau$$가 지나면 $$1/e = 36.8$$ %가 남는다.

$$\tau = \int_0^\infty t\,\lambda e^{-\lambda t}\,dt = \frac{1}{\lambda} = \frac{T_{1/2}}{\ln 2} = 1.443\,T_{1/2}$$

6. 이미 $$s$$만큼 살아남은 핵이 $$t$$만큼 더 살아남을 확률은 $$e^{-\lambda(s+t)}/e^{-\lambda s} = e^{-\lambda t}$$로, 새 핵과 같다. 방사성 핵은 나이를 먹지 않는다. 어느 시점에서 재기 시작해도 반감기는 같다.
7. 반감기가 $$n$$번 지나면 $$2^{-n}$$이 남는다. 10번이면 $$1/1024$$, 약 0.1 %다.
8. 거꾸로 남은 비율에서 지난 시간을 구할 수 있다. $$\mathrm{^{14}C}$$(반감기 5700 년)가 처음의 1/4만 남은 시료는 반감기 두 번, 11 400 년이 지난 것이다.

$$t = \frac{T_{1/2}}{\ln 2}\,\ln\frac{N_0}{N}$$

<figure>
<div class="nv-player" data-nv="decay-stochastic" aria-label="Animation: 400 nuclei on a 20 by 20 grid decay one by one at random times, each with the same decay probability per unit time; below, the number of nuclei left against time in units of the half-life is drawn as a step curve and follows the smooth curve N0 times 2 to the minus t over T, with 193 left after one half-life, 99 after two and 59 after three"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 6. 원자핵 400개의 모의 붕괴. 핵마다 수명을 지수 분포에서 뽑았다. 아래 그래프의 계단 곡선은 남은 핵의 수, 매끄러운 곡선은 \(N_0\,2^{-t/T_{1/2}}\)이다. 어느 핵이 언제 붕괴할지는 정해져 있지 않지만 전체 수는 곡선을 따라간다.</figcaption>
</figure>

### I. 개수가 유한할 때의 요동

1. 붕괴 법칙은 평균에 대한 식이다. 핵 $$N_0$$개가 저마다 확률 $$p = e^{-\lambda t}$$로 살아남으므로, 시간 $$t$$에 남은 수 $$N$$은 이항 분포를 따른다.

$$\langle N \rangle = N_0\,p, \qquad \sigma_N = \sqrt{N_0\,p\,(1-p)}$$

2. 평균에 대한 요동의 비는 $$\sigma_N/\langle N\rangle = \sqrt{(1-p)/(N_0\,p)}$$다. $$N_0$$가 100배가 되면 10분의 1로 준다. 남은 수가 적어지는 뒤쪽 시간일수록 상대 요동은 커진다.
3. 그림 6의 400개에서는 반감기 한 번 뒤에 $$200 \pm 10$$개다. 1 몰($$6 \times 10^{23}$$개)에서는 상대 요동이 $$10^{-12}$$ 정도여서 곡선과 구별되지 않는다.
4. 세로축을 로그 눈금으로 그리면 $$\ln(N/N_0) = -\lambda t$$가 직선이 된다. 기울기에서 $$\lambda$$를 읽을 수 있다. 측정한 계수율을 로그 눈금에 그려 직선의 기울기로 반감기를 구하는 것이 이 방법이다.
5. 방사능을 재는 계수기도 같은 요동을 본다. 일정한 시간 동안 평균 $$n$$번 계수되는 선원에서 실제 계수는 $$\sqrt{n}$$ 정도 흩어진다. 상대 오차를 1 %로 줄이려면 10 000번을 세어야 한다.

<figure>
<div class="nv-player" data-nv="decay-sample-size" aria-label="Animation: fraction of nuclei left against time in units of the half-life on a logarithmic vertical axis, for three simulated samples of 20, 200 and 20000 nuclei; the dashed straight line is 2 to the minus t over T; the 20-nucleus sample moves in large steps and is gone before three half-lives, the 200-nucleus sample wanders within a band of one standard deviation, and the 20000-nucleus sample stays on the line"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 7. 처음 수가 20, 200, 20 000개인 세 모의 시료에서 남은 비율. 세로축은 로그 눈금이어서 붕괴 법칙이 직선(점선)이 된다. 옅은 띠는 20개와 200개일 때 평균 ± 표준편차의 범위다.</figcaption>
</figure>

### J. 방사능

1. 단위 시간에 일어나는 붕괴의 수를 방사능(activity) $$A$$라 한다. 남은 핵의 수와 같은 지수함수로 줄어든다.

$$A = -\frac{dN}{dt} = \lambda N = A_0\,e^{-\lambda t}$$

2. 단위는 Bq이고 1 Bq는 1초에 붕괴 한 번이다. 옛 단위 Ci는 $$3.7 \times 10^{10}$$ Bq로 정의되며, 라듐 1 g의 방사능에서 나왔다.
3. 질량 $$m$$, 몰 질량 $$M$$인 순수한 핵종의 방사능은 $$A = \lambda\,m N_A/M$$이다. 같은 질량이면 반감기가 짧을수록 방사능이 세다.

| 핵종 | 반감기 | 1 g의 방사능 (Bq) |
|---|---|---|
| $$\mathrm{^{238}U}$$ | $$4.468 \times 10^9$$ 년 | $$1.244 \times 10^4$$ |
| $$\mathrm{^{40}K}$$ | $$1.248 \times 10^9$$ 년 | $$2.652 \times 10^5$$ |
| $$\mathrm{^{226}Ra}$$ | 1600 년 | $$3.658 \times 10^{10}$$ |
| $$\mathrm{^{14}C}$$ | 5700 년 | $$1.657 \times 10^{11}$$ |
| $$\mathrm{^{137}Cs}$$ | 30.08 년 | $$3.212 \times 10^{12}$$ |
| $$\mathrm{^{60}Co}$$ | 5.271 년 | $$4.187 \times 10^{13}$$ |

4. $$\mathrm{^{226}Ra}$$ 1 g의 값 $$3.658 \times 10^{10}$$ Bq는 1 Ci보다 1.1 % 작다. Ci는 지금은 라듐과 무관하게 $$3.7 \times 10^{10}$$ Bq로 고정된 값이다.
5. $$\mathrm{^{40}K}$$는 천연 칼륨 원자의 0.0117 %를 차지한다. 천연 칼륨 1 g의 방사능은 31.7 Bq다.
6. 예. 처음 방사능이 $$A_0$$인 $$\mathrm{^{60}Co}$$ 선원은 10년 뒤 $$A_0\,2^{-10/5.271} = 0.268\,A_0$$가 된다.

### K. 붕괴 계열

1. 무거운 방사성 핵종의 딸핵은 대개 다시 방사성이다. 붕괴가 안정한 핵종에 이를 때까지 이어지는 것을 붕괴 계열이라 한다.
2. 알파 붕괴는 $$A$$를 4 줄이고 베타 붕괴는 $$A$$를 바꾸지 않는다. 그래서 한 계열에 속한 핵종은 $$A$$를 4로 나눈 나머지가 모두 같고, 계열은 네 가지뿐이다.

| 계열 | 시조 | 시조의 반감기 | 끝 | α, $$\beta^-$$ 횟수 |
|---|---|---|---|---|
| $$4n$$ | $$\mathrm{^{232}Th}$$ | $$1.40 \times 10^{10}$$ 년 | $$\mathrm{^{208}Pb}$$ | 6, 4 |
| $$4n + 1$$ | $$\mathrm{^{237}Np}$$ | $$2.144 \times 10^6$$ 년 | $$\mathrm{^{205}Tl}$$ | 8, 4 |
| $$4n + 2$$ | $$\mathrm{^{238}U}$$ | $$4.468 \times 10^9$$ 년 | $$\mathrm{^{206}Pb}$$ | 8, 6 |
| $$4n + 3$$ | $$\mathrm{^{235}U}$$ | $$7.04 \times 10^8$$ 년 | $$\mathrm{^{207}Pb}$$ | 7, 4 |

3. 횟수는 $$A$$와 $$Z$$의 변화에서 정해진다. $$\mathrm{^{238}U} \to \mathrm{^{206}Pb}$$에서 $$A$$가 32 줄었으므로 알파 붕괴는 8번이다. 알파 붕괴 8번은 $$Z$$를 16 줄이는데 실제로는 92에서 82로 10만 줄었으므로 $$\beta^-$$ 붕괴가 6번이다.
4. $$4n$$, $$4n+2$$, $$4n+3$$ 계열이 자연에 남아 있는 것은 시조의 반감기가 지구의 나이(약 45억 년)와 견줄 만큼 길기 때문이다. $$\mathrm{^{237}Np}$$의 반감기는 그 2000분의 1이어서 지구가 생길 때 있었던 것은 모두 붕괴했고, $$4n+1$$ 계열은 자연에 남아 있지 않다. 이 계열의 끝에서 두 번째인 $$\mathrm{^{209}Bi}$$는 반감기가 $$2.01 \times 10^{19}$$ 년이어서 사실상 끝으로 취급된다.
5. $$\mathrm{^{238}U}$$ 계열의 주 경로는 다음과 같다. 화살표 위는 붕괴 방식이다.

$$\mathrm{^{238}U} \xrightarrow{\alpha} \mathrm{^{234}Th} \xrightarrow{\beta^-} \mathrm{^{234m}Pa} \xrightarrow{\beta^-} \mathrm{^{234}U} \xrightarrow{\alpha} \mathrm{^{230}Th} \xrightarrow{\alpha} \mathrm{^{226}Ra} \xrightarrow{\alpha} \mathrm{^{222}Rn} \xrightarrow{\alpha} \mathrm{^{218}Po}$$

$$\mathrm{^{218}Po} \xrightarrow{\alpha} \mathrm{^{214}Pb} \xrightarrow{\beta^-} \mathrm{^{214}Bi} \xrightarrow{\beta^-} \mathrm{^{214}Po} \xrightarrow{\alpha} \mathrm{^{210}Pb} \xrightarrow{\beta^-} \mathrm{^{210}Bi} \xrightarrow{\beta^-} \mathrm{^{210}Po} \xrightarrow{\alpha} \mathrm{^{206}Pb}$$

| 핵종 | 붕괴 | 반감기 | | 핵종 | 붕괴 | 반감기 |
|---|---|---|---|---|---|---|
| $$\mathrm{^{238}U}$$ | α | $$4.468 \times 10^9$$ 년 | | $$\mathrm{^{214}Pb}$$ | $$\beta^-$$ | 27.06 분 |
| $$\mathrm{^{234}Th}$$ | $$\beta^-$$ | 24.10 일 | | $$\mathrm{^{214}Bi}$$ | $$\beta^-$$ | 19.71 분 |
| $$\mathrm{^{234m}Pa}$$ | $$\beta^-$$ | 1.159 분 | | $$\mathrm{^{214}Po}$$ | α | 163.46 μs |
| $$\mathrm{^{234}U}$$ | α | $$2.455 \times 10^5$$ 년 | | $$\mathrm{^{210}Pb}$$ | $$\beta^-$$ | 22.20 년 |
| $$\mathrm{^{230}Th}$$ | α | $$7.54 \times 10^4$$ 년 | | $$\mathrm{^{210}Bi}$$ | $$\beta^-$$ | 5.012 일 |
| $$\mathrm{^{226}Ra}$$ | α | 1600 년 | | $$\mathrm{^{210}Po}$$ | α | 138.376 일 |
| $$\mathrm{^{222}Rn}$$ | α | 3.8235 일 | | $$\mathrm{^{206}Pb}$$ | 안정 | |
| $$\mathrm{^{218}Po}$$ | α | 3.097 분 | | | | |

6. $$\mathrm{^{234}Th}$$의 $$\beta^-$$ 붕괴는 주로 $$\mathrm{^{234}Pa}$$의 이성질체 $$\mathrm{^{234m}Pa}$$(바닥 상태보다 76.5 keV 위)를 만들고, 이것의 99.84 %가 바닥 상태를 거치지 않고 바로 $$\mathrm{^{234}U}$$로 $$\beta^-$$ 붕괴한다. 바닥 상태 $$\mathrm{^{234}Pa}$$의 반감기는 6.70 시간이다.
7. 몇몇 핵종은 두 가지로 붕괴한다. $$\mathrm{^{218}Po}$$의 0.02 %는 $$\beta^-$$ 붕괴로 $$\mathrm{^{218}At}$$가 되고, $$\mathrm{^{214}Bi}$$의 0.021 %는 알파 붕괴로 $$\mathrm{^{210}Tl}$$이 된다. 이 가지들은 한두 단계 뒤에 주 경로로 돌아온다.
8. 계열 전체에서 나오는 에너지는 처음과 끝의 원자 질량에서 구한다. 전자 6개는 원자 질량에 이미 들어 있다.

$$Q = \left[M(\mathrm{^{238}U}) - M(\mathrm{^{206}Pb}) - 8M(\mathrm{^{4}He})\right]c^2 = 51.7\ \mathrm{MeV}$$

<figure>
<div class="nv-player" data-nv="decay-chain-u238" aria-label="Animation: the uranium-238 series on a grid of neutron number N from 124 to 146 and proton number Z from 80 to 92; a marker starts at uranium-238 and moves through thorium-234, protactinium-234m, uranium-234, thorium-230, radium-226, radon-222, polonium-218, lead-214, bismuth-214, polonium-214, lead-210, bismuth-210 and polonium-210 to stable lead-206, each alpha decay moving two cells down and left and each beta minus decay one cell up and left; below, a bar chart of the half-life of each member on a logarithmic scale from 164 microseconds to 4.5 billion years"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 8. \(N\)–\(Z\) 평면에서 본 \(\mathrm{^{238}U}\) 계열. 주황색 화살표는 알파 붕괴, 파란 화살표는 \(\beta^-\) 붕괴다. 점선은 \(\mathrm{^{218}At}\)와 \(\mathrm{^{210}Tl}\)을 거치는 가지다. 아래는 각 핵종의 반감기(로그 눈금)이며, 막대의 색은 그 핵종의 붕괴 방식이다. 표식이 머무는 시간은 반감기와 무관하다.</figcaption>
</figure>

### L. 방사 평형

1. 어미핵 A(붕괴 상수 $$\lambda_A$$)가 딸핵 B($$\lambda_B$$)로, B가 다시 C로 붕괴한다. B는 A의 붕괴로 생기고 자신의 붕괴로 없어진다.

$$\frac{dN_A}{dt} = -\lambda_A N_A, \qquad \frac{dN_B}{dt} = \lambda_A N_A - \lambda_B N_B$$

2. 처음에 A만 $$N_{A0}$$개 있었다면 해는 다음과 같다. 단계가 더 많은 계열로 일반화한 해를 Bateman 방정식[[13]](#ref-13)이라 한다.

$$N_B(t) = \frac{\lambda_A}{\lambda_B - \lambda_A}\,N_{A0}\left(e^{-\lambda_A t} - e^{-\lambda_B t}\right)$$

3. 방사능 $$A_A = \lambda_A N_A$$, $$A_B = \lambda_B N_B$$의 비는 다음과 같다.

$$\frac{A_B}{A_A} = \frac{\lambda_B}{\lambda_B - \lambda_A}\left[1 - e^{-(\lambda_B - \lambda_A)t}\right]$$

4. 영속 평형. 어미핵의 반감기가 딸핵보다 훨씬 길면($$\lambda_A \ll \lambda_B$$) 비는 1로 간다. 딸핵은 생기는 만큼 붕괴하고, 두 방사능이 같아진다. 이때 핵의 수는 반감기에 비례한다.

$$\lambda_A N_A = \lambda_B N_B \quad\Longrightarrow\quad \frac{N_B}{N_A} = \frac{T_B}{T_A}$$

5. 오래된 우라늄 광석에서는 $$\mathrm{^{238}U}$$ 계열의 모든 핵종이 같은 방사능을 가진다. $$\mathrm{^{226}Ra}$$와 $$\mathrm{^{238}U}$$의 원자 수의 비는 $$1600/(4.468 \times 10^9) = 3.58 \times 10^{-7}$$이다. 우라늄 1 톤에 라듐이 0.34 g 들어 있다.
6. 과도 평형. 어미핵의 반감기가 더 길지만 차이가 크지 않으면, 충분한 시간이 지난 뒤 두 방사능은 어미핵의 반감기로 함께 줄고 비는 1보다 큰 값으로 수렴한다. $$\mathrm{^{140}Ba}$$(12.751 일)와 $$\mathrm{^{140}La}$$(1.6786 일)에서 1.152다.

$$\frac{A_B}{A_A} \to \frac{\lambda_B}{\lambda_B - \lambda_A} = \frac{T_A}{T_A - T_B}$$

7. 딸핵의 반감기가 더 길면($$\lambda_A > \lambda_B$$) 평형이 없다. 어미핵이 먼저 사라지고 딸핵은 자신의 반감기로 줄어든다. $$\mathrm{^{210}Bi}$$(5.012 일)와 $$\mathrm{^{210}Po}$$(138.376 일)가 그런 경우다.
8. 딸핵의 수가 최대가 되는 시각은 $$dN_B/dt = 0$$에서 나온다. 이 순간 $$\lambda_A N_A = \lambda_B N_B$$이므로 두 방사능 곡선이 만난다.

$$t_m = \frac{\ln(\lambda_B/\lambda_A)}{\lambda_B - \lambda_A}$$

<figure>
<div class="nv-player" data-nv="decay-equilibrium" aria-label="Animation: three panels of parent and daughter activity against time in days on a logarithmic vertical axis, the daughter starting from zero; strontium-90 and yttrium-90: the daughter rises to the constant parent activity (secular equilibrium); barium-140 and lanthanum-140: the daughter crosses the parent at its maximum at 5.65 days and then both fall together with a ratio of 1.152 (transient equilibrium); bismuth-210 and polonium-210: the parent dies away and the daughter, with its maximum at 24.89 days, decays more slowly (no equilibrium)"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 9. 처음에 어미핵만 있을 때 어미핵과 딸핵(파랑)의 방사능. 세로축은 어미핵의 처음 방사능에 대한 비이고 로그 눈금이다. 위에서부터 영속 평형, 과도 평형, 평형이 없는 경우다. 붉은 원은 딸핵의 방사능이 최대인 점으로, 어미핵의 곡선 위에 있다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 원자 질량으로 다시 계산한 붕괴 에너지

LiveChart[[1]](#ref-1)의 원자 질량에서 3.C의 식으로 $$Q$$를 계산해, 같은 자료의 $$Q$$ 값 칸과 측정된 방사선 에너지에 견주었다. 1 u = 931.494 10 MeV, $$m_ec^2 = 510.999$$ keV를 썼다.

| 붕괴 | 질량에서 계산 | LiveChart[[1]](#ref-1)의 $$Q$$ | 견줄 측정값 |
|---|---|---|---|
| $$\mathrm{^{238}U} \to \mathrm{^{234}Th} + \alpha$$ | 4269.86 keV | 4269.9 keV | $$T_\alpha$$ 계산 4198.1, 측정 4198(3) keV |
| $$\mathrm{^{226}Ra} \to \mathrm{^{222}Rn} + \alpha$$ | 4870.70 keV | 4870.70 keV | $$T_\alpha$$ 계산 4784.5, 측정 4784.34(25) keV |
| $$\mathrm{^{210}Po} \to \mathrm{^{206}Pb} + \alpha$$ | 5407.53 keV | 5407.53 keV | $$T_\alpha$$ 계산 5304.5, 측정 5304.33(7) keV |
| $$\mathrm{^{14}C} \to \mathrm{^{14}N}$$ ($$\beta^-$$) | 156.476 keV | 156.476 keV | 전자 최대 에너지 156.469 keV |
| $$n \to p$$ ($$\beta^-$$) | 782.347 keV | 782.347 keV | |
| $$\mathrm{^{60}Co} \to \mathrm{^{60}Ni}$$ ($$\beta^-$$) | 2822.81 keV | 2822.81 keV | 317.06 + 1173.228 + 1332.492 = 2822.78 keV |
| $$\mathrm{^{22}Na} \to \mathrm{^{22}Ne}$$ (EC) | 2843.32 keV | 2843.33 keV | |
| $$\mathrm{^{7}Be} \to \mathrm{^{7}Li}$$ (EC) | 861.89 keV | 861.893 keV | 1022 keV보다 작아 $$\beta^+$$ 불가, LiveChart[[1]](#ref-1)에 EC 100 % |

1. $$\mathrm{^{60}Co}$$ 줄의 317.06 keV는 2822.81 keV에서 준위 에너지 2505.753 keV를 뺀 값이다. 여기에 두 감마선의 에너지를 더하면 $$Q$$보다 0.03 keV 작다. 감마선을 낼 때 핵이 되튀며 가져가는 에너지(두 번을 합해 약 0.03 keV)만큼의 차이다.
2. LiveChart[[1]](#ref-1)의 붕괴 방사선 표에는 $$\mathrm{^{60}Co}$$의 이 베타 가지의 최대 에너지가 317.88 keV로 적혀 있어 위 값과 0.8 keV 다르다. 표의 값이 다른 $$Q$$ 평가에 기초한 것으로 보이나 확인하지 못했다. 이 노트는 질량에서 계산한 317.1 keV를 썼다.
3. $$\mathrm{^{22}Na}$$의 $$\beta^+$$ 붕괴는 89.9 %가 $$\mathrm{^{22}Ne}$$의 1274.5 keV 준위로 간다. 양전자의 최대 에너지는 $$2843.3 - 1022.0 - 1274.5 = 546.8$$ keV로 계산된다.

### B. Gamow 모형과 측정 반감기

3.E의 식을 $$Z = 84$$에서 98 사이의 짝수-짝수 알파 방출핵 가운데 알파 분기비가 90 % 이상인 75개에 적용했다. 짝수-짝수 핵만 고른 것은 바닥 상태에서 바닥 상태로 가는 전이가 각운동량 0으로 일어나 모형의 가정과 맞기 때문이다. 조정한 매개변수는 없다.

| 핵종 | $$Q$$ (MeV) | $$b$$ (fm) | $$2G$$ | 계산 | 측정 | 계산/측정 |
|---|---|---|---|---|---|---|
| $$\mathrm{^{232}Th}$$ | 4.082 | 62.1 | 89.1 | $$1.5 \times 10^{10}$$ 년 | $$1.40 \times 10^{10}$$ 년 | 1.05 |
| $$\mathrm{^{238}U}$$ | 4.270 | 60.7 | 88.0 | $$4.6 \times 10^9$$ 년 | $$4.468 \times 10^9$$ 년 | 1.04 |
| $$\mathrm{^{226}Ra}$$ | 4.871 | 50.8 | 72.8 | 1054 년 | 1600 년 | 0.66 |
| $$\mathrm{^{210}Po}$$ | 5.408 | 43.7 | 61.2 | 3.4 일 | 138.4 일 | 0.025 |
| $$\mathrm{^{222}Rn}$$ | 5.590 | 43.3 | 60.8 | 2.3 일 | 3.82 일 | 0.61 |
| $$\mathrm{^{218}Po}$$ | 6.115 | 38.6 | 53.0 | 78 s | 186 s | 0.42 |
| $$\mathrm{^{214}Po}$$ | 7.834 | 30.1 | 39.0 | 55 μs | 163 μs | 0.34 |
| $$\mathrm{^{212}Po}$$ | 8.954 | 26.4 | 32.3 | 63 ns | 294 ns | 0.21 |

1. 75개 전체에서 $$\log_{10}$$(계산/측정)의 평균은 −0.53, 제곱평균제곱근은 0.64다. 측정 반감기는 $$1.2 \times 10^{-7}$$ s($$\mathrm{^{218}Th}$$)에서 $$4.4 \times 10^{17}$$ s($$\mathrm{^{232}Th}$$)까지 24.6자리에 걸쳐 있다. 매개변수를 맞추지 않은 모형이 이 범위를 한 자리 안팎으로 따라간다.
2. 계산값이 대체로 짧다. 알파 입자가 핵 안에 늘 만들어져 있다고 가정했기 때문에 붕괴가 실제보다 빠르게 나온다.
3. 가장 크게 어긋나는 것은 $$\mathrm{^{210}Po}$$로, 계산이 측정보다 41배 짧다. $$\mathrm{^{210}Po}$$는 중성자 수가 126이고 딸핵 $$\mathrm{^{206}Pb}$$는 124다. 126은 핵의 껍질이 닫히는 수(마법수)로 알려져 있어 이와 관련된 것으로 보이나, 이 노트의 모형으로는 확인할 수 없다.
4. $$R$$을 정하는 계수 1.2 fm를 1.25 fm로 바꾸면 평균이 −1.16으로 움직인다. 반감기의 절대값은 $$R$$의 선택에 민감하고, $$Q$$에 따른 변화의 폭은 그렇지 않다.

### C. 모의 붕괴의 통계

그림 6(400개, 난수 씨앗 고정)에서 남은 수를 이항 분포의 평균, 표준편차와 비교했다.

| $$t/T_{1/2}$$ | 모의 | 평균 $$N_0 2^{-t/T}$$ | 표준편차 | 차이/표준편차 |
|---|---|---|---|---|
| 1 | 193 | 200.0 | 10.0 | −0.7 |
| 2 | 99 | 100.0 | 8.7 | −0.1 |
| 3 | 59 | 50.0 | 6.6 | +1.4 |
| 4 | 31 | 25.0 | 4.8 | +1.2 |
| 5 | 11 | 12.5 | 3.5 | −0.4 |
| 6 | 7 | 6.3 | 2.5 | +0.3 |

1. 여섯 시점 모두 표준편차의 1.4배 안이다. 서로 다른 시점의 값은 독립이 아니다. 3과 4에서 함께 많은 것은 같은 핵들이 남아 있기 때문이다.
2. 그림 7의 세 시료에서 반감기 한 번 뒤에 남은 수는 11/20, 96/200, 10 083/20 000이다. 0.5에서 벗어난 정도는 0.050, 0.020, 0.0042이고, 이항 분포의 표준편차는 0.112, 0.035, 0.0035다.
3. 20개 시료는 반감기 3번 전에 모두 붕괴했다. 20개에서 반감기 3번 뒤에 하나도 남지 않을 확률은 $$(1 - 1/8)^{20} = 6.9$$ %다.

### D. 방사 평형의 수치

| 어미핵 → 딸핵 | $$T_A$$ | $$T_B$$ | $$t_m$$ | 수렴하는 $$A_B/A_A$$ |
|---|---|---|---|---|
| $$\mathrm{^{90}Sr} \to \mathrm{^{90}Y}$$ | 28.91 년 | 64.05 시간 | 31.9 일 | 1.0003 |
| $$\mathrm{^{140}Ba} \to \mathrm{^{140}La}$$ | 12.751 일 | 1.6786 일 | 5.65 일 | 1.1516 |
| $$\mathrm{^{210}Bi} \to \mathrm{^{210}Po}$$ | 5.012 일 | 138.376 일 | 24.89 일 | 수렴하지 않음 |

1. $$\mathrm{^{90}Sr}$$에서는 30일 뒤 $$\mathrm{^{90}Y}$$의 방사능이 어미핵의 99.96 %다($$1 - 2^{-30/2.669}$$). 그림 9의 첫 칸에서 두 곡선이 오른쪽 끝에서 겹친다.
2. $$\mathrm{^{210}Bi}$$에서 $$\mathrm{^{210}Po}$$의 수는 24.89일에 최대가 되고, 그 값은 처음 $$\mathrm{^{210}Bi}$$ 수의 88.3 %다.
3. 그림 9에서 붉은 원이 어미핵의 곡선 위에 놓이는지로 3.L.8을 확인한다.

### E. 그림 확인

1. 그림 1에서 네 딸핵 칸의 위치가 3.B의 표와 같은지 본다.
2. 그림 3의 첫 화면($$Q = 5.41$$ MeV)에서 $$2G$$가 61.1, 반감기가 3.2 d로 읽히는지 본다. 4.B 표의 3.4 일은 $$Q = 5.4075$$ MeV의 값이다. $$Q$$가 0.005 MeV 다르면 반감기가 6 % 달라진다.
3. 그림 4의 마지막 장면에서 평균 $$T$$가 299 keV(1500번의 평균)로 읽히는지 본다. 분포의 표준편차가 약 170 keV여서 1500번의 평균에는 4 keV 정도의 통계 오차가 남는다.
4. 그림 6의 읽음 줄에서 $$t = 1.00\,T_{1/2}$$일 때 193개, 2.00일 때 99개인지 본다.
5. 그림 8에서 알파 화살표 8개, $$\beta^-$$ 화살표 6개인지 센다.

### F. 실제와 다른 점

1. 핵종 도표(그림 2)는 바닥 상태의 첫 번째 붕괴 방식만 나타낸다. 두 가지로 붕괴하는 핵종($$\mathrm{^{40}K}$$는 $$\beta^-$$ 89.28 %, 전자 포획과 $$\beta^+$$ 10.72 %)과 이성질체는 구별되지 않는다. 안정으로 표시된 244개 가운데에는 이론상 붕괴할 수 있으나 붕괴가 관측되지 않은 핵종이 들어 있다.
2. Gamow 모형의 우물 깊이는 반감기에 들어가지 않는다. 그림 3의 우물 바닥은 설명을 위한 그림이고 계산 결과가 아니다.
3. 베타 스펙트럼(그림 4)에는 Fermi 함수가 없다. 딸핵의 전하가 클수록, 전자의 에너지가 낮을수록 실제 분포는 이 곡선과 달라진다. $$\mathrm{^{14}C}$$에 같은 식을 쓰면 평균이 54.4 keV로 나오는데 LiveChart[[1]](#ref-1)의 평균 에너지는 49.47 keV다.
4. 자유 중성자의 반감기 613.9 s는 LiveChart [[1]](#ref-1)(ENSDF)의 값이다. 이 항목의 평가 기준일은 2005년 10월로 적혀 있다.
5. $$\mathrm{^{14}C}$$의 반감기는 LiveChart[[1]](#ref-1)의 5700 ± 30 년을 썼다. 교재에 자주 나오는 5730 년과 0.5 % 다르다.
6. 붕괴 상수는 원자핵의 성질이어서 온도, 압력, 화학 결합에 거의 영향받지 않는다. 다만 전자 포획은 핵 위치의 전자 밀도에 비례하므로 원자의 전자 상태에 따라 조금 달라질 수 있다. 이 효과의 크기는 이 노트에서 확인하지 않았다.

## 5. 종료

### A. 결과 정리

1. 알파 붕괴는 $$(Z, N)$$을 $$(Z-2, N-2)$$로, $$\beta^-$$ 붕괴는 $$(Z+1, N-1)$$로, $$\beta^+$$ 붕괴와 전자 포획은 $$(Z-1, N+1)$$로 옮기고, 감마 붕괴는 핵종을 바꾸지 않는다. 붕괴 에너지는 원자 질량의 차이에서 나온다.
2. 알파 붕괴의 반감기는 Coulomb 장벽을 터널링할 확률로 정해진다. 조정 매개변수 없는 Gamow 모형이 24.6자리에 걸친 짝수-짝수 핵 75개의 반감기를 제곱평균제곱근 0.64자리로 재현한다.
3. 베타 붕괴의 전자는 연속 스펙트럼을 가진다. 에너지를 중성미자와 나눠 갖기 때문이다.
4. 핵 하나의 붕괴 확률이 일정하다는 가정에서 $$N = N_0 e^{-\lambda t}$$, $$T_{1/2} = \ln 2/\lambda$$, $$\tau = 1/\lambda$$가 나온다. 개수가 유한하면 남은 수는 이항 분포를 따르고, 상대 요동은 $$1/\sqrt{N}$$ 정도로 준다.
5. $$\mathrm{^{238}U}$$는 알파 붕괴 8번과 $$\beta^-$$ 붕괴 6번으로 $$\mathrm{^{206}Pb}$$가 된다. 어미핵의 반감기가 더 길면 딸핵의 방사능은 어미핵의 방사능과 일정한 비를 이루고, 훨씬 길면 같아진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | LiveChart | IAEA Nuclear Data Section. LiveChart of Nuclides, 자료 내려받기 API(nds.iaea.org/relnsd/v1/data). 바닥 상태 3,386개의 반감기, 붕괴 방식, $$Q$$ 값, 원자 질량(`fields=ground_states`), 준위(`fields=levels`), 붕괴 방사선(`fields=decay_rads`). 자료의 추출일은 2023-10-18로 적혀 있다. 이 노트의 모든 반감기, 준위 에너지, 분기비의 출처 |
| <span id="ref-2">[2]</span> | AME2020 | Wang, M., Huang, W. J., Kondev, F. G., Audi, G. & Naimi, S. (2021). The AME 2020 atomic mass evaluation (II). Tables, graphs and references. *Chinese Physics C* 45, 030003. doi:10.1088/1674-1137/abddaf. LiveChart의 원자 질량과 $$Q$$ 값의 원자료 <span class="ref-unverified">(다섯째 저자 이름과 본문 미확인, 값은 LiveChart와 질량표 파일로 확인)</span> |
| <span id="ref-3">[3]</span> | NUBASE2020 | Kondev, F. G., Wang, M., Huang, W. J., Naimi, S. & Audi, G. (2021). The NUBASE2020 evaluation of nuclear physics properties. *Chinese Physics C* 45, 030001. doi:10.1088/1674-1137/abddae <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-4">[4]</span> | Rutherford (1899) | Rutherford, E. (1899). Uranium radiation and the electrical conduction produced by it. *Phil. Mag.* 47, 109–163. doi:10.1080/14786449908621245. 투과력이 다른 두 방사선에 α, β라는 이름을 붙인 논문 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-5">[5]</span> | Rutherford & Soddy | Rutherford, E. & Soddy, F. (1902). The cause and nature of radioactivity. *Phil. Mag.* 4, 370–396. doi:10.1080/14786440209462856. Rutherford, E. & Soddy, F. (1903). Radioactive change. *Phil. Mag.* 5, 576–591. doi:10.1080/14786440309462960. 방사능이 원소의 변환이며 시간에 따라 지수적으로 줄어든다는 변환 이론 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-6">[6]</span> | Rutherford & Royds | Rutherford, E. & Royds, T. (1909). The nature of the α particle from radioactive substances. *Phil. Mag.* 17, 281–286. doi:10.1080/14786440208636599. 알파 입자가 헬륨임을 보인 실험 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-7">[7]</span> | Geiger & Nuttall | Geiger, H. & Nuttall, J. M. (1911). The ranges of the α particles from various radioactive substances and a relation between range and period of transformation. *Phil. Mag.* 22, 613–621. doi:10.1080/14786441008637156 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-8">[8]</span> | Gamow | Gamow, G. (1928). Zur Quantentheorie des Atomkernes. *Z. Phys.* 51, 204–212. doi:10.1007/BF01343196 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-9">[9]</span> | Gurney & Condon | Gurney, R. W. & Condon, E. U. (1928). Wave Mechanics and Radioactive Disintegration. *Nature* 122, 439. doi:10.1038/122439a0 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-10">[10]</span> | Ellis & Wooster | Ellis, C. D. & Wooster, W. A. (1927). The average energy of disintegration of radium E. *Proc. R. Soc. Lond. A* 117, 109–123. doi:10.1098/rspa.1927.0168. 베타 붕괴 한 번에 나오는 평균 에너지가 스펙트럼의 최댓값보다 작다는 열량 측정 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-11">[11]</span> | Fermi | Fermi, E. (1934). Versuch einer Theorie der β-Strahlen. I. *Z. Phys.* 88, 161–177. doi:10.1007/BF01351864 <span class="ref-unverified">(본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-12">[12]</span> | Cowan et al. | Cowan, C. L., Reines, F., Harrison, F. B., Kruse, H. W. & McGuire, A. D. (1956). Detection of the Free Neutrino: a Confirmation. *Science* 124, 103–104. doi:10.1126/science.124.3212.103 <span class="ref-unverified">(다섯째 저자 이름과 본문 미확인, 서지만 Crossref로 확인)</span> |
| <span id="ref-13">[13]</span> | Bateman | Bateman, H. (1910). The solution of a system of differential equations occurring in the theory of radio-active transformations. *Proc. Cambridge Philos. Soc.* 15, 423–427 <span class="ref-unverified">(서지와 본문 미확인)</span> |
| <span id="ref-14">[14]</span> | 그 밖의 역사 | Becquerel의 우라늄 방사선 발견(1896), Curie 부부의 폴로늄과 라듐 발견(1898), Villard의 감마선 발견(1900), Chadwick의 연속 베타 스펙트럼 관측(1914), Soddy와 Fajans의 변위 법칙(1913), Pauli의 중성미자 제안(1930) <span class="ref-unverified">(연도와 내용은 원문으로 확인하지 못함)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 47-10-01 | [Chadwick 중성자 실험]({{ '/notes/chadwick-neutron-experiment/' | relative_url }}). 중성자의 질량, 자유 중성자의 붕괴 |
| NOTE 12-30-01 | [지수함수]({{ '/notes/exponential-function/' | relative_url }}). 같은 폭마다 같은 비율로 변하는 함수, 반감기 |
| NOTE 12-30-02 | [로그함수]({{ '/notes/logarithmic-function/' | relative_url }}). 로그 눈금, $$\ln 2$$ |
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). 알파 입자와 원자핵 사이의 Coulomb 퍼텐셜 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 정상 상태의 파동함수 |
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). 질량과 에너지의 관계 |
| NOTE 41-40-01 | [Cherenkov 복사]({{ '/notes/cherenkov-radiation/' | relative_url }}). 물에서 전자의 문턱 운동 에너지 0.262 MeV. 이보다 빠른 베타 전자는 물속에서 빛을 낸다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-decay.js' | relative_url }}"></script>
