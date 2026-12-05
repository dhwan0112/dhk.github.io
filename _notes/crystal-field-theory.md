---
note: "36-10-01"
subject: Chemistry
order: 50
date: 2026-12-03
title: "결정장 이론"
tags: [Chemistry, Inorganic Chemistry, Crystal Field Theory, d Orbitals, Coordination Compounds, Spectrochemical Series, PySCF, JavaScript, Simulation]
description: "정팔면체의 꼭짓점에 놓인 여섯 음전하는 금속의 d 준위 다섯 개를 위의 둘(e_g, +6 Dq)과 아래의 셋(t₂g, −4 Dq)으로 가른다. 점전하 퍼텐셜을 Legendre 다항식으로 전개하면 갈라짐은 Δo = 10 Dq = (5/3)Ze²⟨r⁴⟩/4πε₀a⁵이고, 같은 계산이 정사면체의 −4/9, 정육면체의 −8/9를 준다. 정사각 평면의 교과서 수치 12.28, 2.28, −4.28, −5.14 Dq는 ⟨r²⟩a²/⟨r⁴⟩ = 2를 가정한 값이다. 갈라짐의 꼴과 전자 채우기는 높은 스핀과 낮은 스핀, 착물의 색, 이온 반지름의 굴곡을 설명한다. 그러나 Ti³⁺에 Hartree-Fock 반지름 평균을 넣은 계산은 3190 cm⁻¹로 측정값 20 300 cm⁻¹의 6분의 1이고, 리간드의 순서도 전하로는 설명되지 않는다."
prerequisites: [schrodinger-equation, cylindrical-and-spherical-coordinates]
related: [ligand-field-theory, jahn-teller-effect, relativistic-effects-in-chemistry, bohr-model, planck-constant]
---

NOTE 36-10-01 · 결정장 이론
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 리간드를 점전하로 놓았을 때 금속의 d 궤도 다섯 개가 받는 에너지를 계산한다.
2. 정팔면체에서 갈라짐의 크기와 무게중심 규칙을 유도한다.

$$\Delta_o = 10\,Dq = \frac{5}{3}\,\frac{Ze^2}{4\pi\varepsilon_0}\,\frac{\langle r^4\rangle}{a^5}, \qquad E(e_g) = +6\,Dq, \qquad E(t_{2g}) = -4\,Dq$$

3. 같은 계산으로 정사면체, 정육면체, 정사각 평면의 준위를 구한다.
4. 갈라진 준위에 전자를 채워 높은 스핀과 낮은 스핀, 결정장 안정화 에너지를 정한다.
5. 측정된 갈라짐과 이온 반지름으로 모형이 맞는 부분과 틀리는 부분을 가른다.

### B. 적용 범위

1. 금속 이온 하나와 그 둘레의 리간드만 다룬다. 리간드는 점전하로 두고, 금속과 리간드의 궤도 겹침은 넣지 않는다. 겹침을 넣은 계산은 NOTE 36-10-02에서 다룬다.
2. d 전자 사이의 반발은 짝지음 에너지 $$P$$ 하나로만 넣는다. 항(term)의 갈라짐, Tanabe-Sugano 도표, Racah 변수는 다루지 않는다.
3. 스핀-궤도 결합은 넣지 않는다.
4. 축퇴된 준위가 구조를 일그러뜨리는 효과는 NOTE 36-10-03에서 다룬다. 이 노트의 3.E는 리간드의 위치를 손으로 옮긴 계산이다.
5. 3d 금속을 예로 든다. 식은 4d, 5d 금속에도 같다.

### C. 결과 요약

1. 리간드 하나의 퍼텐셜에서 d 궤도에 작용하는 것은 Legendre 전개의 $$k = 0, 2, 4$$ 항뿐이다. $$k = 0$$은 다섯 준위를 똑같이 올리고, 갈라짐은 $$k = 2$$와 $$k = 4$$에서 나온다(3.B).
2. 정팔면체에서는 $$k = 2$$ 항이 여섯 리간드의 합에서 사라진다. 리간드를 향한 두 궤도($$e_g$$)가 $$+6\,Dq$$, 리간드 사이를 향한 세 궤도($$t_{2g}$$)가 $$-4\,Dq$$에 놓인다(그림 1).
3. 정사면체의 갈라짐은 정팔면체의 $$-4/9$$, 정육면체는 $$-8/9$$다. 부호가 음이므로 순서가 뒤집힌다(그림 2).
4. 정팔면체에서 $$z$$축의 두 리간드를 떼어 내면 $$k = 2$$ 항이 살아난다. 정사각 평면의 준위는 $$\langle r^2\rangle a^2/\langle r^4\rangle$$의 값에 따라 달라지고, 교과서의 수치는 이 비가 2일 때의 값이다(그림 3).
5. $$d^4$$에서 $$d^7$$까지는 $$\Delta_o$$와 $$P$$의 크기에 따라 채우는 순서가 둘이다. 네 경우 모두 경계는 $$\Delta_o = P$$다(그림 4).
6. 측정된 $$\Delta_o$$는 리간드, 금속의 전하, 금속의 주기에 따라 3000 cm⁻¹에서 41 000 cm⁻¹까지 변한다(그림 5).
7. M²⁺ 이온의 반지름은 $$e_g$$에 전자가 들어갈 때마다 커진다. $$d^0$$, $$d^5$$, $$d^{10}$$을 이은 선 아래로 두 번 꺼지는 굴곡이 그 결과다(그림 6).
8. Ti³⁺ 자유 이온의 Hartree-Fock 3d 궤도에서 $$\langle r^4\rangle = 7.249\,a_0^4$$다. 전하 $$-e$$ 여섯 개를 2.03 Å에 놓으면 $$\Delta_o = 3190$$ cm⁻¹이다. [Ti(H₂O)₆]³⁺의 측정값 20 300 cm⁻¹의 16 %다.
9. 리간드의 세기 순서(분광화학 계열)에서 중성인 CO가 가장 강하고 음이온인 할로젠화 이온이 가장 약하다. 점전하 모형의 예측과 반대다.

## 2. 준비 정보

### A. 필요한 개념

