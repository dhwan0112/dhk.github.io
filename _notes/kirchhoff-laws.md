---
note: "41-05-03"
subject: Physics
order: 63
date: 2026-12-10
title: "Kirchhoff 법칙"
tags: [Physics, Electromagnetism, Circuits, Kirchhoff's Laws, Junction Rule, Loop Rule, Wheatstone Bridge, Linear System, JavaScript, Simulation, Lean]
description: "접점에 들어오는 전류의 합은 나가는 전류의 합과 같고(전하 보존), 닫힌 고리를 한 바퀴 돌며 더한 전위 변화는 0이다(전위는 위치마다 하나). 이 두 법칙으로 가지 전류에 대한 연립일차방정식을 세운다. 12 V와 4 V 전원이 2 Ω, 4 Ω, 4 Ω과 이루는 두 고리 회로의 전류는 2.5 A, −0.75 A, 1.75 A이고, 음의 부호는 4 V 전원이 충전되고 있음을 뜻한다. Wheatstone 다리는 R₁Rₓ = R₂R₃일 때 검류계 전류가 0이 된다."
prerequisites: [ohm-law, resistors-in-series-and-parallel]
related: [matrix-operations-intermediate, nabla-operator, maxwell-equations-fdtd]
---

NOTE 41-05-03 · Kirchhoff 법칙
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 회로의 접점과 고리에 대한 Kirchhoff의 두 법칙을 적고, 각각이 어떤 물리 법칙에서 나오는지 보인다.

$$\sum_{\text{접점}} I = 0, \qquad \sum_{\text{고리}} \Delta V = 0$$

2. 두 법칙으로 가지 전류에 대한 연립일차방정식을 세우는 절차와 부호 규약을 정한다.
3. 전원이 둘인 두 고리 회로와 Wheatstone 다리를 풀어, 직렬과 병렬의 합성으로는 풀 수 없는 회로에 적용한다.

### B. 적용 범위

1. 정상 전류가 흐르는 직류 회로를 다룬다. 저항은 옴성이고 전원은 내부 저항이 없다. 내부 저항이 있으면 전원과 직렬인 저항으로 따로 그린다(NOTE 41-05-01의 3.E).
2. 고리를 지나는 자기 선속이 시간에 따라 변하면 고리 법칙에 유도 기전력 항이 더해진다. 이 경우는 다루지 않는다(3.B.7).
3. 축전기가 있는 회로의 과도 현상, 교류 회로는 다루지 않는다.
4. 열복사에서 방출률과 흡수율의 비를 다루는 Kirchhoff 법칙은 이름이 같은 다른 법칙이다(NOTE 46-05-01).

### C. 결과 요약

1. 접점 법칙: 접점으로 들어오는 전류의 합은 나가는 전류의 합과 같다. 정상 전류에서 전하가 접점에 쌓이지 않기 때문이다(그림 1).
2. 고리 법칙: 닫힌 경로를 따라 한 바퀴 돌며 더한 전위 변화는 0이다. 전위가 위치마다 값이 하나이기 때문이다(그림 2).
3. 가지가 $$b$$개, 접점이 $$n$$개인 회로에서 독립인 접점 식은 $$n - 1$$개, 독립인 고리 식은 $$b - n + 1$$개다. 합은 미지 전류의 수 $$b$$와 같다.
4. $$\varepsilon_1 = 12$$ V, $$\varepsilon_2 = 4$$ V, $$R_1 = 2$$ Ω, $$R_2 = 4$$ Ω, $$R_3 = 4$$ Ω인 두 고리 회로의 해는 $$I_1 = 2.5$$ A, $$I_2 = -0.75$$ A, $$I_3 = 1.75$$ A다. $$I_2$$의 음의 부호는 실제 전류가 가정한 방향과 반대라는 뜻이다.
5. 같은 회로에서 $$\varepsilon_2$$를 올리면 8 V에서 $$I_2 = 0$$이 되고, 그보다 크면 두 전원이 모두 전류를 내보낸다(그림 3).
6. Wheatstone 다리에서 검류계 전류가 0이 되는 조건은 $$R_1R_x = R_2R_3$$이다. 전원 전압과 검류계의 저항에는 무관하다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. Ohm 법칙 $$V = IR$$과 전력 $$P = IV$$(NOTE 41-05-01).
2. 직렬과 병렬의 합성 저항(NOTE 41-05-02). 그 유도에 쓴 두 사실이 이 노트의 두 법칙이다.
3. 연립일차방정식의 풀이(NOTE 13-10-03의 Gauss 소거법).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~4 |
| Node.js 22 | 4절의 표 |
| Lean 4 (Mathlib) | 3.B.3의 항등식, 3.D의 해와 전력, 3.E.3의 식, 3.F.5의 평형 조건을 형식 증명으로 확인했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-circuit.js`]({{ '/assets/js/notesviz-circuit.js' | relative_url }}) | `kcl-junction`, `kvl-loop`, `kirchhoff-two-loop`, `wheatstone` 장면과 `twoLoop`, `bridge` 함수 |
| [`CircuitNotes.lean`]({{ '/assets/lean/CircuitNotes.lean' | relative_url }}) | `loop_rule_telescopes`, `two_loop_example`, `two_loop_power`, `two_loop_general`, `wheatstone_balance` |

## 3. 절차

### A. 접점 법칙

1. 도선이 셋 이상 만나는 점을 접점(junction)이라 한다. 이웃한 두 접점 사이를 잇는 한 줄기를 가지(branch)라 한다. 한 가지 안에서는 전류가 어디에서나 같다.
2. 정상 전류에서는 어느 점에도 전하가 쌓이지 않는다. 접점으로 단위 시간에 들어오는 전하량과 나가는 전하량이 같아야 한다.

$$\sum I_\text{들어옴} = \sum I_\text{나감}$$

3. 들어오는 전류를 양, 나가는 전류를 음으로 적으면 한 식이 된다. Kirchhoff 전류 법칙(KCL) 또는 제1법칙이라 한다.

$$\sum_k I_k = 0$$

4. 한 점에서의 꼴은 전하 보존의 연속 방정식 $$\nabla\cdot\mathbf{J} = -\partial\rho/\partial t$$에서 시간 변화를 0으로 둔 $$\nabla\cdot\mathbf{J} = 0$$이다(NOTE 11-60-02의 divergence).
5. 방향을 모르는 전류는 아무 쪽으로나 가정한다. 풀어서 음수가 나오면 실제 방향이 가정과 반대다. 접점 법칙은 가정한 방향 그대로 적는다.

<figure>
<div class="nv-player" data-nv="kcl-junction" aria-label="Animation: four wires meeting at a junction, with dots whose speed is proportional to the current; first 3.0 amperes enter from the left and 1.0 ampere from above while 2.5 amperes leave to the right and 1.5 amperes leave downward; then the current in the upper wire reverses to 1.0 ampere out and the right-hand wire drops to 0.5 ampere out; in both cases the signed sum is zero and the charge that has entered equals the charge that has left"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 접점에서의 전류. 점의 빠르기는 전류에 비례한다. 처음에는 3.0 A와 1.0 A가 들어오고 2.5 A와 1.5 A가 나간다. 뒤에는 위쪽 도선의 전류가 방향을 바꿔 1.0 A가 나가고, 오른쪽 도선의 전류가 0.5 A로 줄어 합이 다시 0이 된다. 들어온 전하량과 나간 전하량은 어느 시각에나 같다.</figcaption>
</figure>

### B. 고리 법칙

1. 정전기장은 보존장이다. 전하를 닫힌 경로를 따라 한 바퀴 옮기는 동안 전기장이 하는 일은 0이다.

$$\oint \mathbf{E}\cdot d\boldsymbol{\ell} = 0$$

2. 그래서 위치마다 전위 $$V$$를 하나씩 정할 수 있다. 회로의 닫힌 경로를 따라가며 소자를 지날 때마다 전위 변화를 더하면, 출발점에 돌아왔을 때 합이 0이어야 한다. Kirchhoff 전압 법칙(KVL) 또는 제2법칙이라 한다.

$$\sum_k \Delta V_k = 0$$

3. 경로 위의 점을 차례로 a, b, c, d라 하면 합은 $$(V_b - V_a) + (V_c - V_b) + (V_d - V_c) + (V_a - V_d)$$이고, 전위의 값이 무엇이든 0이다. 고리 법칙의 내용은 전위가 존재한다는 것이다.
4. 소자를 지날 때의 전위 변화는 다음 규약으로 적는다.

| 소자 | 지나는 방향 | 전위 변화 |
|---|---|---|
| 저항 $$R$$, 전류 $$I$$ | 전류와 같은 방향 | $$-IR$$ |
| 저항 $$R$$, 전류 $$I$$ | 전류와 반대 방향 | $$+IR$$ |
| 전원 $$\varepsilon$$ | 음극에서 양극으로 | $$+\varepsilon$$ |
| 전원 $$\varepsilon$$ | 양극에서 음극으로 | $$-\varepsilon$$ |

5. 전류는 저항 안에서 전위가 높은 쪽에서 낮은 쪽으로 흐른다. 전류를 따라가면 전위가 내려가고 거슬러 가면 올라간다.
6. 고리를 도는 방향과 출발점은 아무렇게나 골라도 된다. 방향을 바꾸면 모든 항의 부호가 함께 바뀌어 같은 식이 된다.
7. 고리를 지나는 자기 선속이 변하면 $$\oint \mathbf{E}\cdot d\boldsymbol{\ell} = -d\Phi_B/dt$$가 되어 1의 식이 성립하지 않는다(Faraday 법칙, NOTE 41-30-01). 그때는 유도 기전력을 전원처럼 한 항으로 더한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
Kirchhoff[[2]](#ref-2)는 1845년 논문에서 두 법칙을 발표했고, 1847년 논문[[3]](#ref-3)에서 임의의 회로망에 대해 독립인 식의 수와 풀이를 다뤘다.
</div>

### C. 풀이 절차

1. 가지마다 전류에 이름을 붙이고 방향을 가정해 화살표로 표시한다. 가지가 $$b$$개이면 미지수가 $$b$$개다.
2. 접점마다 접점 법칙을 적는다. 접점이 $$n$$개이면 식 $$n$$개를 모두 더한 것이 항등식 $$0 = 0$$이 된다. 가지마다 전류가 한쪽 끝에서는 나가고 다른 쪽 끝에서는 들어오기 때문이다. 독립인 식은 $$n - 1$$개다.
3. 고리를 골라 고리 법칙을 적는다. 독립인 식은 $$b - n + 1$$개다. 평면에 그린 회로에서는 그물코 하나하나(안에 다른 가지가 없는 고리)를 고르면 된다. 고른 고리들이 모든 가지를 한 번 이상 지나야 한다.
4. 식의 수는 $$(n - 1) + (b - n + 1) = b$$로 미지수의 수와 같다. 연립일차방정식을 푼다(NOTE 13-10-03).
5. 음수로 나온 전류는 방향을 뒤집어 해석한다. 식을 다시 세울 필요는 없다.
6. 쓰지 않은 고리에 값을 넣어 0이 되는지 확인하고, 전원이 내는 전력과 저항이 쓰는 전력이 같은지 확인한다.

### D. 두 고리 회로

1. 위 접점 a와 아래 접점 b 사이에 가지가 셋 있다. 왼쪽 가지에는 전원 $$\varepsilon_1 = 12$$ V와 $$R_1 = 2$$ Ω, 오른쪽 가지에는 전원 $$\varepsilon_2 = 4$$ V와 $$R_2 = 4$$ Ω, 가운데 가지에는 $$R_3 = 4$$ Ω이 있다. 두 전원의 양극은 모두 a 쪽을 향한다.
2. $$I_1$$과 $$I_2$$는 왼쪽과 오른쪽 가지에서 a로 들어가는 방향, $$I_3$$는 가운데 가지에서 a를 나가 b로 가는 방향으로 가정한다. $$b = 3$$, $$n = 2$$이므로 접점 식 1개와 고리 식 2개가 필요하다.
3. 접점 a에서 접점 법칙을 적는다. 접점 b의 식은 같은 식이다.

$$I_1 + I_2 - I_3 = 0$$

4. 왼쪽 고리를 b에서 출발해 왼쪽 가지로 올라가 가운데 가지로 내려온다. 전원을 음극에서 양극으로 지나고, 두 저항을 전류 방향으로 지난다.

$$\varepsilon_1 - I_1R_1 - I_3R_3 = 0 \quad\Longrightarrow\quad 12 - 2I_1 - 4I_3 = 0$$

5. 오른쪽 고리를 b에서 출발해 오른쪽 가지로 올라가 가운데 가지로 내려온다.

$$\varepsilon_2 - I_2R_2 - I_3R_3 = 0 \quad\Longrightarrow\quad 4 - 4I_2 - 4I_3 = 0$$

6. 세 식을 행렬로 쓴다. 계수 행렬의 행렬식은 −32로 0이 아니어서 해가 하나다.

$$\begin{pmatrix} 1 & 1 & -1 \\ 2 & 0 & 4 \\ 0 & 4 & 4 \end{pmatrix}\begin{pmatrix} I_1 \\ I_2 \\ I_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 12 \\ 4 \end{pmatrix}$$

7. 둘째 식에서 $$I_1 = 6 - 2I_3$$, 셋째 식에서 $$I_2 = 1 - I_3$$다. 첫째 식에 넣으면 $$7 - 4I_3 = 0$$이다.

$$I_3 = 1.75\ \text{A}, \qquad I_1 = 2.5\ \text{A}, \qquad I_2 = -0.75\ \text{A}$$

8. $$I_2 < 0$$이므로 오른쪽 가지의 실제 전류는 a에서 전원 2의 양극으로 들어가는 방향이다. 전원 2는 에너지를 내놓지 않고 받는다. 충전지라면 충전되는 상태다.
9. 바깥 고리로 확인한다. b에서 왼쪽 가지로 올라가 오른쪽 가지로 내려온다. 오른쪽에서는 $$R_2$$를 $$I_2$$의 가정 방향과 반대로 지나고 전원 2를 양극에서 음극으로 지난다.

$$\varepsilon_1 - I_1R_1 + I_2R_2 - \varepsilon_2 = 12 - 5 - 3 - 4 = 0$$

10. 이 식은 4의 식에서 5의 식을 뺀 것이다. 새 정보가 없다. 세 고리 가운데 독립인 것은 둘이다(그림 2).
11. 전력을 확인한다. 전원 1은 $$12 \times 2.5 = 30$$ W를 내고, 전원 2는 $$4 \times 0.75 = 3$$ W를 받는다. 세 저항은 $$12.5 + 2.25 + 12.25 = 27$$ W를 쓴다. $$30 - 3 = 27$$이다.

<figure>
<div class="nv-player" data-nv="kvl-loop" aria-label="Animation: the two-loop circuit with a 12 volt source and 2 ohms on the left, a 4 volt source and 4 ohms on the right and 4 ohms in the middle; a marker walks around the left loop, then the right loop, then the outer loop, and the graph below traces the potential along the walk; the changes are plus 12, minus 5 and minus 7 volts for the left loop, minus 3, minus 4 and plus 7 volts for the right loop, and plus 12, minus 5, minus 3 and minus 4 volts for the outer loop, each returning to the starting value"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 3.D의 회로에서 세 고리를 차례로 한 바퀴 돈다. 아래 그래프는 걸어가는 점의 전위다(b의 전위를 0으로 두었다). 왼쪽 고리는 +12 − 5 − 7, 오른쪽 고리는 a에서 출발해 −3 − 4 + 7, 바깥 고리는 +12 − 5 − 3 − 4로 모두 처음 값으로 돌아온다. 오른쪽 고리에서 가운데 저항은 전류를 거슬러 지나므로 전위가 올라간다.</figcaption>
</figure>

### E. 접점 전위로 푸는 방법

1. 전류 대신 접점의 전위를 미지수로 잡으면 고리 법칙이 저절로 만족된다. 전위 차이를 한 바퀴 더하면 3.B.3의 항등식으로 0이 되기 때문이다. 남는 것은 접점 법칙뿐이다.
2. 접점 하나를 기준으로 잡아 전위를 0으로 둔다. 3.D의 회로에서 b를 기준으로 잡으면 미지수는 $$V_a$$ 하나다. 가지 전류를 $$V_a$$로 적는다.

$$I_1 = \frac{\varepsilon_1 - V_a}{R_1}, \qquad I_2 = \frac{\varepsilon_2 - V_a}{R_2}, \qquad I_3 = \frac{V_a}{R_3}$$

3. 접점 a에서 $$I_1 + I_2 = I_3$$이다. $$V_a$$에 대해 푼다.

$$V_a = \frac{\varepsilon_1/R_1 + \varepsilon_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$

4. 값을 넣으면 $$V_a = (6 + 1)/(0.5 + 0.25 + 0.25) = 7$$ V다. 2의 식에서 $$I_1 = 2.5$$ A, $$I_2 = -0.75$$ A, $$I_3 = 1.75$$ A로 3.D.7과 같다.
5. $$I_2$$의 부호는 $$\varepsilon_2$$와 $$V_a$$의 크기가 정한다. $$\varepsilon_2$$를 바꾸면 $$V_a = 6 + \varepsilon_2/4$$이므로 $$\varepsilon_2 = 8$$ V에서 $$\varepsilon_2 = V_a$$가 되어 $$I_2 = 0$$이다. 그보다 작으면 전원 2가 충전되고, 크면 두 전원이 함께 $$R_3$$에 전류를 보낸다(그림 3).
6. 미지수가 3개에서 1개로 줄었다. 접점이 $$n$$개이면 미지 전위는 $$n - 1$$개여서, 가지가 많고 접점이 적은 회로에서 유리하다.

<figure>
<div class="nv-player" data-nv="kirchhoff-two-loop" aria-label="Animation: the same two-loop circuit while the right-hand source is raised from 0 to 12 volts; dots in each branch move at a speed proportional to the branch current; the graph below shows the three currents as straight lines against the second emf: the left current falls from 3 to 1.5 amperes, the middle current rises from 1.5 to 2.25 amperes, and the right current rises from minus 1.5 through zero at 8 volts to plus 0.75 amperes, where the dots in the right branch stop and then reverse"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 3.D의 회로에서 \(\varepsilon_2\)를 0 V에서 12 V까지 올릴 때의 가지 전류. 점의 빠르기는 각 가지의 전류에 비례한다. 세 전류는 \(\varepsilon_2\)의 일차식이다. \(I_2\)는 8 V에서 0을 지나며, 그때 오른쪽 가지의 점이 멈췄다가 반대로 움직이기 시작한다. 어느 값에서나 \(I_1 + I_2 = I_3\)이다.</figcaption>
</figure>

### F. Wheatstone 다리

1. 네 저항을 마름모꼴로 잇는다. 전원 $$\varepsilon$$을 A와 B 사이에 연결한다. $$R_1$$은 A–C, $$R_2$$는 C–B, $$R_3$$는 A–D, $$R_x$$는 D–B를 잇고, 저항 $$R_g$$인 검류계가 C와 D를 잇는다.
2. 검류계 가지가 두 줄기를 가로질러 잇고 있어서, 다섯 저항 가운데 어느 둘도 직렬이나 병렬이 아니다. NOTE 41-05-02의 축약으로는 풀 수 없다.
3. 3.E의 방법을 쓴다. B를 기준으로 잡으면 $$V_A = \varepsilon$$이고 미지수는 $$V_C$$와 $$V_D$$다. C와 D에서 나가는 전류의 합을 0으로 둔다.

$$\frac{V_C - \varepsilon}{R_1} + \frac{V_C}{R_2} + \frac{V_C - V_D}{R_g} = 0, \qquad \frac{V_D - \varepsilon}{R_3} + \frac{V_D}{R_x} + \frac{V_D - V_C}{R_g} = 0$$

4. 검류계 전류는 $$I_g = (V_C - V_D)/R_g$$다. $$I_g = 0$$이면 $$V_C = V_D$$이고, 3의 두 식에서 검류계 항이 사라져 각 줄기가 따로 전압 분배 회로가 된다.

$$V_C = \varepsilon\,\frac{R_2}{R_1 + R_2}, \qquad V_D = \varepsilon\,\frac{R_x}{R_3 + R_x}$$

5. 둘이 같다고 놓으면 $$R_2(R_3 + R_x) = R_x(R_1 + R_2)$$, 곧 평형 조건이 나온다.

$$R_1R_x = R_2R_3 \quad\Longleftrightarrow\quad \frac{R_1}{R_2} = \frac{R_3}{R_x}$$

6. 평형 조건에는 $$\varepsilon$$과 $$R_g$$가 없다. 전원 전압이 흔들리거나 검류계의 눈금이 정확하지 않아도, 0을 가리키는지만 보면 된다. 값을 아는 세 저항에서 모르는 저항을 구한다.

$$R_x = \frac{R_2R_3}{R_1}$$

7. $$\varepsilon = 10$$ V, $$R_1 = 100$$ Ω, $$R_2 = 200$$ Ω, $$R_3 = 150$$ Ω, $$R_g = 50$$ Ω이면 평형은 $$R_x = 300$$ Ω이다. $$R_x$$가 이보다 작으면 $$V_D < V_C$$여서 검류계 전류가 C에서 D로 흐르고, 크면 반대로 흐른다. 평형 근처에서 $$R_x$$가 1 Ω 달라질 때 검류계 전류는 34 μA 변한다(그림 4, 4.C).
8. 이 회로는 Christie가 1833년에 고안했고, Wheatstone[[4]](#ref-4)이 1843년 논문에서 저항 측정에 쓰는 방법으로 널리 알렸다.

<figure>
<div class="nv-player" data-nv="wheatstone" aria-label="Animation: a diamond-shaped bridge with a 10 volt source between the left and right corners, 100 and 200 ohms along the upper path, 150 ohms and a variable resistor along the lower path, and a galvanometer joining the top and bottom corners; the variable resistor is raised from 100 to 600 ohms; the galvanometer current plotted below falls from 15.1 milliamperes, passes through zero at 300 ohms, where the needle is upright and the dots in the galvanometer branch stop, and goes to minus 5.6 milliamperes"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. Wheatstone 다리에서 \(R_x\)를 100 Ω에서 600 Ω까지 올린다. 아래 그래프는 검류계 전류(C에서 D로 흐를 때 양)다. \(R_x = 300\) Ω에서 \(V_C = V_D = 6.667\) V가 되어 검류계 전류가 0을 지나고 방향이 바뀐다. 곡선이 0을 지나는 자리는 \(R_1R_x = R_2R_3\)만으로 정해진다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 두 고리 회로의 해

3.D.7의 값을 세 식과 바깥 고리에 넣었다.

| 식 | 대입 | 값 |
|---|---|---|
| 접점 a | 2.5 + (−0.75) − 1.75 | 0 |
| 왼쪽 고리 | 12 − 2(2.5) − 4(1.75) | 0 |
| 오른쪽 고리 | 4 − 4(−0.75) − 4(1.75) | 0 |
| 바깥 고리 | 12 − 2(2.5) + 4(−0.75) − 4 | 0 |
| 전력 | 12(2.5) + 4(−0.75) − [2(2.5)² + 4(0.75)² + 4(1.75)²] | 0 |

### B. 두 번째 전원을 바꿀 때

3.E.3의 식으로 계산했다.

| $$\varepsilon_2$$ (V) | $$V_a$$ (V) | $$I_1$$ (A) | $$I_2$$ (A) | $$I_3$$ (A) | 전원이 내는 전력 (W) | 저항이 쓰는 전력 (W) |
|---|---|---|---|---|---|---|
| 0 | 6 | 3.00 | −1.50 | 1.50 | 36 | 36 |
| 4 | 7 | 2.50 | −0.75 | 1.75 | 27 | 27 |
| 8 | 8 | 2.00 | 0.00 | 2.00 | 24 | 24 |
| 12 | 9 | 1.50 | 0.75 | 2.25 | 27 | 27 |

1. 모든 행에서 $$I_1 + I_2 = I_3$$이다.
2. 전원이 내는 전력은 $$\varepsilon_1I_1 + \varepsilon_2I_2$$로, 충전되는 전원의 몫은 음수로 들어간다. 저항이 쓰는 전력과 모든 행에서 같다.
3. $$\varepsilon_2 = 0$$인 행은 전원 2를 도선으로 바꾼 회로다. $$R_2$$와 $$R_3$$가 병렬(2 Ω)이고 $$R_1$$과 직렬이어서 $$I_1 = 12/4 = 3$$ A다. NOTE 41-05-02의 축약과 같은 값이다.

### C. Wheatstone 다리

3.F.3의 두 식을 풀었다($$\varepsilon = 10$$ V, $$R_1 = 100$$ Ω, $$R_2 = 200$$ Ω, $$R_3 = 150$$ Ω, $$R_g = 50$$ Ω).

| $$R_x$$ (Ω) | $$V_C$$ (V) | $$V_D$$ (V) | $$I_g$$ (mA) | 전원 전류 (mA) |
|---|---|---|---|---|
| 100 | 5.660 | 4.906 | 15.09 | 77.36 |
| 200 | 6.353 | 6.118 | 4.71 | 62.35 |
| 290 | 6.643 | 6.626 | 0.35 | 56.06 |
| 300 | 6.667 | 6.667 | 0.00 | 55.56 |
| 310 | 6.689 | 6.706 | −0.33 | 55.08 |
| 400 | 6.846 | 6.980 | −2.68 | 51.68 |
| 600 | 7.042 | 7.324 | −5.63 | 47.42 |

1. $$R_x = 300$$ Ω에서 $$R_1R_x = R_2R_3 = 30\,000$$ Ω²이고 $$I_g = 0$$이다. 이때 전원 전류는 두 줄기의 합 $$10/300 + 10/450 = 55.56$$ mA다.
2. 모든 행에서 접점 C와 D의 전류 합은 계산 오차($$10^{-16}$$ A) 안에서 0이다.
3. $$R_x$$가 299 Ω에서 301 Ω으로 갈 때 $$I_g$$는 68 μA 변한다. 1 Ω에 34 μA다.

### D. 형식 검증

다음 관계를 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C의 파일에 있다.

| 정리 | 내용 |
|---|---|
| `loop_rule_telescopes` | 네 점의 전위 차이를 한 바퀴 더하면 0 (3.B.3) |
| `two_loop_example` | 3.D의 세 식을 만족하는 $$(I_1, I_2, I_3)$$는 $$(5/2, -3/4, 7/4)$$뿐 (3.D.7) |
| `two_loop_power` | $$12\cdot\tfrac52 + 4\cdot(-\tfrac34) = 2(\tfrac52)^2 + 4(\tfrac34)^2 + 4(\tfrac74)^2$$ (3.D.11) |
| `two_loop_general` | 저항이 양수이면 세 식에서 $$R_3I_3 = (\varepsilon_1/R_1 + \varepsilon_2/R_2)/(1/R_1 + 1/R_2 + 1/R_3)$$ (3.E.3) |
| `wheatstone_balance` | $$\varepsilon \ne 0$$, 저항이 양수이면 3.F.4의 두 전위가 같은 것과 $$R_1R_x = R_2R_3$$가 동치 (3.F.5) |

### E. 주요 오개념

1. "전류가 음수로 나오면 계산이 틀린 것이다." 방향을 반대로 가정했다는 뜻일 뿐이다. 크기는 맞다(3.C.5).
2. "전원에서는 언제나 전류가 양극으로 나온다." 다른 전원이 더 높은 전위를 만들면 전류가 양극으로 들어간다(3.D.8).
3. "고리 식은 많이 세울수록 좋다." 독립인 고리 식은 $$b - n + 1$$개뿐이다. 그보다 많이 세우면 이미 있는 식의 조합이 나온다(3.D.10).
4. "접점 법칙은 접점마다 하나씩 모두 필요하다." 마지막 접점의 식은 나머지의 합과 같다(3.C.2).
5. "Wheatstone 다리의 평형은 전원 전압에 따라 달라진다." 평형 조건에는 저항의 비만 들어간다(3.F.6).

## 5. 종료

### A. 결과 정리

1. 접점 법칙 $$\sum I = 0$$은 전하 보존에서, 고리 법칙 $$\sum\Delta V = 0$$은 정전기장이 보존장이라는 것에서 나온다.
2. 가지 $$b$$개, 접점 $$n$$개인 회로는 접점 식 $$n - 1$$개와 고리 식 $$b - n + 1$$개로 풀린다. 전류의 방향은 가정하고, 부호가 결과를 알려 준다.
3. 접점 전위를 미지수로 잡으면 접점 법칙만 남는다.
4. Wheatstone 다리의 평형 조건은 $$R_1R_x = R_2R_3$$이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax UP 2권 | Ling, S. J., Moebs, W. & Sanny, J. (2016). *University Physics Volume 2*. OpenStax. 10.3 Kirchhoff's Rules(두 법칙의 진술, 부호 규약, 독립인 식을 고르는 절차) |
| <span id="ref-2">[2]</span> | Kirchhoff 1845 | Kirchhoff, G. (1845). Ueber den Durchgang eines elektrischen Stromes durch eine Ebene, insbesondere durch eine kreisförmige. *Ann. Phys.* 140(4), 497–514. doi:10.1002/andp.18451400402 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-3">[3]</span> | Kirchhoff 1847 | Kirchhoff, G. (1847). Ueber die Auflösung der Gleichungen, auf welche man bei der Untersuchung der linearen Vertheilung galvanischer Ströme geführt wird. *Ann. Phys.* 148(12), 497–508. doi:10.1002/andp.18471481202 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-4">[4]</span> | Wheatstone | Wheatstone, C. (1843). The Bakerian Lecture: An account of several new instruments and processes for determining the constants of a voltaic circuit. *Phil. Trans. R. Soc. Lond.* 133, 303–327. doi:10.1098/rstl.1843.0014 <span class="ref-unverified">(본문 미확인. Christie의 1833년 고안이라는 서술의 출처 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 41-05-01 | [Ohm 법칙]({{ '/notes/ohm-law/' | relative_url }}). $$V = IR$$, 전력, 내부 저항 |
| NOTE 41-05-02 | [저항의 직렬과 병렬 연결]({{ '/notes/resistors-in-series-and-parallel/' | relative_url }}). 합성 저항과 전압·전류 분배 |
| NOTE 13-10-03 | [행렬 연산 중급]({{ '/notes/matrix-operations-intermediate/' | relative_url }}). 행렬식과 Gauss 소거법 |
| NOTE 11-60-02 | [나블라 연산자]({{ '/notes/nabla-operator/' | relative_url }}). divergence의 정의와 뜻 |
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 자기 선속이 변할 때의 Faraday 법칙 |
| NOTE 46-05-01 | [흑체 복사]({{ '/notes/blackbody-radiation/' | relative_url }}). 열복사의 Kirchhoff 법칙 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-circuit.js' | relative_url }}"></script>
