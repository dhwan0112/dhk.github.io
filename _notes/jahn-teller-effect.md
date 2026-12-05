---
note: "36-10-03"
subject: Chemistry
order: 52
date: 2026-12-03
title: "Jahn-Teller 효과"
tags: [Chemistry, Inorganic Chemistry, Jahn-Teller Effect, Vibronic Coupling, Copper, Coordination Compounds, Group Theory, PySCF, JavaScript, Simulation]
description: "선형이 아닌 분자가 궤도 축퇴된 전자 상태에 있으면, 대칭을 낮춰 축퇴를 푸는 변형에 대해 불안정하다. 정팔면체 착물에서는 e_g가 고르지 않게 찬 d⁹, 높은 스핀 d⁴, 낮은 스핀 d⁷에서 효과가 크다. 변형에 대한 에너지는 E = ½Kρ² ∓ Aρ의 두 면으로 갈라지고, 아래 면은 ρ₀ = A/K에서 E_JT = A²/2K만큼 낮은 골을 만든다. B3LYP로 계산한 [Cu(H₂O)₆]²⁺는 축 방향 2.22 Å, 평면 2.03 Å으로 늘어난 구조가 정팔면체보다 820 cm⁻¹ 낮다. CrF₂와 CuF₂의 결정에서는 짧은 결합 넷(1.92~2.01 Å)과 긴 결합 둘(2.30~2.43 Å)이 관측된다."
prerequisites: [crystal-field-theory, ligand-field-theory]
related: [schrodinger-equation, relativistic-effects-in-chemistry]
---

NOTE 36-10-03 · Jahn-Teller 효과
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. Jahn-Teller 정리의 내용과 성립 조건을 적는다.
2. 정팔면체 착물에서 어느 전자 배치가 축퇴되어 있는지 가린다.
3. 정팔면체를 한 축으로 늘이거나 줄일 때 d 준위가 갈라지는 방식과, 전자 에너지가 변형에 일차로 낮아지는 이유를 보인다.
4. 두 변형 좌표에 대한 에너지 면을 쓰고 안정화 에너지를 구한다.

$$E_\pm(\rho) = \tfrac12K\rho^2 \pm A\rho, \qquad \rho_0 = \frac{A}{K}, \qquad E_\text{JT} = \frac{A^2}{2K}$$

5. [Cu(H₂O)₆]²⁺의 에너지를 변형에 따라 계산하고, 결정 구조의 결합 길이와 견준다.

### B. 적용 범위

1. 정팔면체 착물의 $$E_g$$ 전자 상태와 $$e_g$$ 변형의 결합($$E\otimes e$$ 문제)을 중심으로 다룬다. $$T$$ 상태의 결합은 결과만 적는다.
2. 핵의 운동은 고전적으로 다룬다. 골을 따라 도는 운동의 양자화(동적 Jahn-Teller 효과의 진동-전자 준위)는 다루지 않는다.
3. 축퇴되지 않은 상태가 가까운 들뜬 상태와 섞여 생기는 변형(유사 Jahn-Teller 효과)은 다루지 않는다.
4. 결정 안에서 이웃한 자리의 변형이 정렬되는 협동 효과는 3.G에서 언급만 한다.
5. 스핀-궤도 결합은 넣지 않는다.
6. 3.F의 계산은 기체 상태의 이온 하나를 한 좌표로만 변형한 것이다. 용액이나 결정의 구조를 예측하는 계산이 아니다.

### C. 결과 요약

1. 정리는 축퇴된 전자 상태의 대칭 구조가 에너지의 극소가 아님을 말한다. 변형의 방향과 크기는 정리가 정하지 않는다(3.A).
2. 정팔면체에서 $$e_g$$가 고르지 않게 찬 배치는 $$d^9$$, 높은 스핀 $$d^4$$, 낮은 스핀 $$d^7$$이다. $$t_{2g}$$만 고르지 않게 찬 배치는 효과가 약하다(그림 1).
3. $$z$$축으로 늘이면 $$z^2$$가 내려가고 $$x^2 - y^2$$가 올라간다. $$d^9$$은 올라간 궤도에 전자가 하나, 내려간 궤도에 둘이므로 알짜 에너지가 내려간다. 줄여도 두 궤도의 역할만 바뀌고 에너지는 똑같이 내려간다(그림 2).
4. 전자 에너지는 변형에 비례해 내려가고 탄성 에너지는 변형의 제곱으로 올라간다. 둘의 합은 변형이 0이 아닌 곳에서 극소다.
5. 두 $$e_g$$ 변형 좌표의 평면에서 에너지 면은 반지름 $$\rho_0$$인 둥근 골이다. 고차항이 골에 세 개의 극소를 만들고, 각각 $$z$$, $$x$$, $$y$$축으로 늘어난 구조다(그림 3).
6. B3LYP/def2-SVP로 계산한 [Cu(H₂O)₆]²⁺는 평균 거리 2.092 Å에서, 축 방향 2.223 Å·평면 2.026 Å의 늘어난 구조가 818 cm⁻¹ 낮다. 축 방향 1.990 Å·평면 2.142 Å의 눌린 구조는 792 cm⁻¹ 낮다(그림 4).
7. 두 구조의 차 26 cm⁻¹는 계산의 오차보다 작다. 정팔면체 구조에서 축퇴되어야 할 두 상태의 에너지가 이 계산에서 104 cm⁻¹ 다르게 나오기 때문이다.
8. CrF₂(높은 스핀 $$d^4$$)의 Cr–F 거리는 1.98, 2.01 Å(둘씩)과 2.43 Å(둘), CuF₂($$d^9$$)의 Cu–F 거리는 1.92, 1.93 Å과 2.30 Å이다.

## 2. 준비 정보

### A. 필요한 개념

