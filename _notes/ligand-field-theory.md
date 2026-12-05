---
note: "36-10-02"
subject: Chemistry
order: 51
date: 2026-12-03
title: "리간드장 이론"
tags: [Chemistry, Inorganic Chemistry, Ligand Field Theory, Molecular Orbitals, Angular Overlap Model, Spectrochemical Series, Group Theory, PySCF, JavaScript, Simulation]
description: "정팔면체 착물에서 리간드의 σ 궤도 여섯 개는 대칭에 따라 a₁g + e_g + t₁u로 묶이고, 금속의 4s, 3d(z², x²−y²), 4p와 각각 결합한다. 짝이 없는 t₂g는 금속에 남고 e_g는 반결합 궤도 e_g*가 되어 올라간다. 결정장 이론의 Δo는 이 둘의 간격이다. 각겹침 모형으로 쓰면 Δo = 3e_σ − 4e_π이고, π 주개 리간드는 Δo를 줄이고 π 받개 리간드는 키운다. 분광화학 계열에서 할로젠화 이온이 약하고 CO가 강한 이유다. B3LYP 계산에서 t₂g의 금속 d 몫은 [Co(NH₃)₆]³⁺에서 94 %, Cr(CO)₆에서 63 %이고, 나머지는 CO의 π* 궤도에 있다."
prerequisites: [crystal-field-theory, schrodinger-equation]
related: [jahn-teller-effect, relativistic-effects-in-chemistry]
---

NOTE 36-10-02 · 리간드장 이론
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 정팔면체 착물 ML₆에서 리간드의 σ 궤도 여섯 개를 대칭에 맞는 조합으로 묶고, 금속의 어느 궤도와 결합하는지 정한다.
2. 분자 궤도 도표에서 결정장 이론의 $$t_{2g}$$와 $$e_g$$에 해당하는 궤도를 찾는다.
3. 리간드의 π 궤도가 $$\Delta_o$$를 바꾸는 방향을 정하고, 분광화학 계열의 순서를 설명한다.
4. 각겹침 모형으로 갈라짐을 두 변수로 쓴다.

$$\Delta_o = 3e_\sigma - 4e_\pi, \qquad \Delta_t = \tfrac43e_\sigma - \tfrac{16}{9}e_\pi = \tfrac49\Delta_o$$

5. 두 착물의 Kohn-Sham 궤도를 계산해 궤도의 성분으로 위의 그림을 확인한다.

### B. 적용 범위

1. 전자 하나가 보는 궤도의 에너지만 다룬다. d 전자 사이의 반발로 생기는 항의 갈라짐, Racah 변수, Tanabe-Sugano 도표는 다루지 않는다.
2. 정팔면체를 중심으로 다루고 정사면체와 정사각 평면은 각겹침 모형의 결과만 적는다.
3. 분자 궤도 도표의 에너지 순서는 정성적이다. 3.G의 계산값은 두 착물에 대한 것이고 일반 규칙이 아니다.
4. 리간드는 σ 궤도 하나와, 있으면 결합축에 수직인 π 궤도 둘을 낸다고 본다. δ 결합은 넣지 않는다.
5. 결정장 이론의 식과 용어($$Dq$$, CFSE, 높은 스핀과 낮은 스핀)는 NOTE 36-10-01의 것을 그대로 쓴다.

### C. 결과 요약

1. 리간드 σ 궤도 여섯 개가 만드는 표현은 $$\Gamma_\sigma = A_{1g} + E_g + T_{1u}$$다. 금속의 4s($$a_{1g}$$), 4p($$t_{1u}$$), 3d의 $$z^2$$와 $$x^2 - y^2$$($$e_g$$)가 같은 대칭이다(그림 1).
2. 금속의 $$xy$$, $$xz$$, $$yz$$($$t_{2g}$$)는 σ 조합 가운데 짝이 없다. σ 결합만 있으면 이 세 궤도는 금속에 그대로 남는다.
3. 결합 궤도 여섯 개에 리간드의 전자 12개가 들어간다. 금속의 d 전자는 $$t_{2g}$$와 반결합 궤도 $$e_g^*$$에 들어간다. 이 둘의 간격이 $$\Delta_o$$다(그림 2).
4. 리간드의 π 궤도 12개는 $$T_{1g} + T_{2g} + T_{1u} + T_{2u}$$로 묶이고, 이 가운데 $$t_{2g}$$ 조합이 금속의 $$t_{2g}$$와 섞인다.
5. 찬 π 궤도를 가진 리간드(π 주개)는 금속의 $$t_{2g}$$를 올려 $$\Delta_o$$를 줄인다. 빈 π* 궤도를 가진 리간드(π 받개)는 $$t_{2g}$$를 내려 $$\Delta_o$$를 키운다(그림 3).
6. 분광화학 계열은 π 주개, σ만 있는 리간드, π 받개의 순서다.
7. 각겹침 모형에서 리간드 하나가 d 궤도를 올리는 양은 겹침의 각도 인자의 제곱에 비례한다. 정팔면체의 합은 $$e_g^*$$가 $$3e_\sigma$$, $$t_{2g}$$가 $$4e_\pi$$다(그림 4).
8. B3LYP/def2-SVP 계산에서 [Co(NH₃)₆]³⁺의 $$t_{2g}$$는 금속 d가 94 %다. $$e_g^*$$는 65 %이고 31 %가 질소에 있다. 결합 궤도 $$e_g$$는 34 %가 금속 d다.
9. Cr(CO)₆의 $$t_{2g}$$는 금속 d가 63 %이고 37 %가 CO에 있다. 금속에서 CO의 π*로 전자가 넘어간 양이다(그림 5).

## 2. 준비 정보

### A. 필요한 개념

