---
note: "21-20-02"
subject: Earth Science
order: 54
date: 2026-12-05
title: "적색편이와 청색편이"
tags: [Physics, Astronomy, Cosmology, Redshift, Blueshift, Doppler Effect, Spectroscopy, JavaScript, Simulation]
description: "스펙트럼선의 파장이 모두 같은 비율 1 + z로 늘어나면 적색편이, 줄어들면 청색편이다. 원인은 셋이다. 시선 방향 운동은 부호가 양쪽 다 가능해서 안드로메다은하는 z = −0.00099로 다가오고, 행성을 거느린 별은 주기적으로 두 부호를 오간다. 우주 팽창은 방출 뒤에 척도 인자가 커진 비율만큼 파장을 늘리므로 먼 은하는 모두 적색편이를 보인다. 중력은 깊은 곳에서 올라온 빛의 진동수를 낮추며 태양 표면의 빛에서 2.1 × 10⁻⁶이다. 세 원인의 식과 크기를 측정값으로 비교한다."
prerequisites: [doppler-effect]
related: [hubble-lemaitre-law, cosmic-microwave-background, general-relativity, special-relativity, bohr-model]
---

NOTE 21-20-02 · 적색편이와 청색편이
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 적색편이(redshift)와 청색편이(blueshift)를 하나의 수 $$z$$로 정의한다. $$z > 0$$이 적색편이, $$z < 0$$이 청색편이다.

$$1 + z = \frac{\lambda_\text{관측}}{\lambda_\text{방출}} = \frac{f_\text{방출}}{f_\text{관측}}$$

2. $$z$$를 만드는 세 원인인 시선 방향 운동, 우주 팽창, 중력의 식을 각각 유도하고 크기를 비교한다.
3. 청색편이가 관측되는 경우와, 먼 은하에서는 관측되지 않는 이유를 구분한다.

### B. 적용 범위

1. 스펙트럼선의 위치가 옮겨 가는 현상만 다룬다. 성간 먼지가 짧은 파장의 빛을 더 많이 흡수·산란해 천체가 붉게 보이는 현상(성간 적색화)은 선의 위치를 바꾸지 않으므로 여기서 말하는 적색편이가 아니다.
2. 우주론적 적색편이는 척도 인자와의 관계까지만 다룬다. 적색편이와 거리, 후퇴 속도의 관계는 NOTE 21-20-03에서 다룬다.
3. 중력 적색편이는 회전하지 않는 구형 질량 바깥(Schwarzschild 해)에 정지한 방출원과 관측자에 대해서만 계산한다.

### C. 결과 요약

1. 한 천체의 모든 선은 같은 비율 $$1 + z$$로 옮겨 간다. 선 사이의 파장비가 보존되므로 선의 무늬로 원소를 알아보고 $$z$$를 정한다(그림 1).
2. 운동에 의한 편이는 시선 속도가 작을 때 $$z \approx v_r/c$$다. 멀어지면 적색편이, 다가오면 청색편이다. 안드로메다은하(M31)는 $$z = -0.000991$$, 곧 $$-297$$ km/s다.
3. 행성 51 Pegasi b는 별을 ±59 m/s로 흔든다. 별빛은 4.23일 주기로 $$z = \pm1.97\times10^{-7}$$을 오가고, Hα선은 ±0.13 pm 움직인다(그림 2).
4. 우주 팽창에 의한 적색편이는 $$1 + z = a_\text{관측}/a_\text{방출}$$이다. 빛이 오는 동안 척도 인자가 커진 비율이며, 팽창하는 우주에서는 언제나 양수다(그림 4).
5. 중력 적색편이는 멀리 있는 관측자에게 $$1 + z = (1 - r_s/R)^{-1/2}$$다. 태양 표면에서 $$2.12\times10^{-6}$$, 백색왜성 Sirius B에서 측정값 $$2.68\times10^{-4}$$다(그림 5).
6. 세 원인이 함께 있으면 $$1 + z$$가 곱해진다.

## 2. 준비 정보

### A. 필요한 개념