1. d 궤도. 각운동량 양자수 $$l = 2$$인 다섯 궤도다. 실수 꼴의 각도 부분은 $$z^2$$($$3z^2 - r^2$$), $$x^2 - y^2$$, $$xy$$, $$xz$$, $$yz$$에 비례한다. $$x^2 - y^2$$의 마루는 $$x$$축과 $$y$$축 위에, $$z^2$$의 마루는 $$z$$축 위에 있다. $$xy$$, $$xz$$, $$yz$$의 마루는 두 축의 사이에 있다.
2. 구좌표와 구면 조화 함수. 궤도의 각도 부분은 $$\theta$$, $$\phi$$의 함수다(NOTE 12-50-02).
3. Coulomb 퍼텐셜 에너지. 전하 $$-e$$인 전자와 전하 $$-Ze$$인 점전하가 거리 $$d$$만큼 떨어져 있으면 에너지는 $$+Ze^2/4\pi\varepsilon_0 d$$다.
4. 1차 섭동. 축퇴된 준위에 작은 퍼텐셜 $$V$$가 더해지면, 에너지의 변화는 그 준위의 상태들로 만든 행렬 $$\langle i\vert V\vert j\rangle$$의 고윳값이다. 행렬이 대각이면 대각 원소가 곧 에너지 변화다.
5. Legendre 다항식. $$P_0 = 1$$, $$P_2(x) = (3x^2 - 1)/2$$, $$P_4(x) = (35x^4 - 30x^2 + 3)/8$$.
6. 광자의 에너지. $$E = hc/\lambda$$이고 $$hc = 1239.84$$ eV·nm다(NOTE 46-05-03). 분광학에서는 파수 $$\tilde\nu = 1/\lambda$$를 에너지 단위로 쓴다. 1 eV = 8065.54 cm⁻¹, 1 cm⁻¹ = 11.963 J/mol이다.
7. 원자 단위. 길이 $$a_0 = 0.529\,177$$ Å, 에너지 $$E_h = e^2/4\pi\varepsilon_0 a_0 = 27.2114$$ eV = 219 474.6 cm⁻¹.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| Python 3, NumPy 2.5.3 | 점전하 퍼텐셜의 각도 적분(Gauss-Legendre 16점 × 방위각 32점)과 리간드 합 |
| PySCF 2.15.1 | Ti³⁺(3d¹)와 Cu²⁺(3d⁹) 자유 이온의 UHF 계산. 기저는 ANO-RCC를 축약을 풀어 썼다. 3d 궤도의 $$\langle r^2\rangle$$, $$\langle r^4\rangle$$를 적분 `int1e_r2`, `int1e_r4`로 구했다 |
| 브라우저 JavaScript | 3.B의 각도 인자와 반지름 평균에서 준위를 페이지를 열 때 계산해 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`point_charge.py`]({{ '/files/blog/crystal-field-theory/point_charge.py' | relative_url }}) | 점전하 모형. 각도 적분, 정팔면체·정사면체·정육면체·정사각 평면의 준위, 자유 이온의 반지름 평균 |
| [`point_charge.json`]({{ '/files/blog/crystal-field-theory/point_charge.json' | relative_url }}) | 위 스크립트의 출력. 3.B~3.E와 3.I의 수치 |
| [`notesviz-cft.js`]({{ '/assets/js/notesviz-cft.js' | relative_url }}) | `cf-approach`, `cf-tetragonal`, `cf-tetra`, `cf-filling`, `cf-series`, `cf-radii` 장면. 각도 인자, 반지름 평균, $$\Delta_o$$ 표, Shannon 반지름이 들어 있다 |

## 3. 절차

### A. 모형의 가정