1. 결정장 이론의 결과. 정팔면체에서 d 준위는 $$e_g$$($$z^2$$, $$x^2 - y^2$$)와 $$t_{2g}$$($$xy$$, $$xz$$, $$yz$$)로 갈라지고 간격이 $$\Delta_o$$다(NOTE 36-10-01의 3.C).
2. 궤도의 겹침. 두 궤도 $$\phi_a$$, $$\phi_b$$의 겹침 적분은 $$S = \int\phi_a\phi_b\,d\tau$$다. 부호가 같은 부분끼리 만나면 양, 반대인 부분끼리 만나면 음이고, 두 기여가 같으면 0이다.
3. 두 준위의 섞임. 에너지가 $$E_M > E_L$$인 두 궤도가 $$\beta$$로 섞이면 위쪽은 올라가고 아래쪽은 내려간다. $$\vert \beta\vert  \ll E_M - E_L$$이면 움직이는 폭은 $$\beta^2/(E_M - E_L)$$다(3.B).
4. σ와 π. 결합축 둘레로 돌려도 모양이 그대로인 겹침이 σ, 결합축을 품은 마디면이 하나 있는 겹침이 π다.
5. 점군 $$O_h$$의 기약 표현. $$A_{1g}$$(1차원), $$E_g$$(2차원), $$T_{1u}$$, $$T_{2g}$$(3차원) 등 열 개가 있다. 대칭이 다른 궤도 사이의 겹침은 0이다.
6. 표현의 분해. 가약 표현의 지표 $$\chi(R)$$에서 기약 표현 $$i$$가 들어 있는 횟수는 $$n_i = \tfrac1h\sum_R\chi(R)\chi_i(R)$$다. $$O_h$$에서 $$h = 48$$이다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| PySCF 2.15.1 | [Co(NH₃)₆]³⁺와 Cr(CO)₆의 RKS 계산. 범함수 B3LYP, 기저 def2-SVP, 밀도 맞춤(density fitting). 궤도마다 Mulliken 분석으로 금속 d 함수와 리간드 원자의 몫을 구했다 |
| Python 3, NumPy 2.5.3 | 구조 생성과 궤도 분류 |
| 브라우저 JavaScript | 각겹침 인자와 준위 도표를 SVG로 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`mo_levels.py`]({{ '/files/blog/ligand-field-theory/mo_levels.py' | relative_url }}) | 두 착물의 구조, RKS 계산, 궤도별 성분 분석 |
| [`mo_levels.json`]({{ '/files/blog/ligand-field-theory/mo_levels.json' | relative_url }}) | 위 스크립트의 출력. 프런티어 근처 궤도의 에너지와 성분 |
| [`notesviz-lft.js`]({{ '/assets/js/notesviz-lft.js' | relative_url }}) | `lf-salc`, `lf-mo`, `lf-pi`, `lf-aom`, `lf-computed` 장면 |
| [`notesviz-cft.js`]({{ '/assets/js/notesviz-cft.js' | relative_url }}) | 위 장면이 쓰는 공통 그리기 함수 |

## 3. 절차

### A. 출발점