1. 정팔면체 착물의 d 준위. 아래의 $$t_{2g}$$($$xy$$, $$xz$$, $$yz$$)와 위의 $$e_g$$($$z^2$$, $$x^2 - y^2$$)로 갈라지고, 높은 스핀과 낮은 스핀의 채우기가 있다(NOTE 36-10-01의 3.C, 3.F).
2. $$e_g$$는 금속-리간드 σ 반결합 궤도이고 $$t_{2g}$$는 σ에 대해 비결합 궤도다(NOTE 36-10-02의 3.D). $$e_g$$의 전자는 그 궤도가 향한 방향의 결합을 약하게 한다.
3. 축퇴. 에너지가 같은 전자 상태가 둘 이상 있는 것이다. 궤도 축퇴는 공간 부분이 다른 상태 사이의 축퇴이고, 스핀 축퇴와 구분한다.
4. 기준 진동 좌표. 분자의 변형을 대칭에 따라 나눈 좌표다. ML₆ 정팔면체의 진동 15개는 $$a_{1g} + e_g + t_{2g} + 2t_{1u} + t_{2u}$$로 나뉜다. $$a_{1g}$$는 여섯 결합이 함께 늘고 주는 숨쉬기 진동이다.
5. 대칭곱. 표현 $$\Gamma$$의 대칭곱 $$[\Gamma\times\Gamma]$$의 지표는 $$\tfrac12[\chi(R)^2 + \chi(R^2)]$$이다.
6. 단위. 1 $$E_h$$ = 219 474.6 cm⁻¹, 1 kJ/mol = 83.59 cm⁻¹.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| PySCF 2.15.1 | [Cu(H₂O)₆]²⁺의 UKS 계산. 범함수 B3LYP, 기저 def2-SVP, 밀도 맞춤. 최대 겹침 방법(MOM, `scf.addons.mom_occ`)으로 전자 상태를 따라갔다 |
| Python 3, NumPy 2.5.3 | 구조 생성, 스핀 밀도 분석, 극소의 포물선 맞춤. 점전하 모형(NOTE 36-10-01의 `point_charge.py`) |
| 브라우저 JavaScript | 준위 도표와 에너지 면을 그리고, 계산 결과 JSON을 읽어 그림 4를 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`cu_aqua_scan.py`]({{ '/files/blog/jahn-teller-effect/cu_aqua_scan.py' | relative_url }}) | [Cu(H₂O)₆]²⁺의 구조 생성, 숨쉬기 좌표 스캔, 정방 변형 스캔 |
| [`cu_aqua_scan.json`]({{ '/files/blog/jahn-teller-effect/cu_aqua_scan.json' | relative_url }}) | 위 스크립트의 출력. 점마다 에너지, 수렴 여부, $$\langle S^2\rangle$$, Cu d 궤도의 스핀 밀도 |
| [`notesviz-jt.js`]({{ '/assets/js/notesviz-jt.js' | relative_url }}) | `jt-tetragonal`, `jt-configs`, `jt-hat`, `jt-scan` 장면 |
| [`notesviz-cft.js`]({{ '/assets/js/notesviz-cft.js' | relative_url }}) | 위 장면이 쓰는 점전하 모형과 공통 그리기 함수 |

## 3. 절차

### A. 정리