1. 전이 금속 착물에서 금속 이온은 리간드 몇 개에 둘러싸여 있다. [Ti(H₂O)₆]³⁺에서는 물 분자 여섯 개의 산소가 정팔면체의 꼭짓점에서 Ti³⁺를 향한다.
2. 결정장 이론은 리간드를 구조가 없는 음전하로 본다. 음이온 리간드는 점전하 $$-Ze$$로, 중성 리간드는 금속을 향한 쌍극자의 음의 끝으로 놓는다. Bethe가 1929년에 결정 속 이온의 준위를 이 방법으로 다뤘고, Van Vleck이 전이 금속 염의 자성에 적용했다(Bethe [[1]](#ref-1), Van Vleck [[2]](#ref-2)) <span class="ref-unverified">(원문 미확인)</span>.
3. 금속의 d 전자는 자유 이온에서 다섯 궤도의 에너지가 같다. 리간드의 음전하는 d 전자를 민다. 미는 정도가 궤도의 방향에 따라 다르면 다섯 준위가 갈라진다.
4. 금속과 리간드 사이의 결합 자체는 양이온과 음전하 사이의 정전기 인력으로 본다. 금속과 리간드가 전자를 나눠 갖는 일은 모형에 없다.
5. 계산할 것은 d 전자 하나가 받는 리간드 퍼텐셜의 행렬 원소다. 리간드 $$L$$이 금속에서 $$\mathbf a_L$$에 있으면 전자의 에너지는 다음과 같다.

$$V(\mathbf r) = \sum_L \frac{Ze^2}{4\pi\varepsilon_0}\,\frac{1}{\vert \mathbf r - \mathbf a_L\vert }$$

### B. 리간드 하나의 퍼텐셜

1. 전자가 리간드보다 안쪽에 있으면($$r < a$$) 거리의 역수를 Legendre 다항식으로 전개한다. $$\gamma$$는 $$\mathbf r$$과 $$\mathbf a$$ 사이의 각이다.

$$\frac{1}{\vert \mathbf r - \mathbf a\vert } = \sum_{k=0}^{\infty}\frac{r^k}{a^{k+1}}\,P_k(\cos\gamma)$$

2. d 궤도 둘 사이의 행렬 원소에는 $$k = 0, 2, 4$$만 남는다. 두 d 궤도의 곱은 짝함수이므로 홀수 $$k$$가 사라지고, $$l = 2$$인 두 함수의 곱에는 $$k \le 4$$인 성분만 있다.
3. 리간드가 $$z$$축 위에 있으면 행렬은 다섯 실수 궤도에서 대각이다. 궤도를 리간드 축 둘레의 대칭으로 나눈다. $$z^2$$는 $$\sigma$$, $$xz$$와 $$yz$$는 $$\pi$$, $$xy$$와 $$x^2 - y^2$$는 $$\delta$$다. 각도 적분 $$c_k = \langle d\vert P_k(\cos\theta)\vert d\rangle$$의 값은 다음과 같다(4.A).

| | $$\sigma$$ ($$z^2$$) | $$\pi$$ ($$xz$$, $$yz$$) | $$\delta$$ ($$xy$$, $$x^2 - y^2$$) |
|---|---|---|---|
| $$c_2$$ | $$2/7$$ | $$1/7$$ | $$-2/7$$ |
| $$c_4$$ | $$2/7$$ | $$-4/21$$ | $$1/21$$ |

4. 반지름 부분은 d 궤도의 평균 $$\langle r^k\rangle$$로 들어간다. 리간드의 전하와 거리를 묶어 다음 두 에너지를 정의한다.

$$G_2 = \frac{Ze^2}{4\pi\varepsilon_0}\frac{\langle r^2\rangle}{a^3}, \qquad G_4 = \frac{Ze^2}{4\pi\varepsilon_0}\frac{\langle r^4\rangle}{a^5}$$

5. $$z$$축 위의 리간드 하나가 궤도 $$i$$에 주는 에너지는 $$Ze^2/4\pi\varepsilon_0 a + c_2(i)\,G_2 + c_4(i)\,G_4$$다.
6. 첫 항($$k = 0$$)은 궤도와 무관하다. 리간드의 전하를 반지름 $$a$$의 구 껍질에 고르게 편 것과 같고, 다섯 준위를 똑같이 올린다.
7. $$c_2$$와 $$c_4$$는 각각 다섯 궤도에 대한 합이 0이다($$2/7 + 2\times1/7 - 2\times2/7 = 0$$, $$2/7 - 2\times4/21 + 2\times1/21 = 0$$). 리간드를 어떻게 놓아도 $$k = 2$$와 $$k = 4$$ 항은 다섯 준위의 평균을 바꾸지 않는다. 무게중심 규칙의 근거다.
8. 리간드가 $$x$$축이나 $$y$$축 위에 있으면 궤도를 그 축 기준으로 다시 분류한다. $$x$$축의 리간드에서 보면 $$xy$$와 $$xz$$가 $$\pi$$, $$yz$$가 $$\delta$$다. $$z^2$$와 $$x^2 - y^2$$는 $$\sigma$$와 $$\delta$$가 섞인 궤도다.

$$z^2:\ \tfrac14\sigma + \tfrac34\delta, \qquad x^2 - y^2:\ \tfrac34\sigma + \tfrac14\delta$$

### C. 정팔면체

1. 여섯 리간드를 $$\pm x$$, $$\pm y$$, $$\pm z$$축 위 거리 $$a$$에 놓는다. 3.B.3과 3.B.8의 인자를 궤도마다 더한다.
2. $$k = 2$$ 항은 다섯 궤도 모두에서 0이다. $$z^2$$를 예로 들면 $$z$$축의 둘이 $$2\times\tfrac27$$, 나머지 넷이 $$4\times(\tfrac14\cdot\tfrac27 - \tfrac34\cdot\tfrac27) = -\tfrac47$$이다.
3. $$k = 4$$ 항은 다음과 같다.

| 궤도 | $$z$$축의 둘 | $$x$$, $$y$$축의 넷 | 합 |
|---|---|---|---|
| $$z^2$$ | $$2\times\tfrac27$$ | $$4\times(\tfrac14\cdot\tfrac27 + \tfrac34\cdot\tfrac1{21}) = \tfrac37$$ | $$1$$ |
| $$x^2 - y^2$$ | $$2\times\tfrac1{21}$$ | $$4\times(\tfrac34\cdot\tfrac27 + \tfrac14\cdot\tfrac1{21}) = \tfrac{19}{21}$$ | $$1$$ |
| $$xy$$ | $$2\times\tfrac1{21}$$ | $$4\times(-\tfrac4{21})$$ | $$-\tfrac23$$ |
| $$xz$$, $$yz$$ | $$2\times(-\tfrac4{21})$$ | $$2\times(-\tfrac4{21}) + 2\times\tfrac1{21}$$ | $$-\tfrac23$$ |

4. 다섯 준위는 두 무리로 갈라진다. $$z^2$$와 $$x^2 - y^2$$가 $$+G_4$$, $$xy$$, $$xz$$, $$yz$$가 $$-\tfrac23 G_4$$다. 정팔면체 점군 $$O_h$$의 기약 표현 이름으로 앞의 둘을 $$e_g$$, 뒤의 셋을 $$t_{2g}$$라 부른다.
5. 두 무리의 간격이 정팔면체 갈라짐 $$\Delta_o$$다. 관례로 $$\Delta_o = 10\,Dq$$로 쓴다.

$$\Delta_o = \frac53\,G_4, \qquad Dq = \frac{G_4}{6} = \frac{1}{6}\,\frac{Ze^2}{4\pi\varepsilon_0}\,\frac{\langle r^4\rangle}{a^5}$$

6. 이 단위에서 $$E(e_g) = +6\,Dq = +\tfrac35\Delta_o$$, $$E(t_{2g}) = -4\,Dq = -\tfrac25\Delta_o$$다. $$2\times6 - 3\times4 = 0$$이므로 평균은 그대로다(3.B.7).
7. 방향으로 보면 $$e_g$$의 두 궤도는 마루가 리간드를 향하고, $$t_{2g}$$의 세 궤도는 마루가 리간드 사이를 향한다. 음전하에 가까운 전자가 더 밀린다.
8. $$\Delta_o$$는 거리의 다섯제곱에 반비례한다. 금속-리간드 거리가 5 % 줄면 $$\Delta_o$$는 29 % 커진다.
9. $$z^2$$와 $$x^2 - y^2$$는 모양이 달라도 에너지가 같다. 표의 셋째 열에서 둘의 값이 다르고($$\tfrac37$$, $$\tfrac{19}{21}$$) 둘째 열과 더해야 같아진다. 여섯 리간드가 모두 같은 거리에 있을 때만 성립하는 일치다(3.E).

<figure>
<div class="nv-player" data-nv="cf-approach" aria-label="Animation: on the left a metal ion at the centre of the xy plane with the angular plot of the d x squared minus y squared orbital, whose four lobes lie on the axes, and of the d xy orbital, whose lobes lie between the axes; a ring of negative charge shrinks toward the ion and then gathers into four point charges on the axes; on the right an energy diagram in which the five degenerate d levels of the free ion first rise together and then split into an upper pair labelled e g at plus six Dq and a lower triple labelled t two g at minus four Dq"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 정팔면체 결정장에서 d 준위의 갈라짐. 왼쪽은 \(xy\) 평면의 단면이고, 궤도는 각도 함수 \(\cos2\phi\)(\(x^2 - y^2\))와 \(\sin2\phi\)(\(xy\))의 극좌표 그림이다. 채운 마루와 점선 마루는 부호가 반대다. 오른쪽의 올라가는 폭과 갈라지는 폭은 같은 눈금이 아니다. Ti³⁺의 계산에서 앞의 값은 42.6 eV, 뒤의 값은 0.40 eV다(3.I.2).</figcaption>
</figure>

### D. 정사면체와 정육면체

1. 정육면체의 여덟 꼭짓점에 리간드를 놓고 금속을 중심에 둔다. 좌표축은 면의 중심을 지난다. 꼭짓점을 하나 건너 넷만 남기면 정사면체다.
2. 꼭짓점 방향의 리간드에는 3.B.3의 표를 바로 쓸 수 없다. 리간드 방향 $$\hat{\mathbf n}$$에 대해 $$\langle d_i\vert P_k(\hat{\mathbf n}\cdot\hat{\mathbf r})\vert d_j\rangle$$를 수치 적분했다(4.A). 행렬은 이 좌표축에서 대각이다.
3. 두 구조 모두 $$k = 2$$ 항이 사라지고 $$k = 4$$ 항만 남는다. 결과는 다음과 같다. 거리 $$a$$와 전하 $$Z$$는 정팔면체와 같게 두었다.

| 구조 | 리간드 수 | $$z^2$$, $$x^2 - y^2$$ | $$xy$$, $$xz$$, $$yz$$ | 갈라짐 |
|---|---|---|---|---|
| 정팔면체 | 6 | $$+6\,Dq$$ | $$-4\,Dq$$ | $$\Delta_o$$ |
| 정육면체 | 8 | $$-5.33\,Dq$$ | $$+3.56\,Dq$$ | $$-\tfrac89\Delta_o$$ |
| 정사면체 | 4 | $$-2.67\,Dq$$ | $$+1.78\,Dq$$ | $$-\tfrac49\Delta_o$$ |

4. 부호가 뒤집힌다. 꼭짓점의 리간드는 어느 궤도의 마루와도 정면으로 만나지 않는다. $$xy$$, $$xz$$, $$yz$$의 마루는 꼭짓점 방향에서 35.3° 떨어져 있고, $$z^2$$와 $$x^2 - y^2$$의 마루는 54.7° 떨어져 있다. 가까운 쪽이 위로 간다.
5. 크기가 작다. 정사면체는 리간드가 넷뿐이고 정면으로 향한 궤도도 없다. 같은 금속, 같은 리간드, 같은 거리에서 $$\Delta_t = \tfrac49\Delta_o$$다.
6. 정사면체에는 반전 중심이 없으므로 기약 표현의 이름에 $$g$$를 붙이지 않는다. 아래 둘이 $$e$$, 위 셋이 $$t_2$$다.
7. $$\Delta_t$$가 작아서 정사면체 착물은 거의 모두 높은 스핀이다(3.F).

<figure>
<div class="nv-player" data-nv="cf-tetra" aria-label="Animation: a metal ion at the centre of a cube; first six ligands sit at the face centres forming an octahedron and the level diagram shows e g at plus 6 Dq above t two g at minus 4 Dq; the ligands then move to the eight corners and the diagram inverts with a splitting of 8.89 Dq; finally four alternate corners are removed leaving a tetrahedron and the splitting halves to 4.44 Dq with e below t two"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 같은 정육면체에 놓은 정팔면체(면의 중심 여섯), 정육면체(꼭짓점 여덟), 정사면체(꼭짓점 넷)의 리간드와 d 준위. 금속-리간드 거리는 세 경우에 같다고 두었고, 그림의 정육면체는 방향을 보이기 위한 틀이다.</figcaption>
</figure>

### E. 정사각 평면

1. 정팔면체에서 $$z$$축의 두 리간드를 거리 $$a_z$$로 옮긴다. $$x$$, $$y$$축의 넷은 $$a$$에 둔다. $$a_z \to \infty$$가 정사각 평면이다.
2. 이제 $$k = 2$$ 항이 사라지지 않는다. $$z$$축의 둘이 주는 $$G_2$$는 $$(a/a_z)^3$$배로, $$G_4$$는 $$(a/a_z)^5$$배로 줄어든다. 3.B의 인자를 더하면 정사각 평면의 준위는 다음과 같다.

| 궤도 | $$G_2$$의 계수 | $$G_4$$의 계수 |
|---|---|---|
| $$x^2 - y^2$$ | $$+\tfrac47$$ | $$+\tfrac{19}{21}$$ |
| $$xy$$ | $$+\tfrac47$$ | $$-\tfrac{16}{21}$$ |
| $$z^2$$ | $$-\tfrac47$$ | $$+\tfrac37$$ |
| $$xz$$, $$yz$$ | $$-\tfrac27$$ | $$-\tfrac27$$ |

3. $$x^2 - y^2$$와 $$xy$$의 간격에는 $$G_2$$가 들어가지 않는다. $$\tfrac{19}{21} + \tfrac{16}{21} = \tfrac53$$이므로 간격은 $$\tfrac53G_4 = 10\,Dq$$, 정팔면체의 $$\Delta_o$$와 같다. 두 궤도 모두 평면 안에 있고 $$z$$축의 리간드에서 보면 같은 $$\delta$$이기 때문이다.
4. 나머지 준위의 위치는 $$G_2/G_4 = \langle r^2\rangle a^2/\langle r^4\rangle$$에 달려 있다. 이 비는 금속과 거리마다 다르다.
5. 교과서에 실리는 정사각 평면의 수치는 $$x^2 - y^2$$ 12.28, $$xy$$ 2.28, $$z^2$$ −4.28, $$xz$$·$$yz$$ −5.14 Dq다(Krishnamurthy & Schaap [[5]](#ref-5)) <span class="ref-unverified">(수치는 원문 미확인)</span>. 위의 표에서 $$z^2$$와 $$xz$$의 차가 0.86 Dq가 되는 비를 풀면 $$G_2/G_4 = 1.998$$이다. 비를 2로 두면 네 값이 12.29, 2.29, −4.29, −5.14로 나온다. 교과서의 표는 $$\langle r^2\rangle a^2/\langle r^4\rangle = 2$$를 가정한 계산이다.
6. Ti³⁺의 Hartree-Fock 반지름 평균과 $$a = 2.03$$ Å을 넣으면 비는 3.85다(3.I.1). 이때 준위는 $$x^2 - y^2$$ 18.62, $$xy$$ 8.62, $$xz$$·$$yz$$ −8.31, $$z^2$$ −10.62 Dq다. $$z^2$$가 $$xz$$, $$yz$$ 아래로 내려가 순서가 바뀐다.
7. 가장 높은 $$x^2 - y^2$$와 그 아래 $$xy$$의 간격은 비와 무관하다. $$d^8$$ 이온(Ni²⁺, Pd²⁺, Pt²⁺)이 정사각 평면에서 아래 네 궤도를 채우고 $$x^2 - y^2$$를 비우면 낮은 스핀이 된다. 이 결론은 비에 기대지 않는다.
8. 아래 세 준위의 순서는 점전하 모형으로 정해지지 않는다. 모형 안에서도 반지름 평균의 비에 따라 바뀌기 때문이다.

<figure>
<div class="nv-player" data-nv="cf-tetragonal" aria-label="Animation: on the left an octahedron of six negative charges around a metal ion; the two charges on the z axis move away until only the square of four remains; on the right a graph of the energies of the d orbitals in units of Dq against a over a z from 1 to 0; x squared minus y squared rises from 6 to 12.28, xy rises from minus 4 to 2.28, z squared falls from 6 to minus 4.28 and xz, yz fall from minus 4 to minus 5.14; a second pass with the ratio 3.85 computed for titanium three plus ends at 18.62, 8.62, minus 10.62 and minus 8.31, with z squared now below xz and yz"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(z\)축의 두 리간드를 떼어 낼 때 d 준위의 변화. 가로축은 \(a/a_z\)로, 왼쪽 끝이 정팔면체, 오른쪽 끝이 정사각 평면이다. 첫 번째는 \(\langle r^2\rangle a^2/\langle r^4\rangle = 2\), 두 번째는 Ti³⁺의 계산값 3.85를 넣었다. 두 번째에서 옅은 선은 첫 번째의 곡선이다.</figcaption>
</figure>

### F. 전자 채우기

1. 정팔면체 착물에서 금속의 d 전자 $$n$$개를 $$t_{2g}$$와 $$e_g$$에 채운다. 낮은 준위부터, 스핀이 나란하도록 한 칸에 하나씩 넣는다.
2. $$d^1$$, $$d^2$$, $$d^3$$은 $$t_{2g}$$의 세 칸에 하나씩 들어간다.
3. 넷째 전자는 갈 곳이 둘이다. $$e_g$$로 올라가면 $$\Delta_o$$를 치르고, $$t_{2g}$$의 찬 칸에 들어가면 짝지음 에너지 $$P$$를 치른다. $$P$$는 두 전자가 한 궤도에 들어갈 때 늘어나는 반발과 잃는 교환 에너지를 합친 값이다.
4. $$\Delta_o < P$$이면 $$e_g$$로 올라간다. 짝짓지 않은 전자가 많은 높은 스핀(high spin) 배치다. $$\Delta_o > P$$이면 $$t_{2g}$$에서 짝을 짓는 낮은 스핀(low spin) 배치다.
5. 결정장 안정화 에너지(CFSE)는 갈라지기 전의 평균 준위를 기준으로 한 에너지다. $$t_{2g}$$의 전자 하나가 $$-\tfrac25\Delta_o$$, $$e_g$$의 전자 하나가 $$+\tfrac35\Delta_o$$를 준다. 자유 이온보다 늘어난 짝의 수만큼 $$P$$를 더한다.

| $$d^n$$ | 높은 스핀 | CFSE | 홀전자 | 낮은 스핀 | CFSE | 홀전자 |
|---|---|---|---|---|---|---|
| $$d^1$$ | $$t_{2g}^1$$ | $$-0.4\Delta_o$$ | 1 | | | |
| $$d^2$$ | $$t_{2g}^2$$ | $$-0.8\Delta_o$$ | 2 | | | |
| $$d^3$$ | $$t_{2g}^3$$ | $$-1.2\Delta_o$$ | 3 | | | |
| $$d^4$$ | $$t_{2g}^3e_g^1$$ | $$-0.6\Delta_o$$ | 4 | $$t_{2g}^4$$ | $$-1.6\Delta_o + P$$ | 2 |
| $$d^5$$ | $$t_{2g}^3e_g^2$$ | $$0$$ | 5 | $$t_{2g}^5$$ | $$-2.0\Delta_o + 2P$$ | 1 |
| $$d^6$$ | $$t_{2g}^4e_g^2$$ | $$-0.4\Delta_o$$ | 4 | $$t_{2g}^6$$ | $$-2.4\Delta_o + 2P$$ | 0 |
| $$d^7$$ | $$t_{2g}^5e_g^2$$ | $$-0.8\Delta_o$$ | 3 | $$t_{2g}^6e_g^1$$ | $$-1.8\Delta_o + P$$ | 1 |
| $$d^8$$ | $$t_{2g}^6e_g^2$$ | $$-1.2\Delta_o$$ | 2 | | | |
| $$d^9$$ | $$t_{2g}^6e_g^3$$ | $$-0.6\Delta_o$$ | 1 | | | |
| $$d^{10}$$ | $$t_{2g}^6e_g^4$$ | $$0$$ | 0 | | | |

6. 두 배치의 에너지 차는 $$d^4$$와 $$d^7$$에서 $$-\Delta_o + P$$, $$d^5$$와 $$d^6$$에서 $$-2\Delta_o + 2P$$다. 네 경우 모두 $$\Delta_o = P$$에서 부호가 바뀐다.
7. 홀전자 수는 자기 모멘트로 잰다. 궤도 기여를 빼면 $$\mu = \sqrt{n(n+2)}\,\mu_B$$다($$n$$은 홀전자 수). Fe²⁺($$d^6$$)의 [Fe(H₂O)₆]²⁺는 홀전자가 넷이고 [Fe(CN)₆]⁴⁻는 0이다. 두 착물의 $$\Delta_o$$는 10 400 cm⁻¹과 32 800 cm⁻¹이다(LibreTexts [[7]](#ref-7)).
8. $$d^3$$과 $$d^8$$은 $$-1.2\Delta_o$$로 높은 스핀 가운데 가장 크게 안정해진다. $$d^0$$, 높은 스핀 $$d^5$$, $$d^{10}$$은 0이다. 3.H의 굴곡이 여기서 나온다.

<figure>
<div class="nv-player" data-nv="cf-filling" aria-label="Animation: two energy diagrams side by side, a weak field with a small gap on the left and a strong field with a large gap on the right, each with three t two g orbitals below and two e g orbitals above; electrons are added one at a time from d1 to d10; from d4 to d7 the left diagram puts electrons into e g before pairing and the right diagram pairs them in t two g first; under each diagram the configuration, the crystal field stabilisation energy in units of the splitting with the extra pairing energy, the number of unpaired electrons and the spin-only magnetic moment are shown"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 약한 장(왼쪽)과 강한 장(오른쪽)에서 \(d^1\)부터 \(d^{10}\)까지의 전자 배치. CFSE의 \(P\)는 자유 이온보다 늘어난 짝의 수다.</figcaption>
</figure>

### G. 측정된 갈라짐

1. $$d^1$$ 착물에서는 전자 하나가 $$t_{2g}$$에서 $$e_g$$로 올라가는 전이가 하나뿐이다. 흡수 띠의 위치가 곧 $$\Delta_o$$다.
2. [Ti(H₂O)₆]³⁺의 값은 20 300 cm⁻¹다(LibreTexts [[7]](#ref-7)). 파장으로 492.6 nm, 에너지로 2.517 eV, 몰당 242.8 kJ이다. 청록색 빛을 흡수하므로 용액은 남은 빛의 색인 붉은 보라로 보인다.
3. 전자가 둘 이상이면 전자 사이의 반발이 섞여 띠가 여럿 생기고, $$\Delta_o$$는 띠의 위치에서 풀어낸다. 이 노트는 그 과정을 다루지 않고 풀어낸 값만 쓴다.
4. 표는 LibreTexts[[7]](#ref-7)의 표 1에서 골랐다.

| 착물 | $$d^n$$ | $$\Delta$$ (cm⁻¹) | 비교 |
|---|---|---|---|
| [CrCl₆]³⁻ | $$d^3$$ | 13 000 | 리간드 |
| [Cr(H₂O)₆]³⁺ | $$d^3$$ | 17 400 | 리간드 |
| [Cr(NH₃)₆]³⁺ | $$d^3$$ | 21 500 | 리간드 |
| [Cr(CN)₆]³⁻ | $$d^3$$ | 26 600 | 리간드 |
| [Fe(H₂O)₆]²⁺ | $$d^6$$ | 10 400 | 전하 |
| [Fe(H₂O)₆]³⁺ | $$d^5$$ | 14 300 | 전하 |
| [Co(NH₃)₆]³⁺ | $$d^6$$ | 22 900 | 주기 (3d) |
| [Rh(NH₃)₆]³⁺ | $$d^6$$ | 34 000 | 주기 (4d) |
| [Ir(NH₃)₆]³⁺ | $$d^6$$ | 41 000 | 주기 (5d) |
| [CoCl₄]²⁻ | $$d^7$$ | 3 300 | 정사면체 |
| [Co(H₂O)₆]²⁺ | $$d^7$$ | 9 300 | 정팔면체 |

5. 표에서 네 가지 경향이 보인다.
   1. 리간드. 같은 Cr³⁺에서 Cl⁻, H₂O, NH₃, CN⁻의 순서로 $$\Delta_o$$가 두 배까지 커진다.
   2. 금속의 전하. Fe²⁺에서 Fe³⁺로 가면 38 % 커진다. 전하가 크면 리간드가 가까이 온다(3.C.8).
   3. 금속의 주기. 같은 족의 Co, Rh, Ir에서 48 %, 21 %씩 커진다. 4d, 5d 궤도가 3d보다 멀리 뻗어 있어 $$\langle r^4\rangle$$가 크다. 5d 궤도의 팽창에는 상대론적 효과도 들어 있다(NOTE 31-15-01의 3.D).
   4. 구조. 정사면체 [CoCl₄]²⁻의 값은 정팔면체 착물들의 절반에 못 미친다. 리간드가 달라 3.D.5의 $$\tfrac49$$를 직접 확인하는 비교는 아니다.
6. 리간드를 $$\Delta$$가 커지는 순서로 늘어놓은 것이 분광화학 계열(spectrochemical series)이다. Tsuchida가 코발트 착물의 흡수 띠가 리간드에 따라 옮겨 가는 순서로 처음 정리했다(Tsuchida [[3]](#ref-3)) <span class="ref-unverified">(원문 미확인)</span>. 아래는 Nocera[[8]](#ref-8)의 강의 자료에 실린 순서다.

$$\mathrm{I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < O^{2-} < OH^- < H_2O < NH_3 < CN^- < CO < NO^+}$$

7. 계열의 순서는 금속이 바뀌어도 대체로 유지된다. 왼쪽 끝을 약한 장 리간드, 오른쪽 끝을 강한 장 리간드라 부른다.

<figure>
<div class="nv-player" data-nv="cf-series" aria-label="Animation: horizontal bars appear one by one giving the measured d orbital splitting of eleven complexes on an axis from 0 to 45000 wavenumbers; a strip above the axis marks the visible range from 700 to 400 nanometres; chromium three plus with chloride 13000, water 17400, ammonia 21500, cyanide 26600; iron two plus and three plus with water 10400 and 14300; cobalt, rhodium and iridium hexaammines 22900, 34000 and 41000; tetrahedral tetrachlorocobaltate 3300 and hexaaquacobalt two plus 9300; bars inside the visible range take the colour of light of that energy"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 측정된 갈라짐(LibreTexts 표 1). 위의 띠는 가시광선 범위다. 막대의 색은 그 에너지에 해당하는 빛의 색이고 착물의 색이 아니다. 가시광선 밖의 값은 회색으로 그렸다.</figcaption>
</figure>

### H. 이온 반지름

1. 3d 금속의 M²⁺ 이온은 Ca²⁺($$d^0$$)에서 Zn²⁺($$d^{10}$$)까지 핵전하가 늘어난다. 전자 구름이 구대칭이면 반지름은 고르게 줄어야 한다.
2. Shannon[[6]](#ref-6)의 유효 이온 반지름(배위수 6)은 다음과 같다. 단위는 pm이다.

| 이온 | Ca | Ti | V | Cr | Mn | Fe | Co | Ni | Cu | Zn |
|---|---|---|---|---|---|---|---|---|---|---|
| $$d^n$$ | 0 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 높은 스핀 | 100 | 86 | 79 | 80 | 83 | 78 | 74.5 | 69 | 73 | 74 |
| 낮은 스핀 | | | | 73 | 67 | 61 | 65 | | | |

3. 높은 스핀의 값은 $$d^3$$(V²⁺)까지 줄다가 $$d^4$$, $$d^5$$에서 다시 커진다. $$d^6$$부터 $$d^8$$(Ni²⁺)까지 줄고 $$d^9$$, $$d^{10}$$에서 다시 커진다.
4. 커지는 자리는 전자가 $$e_g$$에 들어가는 자리다(3.F.5의 표). $$e_g$$의 전자는 리간드를 정면으로 밀어 금속-리간드 거리를 늘린다. $$t_{2g}$$의 전자는 리간드 사이에 있어 핵전하를 덜 가리고, 거리는 줄어든다.
5. $$d^0$$, $$d^5$$, $$d^{10}$$은 다섯 궤도가 고르게 찬 구대칭 배치다. 세 점(100, 83, 74 pm)을 이으면 굴곡이 없는 기준선이 되고 나머지 이온은 그 아래에 있다.
6. 낮은 스핀 이온은 같은 전자 수의 높은 스핀 이온보다 7~17 pm 작다. $$e_g$$의 전자가 $$t_{2g}$$로 내려갔기 때문이다. 낮은 스핀의 최솟값은 $$t_{2g}^6$$인 Fe²⁺(61 pm)에 있다.
7. 수화 엔탈피와 격자 에너지에도 같은 꼴의 굴곡이 있고, CFSE를 빼면 고른 곡선이 된다는 것이 결정장 이론의 초기 근거였다(Orgel [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인. 수치는 이 노트에서 다루지 않는다)</span>.
8. Cu²⁺($$d^9$$)와 높은 스핀 Cr²⁺($$d^4$$)의 정팔면체는 여섯 거리가 같지 않다. 표의 값은 평균이다(NOTE 36-10-03).

<figure>
<div class="nv-player" data-nv="cf-radii" aria-label="Animation: a graph of the six-coordinate ionic radius of the doubly charged ions from calcium to zinc in picometres; high-spin points appear one by one, 100 for calcium, 86 titanium, 79 vanadium, 80 chromium, 83 manganese, 78 iron, 74.5 cobalt, 69 nickel, 73 copper, 74 zinc, forming a curve with two dips below a dashed line through calcium, manganese and zinc; low-spin points for chromium 73, manganese 67, iron 61 and cobalt 65 lie lower; the readout gives the t two g and e g occupation for each ion"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 6. 3d 금속 M²⁺ 이온의 반지름(Shannon, 배위수 6). Sc²⁺는 표에 값이 없다. 파선은 \(d^0\), \(d^5\), \(d^{10}\)의 세 점을 이은 선이다.</figcaption>
</figure>

### I. 모형의 한계

1. 크기를 계산한다. Ti³⁺ 자유 이온을 UHF로 풀면 3d 궤도의 반지름 평균은 $$\langle r^2\rangle = 1.895\,a_0^2$$, $$\langle r^4\rangle = 7.249\,a_0^4$$다. Ti–O 거리를 2.03 Å($$3.836\,a_0$$)으로 둔다 <span class="ref-unverified">(거리는 기억에 따른 값이고 구조 문헌과 대조하지 않았다)</span>.
2. 여섯 리간드를 전하 $$-e$$로 두면 $$G_4 = 7.249/3.836^5 = 8.726\times10^{-3}\,E_h$$이고 $$\Delta_o = \tfrac53G_4 = 1.454\times10^{-2}\,E_h$$다. 3190 cm⁻¹, 0.396 eV다. 같은 전하가 다섯 준위를 함께 올리는 폭($$k = 0$$)은 $$6/3.836 = 1.564\,E_h$$, 42.6 eV다.
3. 측정값은 20 300 cm⁻¹다. 계산은 그 16 %다. 물은 중성 분자이므로 전하 $$-e$$는 넉넉하게 잡은 값인데도 모자란다.
4. 자유 이온의 궤도 대신 더 퍼진 궤도를 쓰면 $$\langle r^4\rangle$$가 커져 값이 맞춰진다. 그러나 그 궤도는 리간드 쪽으로 퍼진 궤도이고, 3.B.1의 전개가 가정한 $$r < a$$와 리간드가 점이라는 가정을 함께 무너뜨린다.
5. 순서도 맞지 않는다. 분광화학 계열에서 음이온인 할로젠화 이온과 OH⁻가 중성인 H₂O보다 약하다. 점전하라면 음이온이 더 세게 밀어야 한다.
6. H₂O와 NH₃는 둘 다 중성이고 쌍극자 모멘트는 H₂O가 더 큰데, $$\Delta_o$$는 NH₃ 쪽이 크다(3.G.4).
7. 계열의 끝에 있는 CO는 전하가 없고 쌍극자 모멘트도 매우 작다. 점전하 모형에는 CO가 강한 장 리간드일 이유가 없다.
8. 그래도 갈라짐의 꼴은 옳다. 2 대 3으로 갈라지는 것, 무게중심 규칙, 정사면체의 뒤집힌 순서와 $$\tfrac49$$는 리간드 배치의 대칭에서 나오고 전하의 세기와 무관하다. 그래서 $$\Delta_o$$를 계산하지 않고 측정값을 넣어 쓰면 3.F와 3.H의 결론이 그대로 성립한다.
9. $$\Delta_o$$의 크기와 리간드의 순서는 금속과 리간드의 궤도가 겹쳐 분자 궤도를 만드는 데서 나온다. NOTE 36-10-02에서 다룬다.

## 4. 시험 및 검사

### A. 각도 적분

1. `point_charge.py`는 실수 d 궤도 다섯 개와 $$P_k(\hat{\mathbf n}\cdot\hat{\mathbf r})$$의 곱을 구면에서 적분한다. $$\cos\theta$$ 방향은 Gauss-Legendre 16점, $$\phi$$ 방향은 등간격 32점이다. 피적분 함수가 8차 이하의 다항식이므로 이 격자에서 적분은 정확하다.
2. 계산값을 분수와 대조했다.

| 항목 | 계산값 | 기준 |
|---|---|---|
| $$c_2$$ ($$\sigma$$, $$\pi$$, $$\delta$$) | 0.285 714, 0.142 857, −0.285 714 | $$2/7$$, $$1/7$$, $$-2/7$$ |
| $$c_4$$ ($$\sigma$$, $$\pi$$, $$\delta$$) | 0.285 714, −0.190 476, 0.047 619 | $$2/7$$, $$-4/21$$, $$1/21$$ |
| 정팔면체 $$e_g$$, $$t_{2g}$$ | 6.000 000, −4.000 000 Dq | $$+6$$, $$-4$$ |
| $$\Delta_o/G_4$$ | 1.666 667 | $$5/3$$ |
| $$\Delta_t/\Delta_o$$ | −0.444 444 | $$-4/9$$ |
| $$\Delta_\text{cube}/\Delta_o$$ | −0.888 889 | $$-8/9$$ |
| 정사각 평면 $$G_2$$의 계수 | 0.571 429, 0.571 429, −0.571 429, −0.285 714 | $$\tfrac47, \tfrac47, -\tfrac47, -\tfrac27$$ |
| 정사각 평면 $$G_4$$의 계수 | 0.904 762, −0.761 905, 0.428 571, −0.285 714 | $$\tfrac{19}{21}, -\tfrac{16}{21}, \tfrac37, -\tfrac27$$ |

3. 행렬의 비대각 원소는 모든 구조에서 $$10^{-12}$$보다 작았다. 스크립트가 이를 확인하고 넘어간다.
4. 3.C.3의 표는 3.B의 인자를 손으로 더한 것이고, 위의 수치 적분은 궤도를 분류하지 않고 직접 적분한 것이다. 두 방법의 결과가 같다.

### B. 그림의 계산

1. 그림 3의 JavaScript는 3.B.3의 여섯 분수와 3.B.8의 섞임 비만으로 준위를 계산한다. 브라우저에서 `NotesViz.ligand.openOctahedron`을 불러 양 끝의 값을 확인했다.

| 조건 | $$x^2 - y^2$$ | $$xy$$ | $$z^2$$ | $$xz$$, $$yz$$ |
|---|---|---|---|---|
| $$a/a_z = 1$$, 비 2 | 6.000 | −4.000 | 6.000 | −4.000 |
| $$a/a_z = 0$$, 비 2 | 12.286 | 2.286 | −4.286 | −5.143 |
| $$a/a_z = 0$$, 비 3.846 | 18.617 | 8.617 | −10.617 | −8.308 |

2. 비 2에서의 값은 분수로 $$\tfrac{86}{7}$$, $$\tfrac{16}{7}$$, $$-\tfrac{30}{7}$$, $$-\tfrac{36}{7}$$이다. 교과서의 12.28, 2.28, −4.28, −5.14는 이 값의 셋째 자리를 버린 것이다.
3. 셋째 줄은 `point_charge.json`의 `Ti_square_in_Dq`와 넷째 자리까지 같다.

### C. 자유 이온 계산

1. Ti³⁺의 UHF 에너지는 $$-846.754\,977\,E_h$$, 3d 궤도 에너지는 $$-1.6052\,E_h$$다. 궤도의 d 성분은 0.999 999다.
2. Cu²⁺(3d⁹)에서는 비어 있는 β 스핀 3d 궤도의 평균을 구했다. $$\langle r^2\rangle = 2.280\,a_0^2$$, $$\langle r^4\rangle = 17.32\,a_0^4$$다. NOTE 36-10-03의 점전하 계산에 쓴다. 두 번 실행한 값이 넷째 자리에서 달랐다(17.29와 17.32). 빈 궤도에 s 성분이 0.04~0.06 % 섞이는 정도가 SCF 수렴 경로에 따라 달라지기 때문이다.
3. UHF의 3d 궤도 하나를 채운 계산이므로 전자 밀도는 구대칭이 아니다. 구대칭 평균을 쓴 계산과는 반지름 평균이 조금 다를 수 있다. 차이는 3.I.3의 여섯 배에 견줄 크기가 아니다.
4. 이 값을 문헌의 자유 이온 $$\langle r^4\rangle$$ 표와 대조하지는 않았다.

### D. 단위 환산

| 항목 | 계산 | 값 |
|---|---|---|
| 20 300 cm⁻¹의 파장 | $$10^7/20\,300$$ | 492.6 nm |
| 같은 값의 에너지 | $$20\,300/8065.544$$ | 2.517 eV |
| 몰당 에너지 | $$20\,300\times11.9627$$ J/mol | 242.8 kJ/mol |
| 거리 5 % 감소 | $$0.95^{-5}$$ | 1.292 |

## 5. 종료

### A. 결과 정리

1. 리간드를 점전하로 두면 d 전자가 받는 퍼텐셜은 Legendre 전개의 $$k = 0, 2, 4$$ 항으로 정해진다. $$k = 0$$은 준위를 함께 올리고, $$k = 2$$와 $$k = 4$$는 평균을 그대로 둔 채 가른다.
2. 정팔면체에서는 $$k = 4$$ 항만 남아 $$e_g$$가 $$+6\,Dq$$, $$t_{2g}$$가 $$-4\,Dq$$에 놓이고 $$\Delta_o = \tfrac53G_4$$다.
3. 정사면체와 정육면체는 순서가 뒤집히고 크기가 $$\tfrac49$$, $$\tfrac89$$다. 정사각 평면은 $$k = 2$$ 항 때문에 반지름 평균의 비에 따라 아래 준위의 순서가 달라진다.
4. $$d^4$$~$$d^7$$의 스핀 상태는 $$\Delta_o$$와 $$P$$의 비교로 정해진다. CFSE는 $$d^3$$, $$d^8$$에서 가장 크고 $$d^0$$, $$d^5$$, $$d^{10}$$에서 0이다.
5. 측정된 $$\Delta_o$$는 리간드, 전하, 주기, 구조에 따라 체계적으로 변한다. 이온 반지름은 $$e_g$$의 전자 수를 따라 굴곡을 그린다.
6. 점전하 모형이 계산한 $$\Delta_o$$는 측정값의 6분의 1이고, 리간드의 순서는 전하의 크기와 맞지 않는다. 대칭에서 나오는 결론만 남는다.

### B. 후속 작업

1. 금속과 리간드의 궤도 겹침으로 같은 갈라짐을 얻는 리간드장 이론(NOTE 36-10-02).
2. $$e_g$$가 고르지 않게 찬 $$d^9$$, 높은 스핀 $$d^4$$에서 정팔면체가 늘어나는 Jahn-Teller 효과(NOTE 36-10-03).
3. 전자가 둘 이상일 때 항의 갈라짐과 Tanabe-Sugano 도표. 3.G.3에서 건너뛴 과정이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Bethe | Bethe, H. (1929). Termaufspaltung in Kristallen. *Ann. Phys.* 395(2), 133–208. doi:10.1002/andp.19293950202. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Van Vleck | Van Vleck, J. H. (1932). Theory of the Variations in Paramagnetic Anisotropy Among Different Salts of the Iron Group. *Phys. Rev.* 41(2), 208–215. doi:10.1103/PhysRev.41.208. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Tsuchida | Tsuchida, R. (1938). Absorption Spectra of Co-ordination Compounds. I. *Bull. Chem. Soc. Jpn.* 13(5), 388–400. doi:10.1246/bcsj.13.388. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Orgel | Orgel, L. E. (1952). The effects of crystal fields on the properties of transition-metal ions. *J. Chem. Soc.* 4756. doi:10.1039/jr9520004756. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Krishnamurthy & Schaap | Krishnamurthy, R. & Schaap, W. B. (1969). Computing ligand field potentials and relative energies of d orbitals: A simple general approach. *J. Chem. Educ.* 46(12), 799. doi:10.1021/ed046p799. 서지는 Crossref에서 확인. 3.E.5의 네 수치의 출처로 널리 인용된다 <span class="ref-unverified">(본문은 원문 미확인. 수치는 기억에 따른 것이고, 3.E에서 다시 계산해 가정을 역산했다)</span> |
| <span id="ref-6">[6]</span> | Shannon | Shannon, R. D. (1976). Revised effective ionic radii and systematic studies of interatomic distances in halides and chalcogenides. *Acta Cryst.* A32(5), 751–767. doi:10.1107/S0567739476001551. 서지는 Crossref에서 확인. 반지름은 영어 Wikipedia "Ionic radius"에 옮겨 실린 표에서 읽었다 <span class="ref-unverified">(원문의 표와는 대조하지 않음)</span> |
| <span id="ref-7">[7]</span> | LibreTexts | "Introduction to Crystal Field Theory", *Chemistry LibreTexts*, Supplemental Modules (Inorganic Chemistry). 표 1의 $$\Delta_o$$, $$\Delta_t$$ 값을 2026-12-03에 읽었다. 표는 출처를 Shriver, D. F., Atkins, P. W. & Langford, C. H. *Inorganic Chemistry*, 2nd ed. (W. H. Freeman, 1994)로 적었다 <span class="ref-unverified">(교과서 원문과 각 값의 1차 문헌은 미확인)</span> |
| <span id="ref-8">[8]</span> | Nocera | Nocera, D. G. *5.03 Inorganic Chemistry*, Lecture 27 "Spectrochemical Series" (MIT 강의 자료, web.mit.edu/5.03/www/notes/spec_series.pdf). 3.G.6의 계열 순서와 3.G.4, 3.G.5의 경향을 2026-12-03에 읽었다 |
| <span id="ref-9">[9]</span> | CODATA 2022 | $$a_0 = 0.529\,177\,210\,544$$ Å, $$E_h = 27.211\,386\,246$$ eV $$= 219\,474.631\,36$$ cm⁻¹, 1 eV $$= 8065.543\,937$$ cm⁻¹. NIST 상수 목록(physics.nist.gov/cuu/Constants) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 36-10-02 | [리간드장 이론]({{ '/notes/ligand-field-theory/' | relative_url }}). 같은 갈라짐을 금속과 리간드의 궤도 겹침으로 설명한다. 3.I의 한계가 풀리는 곳 |
| NOTE 36-10-03 | [Jahn-Teller 효과]({{ '/notes/jahn-teller-effect/' | relative_url }}). $$e_g$$나 $$t_{2g}$$가 고르지 않게 찼을 때 정팔면체가 일그러지는 이유 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 정상 상태와 에너지 고윳값 |
| NOTE 12-50-02 | [원통좌표계와 구좌표계]({{ '/notes/cylindrical-and-spherical-coordinates/' | relative_url }}). $$\theta$$, $$\phi$$의 정의 |
| NOTE 31-15-01 | [상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}). 5d 궤도가 팽창하는 이유. 3.G.5의 주기 경향과 이어진다 |
| NOTE 31-10-03 | [Bohr 모형]({{ '/notes/bohr-model/' | relative_url }}). 준위의 차이가 빛의 진동수를 정한다는 조건 $$h\nu = E_i - E_f$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cft.js' | relative_url }}"></script>