1. 결정장 이론은 갈라짐의 꼴을 맞추지만 크기를 6분의 1로 계산하고, 리간드의 순서를 설명하지 못한다(NOTE 36-10-01의 3.I).
2. 원인은 리간드를 점전하로 둔 가정이다. 실제 리간드는 금속을 향한 전자쌍 궤도를 갖고, 이 궤도가 금속의 궤도와 겹친다.
3. Van Vleck은 1935년에 결정장의 갈라짐과 분자 궤도 이론의 갈라짐이 같은 대칭 구조를 가짐을 보였다(Van Vleck [[1]](#ref-1)) <span class="ref-unverified">(원문 미확인)</span>. 결정장 이론의 틀에 궤도 겹침을 넣은 것을 리간드장 이론(ligand field theory)이라 부른다.
4. 여기서는 금속의 원자가 궤도 아홉 개(3d 다섯, 4s, 4p 셋)와 리간드의 σ 궤도 여섯 개로 분자 궤도를 만든다. 리간드의 σ 궤도는 금속을 향한 고립 전자쌍 궤도이고 전자가 둘씩 들어 있다.

### B. 두 궤도의 섞임

1. 금속 궤도 $$\phi_M$$(에너지 $$E_M$$)과 리간드 궤도 $$\phi_L$$(에너지 $$E_L$$, $$E_L < E_M$$)이 있다. 둘 사이의 Hamiltonian 행렬 원소를 $$\beta$$라 한다. 겹침 적분은 고윳값 식에서 생략한다.
2. 고윳값은 2×2 행렬에서 나온다.

$$E_\pm = \frac{E_M + E_L}{2} \pm \sqrt{\left(\frac{E_M - E_L}{2}\right)^2 + \beta^2}$$

3. $$\vert \beta\vert  \ll E_M - E_L$$이면 제곱근을 전개한다.

$$E_+ \approx E_M + \frac{\beta^2}{E_M - E_L}, \qquad E_- \approx E_L - \frac{\beta^2}{E_M - E_L}$$

4. 아래 궤도($$E_-$$)는 리간드 성분이 크고 금속 성분이 조금 섞인 결합 궤도다. 위 궤도($$E_+$$)는 금속 성분이 크고 리간드 성분이 반대 부호로 섞인 반결합 궤도다.
5. $$\beta$$는 겹침 적분 $$S$$에 대체로 비례한다. 올라가는 폭은 $$S^2$$에 비례하고 두 준위의 간격에 반비례한다.
6. 대칭이 다른 두 궤도는 $$S = 0$$이고 $$\beta = 0$$이다. 섞이지 않는다.

### C. σ 궤도의 대칭 조합

1. 리간드의 σ 궤도를 $$\sigma_1, \ldots, \sigma_6$$이라 한다. 1과 2가 $$\pm x$$축, 3과 4가 $$\pm y$$축, 5와 6이 $$\pm z$$축 위에 있다.
2. 여섯 궤도가 만드는 표현의 지표는 대칭 조작이 제자리에 두는 리간드의 수다.

| $$O_h$$ | $$E$$ | $$8C_3$$ | $$6C_2$$ | $$6C_4$$ | $$3C_2$$ | $$i$$ | $$6S_4$$ | $$8S_6$$ | $$3\sigma_h$$ | $$6\sigma_d$$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $$\Gamma_\sigma$$ | 6 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 4 | 2 |
| $$A_{1g}$$ | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| $$E_g$$ | 2 | −1 | 0 | 0 | 2 | 2 | 0 | −1 | 2 | 0 |
| $$T_{1u}$$ | 3 | 0 | −1 | 1 | −1 | −3 | −1 | 0 | 1 | 1 |
| $$T_{2g}$$ | 3 | 0 | 1 | −1 | −1 | 3 | −1 | 0 | −1 | 1 |

3. 분해 식(2.A.6)에 넣는다. 0이 아닌 항만 적는다.

$$n(A_{1g}) = \tfrac1{48}(6 + 6\cdot2 + 3\cdot2 + 3\cdot4 + 6\cdot2) = 1$$

$$n(E_g) = \tfrac1{48}(6\cdot2 + 3\cdot2\cdot2 + 3\cdot4\cdot2) = 1$$

$$n(T_{1u}) = \tfrac1{48}(6\cdot3 + 6\cdot2\cdot1 - 3\cdot2\cdot1 + 3\cdot4\cdot1 + 6\cdot2\cdot1) = 1$$

$$n(T_{2g}) = \tfrac1{48}(6\cdot3 - 6\cdot2\cdot1 - 3\cdot2\cdot1 - 3\cdot4\cdot1 + 6\cdot2\cdot1) = 0$$

4. $$\Gamma_\sigma = A_{1g} + E_g + T_{1u}$$다. 차원의 합은 $$1 + 2 + 3 = 6$$으로 궤도의 수와 같다. $$T_{2g}$$는 들어 있지 않다.
5. 조합의 꼴은 같은 대칭의 금속 궤도를 리간드 자리에서 읽어 얻는다.

| 대칭 | 리간드 조합 | 금속 궤도 |
|---|---|---|
| $$a_{1g}$$ | $$(\sigma_1 + \sigma_2 + \sigma_3 + \sigma_4 + \sigma_5 + \sigma_6)/\sqrt6$$ | 4s |
| $$t_{1u}$$ | $$(\sigma_1 - \sigma_2)/\sqrt2$$, $$(\sigma_3 - \sigma_4)/\sqrt2$$, $$(\sigma_5 - \sigma_6)/\sqrt2$$ | 4p$$_x$$, 4p$$_y$$, 4p$$_z$$ |
| $$e_g$$ | $$(2\sigma_5 + 2\sigma_6 - \sigma_1 - \sigma_2 - \sigma_3 - \sigma_4)/\sqrt{12}$$ | 3d$$_{z^2}$$ |
| $$e_g$$ | $$(\sigma_1 + \sigma_2 - \sigma_3 - \sigma_4)/2$$ | 3d$$_{x^2 - y^2}$$ |

6. $$d_{z^2}$$는 $$z$$축에서 양, $$xy$$ 평면의 고리에서 음이고 크기가 2 대 1이다. 조합의 계수 $$2, 2, -1, -1, -1, -1$$이 그 값이다. $$d_{x^2 - y^2}$$는 $$x$$축에서 양, $$y$$축에서 음, $$z$$축에서 0이다.
7. $$d_{xy}$$의 마루는 축 사이에 있다. 축 위의 σ 궤도는 양의 마루와 음의 마루를 똑같이 만나므로 겹침이 0이다. $$d_{xz}$$, $$d_{yz}$$도 같다. 이것이 $$n(T_{2g}) = 0$$의 기하학적 내용이다.

<figure>
<div class="nv-player" data-nv="lf-salc" aria-label="Animation: an octahedron of six ligand sigma orbitals drawn as circles whose fill shows the sign and whose size shows the weight in each symmetry combination, with the matching metal orbital drawn at the centre; in turn the a one g combination with all six positive around the metal 4s orbital, a t one u combination with plus on top and minus below around 4p z, the e g combination with weight two on the z axis and minus one on the four in the plane around d z squared, the e g combination with plus on x and minus on y around d x squared minus y squared, and finally d xy whose lobes lie between the axes so that every sigma orbital overlaps a positive and a negative lobe equally"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 리간드 σ 궤도의 대칭 조합과 짝이 되는 금속 궤도. 원의 크기는 조합의 계수, 채움과 점선은 부호다. 금속 궤도는 방향과 부호만 보이는 약식 그림이다.</figcaption>
</figure>

### D. 분자 궤도 도표

1. 3.B를 대칭마다 적용한다. 리간드의 σ 궤도는 금속의 원자가 궤도보다 에너지가 낮다. 리간드의 주개 원자(N, O, 할로젠, C)가 금속보다 전기음성도가 크기 때문이다.
2. $$a_{1g}$$: 4s와 리간드 조합이 섞여 결합 궤도 $$a_{1g}$$와 반결합 궤도 $$a_{1g}^*$$가 된다.
3. $$t_{1u}$$: 4p 셋과 리간드 조합 셋이 섞여 $$t_{1u}$$와 $$t_{1u}^*$$가 된다.
4. $$e_g$$: $$d_{z^2}$$, $$d_{x^2 - y^2}$$와 리간드 조합 둘이 섞여 $$e_g$$와 $$e_g^*$$가 된다. 결합 궤도 $$e_g$$는 리간드 성분이 크고, 반결합 궤도 $$e_g^*$$는 금속 d 성분이 크다.
5. $$t_{2g}$$: $$d_{xy}$$, $$d_{xz}$$, $$d_{yz}$$는 짝이 없어 에너지가 그대로다. 비결합 궤도다.
6. 아래에서부터 $$a_{1g}$$, $$t_{1u}$$, $$e_g$$(결합, 여섯 개), $$t_{2g}$$(비결합, 셋), $$e_g^*$$(둘), $$a_{1g}^*$$, $$t_{1u}^*$$의 순서다. 결합 궤도 셋의 순서는 착물마다 다를 수 있다(3.G.3).
7. 전자를 채운다. 리간드가 가져온 12개가 결합 궤도 여섯 개를 채운다. 금속 이온의 d 전자 $$n$$개가 그 위의 $$t_{2g}$$와 $$e_g^*$$에 들어간다.
8. 결정장 이론이 "금속의 d 궤도"라 부른 것은 이 도표의 $$t_{2g}$$와 $$e_g^*$$다. $$\Delta_o$$는 비결합 궤도와 σ 반결합 궤도의 간격이다. 리간드의 음전하가 미는 것이 아니라 리간드와의 겹침이 $$e_g^*$$를 올린다.
9. 금속-리간드 결합의 에너지는 결합 궤도 여섯 개가 내려간 데서 나온다. $$e_g^*$$에 전자가 들어가면 그만큼 상쇄된다. 이온 반지름이 $$e_g$$의 전자 수를 따라 커지는 이유다(NOTE 36-10-01의 3.H).
10. 낮은 스핀 $$d^6$$이면 $$t_{2g}$$까지 차고 원자가 전자가 $$12 + 6 = 18$$개다. 결합 궤도와 비결합 궤도만 채운 배치다.

<figure>
<div class="nv-player" data-nv="lf-mo" aria-label="Animation: a molecular orbital diagram with the metal 3d, 4s and 4p levels on the left and the six ligand sigma orbitals on the right; molecular orbitals appear in the centre group by group, bonding a one g and antibonding a one g star from 4s, bonding t one u and antibonding t one u star from 4p, bonding e g and antibonding e g star from two d orbitals, and the three t two g orbitals left unchanged; twelve ligand electrons fill the six bonding orbitals, six metal electrons fill t two g, and the gap between t two g and e g star is marked as the octahedral splitting"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. σ 결합만 있는 정팔면체 착물의 분자 궤도 도표. 전자 수는 \(d^6\)인 [Co(NH₃)₆]³⁺의 것이다. 준위의 높이는 순서만 나타낸다.</figcaption>
</figure>

### E. π 결합

1. 리간드에 결합축과 수직인 p 궤도나 π 궤도가 있으면 금속과 π 겹침이 생긴다. 리간드마다 둘씩, 모두 12개다.
2. 이 12개가 만드는 표현의 지표는 $$E$$에서 12, $$3C_2$$에서 −4이고 나머지는 0이다. $$3C_2$$(축 둘레의 180° 회전)는 축 위의 두 리간드를 제자리에 두고 그 π 궤도 넷의 부호를 뒤집는다.

$$\Gamma_\pi = T_{1g} + T_{2g} + T_{1u} + T_{2u}$$

3. $$T_{2g}$$를 확인한다. $$n(T_{2g}) = \tfrac1{48}(12\cdot3 + 3\cdot(-4)\cdot(-1)) = 1$$.
4. 금속의 $$t_{2g}$$(σ에서 짝이 없던 세 궤도)가 리간드 π의 $$t_{2g}$$ 조합과 섞인다. $$t_{1u}$$ 조합은 4p와 섞이고, $$t_{1g}$$와 $$t_{2u}$$는 금속에 같은 대칭의 원자가 궤도가 없어 리간드에 남는다.
5. 섞임의 방향은 리간드 π 궤도의 에너지와 전자 수에 달려 있다(3.B).
   1. π 주개. 할로젠화 이온, OH⁻, O²⁻는 금속의 d보다 낮은 에너지에 찬 p 궤도를 갖는다. 금속의 $$t_{2g}$$는 반결합 쪽이 되어 올라간다. $$e_g^*$$는 그대로이므로 $$\Delta_o$$가 줄어든다.
   2. π 받개. CO, CN⁻는 금속의 d보다 높은 에너지에 빈 π* 궤도를 갖는다. 금속의 $$t_{2g}$$는 결합 쪽이 되어 내려간다. $$\Delta_o$$가 커진다.
6. π 받개의 경우 금속의 $$t_{2g}$$ 전자가 리간드의 π*로 일부 옮겨 간다. 역공여(back-donation)라 부른다. σ로는 리간드가 금속에 전자를 주고 π로는 금속이 리간드에 준다.
7. NH₃는 금속을 향한 전자쌍 하나만 갖고 π 궤도가 없다. σ만 있는 리간드의 기준이다. H₂O는 σ 전자쌍 말고도 전자쌍이 하나 더 있어 약한 π 주개다.
8. 분광화학 계열(NOTE 36-10-01의 3.G.6)을 이 분류로 나누면 다음과 같다(Nocera [[6]](#ref-6)).

$$\underbrace{\mathrm{I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < O^{2-} < OH^-}}_{\pi\ \text{주개}} < \underbrace{\mathrm{H_2O < NH_3}}_{\sigma} < \underbrace{\mathrm{CN^- < CO < NO^+}}_{\pi\ \text{받개}}$$

9. 점전하 모형의 세 가지 어긋남이 풀린다. 음이온이 약한 것은 π 주개이기 때문이고, NH₃가 H₂O보다 강한 것은 더 나은 σ 주개이면서 π 주개가 아니기 때문이며, 중성인 CO가 가장 강한 것은 π 받개이기 때문이다.

<figure>
<div class="nv-player" data-nv="lf-pi" aria-label="Animation: an energy diagram with the e g star and t two g levels after sigma bonding on the left, the levels with pi bonding in the centre and the ligand pi orbitals on the right; first no pi orbitals, the gap equals three e sigma; then a filled ligand pi level appears below t two g, t two g rises and the gap shrinks; then an empty ligand pi star level appears above t two g, t two g falls and the gap grows"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 리간드의 π 궤도에 따른 \(t_{2g}\)의 이동. σ만 있는 경우, π 주개, π 받개의 순서로 바뀐다. 준위의 높이와 이동 폭은 방향만 나타낸다.</figcaption>
</figure>

### F. 각겹침 모형

1. 3.B.5에 따라 리간드 하나가 금속 d 궤도 하나를 올리는 양을 겹침의 제곱에 비례한다고 둔다. 리간드가 궤도의 마루 정면에 있을 때의 값을 $$e_\sigma$$라 하고, 방향이 어긋나면 각도 인자 $$F_\sigma$$의 제곱을 곱한다. 여러 리간드의 기여는 더한다. 각겹침 모형(angular overlap model)이다(Schäffer & Jørgensen [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인)</span>.

$$E(d_i) = e_\sigma\sum_L F_\sigma(d_i, L)^2 + e_\pi\sum_L F_\pi(d_i, L)^2$$

2. $$F_\sigma$$는 d 궤도의 각도 함수를 리간드 방향에서 읽은 값이다. 정면에서 1이 되도록 맞춘다. 리간드의 방향을 $$(\theta, \phi)$$라 하면 다음과 같다.

$$F_\sigma(z^2) = \tfrac12(3\cos^2\theta - 1), \qquad F_\sigma(x^2 - y^2) = \tfrac{\sqrt3}{2}\sin^2\theta\cos2\phi$$

3. 정팔면체의 σ 합. $$z^2$$는 $$z$$축의 둘에서 $$1$$씩, 평면의 넷($$\theta = 90°$$)에서 $$\tfrac14$$씩 받는다. $$x^2 - y^2$$는 평면의 넷에서 $$\tfrac34$$씩 받고 $$z$$축의 둘에서는 0이다.

$$E(z^2) = (2\times1 + 4\times\tfrac14)e_\sigma = 3e_\sigma, \qquad E(x^2 - y^2) = 4\times\tfrac34e_\sigma = 3e_\sigma$$

4. $$t_{2g}$$의 세 궤도는 축 위의 리간드와 σ 겹침이 0이다. π 겹침은 궤도마다 그 평면에 있는 네 리간드와 하나씩 있다. $$E(t_{2g}) = 4e_\pi$$다. $$e_g$$의 두 궤도는 축 위의 리간드와 π 겹침이 없다.
5. 정팔면체의 갈라짐은 다음과 같다. π 주개는 $$e_\pi > 0$$, π 받개는 $$e_\pi < 0$$이다. 3.E.5의 방향이 부호 하나로 들어간다.

$$\Delta_o = 3e_\sigma - 4e_\pi$$

6. 검산. 리간드 하나가 다섯 d 궤도에 주는 $$F_\sigma^2$$의 합은 1, $$F_\pi^2$$의 합은 2다. 여섯 리간드이면 σ의 총합은 $$6e_\sigma$$이고 위의 값은 $$2\times3e_\sigma$$다. π의 총합은 $$12e_\pi$$이고 위의 값은 $$3\times4e_\pi$$다.
7. 정사면체. 네 리간드가 모두 $$\cos\theta = \pm1/\sqrt3$$에 있어 $$F_\sigma(z^2) = 0$$이다. σ의 총합 $$4e_\sigma$$는 $$t_2$$의 세 궤도가 $$\tfrac43e_\sigma$$씩 나눠 갖는다. π의 총합 $$8e_\pi$$는 $$e$$가 $$\tfrac83e_\pi$$씩, $$t_2$$가 $$\tfrac89e_\pi$$씩 갖는다.

$$\Delta_t = \left(\tfrac43e_\sigma + \tfrac89e_\pi\right) - \tfrac83e_\pi = \tfrac43e_\sigma - \tfrac{16}{9}e_\pi = \tfrac49\Delta_o$$

8. 점전하 모형의 $$\tfrac49$$(NOTE 36-10-01의 3.D)와 같은 비가 나온다. 비는 리간드 배치의 기하에서 나오고, 리간드가 전하로 작용하든 겹침으로 작용하든 같다.
9. 정사각 평면. σ만 넣으면 $$x^2 - y^2$$가 $$3e_\sigma$$, $$z^2$$가 $$e_\sigma$$, 나머지는 0이다. $$z^2$$가 $$xy$$, $$xz$$, $$yz$$보다 위에 놓인다. 점전하 모형에서 반지름 평균의 비에 따라 달라지던 순서(NOTE 36-10-01의 3.E)와 다른 답이고, 실제 순서는 π 겹침과 금속 4s의 섞임까지 넣어야 정해진다.
10. $$e_\sigma$$와 $$e_\pi$$는 측정된 스펙트럼에 맞춰 정하는 변수다. 모형은 변수를 계산해 주지 않고, 구조가 다른 착물 사이에서 변수를 옮겨 쓸 수 있게 한다.

<figure>
<div class="nv-player" data-nv="lf-aom" aria-label="Animation: on the left the angular plot of the d z squared orbital in the xz plane with a ligand moving on a circle from the z axis to the x axis; on the right a graph of the energy rise in units of e sigma against the angle theta from 0 to 90 degrees; the curve for d z squared starts at 1, falls to 0 at 54.7 degrees and rises to one quarter at 90 degrees; the curve for d x squared minus y squared rises from 0 to three quarters; at the end the octahedral sums 2 times 1 plus 4 times one quarter equals 3 and 4 times three quarters equals 3 are shown"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 리간드 하나가 \(xz\) 평면에서 \(z\)축으로부터 \(\theta\)만큼 기울었을 때 \(d_{z^2}\)와 \(d_{x^2-y^2}\)가 올라가는 양. 곡선은 \(F_\sigma^2\)이다. 점선은 \(d_{z^2}\)의 마디 방향 54.7°다.</figcaption>
</figure>

### G. 두 착물의 계산

1. 구조는 이상적인 정팔면체로 두었다. [Co(NH₃)₆]³⁺는 Co–N 1.96 Å, N–H 1.02 Å, Co–N–H 112°이고, Cr(CO)₆는 Cr–C 1.915 Å, C–O 1.140 Å이다 <span class="ref-unverified">(거리는 기억에 따른 값이다. 구조 최적화는 하지 않았다)</span>. 둘 다 낮은 스핀 $$d^6$$이고 닫힌 껍질이다.
2. RKS B3LYP/def2-SVP로 계산하고, 궤도마다 Mulliken 분석으로 금속 d 함수의 몫을 구했다. d 몫이 큰 궤도를 골라 대칭을 붙였다.

| 착물 | 궤도 | 에너지 (eV) | $$t_{2g}$$ 기준 (eV) | 금속 d | 리간드 |
|---|---|---|---|---|---|
| [Co(NH₃)₆]³⁺ | $$e_g^*$$ (빈 궤도) | −15.06 | +6.73 | 65 % | N 31 %, H 4 % |
| | $$t_{2g}$$ (HOMO) | −21.80 | 0 | 94 % | N 2 %, H 4 % |
| | $$e_g$$ (결합) | −24.32 | −2.52 | 34 % | N 59 %, H 7 % |
| Cr(CO)₆ | $$e_g^*$$ (빈 궤도) | +0.55 | +7.47 | 63 % | C + O 37 % |
| | $$t_{2g}^*$$ (빈 궤도) | −0.35 | +6.57 | 37 % | C 47 %, O 16 % |
| | $$t_{2g}$$ (HOMO) | −6.92 | 0 | 63 % | C 16 %, O 21 % |
| | $$e_g$$ (결합) | −12.28 | −5.36 | 29 % | C 57 %, O 15 % |

3. [Co(NH₃)₆]³⁺. 채워진 궤도의 맨 위 셋이 $$t_{2g}$$이고 94 %가 금속 d다. 비결합 궤도라는 3.D.5와 맞는다. 바로 위의 빈 궤도 둘이 $$e_g^*$$이고 금속 d 65 %에 질소 31 %가 섞여 있다. 그 짝인 결합 궤도 $$e_g$$는 금속 d 34 %, 질소 59 %다. 두 궤도의 금속 d 몫을 더하면 99 %다. 결합 궤도 $$a_{1g}$$와 $$t_{1u}$$는 $$e_g$$의 위아래에 있고(−25.74 eV, −23.06 eV) 금속의 s, p 몫이 21 %와 8 %다.
4. Cr(CO)₆. $$t_{2g}$$의 금속 d 몫이 63 %로 줄고 37 %가 CO에 있다. 같은 대칭의 빈 궤도 $$t_{2g}^*$$(−0.35 eV)는 금속 d 37 %, CO 63 %다. 금속의 $$t_{2g}$$와 CO의 π*가 섞여 결합 쪽과 반결합 쪽으로 나뉜 것이고, 3.E.5의 π 받개 그림과 같다.
5. Cr(CO)₆의 가장 낮은 빈 궤도는 $$e_g^*$$가 아니다. 금속 d 몫이 0인 CO π* 조합 여섯 개(−1.41 eV, −0.86 eV)가 먼저 나온다. 3.E.4에서 금속 d와 짝이 없다고 한 π 조합에 해당한다.
6. $$t_{2g}$$와 $$e_g^*$$의 궤도 에너지 차는 6.73 eV(54 300 cm⁻¹)와 7.47 eV(60 300 cm⁻¹)다. 측정된 $$\Delta_o$$는 22 900 cm⁻¹와 34 150 cm⁻¹다(LibreTexts [[7]](#ref-7)).

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
Kohn-Sham 궤도 에너지의 차를 $$\Delta_o$$로 읽으면 안 된다. 혼성 범함수의 빈 궤도 에너지에는 Hartree-Fock 교환의 몫이 들어 있어 간격이 들뜸 에너지보다 크게 나온다. 위의 두 값은 측정값의 2.4배와 1.8배다. 이 계산에서 쓸 수 있는 것은 궤도의 대칭, 순서, 성분이다. $$\Delta_o$$를 계산으로 얻으려면 들뜬 상태의 에너지를 직접 구해야 한다.
</div>

7. Cr(CO)₆의 $$e_g^*$$에서 Mulliken 분석은 산소의 몫을 −2 %로 준다. Mulliken 분석은 겹침 밀도를 두 원자에 반씩 나누는 약속이라 음수가 나올 수 있고 기저에 따라 값이 달라진다. 표의 백분율은 몇 %의 차이까지 믿을 수 있는 값이 아니다.

<figure>
<div class="nv-player" data-nv="lf-computed" aria-label="Animation: two panels of computed Kohn-Sham levels with a bar for each level showing the share of metal d functions; for the hexaamminecobalt three plus ion the bonding e g level at minus 2.52 electronvolts from t two g is 34 percent metal d, t two g is 94 percent and e g star at plus 6.73 is 65 percent; for chromium hexacarbonyl the bonding e g level at minus 5.36 is 29 percent, t two g is 63 percent, the empty t two g star at plus 6.57 is 37 percent and e g star at plus 7.47 is 63 percent"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. B3LYP/def2-SVP로 계산한 두 착물의 궤도 에너지(\(t_{2g}\) 기준)와 성분. 막대의 짙은 부분이 금속 d 함수의 Mulliken 몫이다. 준위 사이의 간격은 궤도 에너지의 차이고 \(\Delta_o\)가 아니다(3.G의 경고).</figcaption>
</figure>

### H. 겹침의 다른 증거

1. 전자가 둘 이상인 착물의 스펙트럼에서 d 전자 사이의 반발을 나타내는 Racah 변수 $$B$$는 자유 이온의 값보다 작다. d 전자가 리간드 쪽으로 퍼져 서로 멀어졌다는 뜻이다. 구름 팽창 효과(nephelauxetic effect)라 부른다 <span class="ref-unverified">(이 노트에서는 수치를 다루지 않는다)</span>.
2. 전자 스핀 공명에서 금속의 홀전자가 리간드 핵의 스핀과 만드는 갈라짐이 관측된다. 홀전자의 밀도가 리간드 원자에 있다는 직접 증거로, [IrCl₆]²⁻에서 처음 보고되었다(Owen & Stevens [[2]](#ref-2)) <span class="ref-unverified">(원문 미확인)</span>.
3. 3.G의 계산에서 "금속의 d 궤도"인 $$e_g^*$$의 3분의 1이 리간드에 있다. 점전하 모형의 전제와 맞지 않는 양이다.

## 4. 시험 및 검사

### A. 대칭 분해

1. $$\Gamma_\sigma$$의 지표를 다시 센다. $$C_4$$와 $$C_2 (= C_4^2)$$는 회전축 위의 두 리간드만 제자리에 둔다. $$\sigma_h$$는 거울면 안의 넷을, $$\sigma_d$$는 거울면 안의 둘을 제자리에 둔다. 나머지 조작은 모든 리간드를 옮긴다.
2. 3.C.3의 네 값은 1, 1, 1, 0이다. 표에 없는 여섯 기약 표현($$A_{2g}$$, $$T_{1g}$$, $$A_{1u}$$, $$A_{2u}$$, $$E_u$$, $$T_{2u}$$)은 차원의 합이 이미 6이므로 0이다.
3. $$\Gamma_\pi$$의 차원은 $$3 + 3 + 3 + 3 = 12$$로 π 궤도의 수와 같다.

### B. 각겹침 합

1. 리간드 하나에 대해 다섯 d 궤도의 $$F_\sigma^2$$를 더한다. $$xz$$ 평면에서 $$F_\sigma(xz) = \sqrt3\sin\theta\cos\theta$$이고 $$xy$$, $$yz$$는 0이다.

$$\tfrac14(3\cos^2\theta - 1)^2 + \tfrac34\sin^4\theta + 3\sin^2\theta\cos^2\theta = 1$$

2. $$\theta = 0°, 54.74°, 90°$$에서 세 항은 $$(1, 0, 0)$$, $$(0, \tfrac13, \tfrac23)$$, $$(\tfrac14, \tfrac34, 0)$$이고 합이 모두 1이다. 브라우저에서 `NotesViz.ligand.fSigmaZ2`, `fSigmaX2`로 같은 값을 확인했다.
3. 정팔면체의 σ 총합 $$6e_\sigma$$, π 총합 $$12e_\pi$$와 정사면체의 $$4e_\sigma$$, $$8e_\pi$$는 3.F.6과 3.F.7의 준위 합과 맞는다. $$2\times\tfrac83 + 3\times\tfrac89 = 8$$이다.
4. $$\Delta_t/\Delta_o = (\tfrac43e_\sigma - \tfrac{16}{9}e_\pi)/(3e_\sigma - 4e_\pi) = \tfrac49$$는 $$e_\sigma$$, $$e_\pi$$의 값과 무관하다.

### C. 계산의 점검

| 항목 | [Co(NH₃)₆]³⁺ | Cr(CO)₆ |
|---|---|---|
| 전체 에너지 ($$E_h$$) | −1720.797 688 | −1723.925 077 |
| $$t_{2g}$$ 세 궤도의 에너지 폭 | 0.004 eV | $$10^{-12}$$ eV |
| $$e_g^*$$ 두 궤도의 에너지 폭 | 0.0002 eV | $$10^{-12}$$ eV |
| 채워진 궤도 수 | 42 | 54 |

1. Cr(CO)₆는 구조가 정확히 $$O_h$$이므로 축퇴가 수치 정밀도까지 지켜진다. [Co(NH₃)₆]³⁺는 수소 때문에 대칭이 낮아져 $$t_{2g}$$가 0.004 eV 갈라진다. 표의 값은 평균이다.
2. 궤도의 분류는 금속 d 몫이 큰 순서로 골랐다. 채워진 궤도에서 가장 큰 셋이 $$t_{2g}$$, 빈 궤도에서 가장 큰 둘이 $$e_g^*$$, 채워진 궤도의 그다음 둘이 $$e_g$$다. 축퇴도 3, 2, 2가 대칭 이름과 맞는다.
3. 기저 def2-SVP는 작다. 기저를 키우면 Mulliken 몫이 몇 %씩 달라질 수 있다. 다른 범함수, 다른 분석법(자연 궤도 분석 등)과는 비교하지 않았다.
4. 기체 상태의 이온 하나를 계산했다. [Co(NH₃)₆]³⁺의 궤도 에너지가 모두 −15 eV 아래인 것은 전하 +3 때문이고, 용액이나 결정에서는 전체가 위로 옮겨 간다. 준위 사이의 간격과 성분에는 영향이 작다고 보았으나 확인하지는 않았다.

## 5. 종료

### A. 결과 정리

1. 리간드의 σ 궤도 여섯 개는 $$a_{1g} + e_g + t_{1u}$$로 묶이고 금속의 4s, 3d($$z^2$$, $$x^2 - y^2$$), 4p와 결합한다.
2. 금속의 $$t_{2g}$$는 σ에서 짝이 없어 비결합 궤도로 남고, $$e_g$$는 반결합 궤도 $$e_g^*$$로 올라간다. $$\Delta_o$$는 이 둘의 간격이다.
3. 리간드의 π 궤도는 $$t_{2g}$$와 섞인다. π 주개는 $$\Delta_o$$를 줄이고 π 받개는 키운다. 분광화학 계열의 순서가 이 분류를 따른다.
4. 각겹침 모형에서 $$\Delta_o = 3e_\sigma - 4e_\pi$$, $$\Delta_t = \tfrac49\Delta_o$$다.
5. 계산한 두 착물에서 $$t_{2g}$$의 금속 d 몫은 σ만 있는 NH₃에서 94 %, π 받개인 CO에서 63 %다. $$e_g^*$$는 두 경우 모두 3분의 1이 리간드에 있다.
6. 결정장 이론의 전자 채우기와 CFSE는 준위의 이름만 바꿔 그대로 쓴다.

### B. 후속 작업

1. $$e_g^*$$가 고르지 않게 찬 착물의 일그러짐(NOTE 36-10-03). $$e_g^*$$가 σ 반결합 궤도이므로 효과가 크다.
2. 항의 갈라짐과 Tanabe-Sugano 도표, Racah 변수와 구름 팽창 계열.
3. 들뜬 상태 계산(TD-DFT, 다중 배치 방법)으로 구한 $$\Delta_o$$와 측정값의 비교. 3.G의 경고에서 미룬 계산이다.
4. 18전자 규칙과 유기 금속 화합물의 결합.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Van Vleck | Van Vleck, J. H. (1935). Valence Strength and the Magnetism of Complex Salts. *J. Chem. Phys.* 3(12), 807–813. doi:10.1063/1.1749596. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-2">[2]</span> | Owen & Stevens | Owen, J. & Stevens, K. W. H. (1953). Paramagnetic Resonance and Covalent Bonding. *Nature* 171(4358), 836. doi:10.1038/171836a0. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.H.2의 내용은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Griffith & Orgel | Griffith, J. S. & Orgel, L. E. (1957). Ligand-field theory. *Q. Rev. Chem. Soc.* 11(4), 381. doi:10.1039/qr9571100381. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Schäffer & Jørgensen | Schäffer, C. E. & Jørgensen, C. K. (1965). The angular overlap model, an attempt to revive the ligand field approaches. *Mol. Phys.* 9(5), 401–412. doi:10.1080/00268976500100551. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 3.F의 각도 인자와 합은 이 노트에서 직접 계산했다)</span> |
| <span id="ref-5">[5]</span> | Figgis & Hitchman | Figgis, B. N. & Hitchman, M. A. (2000). *Ligand Field Theory and Its Applications*. Wiley-VCH. 서평(Angew. Chem. 113, 649)의 Crossref 기록으로 서명과 저자를 확인 <span class="ref-unverified">(본문과 출판 연도는 미확인)</span> |
| <span id="ref-6">[6]</span> | Nocera | Nocera, D. G. *5.03 Inorganic Chemistry*, Lecture 27 "Spectrochemical Series" (MIT 강의 자료, web.mit.edu/5.03/www/notes/spec_series.pdf). π 주개 < σ만 < π 받개의 순서와 $$\Delta_t = -\tfrac49\Delta_o$$를 2026-12-03에 읽었다 |
| <span id="ref-7">[7]</span> | LibreTexts | "Introduction to Crystal Field Theory", *Chemistry LibreTexts*. 표 1의 [Co(NH₃)₆]³⁺ 22 900 cm⁻¹, Cr(CO)₆ 34 150 cm⁻¹. 표는 출처를 Shriver, Atkins & Langford, *Inorganic Chemistry*, 2nd ed. (1994)로 적었다 <span class="ref-unverified">(1차 문헌 미확인)</span> |
| <span id="ref-8">[8]</span> | Jost 외 | Jost, A., Rees, B. & Yelon, W. B. (1975). Electronic structure of chromium hexacarbonyl at 78 K. I. Neutron diffraction study. *Acta Cryst.* B31(11), 2649–2658. doi:10.1107/S0567740875008394. 서지는 Crossref에서 확인 <span class="ref-unverified">(3.G.1의 Cr–C 1.915 Å, C–O 1.140 Å은 기억에 따른 값이고 원문과 대조하지 않았다)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 36-10-01 | [결정장 이론]({{ '/notes/crystal-field-theory/' | relative_url }}). 갈라짐의 꼴, 전자 채우기, 측정된 $$\Delta_o$$, 점전하 모형의 한계(3.I) |
| NOTE 36-10-03 | [Jahn-Teller 효과]({{ '/notes/jahn-teller-effect/' | relative_url }}). $$e_g^*$$가 고르지 않게 찼을 때의 일그러짐. $$e_g^*$$가 σ 반결합 궤도라는 이 노트의 결과를 쓴다 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 고윳값 문제와 상태의 중첩 |
| NOTE 31-15-01 | [상대론적 효과]({{ '/notes/relativistic-effects-in-chemistry/' | relative_url }}). 5d 궤도의 팽창. 겹침이 커져 $$\Delta_o$$가 커지는 방향이다 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cft.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-lft.js' | relative_url }}"></script>