1. Jahn과 Teller의 1937년 정리는 다음과 같다. 선형이 아닌 분자의 핵 배치가 궤도 축퇴된 전자 상태를 주면, 그 배치는 안정한 평형이 아니다(Jahn & Teller [[1]](#ref-1)) <span class="ref-unverified">(원문 미확인)</span>.
2. 근거는 에너지를 변형 좌표 $$Q$$로 전개한 식에 있다. 대칭 구조에서 축퇴된 상태 $$\psi_i$$들로 만든 행렬의 일차항은 다음과 같다.

$$W_{ij}(Q) = \sum_k Q_k\left\langle\psi_i\left\vert \frac{\partial H}{\partial Q_k}\right\vert \psi_j\right\rangle$$

3. 축퇴되지 않은 상태에서는 전대칭이 아닌 좌표에 대한 일차항이 대칭 때문에 0이다. 그래서 대칭 구조가 극값이 된다.
4. 축퇴된 상태에서는 0이 아닐 수 있다. 전자 상태의 표현을 $$\Gamma$$라 하면, 좌표 $$Q_k$$의 표현이 대칭곱 $$[\Gamma\times\Gamma]$$에 들어 있을 때 행렬 원소가 남는다.
5. 일차항이 남으면 행렬 $$W$$의 고윳값은 $$Q$$에 비례하고 부호가 다른 것들이 있다. 어느 방향으로 변형하든 내려가는 상태가 하나는 있다. 대칭 구조는 극소가 아니라 뾰족한 교차점이다.
6. Jahn과 Teller는 모든 점군에서 축퇴된 표현마다 이런 좌표가 분자의 진동 가운데 있는지 하나씩 확인했다. 선형 분자만 예외였다 <span class="ref-unverified">(원문 미확인)</span>.
7. 전자 수가 홀수일 때의 스핀 축퇴(Kramers 축퇴)는 변형으로 풀리지 않는다. 이 경우는 불안정의 원인이 되지 않는다(Jahn [[2]](#ref-2)) <span class="ref-unverified">(원문 미확인)</span>.
8. 정리는 변형이 있다는 것만 말한다. 어느 좌표로, 얼마나, 어느 방향으로 변형하는지는 3.D의 상수 $$A$$, $$K$$와 고차항이 정한다.
9. 정팔면체에 적용한다. $$E_g$$ 상태의 대칭곱과 $$T_{2g}$$ 상태의 대칭곱은 다음과 같다(4.A).

$$[E_g\times E_g] = A_{1g} + E_g, \qquad [T_{2g}\times T_{2g}] = A_{1g} + E_g + T_{2g}$$

10. $$A_{1g}$$는 대칭을 낮추지 않는 숨쉬기 변형이다. 축퇴를 푸는 것은 $$E_g$$ 상태에서 $$e_g$$ 진동, $$T$$ 상태에서 $$e_g$$와 $$t_{2g}$$ 진동이다. ML₆에는 두 진동이 모두 있다(2.A.4).

### B. 축퇴된 전자 배치

1. 정팔면체에서 d 전자를 채운 배치가 궤도 축퇴인지는 $$t_{2g}$$와 $$e_g$$가 고르게 찼는지로 가린다. 한 무리의 궤도가 모두 비었거나, 하나씩 찼거나, 둘씩 찼으면 고른 배치다.
2. $$e_g$$가 고르지 않은 배치는 전자가 하나이거나 셋인 경우다.

| 배치 | 전자 배열 | 전자 상태 | 예 |
|---|---|---|---|
| 높은 스핀 $$d^4$$ | $$t_{2g}^3e_g^1$$ | $$^5E_g$$ | Cr²⁺, Mn³⁺ |
| 낮은 스핀 $$d^7$$ | $$t_{2g}^6e_g^1$$ | $$^2E_g$$ | Co²⁺, Ni³⁺ |
| $$d^9$$ | $$t_{2g}^6e_g^3$$ | $$^2E_g$$ | Cu²⁺ |

3. $$t_{2g}$$만 고르지 않은 배치는 $$d^1$$, $$d^2$$, 낮은 스핀 $$d^4$$와 $$d^5$$, 높은 스핀 $$d^6$$와 $$d^7$$이다.
4. 고른 배치는 $$d^3$$, 높은 스핀 $$d^5$$, 낮은 스핀 $$d^6$$, $$d^8$$, $$d^{10}$$이다. 일차 효과가 없다.
5. 세기가 다른 이유는 궤도의 성격에 있다. $$e_g$$는 리간드를 정면으로 향한 σ 반결합 궤도이므로 결합 길이가 변하면 에너지가 크게 변한다. $$t_{2g}$$는 리간드 사이를 향하고 π 겹침만 있어 변화가 작다(NOTE 36-10-02의 3.D).
6. 그래서 구조에서 뚜렷이 보이는 변형은 위 표의 세 배치에 몰려 있다. $$t_{2g}$$의 경우는 변형이 작아 다른 요인(결정 쌓임, 스핀-궤도 결합)에 가려지는 일이 많다.

<figure>
<div class="nv-player" data-nv="jt-configs" aria-label="Animation: a grid of octahedral d electron configurations from d1 to d9, high spin in the upper row and low spin for d4 to d7 in the lower row, each cell showing the two e g orbitals above the three t two g orbitals with their electrons; a cursor visits each cell and marks it red when e g is unevenly filled (high-spin d4, low-spin d7, d9), amber when only t two g is unevenly filled (d1, d2, low-spin d4 and d5, high-spin d6 and d7) and leaves it plain when both sets are evenly filled (d3, high-spin d5, low-spin d6, d8)"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 정팔면체에서 \(d^1\)~\(d^9\) 배치의 축퇴. 칸마다 위가 \(e_g\), 아래가 \(t_{2g}\)다.</figcaption>
</figure>

### C. 정방 변형과 준위

1. 정팔면체의 $$z$$축 두 결합을 $$2d$$만큼 늘이고 $$x$$, $$y$$축 네 결합을 $$d$$만큼 줄인다. 여섯 결합의 평균은 그대로다. $$d > 0$$이 늘어난 팔면체, $$d < 0$$이 눌린 팔면체다. 대칭은 $$O_h$$에서 $$D_{4h}$$로 낮아진다.
2. $$d > 0$$이면 $$z$$축의 리간드가 멀어진다. $$z^2$$는 내려가고, 가까워진 평면의 리간드를 향한 $$x^2 - y^2$$는 올라간다. $$t_{2g}$$에서는 $$z$$ 성분이 있는 $$xz$$, $$yz$$가 내려가고 $$xy$$가 올라간다.

| $$O_h$$ | $$D_{4h}$$ | 늘어난 팔면체 ($$d > 0$$) |
|---|---|---|
| $$e_g$$ | $$b_{1g}$$ ($$x^2 - y^2$$) | $$+\tfrac12\delta_1$$ |
| | $$a_{1g}$$ ($$z^2$$) | $$-\tfrac12\delta_1$$ |
| $$t_{2g}$$ | $$b_{2g}$$ ($$xy$$) | $$+\tfrac23\delta_2$$ |
| | $$e_g$$ ($$xz$$, $$yz$$) | $$-\tfrac13\delta_2$$ |

3. 변형이 작으면 갈라짐 $$\delta_1$$, $$\delta_2$$는 $$d$$에 비례하고, 각 무리의 평균은 일차까지 그대로다. $$\delta_1 > \delta_2$$다(3.B.5).
4. $$d^9$$의 전자 에너지를 센다. $$t_{2g}$$의 여섯 전자는 $$2\times\tfrac23\delta_2 - 4\times\tfrac13\delta_2 = 0$$이다. $$e_g$$의 세 전자는 내려간 $$z^2$$에 둘, 올라간 $$x^2 - y^2$$에 하나가 들어간다.

$$\Delta E = 2\times\left(-\tfrac12\delta_1\right) + 1\times\left(+\tfrac12\delta_1\right) = -\tfrac12\delta_1$$

5. $$d < 0$$이면 두 궤도의 역할이 바뀐다. 내려간 $$x^2 - y^2$$에 둘, 올라간 $$z^2$$에 하나가 들어가고 에너지는 다시 $$-\tfrac12\vert \delta_1\vert $$이다. 어느 쪽으로 변형해도 $$\vert d\vert $$에 비례해 내려간다.
6. 높은 스핀 $$d^4$$와 낮은 스핀 $$d^7$$은 $$e_g$$의 전자 하나가 내려간 궤도에 들어가므로 역시 $$-\tfrac12\delta_1$$이다.
7. $$d^8$$은 $$e_g$$의 두 전자가 두 궤도에 하나씩 있어 $$-\tfrac12\delta_1 + \tfrac12\delta_1 = 0$$이다. 고른 배치에는 일차 이득이 없다.
8. 결합을 변형하는 데는 탄성 에너지가 든다. 평형 구조 근처에서 $$d^2$$에 비례한다. 일차로 내려가는 항과 이차로 올라가는 항의 합은 $$d \neq 0$$에서 극소다.
9. 점전하 모형으로 크기를 본다. Cu²⁺ 자유 이온의 반지름 평균($$\langle r^2\rangle = 2.280\,a_0^2$$, $$\langle r^4\rangle = 17.32\,a_0^4$$)과 전하 $$-e$$ 여섯 개, 평균 거리 2.09 Å을 넣었다(NOTE 36-10-01의 3.B, 4.C.2).

| $$d$$ (Å) | 축 방향, 평면 (Å) | $$z^2$$ | $$x^2 - y^2$$ | $$xy$$ | $$xz$$, $$yz$$ | $$\delta_1$$ |
|---|---|---|---|---|---|---|
| −0.12 | 1.85, 2.21 | 8208 | 634 | −4353 | −2244 | −7574 |
| −0.06 | 1.97, 2.15 | 5788 | 2334 | −3388 | −2367 | −3454 |
| 0 | 2.09, 2.09 | 3955 | 3955 | −2637 | −2637 | 0 |
| +0.06 | 2.21, 2.03 | 2531 | 5564 | −2062 | −3017 | 3033 |
| +0.12 | 2.33, 1.97 | 1398 | 7221 | −1639 | −3490 | 5822 |

10. 단위는 cm⁻¹이고 다섯 준위의 평균이 기준이다. $$\delta_1$$은 $$d$$에 거의 비례하고 $$d = 0$$ 근처의 기울기는 $$5.4\times10^4$$ cm⁻¹/Å이다. 3.F의 계산에서 두 상태의 간격이 변하는 기울기 $$5.5\times10^4$$ cm⁻¹/Å과 비슷하다. 점전하 모형이 $$\Delta_o$$의 크기를 맞추지 못하는 모형임을 생각하면(NOTE 36-10-01의 3.I) 이 일치에 큰 뜻을 둘 수는 없다.

<figure>
<div class="nv-player" data-nv="jt-tetragonal" aria-label="Animation: on the left an octahedron of six ligands around a metal ion stretches along the vertical z axis while the four in-plane bonds shorten, returns to regular, is compressed along z while the in-plane bonds lengthen, and returns; on the right the five d levels follow: on elongation z squared falls and x squared minus y squared rises, xz and yz fall and xy rises, on compression the shifts reverse; nine electrons fill the levels with the single electron always in the higher of the two upper levels; a readout gives the axial and equatorial distances and the energy gained"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 정방 변형에 따른 d 준위와 \(d^9\)의 전자 배치. 준위는 3.C.9의 점전하 모형으로 계산한 값이고, 평균 거리 2.09 Å에서 \(d\)를 \(\pm0.12\) Å까지 움직였다. 왼쪽 그림의 결합 길이 변화는 실제 비율이다.</figcaption>
</figure>

### D. 에너지 면

1. $$e_g$$ 변형에는 좌표가 둘 있다. 여섯 결합 길이의 변화를 $$\Delta z_{1,2}$$, $$\Delta x_{1,2}$$, $$\Delta y_{1,2}$$라 하면 다음과 같다.

$$Q_\theta = \tfrac{1}{\sqrt{12}}\left(2\Delta z_1 + 2\Delta z_2 - \Delta x_1 - \Delta x_2 - \Delta y_1 - \Delta y_2\right), \qquad Q_\varepsilon = \tfrac12\left(\Delta x_1 + \Delta x_2 - \Delta y_1 - \Delta y_2\right)$$

2. $$Q_\theta$$가 3.C의 정방 변형이다. 축 방향 $$+2d$$, 평면 $$-d$$를 넣으면 $$Q_\theta = \sqrt{12}\,d$$, $$Q_\varepsilon = 0$$이다. $$Q_\varepsilon$$는 $$x$$축을 늘이고 $$y$$축을 줄이는 변형이다.
3. 두 좌표를 극좌표로 쓴다. $$Q_\theta = \rho\cos\varphi$$, $$Q_\varepsilon = \rho\sin\varphi$$.
4. 전자 상태 둘($$e_g$$의 홀전자 또는 구멍이 $$z^2$$에 있는 상태와 $$x^2 - y^2$$에 있는 상태)을 기저로 한 에너지 행렬은 탄성 항과 일차 결합 항의 합이다. $$K$$는 힘 상수, $$A$$는 결합 상수다.

$$H = \tfrac12K\rho^2\begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix} + A\begin{pmatrix}-Q_\theta & Q_\varepsilon\\ Q_\varepsilon & Q_\theta\end{pmatrix}$$

5. 둘째 행렬의 고윳값은 $$\pm\sqrt{Q_\theta^2 + Q_\varepsilon^2} = \pm\rho$$다. 에너지 면은 둘이고 $$\varphi$$와 무관하다.

$$E_\pm(\rho) = \tfrac12K\rho^2 \pm A\rho$$

6. 아래 면을 $$\rho$$로 미분해 0으로 둔다. $$K\rho - A = 0$$에서 극소의 위치와 깊이가 나온다.

$$\rho_0 = \frac{A}{K}, \qquad E_\text{JT} = -E_-(\rho_0) = \frac{A^2}{2K}$$

7. 아래 면은 $$\rho = 0$$에서 뾰족하게 솟고 반지름 $$\rho_0$$의 원을 따라 깊이 $$E_\text{JT}$$의 골이 도는 꼴이다. 두 면은 $$\rho = 0$$ 한 점에서 만난다. 극소에서 두 면의 간격은 $$2A\rho_0 = 4E_\text{JT}$$다.
8. 골을 따라 $$\varphi$$가 변하면 변형의 축이 바뀐다. 세 축의 결합 길이 변화는 다음에 비례한다.

$$\Delta z \propto \cos\varphi, \qquad \Delta x \propto \cos(\varphi - 120°), \qquad \Delta y \propto \cos(\varphi + 120°)$$

9. $$\varphi = 0°, 120°, 240°$$는 $$z$$, $$x$$, $$y$$축으로 늘어난 팔면체이고, $$\varphi = 180°, 300°, 60°$$는 같은 축으로 눌린 팔면체다. 그 사이는 세 축의 길이가 모두 다른 구조다.
10. 일차 결합까지만 넣으면 골의 바닥은 평평하다. 탄성 에너지의 비조화 항과 이차 결합 항을 넣으면 바닥에 $$\cos3\varphi$$ 꼴의 굴곡이 생긴다(Öpik & Pryce [[4]](#ref-4)) <span class="ref-unverified">(원문 미확인)</span>.

$$E(\varphi) = -E_\text{JT} - \beta\cos3\varphi$$

11. $$\beta > 0$$이면 늘어난 세 구조가 극소이고 눌린 세 구조가 그 사이의 안장점이다. 극소 사이의 장벽은 $$2\beta$$다.
12. 장벽이 열에너지와 영점 진동 에너지보다 크면 분자는 한 극소에 머물고, 한 축이 긴 구조가 관측된다(정적 효과). 장벽이 작으면 세 극소 사이를 옮겨 다니고, 느린 측정에는 평균인 정팔면체로 보인다(동적 효과).

<figure>
<div class="nv-player" data-nv="jt-hat" aria-label="Animation: on the left a graph of energy against the distortion coordinate Q theta; a single parabola splits into two sheets as the coupling grows, the upper sheet with a cusp at zero and the lower sheet with two minima at plus and minus rho zero at depth E JT, labelled compressed and elongated; on the right the trough seen from above as a circle in the plane of Q theta and Q epsilon, thick blue where the warping lowers the energy and red where it raises it, with three minima marked long z at 0 degrees, long x at 120 degrees and long y at 240 degrees; a point travels round the circle while three bars show the change of the z, x and y bond lengths"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(E\otimes e\) 문제의 에너지 면. 왼쪽은 \(Q_\varepsilon = 0\)인 단면이고 결합 상수 \(A\)를 0에서 키웠다. 오른쪽은 아래 면의 골을 위에서 본 것이다. 원의 굵기는 \(\cos3\varphi\)의 크기이고 파란 쪽이 낮다. 막대는 세 축의 결합 길이 변화다.</figcaption>
</figure>

### E. 변형의 방향

1. 3.D.5의 식은 늘어난 구조와 눌린 구조를 구분하지 않는다. 구분은 $$\beta$$의 부호에서 나온다.
2. 여섯 배위 Cu²⁺ 화합물에서는 긴 결합 둘과 짧은 결합 넷의 늘어난 팔면체가 압도적으로 많다고 알려져 있다(Halcrow [[8]](#ref-8)) <span class="ref-unverified">(원문 미확인)</span>.
3. 늘어난 구조에서 $$d^9$$의 홀전자는 $$x^2 - y^2$$에 있고, 눌린 구조에서는 $$z^2$$에 있다. 홀전자의 궤도는 전자 스핀 공명의 $$g$$ 값으로 구분된다. 이 노트에서는 다루지 않는다.
4. 늘어난 쪽이 유리한 이유로는 결합을 줄이는 쪽의 탄성 에너지가 늘이는 쪽보다 가파르다는 비조화성과, $$z^2$$ 궤도가 금속의 4s와 섞여 더 내려간다는 점이 꼽힌다 <span class="ref-unverified">(출처 미확인. 3.F의 계산으로는 확인하지 못했다)</span>.
5. 3.F의 계산에서 두 방향의 포물선은 곡률이 다르다. 눌린 쪽이 늘어난 쪽의 1.7배다(4.C.3). 비조화성이 있다는 점은 계산에서 보인다.

### F. [Cu(H₂O)₆]²⁺의 계산

1. 물 분자 여섯 개를 $$\pm x$$, $$\pm y$$, $$\pm z$$축에 놓는다. 물 분자의 평면은 $$T_h$$ 대칭이 되도록 돌려 놓았다($$x$$축의 물은 $$xy$$ 평면, $$y$$축의 물은 $$yz$$ 평면, $$z$$축의 물은 $$zx$$ 평면). 물은 O–H 0.97 Å, H–O–H 106°로 고정했다.
2. UKS B3LYP/def2-SVP로 에너지를 구했다. 전하 +2, 홀전자 하나다.
3. 먼저 여섯 Cu–O 거리를 같게 두고 1.98 Å에서 2.18 Å까지 다섯 점을 계산했다. 삼차식으로 맞춘 극소는 $$R_0 = 2.092$$ Å이다.
4. 다음으로 축 방향을 $$R_0 + 2d$$, 평면을 $$R_0 - d$$로 두고 $$d$$를 −0.14 Å에서 +0.20 Å까지 0.02 Å 간격으로 움직였다.
5. 전자 상태를 둘 다 얻기 위해 계산을 두 번 했다. 한 번은 $$d = +0.20$$ Å에서 시작해 내려오고, 한 번은 $$d = -0.14$$ Å에서 시작해 올라갔다. 점마다 앞 점의 궤도와 겹침이 가장 큰 궤도를 채우는 최대 겹침 방법을 썼다. 첫째 계산은 홀전자가 $$x^2 - y^2$$에 있는 상태를, 둘째는 $$z^2$$에 있는 상태를 끝까지 유지했다(4.C.1).
6. 결과는 다음과 같다. 에너지의 기준은 $$d = 0$$에서 두 계산의 평균이다.

| $$d$$ (Å) | 홀전자 $$x^2 - y^2$$ (cm⁻¹) | 홀전자 $$z^2$$ (cm⁻¹) |
|---|---|---|
| −0.10 | 5719 | 73 |
| −0.06 | 2654 | −763 |
| −0.04 | 1557 | −754 |
| −0.02 | 699 | −508 |
| 0 | 52 | −52 |
| +0.02 | −408 | 596 |
| +0.04 | −691 | 1420 |
| +0.06 | −812 | 2413 |
| +0.08 | −778 | 3573 |
| +0.10 | −588 | 4902 |

7. 두 상태의 에너지는 $$d = 0$$ 근처에서 엇갈린다. 아래 면은 양쪽에 극소가 있다. 극소 근처 세 점을 포물선으로 맞춘 값은 다음과 같다.

| | $$d$$ (Å) | 축 방향 (Å) | 평면 (Å) | $$\rho = \sqrt{12}\,d$$ (Å) | 에너지 (cm⁻¹) |
|---|---|---|---|---|---|
| 늘어난 구조 | +0.066 | 2.223 | 2.026 | 0.227 | −818 |
| 눌린 구조 | −0.051 | 1.990 | 2.142 | −0.176 | −792 |

8. 정팔면체보다 800 cm⁻¹(9.6 kJ/mol)쯤 낮다. 긴 결합과 짧은 결합의 차는 늘어난 구조에서 0.20 Å이다.
9. 3.D의 상수를 계산에서 뽑는다. 두 상태의 간격은 $$2A\rho = 2\sqrt{12}\,A\,d$$다. $$\vert d\vert  \le 0.06$$ Å에서 간격의 기울기는 $$5.53\times10^4$$ cm⁻¹/Å이므로 $$A = 7990$$ cm⁻¹/Å이다. 두 극소의 포물선 곡률을 평균하면 $$K = 4.45\times10^4$$ cm⁻¹/Å²이다.
10. 이 값을 3.D.6에 넣으면 $$\rho_0 = 0.180$$ Å, $$E_\text{JT} = 717$$ cm⁻¹이다. 계산에서 직접 읽은 0.18~0.23 Å, 790~820 cm⁻¹와 같은 크기다. 일차 모형의 에너지는 직접 읽은 값보다 10~12 % 작고, 변형의 크기는 두 극소의 평균 0.20 Å보다 11 % 작다.
11. 늘어난 구조가 눌린 구조보다 26 cm⁻¹ 낮다. $$\beta > 0$$의 방향이지만 이 차는 믿을 수 없다. $$d = 0$$에서 두 상태는 대칭 때문에 에너지가 같아야 하는데 계산에서는 104 cm⁻¹ 다르게 나왔다(4.C.2).

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
이 계산의 변형 방향(늘어난 쪽이 26 cm⁻¹ 낮음)을 결론으로 쓰면 안 된다. 차이가 계산 자체의 불일치 104 cm⁻¹보다 작고, 평균 거리를 고정한 한 좌표의 스캔이며, 용매와 짝이온이 없다. 안정화 에너지의 크기(800 cm⁻¹ 안팎)와 변형의 크기(0.2 Å 안팎)만 읽는다.
</div>

12. 용액 속 Cu²⁺ 수화 이온은 배위수부터 논쟁이 있다. 다섯 배위를 주장한 중성자 회절과 분자동역학 연구가 있다(Pasquarello 외 [[10]](#ref-10)) <span class="ref-unverified">(제목만 확인)</span>. 여섯 배위의 늘어난 팔면체는 결정 속의 [Cu(H₂O)₆]²⁺에 대한 그림이다.

<figure>
<div class="nv-player" data-nv="jt-scan" data-src="{{ '/files/blog/jahn-teller-effect/cu_aqua_scan.json' | relative_url }}" aria-label="Animation: a graph of the computed energy of the hexaaquacopper two plus ion in wavenumbers against the tetragonal distortion d from minus 0.14 to plus 0.20 angstrom; one curve, for the state with the single electron in x squared minus y squared, has its minimum of minus 818 at d equals plus 0.066 and rises steeply on the compressed side; the other curve, for the state with the single electron in z squared, has its minimum of minus 792 at d equals minus 0.051 and rises steeply on the elongated side; the curves cross near d equals zero; a marker moves along the lower of the two and the readout gives the axial and equatorial copper oxygen distances"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. B3LYP/def2-SVP로 계산한 [Cu(H₂O)₆]²⁺의 에너지. 가로축은 정방 변형 \(d\)이고 \(R_0 = 2.092\) Å이다. 파란 선은 홀전자가 \(x^2 - y^2\)에 있는 상태, 붉은 선은 \(z^2\)에 있는 상태다. 에너지의 기준은 \(d = 0\)에서 두 상태의 평균이다.</figcaption>
</figure>

### G. 결정 구조의 증거

1. 금속 이플루오린화물 가운데 CrF₂와 CuF₂는 금속 둘레의 플루오린 여섯 개가 정팔면체에서 크게 벗어나 있다. 중성자 분말 회절로 잰 거리는 다음과 같다(Chatterji & Hansen [[9]](#ref-9)).

| 화합물 | 배치 | 짧은 결합 (Å) | 긴 결합 (Å) | 긴 것/짧은 것 |
|---|---|---|---|---|
| CrF₂ | 높은 스핀 $$d^4$$ | 1.98 (둘), 2.01 (둘) | 2.43 (둘) | 1.22 |
| CuF₂ | $$d^9$$ | 1.92 (둘), 1.93 (둘) | 2.30 (둘) | 1.19 |

2. 두 화합물 모두 넷이 짧고 둘이 긴 늘어난 팔면체다. Cr²⁺와 Cu²⁺는 3.B.2의 표에 있는 배치다.
3. 긴 결합과 짧은 결합의 차는 0.4 Å 안팎이다. 3.F의 계산값 0.20 Å의 두 배다. 리간드도 다르고, 결정에서는 이웃한 팔면체가 꼭짓점을 나눠 가지므로 직접 견줄 값은 아니다.
4. 결정에서는 한 자리의 변형이 이웃 자리의 변형과 맞물린다. 긴 축의 방향이 결정 전체에 걸쳐 정렬되는 것을 협동 Jahn-Teller 효과라 부른다. 변형이 정렬되면 결정계가 낮아진다.
5. Shannon의 이온 반지름에서 Cu²⁺(73 pm)가 Ni²⁺(69 pm)보다 크게 나오는 것도 긴 결합이 평균을 올린 결과다(NOTE 36-10-01의 3.H.8).
6. 들뜬 상태에도 같은 효과가 있다. [Ti(H₂O)₆]³⁺($$d^1$$)의 전자가 $$e_g$$로 올라간 들뜬 상태는 $$e_g^1$$로 축퇴되어 있다. 이 착물의 흡수 띠가 대칭이 아니고 어깨를 갖는 것이 그 갈라짐으로 설명된다 <span class="ref-unverified">(출처 미확인)</span>.

## 4. 시험 및 검사

### A. 대칭곱

1. 회전만의 점군 $$O$$에서 확인한다. $$g$$, $$u$$는 반전에 대한 부호이고 대칭곱은 항상 $$g$$다. 조작의 제곱은 $$C_3^2 = C_3$$, $$C_2^2 = E$$, $$C_4^2 = C_2$$, $$C_2'^2 = E$$다.

| $$O$$ | $$E$$ | $$8C_3$$ | $$3C_2$$ | $$6C_4$$ | $$6C_2'$$ |
|---|---|---|---|---|---|
| $$A_1$$ | 1 | 1 | 1 | 1 | 1 |
| $$E$$ | 2 | −1 | 2 | 0 | 0 |
| $$T_2$$ | 3 | 0 | −1 | −1 | 1 |
| $$[E\times E]$$ | 3 | 0 | 3 | 1 | 1 |
| $$[T_2\times T_2]$$ | 6 | 0 | 2 | 0 | 2 |

2. $$[E\times E]$$의 지표는 $$\tfrac12(4+2)$$, $$\tfrac12(1-1)$$, $$\tfrac12(4+2)$$, $$\tfrac12(0+2)$$, $$\tfrac12(0+2)$$다. $$A_1 + E$$의 지표 $$(3, 0, 3, 1, 1)$$과 같다.
3. $$[T_2\times T_2]$$의 지표는 $$\tfrac12(9+3)$$, $$\tfrac12(0+0)$$, $$\tfrac12(1+3)$$, $$\tfrac12(1-1)$$, $$\tfrac12(1+3)$$이다. $$A_1 + E + T_2$$의 지표 $$(6, 0, 2, 0, 2)$$와 같다.
4. ML₆의 원자 7개는 자유도가 21이고 병진 3, 회전 3을 빼면 진동이 15개다. 2.A.4의 차원 합은 $$1 + 2 + 3 + 2\times3 + 3 = 15$$다.

### B. 모형의 검산

1. 3.D.4의 둘째 행렬의 특성 방정식은 $$\lambda^2 - (Q_\theta^2 + Q_\varepsilon^2) = 0$$이다. 대각합이 0이고 행렬식이 $$-\rho^2$$이므로 고윳값은 $$\pm\rho$$다.
2. $$E_-(\rho_0) = \tfrac12K(A/K)^2 - A(A/K) = -A^2/2K$$.
3. 3.D.8의 세 값은 합이 0이다. $$\cos\varphi + \cos(\varphi - 120°) + \cos(\varphi + 120°) = 0$$. 평균 결합 길이가 변하지 않는다는 뜻이다.
4. $$\varphi = 0$$에서 $$(\Delta z, \Delta x, \Delta y) \propto (1, -\tfrac12, -\tfrac12)$$로 3.C.1의 $$(+2d, -d, -d)$$와 같은 비다.
5. 3.C.9의 표에서 $$d = \pm0.06$$ Å의 $$\delta_1$$은 3033과 −3454 cm⁻¹다. 크기의 평균을 0.06 Å으로 나누면 $$5.4\times10^4$$ cm⁻¹/Å이다. 표의 다섯 준위는 줄마다 합이 0이다($$xz$$, $$yz$$는 두 번 센다).

### C. 계산의 점검

1. 상태의 확인. Cu의 d 함수에 있는 Mulliken 스핀 밀도를 성분별로 나눴다. 첫째 계산은 모든 점에서 $$x^2 - y^2$$ 성분이 0.79~0.87이고 $$z^2$$ 성분이 0.01 아래다. 둘째 계산은 $$z^2$$ 성분이 0.79~0.87이고 $$x^2 - y^2$$ 성분이 0.01 아래다. 나머지 스핀 밀도는 산소에 있다.
2. 축퇴의 깨짐. $$d = 0$$의 $$T_h$$ 구조에서 두 상태는 $$E_g$$ 표현의 두 성분이고 에너지가 같아야 한다. 계산값은 $$z^2$$ 쪽이 104 cm⁻¹ 낮다. 근사 범함수는 축퇴된 상태의 성분마다 다른 전자 밀도에 다른 에너지를 주기 때문에 생기는 차이로 본다. 이 값이 에너지 비교의 불확도다.
3. 포물선 맞춤의 이차 계수는 늘어난 쪽 $$1.95\times10^5$$, 눌린 쪽 $$3.38\times10^5$$ cm⁻¹/Å²이다($$d$$에 대한 값). $$\rho^2 = 12d^2$$이므로 $$K$$는 계수를 6으로 나눈 $$3.26\times10^4$$, $$5.64\times10^4$$ cm⁻¹/Å²이고 평균이 $$4.45\times10^4$$이다.
4. 모든 점에서 SCF가 수렴했고 $$\langle S^2\rangle$$은 0.7508~0.7510이다. 순수한 이중항의 값은 0.75다.
5. 3.D.7의 관계를 확인한다. 늘어난 극소($$d = 0.066$$ Å)에서 두 상태의 간격은 3540 cm⁻¹이고 $$4E_\text{JT} = 3270$$ cm⁻¹이다. 8 % 다르다.
6. 계산의 한계는 다음과 같다. 기저가 작다. 평균 거리를 $$R_0$$에 고정했으므로 극소에서 평균이 달라지는 효과가 빠져 있다. 물 분자의 방향과 내부 구조를 고정했다. $$Q_\varepsilon$$ 방향은 계산하지 않았다. B3LYP는 홀전자를 리간드로 지나치게 퍼뜨리는 경향이 있다고 알려져 있다 <span class="ref-unverified">(출처 미확인)</span>.
7. 문헌의 실험값이나 다른 계산값과는 대조하지 않았다.

## 5. 종료

### A. 결과 정리

1. 궤도 축퇴된 전자 상태의 대칭 구조는 에너지의 극소가 아니다. 전자 에너지가 변형에 일차로 내려가기 때문이다. 선형 분자와 스핀 축퇴는 예외다.
2. 정팔면체 착물에서 효과가 큰 배치는 $$e_g$$가 고르지 않게 찬 $$d^9$$, 높은 스핀 $$d^4$$, 낮은 스핀 $$d^7$$이다.
3. 정방 변형은 $$e_g$$를 $$z^2$$와 $$x^2 - y^2$$로 가르고, $$d^9$$의 에너지는 어느 방향으로든 $$\tfrac12\delta_1$$만큼 내려간다.
4. $$E\otimes e$$ 문제의 아래 면은 반지름 $$A/K$$, 깊이 $$A^2/2K$$의 골이고, 고차항이 세 극소를 만든다.
5. 계산한 [Cu(H₂O)₆]²⁺는 0.2 Å 안팎의 변형으로 800 cm⁻¹쯤 안정해진다. 일차 모형의 상수로 다시 계산한 값과 10~12 % 안에서 맞는다.
6. CrF₂와 CuF₂의 결정에서 짧은 결합 넷과 긴 결합 둘이 관측된다.

### B. 후속 작업

1. 구조 최적화와 진동 계산으로 세 극소와 안장점을 직접 찾고 $$\beta$$를 구하는 계산. 큰 기저와 용매 모형이 필요하다.
2. 골을 도는 운동의 양자화와 전자 스핀 공명 스펙트럼의 온도 변화(동적 효과).
3. 페로브스카이트 망가니즈 산화물과 KCuF₃의 협동 효과와 궤도 정렬.
4. 유사 Jahn-Teller 효과. 축퇴가 없는 분자의 대칭 깨짐을 같은 틀로 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Jahn & Teller | Jahn, H. A. & Teller, E. (1937). Stability of polyatomic molecules in degenerate electronic states. I. Orbital degeneracy. *Proc. R. Soc. Lond. A* 161(905), 220–235. doi:10.1098/rspa.1937.0142. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 3.A의 진술은 초록을 옮긴 2차 자료에 따른 것이다)</span> |
| <span id="ref-2">[2]</span> | Jahn | Jahn, H. A. (1938). Stability of polyatomic molecules in degenerate electronic states. II. Spin degeneracy. *Proc. R. Soc. Lond. A* 164(916), 117–131. doi:10.1098/rspa.1938.0008. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Van Vleck | Van Vleck, J. H. (1939). The Jahn-Teller Effect and Crystalline Stark Splitting for Clusters of the Form XY₆. *J. Chem. Phys.* 7(1), 72–84. doi:10.1063/1.1750327. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-4">[4]</span> | Öpik & Pryce | Öpik, U. & Pryce, M. H. L. (1957). Studies of the Jahn-Teller effect. I. A survey of the static problem. *Proc. R. Soc. Lond. A* 238(1215), 425–447. doi:10.1098/rspa.1957.0010. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Longuet-Higgins 외 | Longuet-Higgins, H. C., Öpik, U., Pryce, M. H. L. & Sack, R. A. (1958). Studies of the Jahn-Teller effect. II. The dynamical problem. *Proc. R. Soc. Lond. A* 244(1236), 1–16. doi:10.1098/rspa.1958.0022. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-6">[6]</span> | O'Brien | O'Brien, M. C. M. (1964). The dynamic Jahn-Teller effect in octahedrally co-ordinated d⁹ ions. *Proc. R. Soc. Lond. A* 281(1386), 323–339. doi:10.1098/rspa.1964.0185. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-7">[7]</span> | Bersuker | Bersuker, I. B. (2001). Modern Aspects of the Jahn-Teller Effect Theory and Applications To Molecular Problems. *Chem. Rev.* 101(4), 1067–1114. doi:10.1021/cr0004411. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-8">[8]</span> | Halcrow | Halcrow, M. A. (2013). Jahn-Teller distortions in transition metal compounds, and their importance in functional molecular and inorganic materials. *Chem. Soc. Rev.* 42(4), 1784–1795. doi:10.1039/C2CS35253B. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인)</span> |
| <span id="ref-9">[9]</span> | Chatterji & Hansen | Chatterji, T. & Hansen, T. C. (2011). Magnetoelastic effects in Jahn-Teller distorted CrF₂ and CuF₂ studied by neutron powder diffraction. *J. Phys.: Condens. Matter* 23(27), 276007. doi:10.1088/0953-8984/23/27/276007. arXiv:1106.1349의 본문에서 3.G.1의 결합 길이를 읽었다 |
| <span id="ref-10">[10]</span> | Pasquarello 외 | Pasquarello, A. 외 (2001). First Solvation Shell of the Cu(II) Aqua Ion: Evidence for Fivefold Coordination. *Science* 291(5505), 856–859. doi:10.1126/science.291.5505.856. 서지는 Crossref에서 확인 <span class="ref-unverified">(본문은 원문 미확인. 제목만 인용한다)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 36-10-01 | [결정장 이론]({{ '/notes/crystal-field-theory/' | relative_url }}). d 준위의 갈라짐과 전자 채우기. 3.B의 점전하 인자를 이 노트의 3.C에서 쓴다 |
| NOTE 36-10-02 | [리간드장 이론]({{ '/notes/ligand-field-theory/' | relative_url }}). $$e_g$$가 σ 반결합 궤도라는 결과. 효과의 세기를 가르는 근거 |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 고윳값 문제 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-cft.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-jt.js' | relative_url }}"></script>