1. Doppler 효과(NOTE 40-10-01). 시선 방향 운동에 의한 진동수 변화와 상대론적 식.
2. 원자의 선 스펙트럼(NOTE 31-10-03). 수소의 Balmer선 Hα 656.46 nm, Hβ 486.27 nm, Hγ 434.17 nm, Hδ 410.29 nm(진공 파장)와 Lyman α 121.57 nm.
3. 중력 시간 팽창과 Schwarzschild 반지름 $$r_s = 2GM/c^2$$(NOTE 48-20-01).
4. 척도 인자 $$a(t)$$. 팽창하는 우주에서 멀리 떨어진 두 은하 사이의 거리는 $$a(t)$$에 비례해 늘어난다(NOTE 21-20-01).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~5를 페이지를 열 때 계산해 SVG로 그린다 |
| Node.js 22 | 4절의 표. 그림과 같은 함수를 불러 값을 계산했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-redshift.js`]({{ '/assets/js/notesviz-redshift.js' | relative_url }}) | `redshift-spectrum`, `redshift-orbit`, `redshift-rotation`, `redshift-stretch`, `redshift-gravity` 장면 |

## 3. 절차

### A. 정의와 측정

1. 실험실에서 잰 파장 $$\lambda_\text{방출}$$과 천체의 스펙트럼에서 잰 파장 $$\lambda_\text{관측}$$으로 $$z$$를 정의한다.

$$z = \frac{\lambda_\text{관측} - \lambda_\text{방출}}{\lambda_\text{방출}}$$

2. 가시광선에서 파장이 길어지는 쪽이 붉은색, 짧아지는 쪽이 푸른색이어서 붙은 이름이다. 전파나 X선에서도 파장이 길어지면 적색편이라 부른다. 천체가 붉게 또는 푸르게 보인다는 뜻이 아니다.
3. 아래 세 원인은 모두 진동수에 일정한 수를 곱한다. 그래서 한 천체의 모든 선이 같은 $$1 + z$$배로 옮겨 가고, 두 선의 파장비는 변하지 않는다. Hα와 Hβ의 비 $$656.46/486.27 = 1.350$$은 어떤 $$z$$에서도 같다.
4. 관측한 스펙트럼에서 이 비를 가진 선의 무늬를 찾아 원소를 알아보고, 한 선의 이동에서 $$z$$를 구한다.
5. 파장은 음수가 될 수 없으므로 $$z > -1$$이다. 위쪽으로는 한계가 없다.
6. 퀘이사 3C 273은 $$z = 0.158$$이다(Schmidt [[7]](#ref-7), NED [[2]](#ref-2)). Hα가 $$656.46 \times 1.158339 = 760.40$$ nm로 옮겨 간다. M31은 $$z = -0.000991$$이어서 같은 선이 655.81 nm에 있다.

<figure>
<div class="nv-player" data-nv="redshift-spectrum" aria-label="Animation: two strips of the visible spectrum from 380 to 780 nanometres; the upper strip shows the four Balmer absorption lines of hydrogen at rest, the lower strip the same lines as observed; the redshift goes from 0 to minus 0.05, where every line has moved toward the violet end, back to 0 and then to plus 0.15, where every line has moved toward the red end and H alpha is at 754.93 nanometres; the spacing of the lines scales with the same factor"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 수소 Balmer선 네 개의 정지 파장(위)과 관측 파장(아래). \(z\)를 0에서 −0.05로, 다시 +0.15로 바꾼다. 네 선이 같은 비율로 움직이므로 선 사이의 간격도 \(1 + z\)배가 된다. 아래 줄의 속도는 이동을 모두 시선 방향 운동으로 볼 때의 값이다(3.B.3).</figcaption>
</figure>

### B. 운동에 의한 편이

1. 광원이 관측자에 대해 속력 $$v = \beta c$$로 움직인다. 광원의 속도와 광원에서 관측자를 향하는 방향 사이의 각이 $$\theta$$일 때 NOTE 40-10-01의 3.F.4에서 다음을 얻는다.

$$1 + z = \frac{f}{f'} = \gamma\,(1 - \beta\cos\theta)$$

2. 시선 속도를 멀어지는 쪽이 양수가 되게 $$v_r = -v\cos\theta$$로 정의한다. $$\beta \ll 1$$이면 $$\gamma \approx 1$$이어서 다음과 같다.

$$z \approx \frac{v_r}{c}$$

3. 시선 방향으로만 움직이면 속력에 관계없이 다음 식이 성립한다. $$\beta_r = v_r/c$$다.

$$1 + z = \sqrt{\frac{1 + \beta_r}{1 - \beta_r}}, \qquad \beta_r = \frac{(1 + z)^2 - 1}{(1 + z)^2 + 1}$$

4. $$\beta_r \to 1$$이면 $$z \to \infty$$, $$\beta_r \to -1$$이면 $$z \to -1$$이다. $$z = 1$$은 $$\beta_r = 0.6$$에 해당한다. 운동에 의한 적색편이가 1을 넘는다고 해서 속력이 $$c$$를 넘는 것은 아니다.
5. 시선에 수직인 운동도 $$1 + z = \gamma$$의 적색편이를 준다(가로 Doppler 효과). 크기가 $$\beta^2/2$$여서 $$\beta \ll 1$$에서는 시선 방향 항보다 훨씬 작다.
6. 관측자도 움직인다. 지구의 공전 속력은 약 29.8 km/s여서, 같은 별의 $$z$$가 1년 동안 최대 $$\pm9.9\times10^{-5}$$만큼 변한다. 천체의 값을 비교할 때는 이 운동을 빼고 태양 중심 값으로 고친다. NED[[2]](#ref-2)의 값이 태양 중심 값이다.
7. 별 둘레를 도는 행성이 있으면 별도 공통 질량 중심을 돈다. 별의 시선 속도는 궤도 주기로 부호가 바뀌고, 스펙트럼선은 적색편이와 청색편이를 번갈아 보인다. Mayor[[5]](#ref-5)와 Queloz는 1995년에 51 Pegasi의 시선 속도가 4.23일 주기, 반진폭 $$K = 59$$ m/s로 변함을 측정해 행성을 찾았다.

$$z_\text{최대} = \frac{K}{c} = \frac{59}{299\,792\,458} = 1.97\times10^{-7}, \qquad \Delta\lambda(\mathrm{H}\alpha) = 656.46\ \mathrm{nm}\times z = 0.13\ \mathrm{pm}$$

<figure>
<div class="nv-player" data-nv="redshift-orbit" aria-label="Animation: on the left a top view of a star and a planet circling their common centre of mass on opposite sides, with Earth toward the bottom; an arrow on the star shows its velocity component along the line of sight, blue when it approaches Earth and red when it recedes; on the right the radial velocity against time is a sine curve of amplitude 59 metres per second and period 4.23 days, with a dot that changes colour with the sign; the readout gives the velocity, the redshift in units of ten to the minus seven and the H alpha shift in picometres"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 51 Pegasi와 그 행성을 위에서 본 궤도(왼쪽, 별의 궤도는 크게 그렸다)와 별의 시선 속도(오른쪽). 지구는 아래쪽에 있다. 별이 지구 쪽으로 움직이는 반 주기 동안은 청색편이, 나머지 반 주기 동안은 적색편이다. 궤도는 원으로 두었고 \(K = 59\) m/s, \(P = 4.2293\)일이다.</figcaption>
</figure>

### C. 청색편이가 관측되는 경우

1. 가까운 은하. M31은 $$z = -0.000991$$($$cz = -297$$ km/s), M33은 $$z = -0.000598$$($$-179$$ km/s)이다(NED [[2]](#ref-2)). 이 값에는 태양이 우리은하 중심 둘레를 도는 운동이 들어 있다. 그것을 빼면 M31은 우리은하에 $$109.3 \pm 4.4$$ km/s로 다가온다(van der Marel 외 [[4]](#ref-4)). 두 은하는 서로의 중력에 묶여 있다.
2. 우리은하의 별. 별들은 은하 안에서 저마다의 궤도를 돌므로 태양에 대해 다가오는 별과 멀어지는 별이 섞여 있다.
3. 궤도 운동. 쌍성과 행성을 거느린 별은 궤도의 절반 동안 청색편이를 보인다(3.B.7).
4. 회전. 옆에서 본 원반 은하나 자전하는 별은 다가오는 쪽 가장자리가 중심보다 청색 쪽으로, 반대쪽 가장자리가 적색 쪽으로 치우친다. 은하 전체가 멀어지고 있으면 두 가장자리 모두 적색편이이고 크기만 다르다(그림 3).
5. 관측자의 운동. 태양은 우주배경복사에 대해 369.8 km/s로 움직인다. 진행 방향의 배경복사는 $$z = -0.00123$$의 청색편이, 반대 방향은 같은 크기의 적색편이를 보인다(NOTE 21-20-01의 3.E).
6. 중력. 높은 곳에서 낮은 곳으로 내려온 빛은 진동수가 높아진다(3.E.6).
7. 먼 은하에서는 청색편이가 관측되지 않는다. 팽창에 의한 적색편이가 거리에 비례해 커져서, 수 Mpc보다 먼 은하에서는 은하 고유의 운동(수백 km/s)이 만드는 편이보다 크기 때문이다(NOTE 21-20-03의 3.D).

<figure>
<div class="nv-player" data-nv="redshift-rotation" aria-label="Animation: above, dots circling in a disc seen nearly edge-on, the left side moving toward the observer and the right side away; below, the line-of-sight velocity against position along the disc is an S-shaped curve, the systemic velocity plus or minus 200 kilometres per second; the systemic velocity goes from 0 to minus 300, where the whole curve lies below the rest-wavelength line and is blue, then to plus 600, where the whole curve lies above it and is red; dots and curve are blue where the velocity is negative and red where it is positive"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 옆에서 본 회전 원반(위)과, 원반을 따라 놓은 슬릿에서 잰 한 스펙트럼선의 시선 속도(아래). 회전 속력 200 km/s의 모형이다. 원반 전체의 시선 속도가 0이면 왼쪽 절반은 청색편이, 오른쪽 절반은 적색편이다. −300 km/s로 다가오면 전체가 청색편이, +600 km/s로 멀어지면 전체가 적색편이가 되고, 양 끝의 차이 400 km/s는 그대로 남는다.</figcaption>
</figure>

### D. 우주 팽창에 의한 적색편이

1. 균일하게 팽창하는 우주에서 은하의 위치를 팽창과 함께 늘어나는 좌표 $$\chi$$(공변 좌표, comoving coordinate)로 나타낸다. 고유 운동이 없는 은하는 $$\chi$$가 일정하고, 두 은하 사이의 거리는 $$a(t)\,\Delta\chi$$다.
2. 빛은 짧은 시간 $$dt$$ 동안 거리 $$c\,dt$$를 간다. 좌표로는 $$d\chi = c\,dt/a(t)$$다. 시각 $$t_e$$에 나와 $$t_o$$에 도착한 마루가 지나온 좌표 거리는 다음과 같다.

$$\Delta\chi = \int_{t_e}^{t_o}\frac{c\,dt}{a(t)}$$

3. 다음 마루는 $$t_e + \delta t_e$$에 나와 $$t_o + \delta t_o$$에 도착한다. 광원과 관측자의 좌표가 변하지 않으므로 이 마루가 지나온 좌표 거리도 같다.

$$\int_{t_e}^{t_o}\frac{c\,dt}{a(t)} = \int_{t_e + \delta t_e}^{t_o + \delta t_o}\frac{c\,dt}{a(t)}$$

4. 두 적분은 가운데 구간을 공유한다. 양 끝의 짧은 구간만 남기면, 한 주기 동안 $$a$$가 거의 변하지 않으므로 다음을 얻는다.

$$\frac{\delta t_e}{a(t_e)} = \frac{\delta t_o}{a(t_o)} \;\;\Rightarrow\;\; 1 + z = \frac{\lambda_\text{관측}}{\lambda_\text{방출}} = \frac{\delta t_o}{\delta t_e} = \frac{a(t_o)}{a(t_e)}$$

5. 파장은 빛이 오는 동안 척도 인자와 같은 비율로 늘어난다. $$z = 1$$은 빛이 나온 뒤로 은하 사이의 거리가 2배가 되었다는 뜻이다.
6. 이 적색편이는 방출 순간의 속도 하나로 정해지지 않고 경로 전체에서 쌓인다. 값은 $$a$$의 비에만 의존하므로, $$a$$가 커지는 우주에서는 모든 방향에서 양수다. 수축하는 우주라면 같은 식이 청색편이를 준다.
7. 분광으로 확인된 은하 가운데 $$z$$가 가장 큰 축에 드는 값은 $$z = 14.32$$(Carniani 외 [[8]](#ref-8), 2024)와 $$z = 14.44$$(Naidu 외 [[9]](#ref-9), 2025)다. 자외선인 Lyman α(121.57 nm)가 각각 1.86 μm와 1.88 μm의 적외선으로 관측된다. 우주배경복사는 $$z_* = 1090$$에서 왔다(NOTE 21-20-01).

<figure>
<div class="nv-player" data-nv="redshift-stretch" aria-label="Animation: a source galaxy on the left and an observer galaxy on the right sit on tick marks of a ruler that stretches as the scale factor grows from 0.60 to 1.00; a wave packet travels from the source to the observer and its wavelength grows in proportion to the scale factor, from 420 nanometres, drawn blue, to 700 nanometres, drawn red; the readout shows the scale factor and the ratio of the wavelength to the emitted one, 1.667 on arrival"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 팽창하는 공간을 지나는 파동 묶음의 개략도. 눈금은 공변 좌표이고 두 은하는 눈금 위에 머문다. 척도 인자가 0.60에서 1.00으로 커지는 동안 파장이 같은 비율로 늘어나 420 nm가 700 nm가 된다. 도착했을 때 \(1 + z = 1.00/0.60 = 1.667\)이다. 파동 묶음의 위치는 시간에 대해 고르게 옮겼고 실제 \(a(t)\)를 따르지 않는다.</figcaption>
</figure>

### E. 중력 적색편이

1. 질량 $$M$$ 바깥의 반지름 $$r$$에 정지한 시계는 먼 곳의 시계보다 $$\sqrt{1 - r_s/r}$$배로 느리게 간다(NOTE 48-20-01의 3.D). $$r_s = 2GM/c^2$$이다.
2. 반지름 $$R_e$$에서 나온 빛을 $$R_o$$에서 받으면, 두 곳의 시계가 가는 빠르기의 비만큼 진동수가 달라진다.

$$1 + z = \sqrt{\frac{1 - r_s/R_o}{1 - r_s/R_e}}$$

3. 관측자가 아주 멀리 있으면($$R_o \to \infty$$) 반지름 $$R$$의 표면에서 나온 빛의 적색편이는 다음과 같다.

$$1 + z = \frac{1}{\sqrt{1 - r_s/R}}, \qquad z \approx \frac{r_s}{2R} = \frac{GM}{Rc^2}\quad(R \gg r_s)$$

4. 태양은 $$r_s = 2.953$$ km, $$R = 6.957\times10^5$$ km다. $$z = 2.12\times10^{-6}$$이고 속도로 환산하면 $$cz = 636$$ m/s다.
5. 백색왜성은 질량이 태양과 비슷하고 반지름이 지구 정도여서 $$z$$가 100배쯤 크다. Sirius B의 측정값은 $$cz = 80.42 \pm 4.83$$ km/s, $$z = 2.68\times10^{-4}$$이다(Barstow 외 [[10]](#ref-10)).
6. $$R_o < R_e$$이면 2의 식에서 $$z < 0$$이다. 내려오는 빛은 청색편이를 보인다. Pound[[11]](#ref-11)와 Rebka는 1960년에 탑의 위아래 사이에서 감마선의 진동수 차이를 측정했다(NOTE 48-20-01의 4.D).
7. $$R \to r_s$$이면 $$z \to \infty$$다. 반지름 12 km, 질량 $$1.4\,M_\odot$$인 중성자별을 가정하면 $$R/r_s = 2.90$$, $$z = 0.235$$다.

<figure>
<div class="nv-player" data-nv="redshift-gravity" aria-label="Animation: gravitational redshift of light leaving a surface of radius R and received far away, plotted on logarithmic axes against R divided by the Schwarzschild radius, which decreases to the right from ten to the tenth to one; the curve follows the dashed weak-field line r_s over 2R and turns upward without limit as R approaches the Schwarzschild radius; open circles mark Earth near 7 times ten to the minus ten, the Sun at 2.1 times ten to the minus six, Sirius B at 2.7 times ten to the minus four and a neutron star at 0.24; a dot moves along the curve"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 반지름 \(R\)인 표면에서 나와 먼 곳에 도착한 빛의 중력 적색편이(두 축 모두 로그, 오른쪽으로 갈수록 \(R/r_s\)가 작다). 실선은 정확한 식, 파선은 약한 중력 근사 \(r_s/2R\)다. 지구, 태양, Sirius B까지는 두 선이 겹치고 중성자별에서 벌어진다. Sirius B는 측정된 \(z\)로, 중성자별은 가정한 질량과 반지름으로 놓았다.</figcaption>
</figure>

### F. 세 원인의 비교와 합성

| 원인 | 식 | 부호 | 정하는 양 |
|---|---|---|---|
| 운동(Doppler) | $$1 + z = \gamma(1 - \beta\cos\theta)$$ | 양쪽 모두 | 방출 순간 광원과 관측자의 상대 속도 |
| 우주 팽창 | $$1 + z = a_\text{관측}/a_\text{방출}$$ | 팽창하는 우주에서 양 | 빛이 오는 동안 척도 인자가 변한 비율 |
| 중력 | $$1 + z = \sqrt{(1 - r_s/R_o)/(1 - r_s/R_e)}$$ | 올라오면 양, 내려가면 음 | 방출 지점과 관측 지점의 중력 퍼텐셜 |

1. 스펙트럼 하나에서는 $$z$$의 합만 측정된다. 원인을 나누려면 다른 정보가 있어야 한다. 주기적으로 변하면 궤도 운동이고, 같은 은하단의 은하들이 공유하는 값은 팽창이며, 별의 질량과 반지름을 알면 중력 몫을 계산할 수 있다.
2. 여러 원인이 함께 있으면 진동수에 곱해지는 수가 차례로 곱해진다.

$$1 + z_\text{관측} = (1 + z_\text{팽창})(1 + z_\text{운동})(1 + z_\text{중력})$$

3. 각 항이 작으면 $$z_\text{관측} \approx z_\text{팽창} + z_\text{운동} + z_\text{중력}$$이다.

## 4. 시험 및 검사

### A. 적색편이와 속도 환산

측정된 $$z$$를 두 가지 식으로 속도로 바꾸었다. $$cz$$는 3.B.2의 근사, 오른쪽 열은 3.B.3의 식이다.

| 천체 | $$z$$ | $$cz$$ (km/s) | $$c\beta_r$$ (km/s) |
|---|---|---|---|
| M31 | −0.000991 | −297.1 | −297.2 |
| M87 | 0.004283 | 1284.0 | 1281.3 |
| 3C 273 | 0.158339 | 47 469 | 43 751 |
| $$z = 1$$ | 1 | 299 792 | 179 875 |
| Carniani 외의 은하 | 14.32 | 4 293 028 | 297 249 |

1. $$\lvert z\rvert \ll 1$$에서는 두 값이 같다. M31에서 차이는 0.1 km/s다.
2. $$z$$가 커지면 $$cz$$는 $$c$$를 넘는다. $$cz$$는 속도가 아니라 $$z$$를 속도의 단위로 적은 값이다.
3. 먼 천체의 $$z$$는 팽창에서 오므로 오른쪽 열도 그 천체의 속도가 아니다. 팽창에 의한 후퇴 속도는 거리와 Hubble 상수로 정의한다(NOTE 21-20-03의 3.E).

### B. 중력 적색편이의 값

$$GM$$과 반지름은 IAU 2015 결의 B3의 공칭값이다(Prša 외 [[12]](#ref-12)). 태양 $$GM = 1.3271244\times10^{20}$$ m³/s², $$R = 6.957\times10^8$$ m, 지구 $$GM = 3.986004\times10^{14}$$ m³/s², $$R = 6.3781\times10^6$$ m.

| 천체 | $$R/r_s$$ | $$z$$ (정확한 식) | $$r_s/2R$$ | $$cz$$ |
|---|---|---|---|---|
| 지구 | $$7.19\times10^{8}$$ | $$6.95\times10^{-10}$$ | $$6.95\times10^{-10}$$ | 0.21 m/s |
| 태양 | $$2.36\times10^{5}$$ | $$2.1225\times10^{-6}$$ | $$2.1225\times10^{-6}$$ | 636.3 m/s |
| Sirius B(측정) | 1865 | $$2.68\times10^{-4}$$ | $$2.68\times10^{-4}$$ | 80.42 km/s |
| 중성자별(가정) | 2.90 | 0.235 | 0.172 | |

1. Sirius B의 $$R/r_s$$는 측정된 $$z$$를 3.E.3의 식에 넣어 거꾸로 구한 값이다.
2. 중성자별에서는 근사식이 정확한 값보다 27 % 작다. $$r_s/R$$이 1에 가까우면 근사를 쓸 수 없다.

### C. 그림 확인

1. 그림 1의 $$z = +0.15$$에서 Hα는 $$656.46 \times 1.15 = 754.93$$ nm에 있다.
2. 그림 2의 시선 속도 곡선은 진폭 59 m/s, 주기 4.2293일의 사인 곡선이다. $$K/c = 1.968\times10^{-7}$$, Hα의 이동은 0.129 pm다.
3. 그림 4의 끝에서 $$\lambda = 420 \times 1.00/0.60 = 700$$ nm다.

### D. 주요 오개념

1. "적색편이는 천체가 붉게 보이는 것이다." 선의 위치가 옮겨 가는 현상이다. 먼지에 의한 적색화는 연속 스펙트럼의 세기 분포를 바꾸고 선의 위치는 그대로 둔다(1.B.1).
2. "모든 은하는 적색편이를 보인다." M31과 M33을 비롯한 가까운 은하 몇은 청색편이를 보인다(3.C.1).
3. "$$z > 1$$이면 빛보다 빠르다." 운동에 의한 것이면 $$z = 1$$은 $$0.6c$$다. 팽창에 의한 것이면 $$z$$는 척도 인자의 비이고 속도와는 다른 양이다(3.D.6).
4. "먼 은하의 적색편이는 은하가 공간 속을 달아나서 생기는 Doppler 효과다." 은하는 공변 좌표에 머물러 있고, 빛이 오는 동안 척도 인자가 커져서 파장이 늘어난다(3.D.4). $$z \ll 1$$에서만 두 설명이 같은 값을 준다.
5. "중력 적색편이는 빛이 느려져서 생긴다." 방출 지점과 관측 지점에서 시계가 가는 빠르기가 달라서 생긴다(3.E.2).

## 5. 종료

### A. 결과 정리

1. $$1 + z = \lambda_\text{관측}/\lambda_\text{방출}$$이고, 한 천체의 모든 선이 같은 비율로 옮겨 간다. $$z > 0$$이 적색편이, $$-1 < z < 0$$이 청색편이다.
2. 운동에 의한 편이는 $$z \approx v_r/c$$이고 부호가 양쪽 다 가능하다. 가까운 은하, 궤도 운동, 회전, 관측자의 운동에서 청색편이가 관측된다.
3. 팽창에 의한 적색편이는 $$1 + z = a_\text{관측}/a_\text{방출}$$로, 빛이 오는 동안 쌓인다. 먼 은하의 $$z$$가 모두 양수인 이유다.
4. 중력 적색편이는 $$z \approx GM/Rc^2$$로, 태양에서 $$2.12\times10^{-6}$$, Sirius B에서 $$2.68\times10^{-4}$$다. 내려가는 빛은 청색편이를 보인다.
5. 원인이 여럿이면 $$1 + z$$가 곱해진다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax Astronomy | Fraknoi, A., Morrison, D. & Wolff, S. C. *Astronomy 2e*. OpenStax. 5.6 The Doppler Effect, 26.5 The Expanding Universe <span class="ref-unverified">(저자와 연도 미확인)</span> |
| <span id="ref-2">[2]</span> | NED | NASA/IPAC Extragalactic Database, ned.ipac.caltech.edu(2026-12-05 조회). 태양 중심 적색편이: M31 −0.000991, M33 −0.000598, M87 0.004283, 3C 273 0.158339 |
| <span id="ref-3">[3]</span> | Slipher | Slipher, V. M. (1913). The radial velocity of the Andromeda Nebula. *Lowell Obs. Bull.* 2, 56–57 <span class="ref-unverified">(서지와 본문 미확인)</span> |
| <span id="ref-4">[4]</span> | van der Marel 외 | van der Marel, R. P. et al. (2012). The M31 Velocity Vector. II. Radial Orbit Toward the Milky Way and Implied Local Group Mass. *Astrophys. J.* 753, 8. doi:10.1088/0004-637X/753/1/8. 우리은하에 대한 M31의 시선 속도 −109.3 ± 4.4 km/s <span class="ref-unverified">(권과 쪽 미확인, 값은 초록에서 확인)</span> |
| <span id="ref-5">[5]</span> | Mayor & Queloz | Mayor, M. & Queloz, D. (1995). A Jupiter-mass companion to a solar-type star. *Nature* 378, 355–359. doi:10.1038/378355a0 |
| <span id="ref-6">[6]</span> | Exoplanet Archive | NASA Exoplanet Archive, exoplanetarchive.ipac.caltech.edu(2026-12-05 조회). 51 Peg b: Mayor & Queloz의 $$K = 59 \pm 3$$ m/s, $$P = 4.2293$$ d |
| <span id="ref-7">[7]</span> | Schmidt | Schmidt, M. (1963). 3C 273: A Star-Like Object with Large Red-Shift. *Nature* 197, 1040. doi:10.1038/1971040a0 |
| <span id="ref-8">[8]</span> | Carniani 외 | Carniani, S. et al. (2024). Spectroscopic confirmation of two luminous galaxies at a redshift of 14. *Nature* 633, 318–322. doi:10.1038/s41586-024-07860-9. $$z = 14.32^{+0.08}_{-0.20}$$ |
| <span id="ref-9">[9]</span> | Naidu 외 | Naidu, R. P. et al. (2025). A Cosmic Miracle: A Remarkably Luminous Galaxy at z_spec = 14.44 Confirmed with JWST. arXiv:2505.11263. $$z = 14.44 \pm 0.02$$ <span class="ref-unverified">(출판 여부 미확인)</span> |
| <span id="ref-10">[10]</span> | Barstow 외 | Barstow, M. A. et al. (2005). Hubble Space Telescope spectroscopy of the Balmer lines in Sirius B. *Mon. Not. R. Astron. Soc.* 362, 1134–1142. doi:10.1111/j.1365-2966.2005.09359.x. 중력 적색편이 80.42 ± 4.83 km/s |
| <span id="ref-11">[11]</span> | Pound & Rebka | Pound, R. V. & Rebka, G. A. (1960). Apparent Weight of Photons. *Phys. Rev. Lett.* 4, 337–341. doi:10.1103/PhysRevLett.4.337 |
| <span id="ref-12">[12]</span> | Prša 외 | Prša, A. et al. (2016). Nominal Values for Selected Solar and Planetary Quantities: IAU 2015 Resolution B3. *Astron. J.* 152, 41. doi:10.3847/0004-6256/152/2/41. 태양과 지구의 $$GM$$, 반지름 <span class="ref-unverified">(본문의 수치는 원문과 대조하지 못함)</span> |
| <span id="ref-13">[13]</span> | PDG | Navas, S. et al. (Particle Data Group) (2024). Review of Particle Physics. *Phys. Rev. D* 110, 030001. doi:10.1103/PhysRevD.110.030001. 우주배경복사 쌍극자와 태양의 속도 369.82 km/s, $$z_* = 1089.92$$ |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 40-10-01 | [Doppler 효과]({{ '/notes/doppler-effect/' | relative_url }}). $$f' = f/[\gamma(1 - \beta\cos\theta)]$$의 유도 |
| NOTE 31-10-03 | [Bohr 모형]({{ '/notes/bohr-model/' | relative_url }}). 수소 선 스펙트럼의 파장 |
| NOTE 48-20-01 | [일반상대성이론]({{ '/notes/general-relativity/' | relative_url }}). 중력 시간 팽창, Schwarzschild 해, Pound–Rebka 실험 |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). $$T = T_0(1 + z)$$, 쌍극자 |
| NOTE 21-20-03 | [Hubble-Lemaître 법칙]({{ '/notes/hubble-lemaitre-law/' | relative_url }}). 적색편이와 거리의 관계 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-redshift.js' | relative_url }}"></script>
