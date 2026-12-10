---
note: "41-05-02"
subject: Physics
order: 62
date: 2026-12-10
title: "저항의 직렬과 병렬 연결"
tags: [Physics, Electromagnetism, Circuits, Series, Parallel, Equivalent Resistance, Voltage Divider, JavaScript, Simulation, Lean]
description: "직렬로 이은 저항에는 같은 전류가 흐르고 전압이 나뉘며 합성 저항은 R₁ + R₂ + ⋯ 이다. 병렬로 이은 저항에는 같은 전압이 걸리고 전류가 나뉘며 합성 저항의 역수는 1/R₁ + 1/R₂ + ⋯ 이다. 12 V 전원에 2 Ω, 4 Ω, 6 Ω을 직렬로 이으면 12 Ω에 1 A, 병렬로 이으면 1.09 Ω에 11 A다. 직렬과 병렬이 섞인 회로는 안쪽부터 하나씩 합쳐 저항 하나로 줄이고, 그 순서를 거꾸로 밟아 각 저항의 전류와 전압을 구한다."
prerequisites: [ohm-law]
related: [kirchhoff-laws]
---

NOTE 41-05-02 · 저항의 직렬과 병렬 연결
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 저항 여러 개를 직렬로 이었을 때와 병렬로 이었을 때, 같은 전압에서 같은 전류가 흐르는 저항 하나(합성 저항)를 구한다.

$$R_\text{직렬} = R_1 + R_2 + \cdots + R_n, \qquad \frac{1}{R_\text{병렬}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_n}$$

2. 직렬에서 전압이 나뉘는 비와 병렬에서 전류가 나뉘는 비를 구한다.
3. 직렬과 병렬이 섞인 회로를 저항 하나로 줄이는 절차와, 줄인 결과에서 각 저항의 전류와 전압을 되찾는 절차를 정한다.

### B. 적용 범위

1. 저항은 모두 옴성이다(NOTE 41-05-01). 전원은 내부 저항이 없는 직류 전원이고 도선의 저항은 0으로 본다.
2. 직렬과 병렬의 조합으로 나눌 수 없는 회로(다리 회로, 전원이 둘 이상인 회로)는 NOTE 41-05-03에서 다룬다.
3. 축전기와 코일의 연결은 다루지 않는다.

### C. 결과 요약

1. 직렬에서는 전류가 같고 전압이 저항에 비례해 나뉜다. 합성 저항은 가장 큰 저항보다 크다(그림 1).
2. 병렬에서는 전압이 같고 전류가 저항에 반비례해 나뉜다. 합성 저항은 가장 작은 저항보다 작다. 가지를 하나 더 달 때마다 합성 저항이 줄고 전체 전류가 는다(그림 2).
3. 12 V에 2 Ω, 4 Ω, 6 Ω을 직렬로 이으면 12 Ω, 1 A이고 전압은 2 V, 4 V, 6 V로 나뉜다. 병렬로 이으면 1.091 Ω, 11 A이고 전류는 6 A, 3 A, 2 A로 나뉜다.
4. 두 저항의 병렬은 $$R_1R_2/(R_1 + R_2)$$이다. 같은 두 저항의 직렬 합성 저항은 병렬 합성 저항의 4배 이상이고, 두 저항이 같을 때 꼭 4배다.
5. 섞인 회로는 직렬 묶음과 병렬 묶음을 하나씩 합쳐 줄인다. 2 Ω + [6 Ω ∥ (2 Ω + 4 Ω)]는 5 Ω이 된다(그림 3).

## 2. 준비 정보

### A. 필요한 개념

1. Ohm 법칙 $$V = IR$$과 전력 $$P = IV$$(NOTE 41-05-01).
2. 전하 보존. 정상 전류에서는 도선의 어느 곳에도 전하가 쌓이지 않는다.
3. 전위는 위치마다 값이 하나다. 도선으로 이어진 두 점은 전위가 같다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~3 |
| Node.js 22 | 4절의 표 |
| Lean 4 (Mathlib) | 3.A, 3.B의 합성 저항과 분배 식, 부등식을 형식 증명으로 확인했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-circuit.js`]({{ '/assets/js/notesviz-circuit.js' | relative_url }}) | `series-potential`, `parallel-currents`, `network-reduce` 장면 |
| [`CircuitNotes.lean`]({{ '/assets/lean/CircuitNotes.lean' | relative_url }}) | `series_equiv`, `voltage_divider`, `parallel_equiv`, `current_divider`, `parallel_lt_left`, `series_ge_four_parallel` |

## 3. 절차

### A. 직렬 연결

1. 두 저항이 한 줄로 이어져 있고 그 사이에 갈림길이 없으면 직렬(series)이다. 한 저항을 지난 전하는 모두 다음 저항을 지난다.
2. 전하가 중간에 쌓이지 않으므로 두 저항에 흐르는 전류는 같다. 이 전류를 $$I$$라 한다.
3. 각 저항의 전압은 $$V_1 = IR_1$$, $$V_2 = IR_2$$다. 전체 전압은 그 합이다.

$$V = V_1 + V_2 = I\,(R_1 + R_2)$$

4. 같은 전압 $$V$$에서 같은 전류 $$I$$가 흐르는 저항 하나의 값이 합성 저항이다. 저항이 $$n$$개여도 같은 논증이 성립한다.

$$R_\text{직렬} = R_1 + R_2 + \cdots + R_n$$

5. 전압은 저항에 비례해 나뉜다(전압 분배).

$$V_k = IR_k = V\,\frac{R_k}{R_1 + R_2 + \cdots + R_n}$$

6. 12 V 전원에 2 Ω, 4 Ω, 6 Ω을 직렬로 이으면 합성 저항은 12 Ω, 전류는 1 A다. 전압은 2 V, 4 V, 6 V로 나뉜다.
7. 회로를 한 바퀴 돌며 전위를 따라가면, 전원에서 12 V 올라간 전위가 세 저항에서 차례로 내려가 처음 값으로 돌아온다(그림 1). 이 사실을 일반화한 것이 Kirchhoff 전압 법칙이다(NOTE 41-05-03).

<figure>
<div class="nv-player" data-nv="series-potential" aria-label="Animation: a 12 volt battery and resistors of 2, 4 and 6 ohms in a single loop, with dots moving at the same speed everywhere; one marked charge is followed around the loop while the graph below shows its potential: it rises by 12 volts in the battery, falls by 2, 4 and 6 volts in the three resistors, stays level along the wires and is back at zero when it returns"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 12 V 전원과 2 Ω, 4 Ω, 6 Ω의 직렬 회로. 점은 전류의 방향으로 움직이고 어디에서나 빠르기가 같다. 아래 그래프는 표시한 전하가 회로를 한 바퀴 도는 동안의 전위다. 도선에서는 변하지 않고, 저항마다 저항값에 비례해 내려간다.</figcaption>
</figure>

### B. 병렬 연결

1. 두 저항의 양 끝이 각각 같은 두 점에 이어져 있으면 병렬(parallel)이다.
2. 도선으로 이어진 점들은 전위가 같으므로 두 저항에 걸리는 전압은 같다. 이 전압을 $$V$$라 한다.
3. 각 저항의 전류는 $$I_1 = V/R_1$$, $$I_2 = V/R_2$$다. 갈림점에 전하가 쌓이지 않으므로 전체 전류는 그 합이다.

$$I = I_1 + I_2 = V\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$$

4. $$I = V/R_\text{병렬}$$과 비교한다. 저항이 $$n$$개여도 같다.

$$\frac{1}{R_\text{병렬}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_n}$$

5. 저항의 역수 $$G = 1/R$$를 컨덕턴스라 한다. 단위는 지멘스(S)다. 병렬에서는 컨덕턴스가 더해진다.
6. 저항이 둘이면 다음과 같이 쓴다.

$$R_\text{병렬} = \frac{R_1R_2}{R_1 + R_2}$$

7. 전류는 저항에 반비례해 나뉜다(전류 분배). 저항이 둘일 때 한 가지의 전류에는 다른 가지의 저항이 분자에 온다.

$$I_1 = I\,\frac{R_2}{R_1 + R_2}, \qquad I_2 = I\,\frac{R_1}{R_1 + R_2}$$

8. 병렬 합성 저항은 어느 가지의 저항보다도 작다. $$R_1R_2/(R_1 + R_2) < R_1$$은 양변에 $$R_1 + R_2$$를 곱하면 $$0 < R_1^2$$이 된다. 가지를 더하면 전류가 지날 길이 늘기 때문이다.
9. 같은 저항 $$R$$을 $$n$$개 병렬로 이으면 $$R/n$$이다. 아주 다른 두 저항을 병렬로 이으면 작은 쪽에 가깝다. 1 Ω과 1000 Ω의 병렬은 0.999 Ω이다.
10. 같은 두 저항을 직렬로 이은 값은 병렬로 이은 값의 4배 이상이다. $$(R_1 + R_2)^2 - 4R_1R_2 = (R_1 - R_2)^2 \ge 0$$에서 나온다.

$$R_1 + R_2 \ge \frac{4R_1R_2}{R_1 + R_2}$$

11. 12 V 전원에 2 Ω, 4 Ω, 6 Ω을 병렬로 이으면 전류는 6 A, 3 A, 2 A이고 합은 11 A다. 합성 저항은 $$12/11 = 1.091$$ Ω이다.

<figure>
<div class="nv-player" data-nv="parallel-currents" aria-label="Animation: a 12 volt battery with three branches of 2, 4 and 6 ohms that are connected one after another; with the first branch alone 6 amperes flow and the equivalent resistance is 2 ohms; adding the second branch brings 3 amperes more, 9 amperes in total and 1.333 ohms; adding the third brings 2 amperes more, 11 amperes in total and 1.091 ohms; dots move faster where the current is larger and the current already flowing in a branch does not change when another branch is added"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 12 V 전원에 2 Ω, 4 Ω, 6 Ω 가지를 차례로 연결한다. 점의 빠르기는 그 도선의 전류에 비례한다. 가지를 더해도 이미 연결된 가지의 전류는 변하지 않고, 전원에서 나오는 전류만 6 A, 9 A, 11 A로 는다. 합성 저항은 2 Ω, 1.333 Ω, 1.091 Ω으로 줄어든다.</figcaption>
</figure>

### C. 도선의 모양으로 본 두 규칙

1. 균일한 도선의 저항은 $$R = \rho L/A$$다(NOTE 41-05-01의 3.B). 두 규칙은 이 식에서 바로 읽힌다.
2. 단면적이 같은 두 도선을 끝끼리 이으면 길이가 더해진다. $$\rho(L_1 + L_2)/A = R_1 + R_2$$다. 직렬의 규칙이다.
3. 길이가 같은 두 도선을 나란히 붙이면 단면적이 더해진다. $$1/R = (A_1 + A_2)/\rho L = 1/R_1 + 1/R_2$$다. 병렬의 규칙이다.

### D. 섞인 회로의 축약

1. 회로에서 직렬 묶음을 찾는다. 두 저항 사이의 점에 다른 가지가 붙어 있지 않아야 한다. 찾으면 합으로 바꾼다.
2. 병렬 묶음을 찾는다. 두 저항의 양 끝이 각각 같은 점이어야 한다. 찾으면 3.B.4의 식으로 바꾼다.
3. 저항이 하나 남을 때까지 1과 2를 되풀이한다. 남은 저항과 전원 전압에서 전원 전류를 구한다.
4. 줄인 순서를 거꾸로 밟는다. 직렬 묶음을 풀 때는 전류가 같다는 것에서 각 저항의 전압을 구하고, 병렬 묶음을 풀 때는 전압이 같다는 것에서 각 저항의 전류를 구한다.
5. 예로 12 V 전원에 2 Ω이 이어지고, 그 뒤에서 6 Ω 가지와 (2 Ω + 4 Ω) 가지로 갈라지는 회로를 푼다(그림 3).

| 단계 | 묶음 | 결과 |
|---|---|---|
| 1 | 2 Ω과 4 Ω의 직렬 | 6 Ω |
| 2 | 6 Ω과 6 Ω의 병렬 | 3 Ω |
| 3 | 2 Ω과 3 Ω의 직렬 | 5 Ω |
| 4 | 전원 전류 | 12 V / 5 Ω = 2.4 A |

6. 거꾸로 푼다. 3단계의 직렬에서 2 Ω에 4.8 V, 3 Ω 묶음에 7.2 V가 걸린다. 2단계의 병렬에서 두 가지에 7.2 V / 6 Ω = 1.2 A씩 흐른다. 1단계의 직렬에서 2 Ω에 2.4 V, 4 Ω에 4.8 V가 걸린다.

<figure>
<div class="nv-player" data-nv="network-reduce" aria-label="Animation: a 12 volt battery, a 2 ohm resistor, then a junction leading to a 6 ohm branch and to a branch with 2 ohms and 4 ohms in series; step by step the 2 and 4 ohm pair becomes 6 ohms, the two 6 ohm branches become 3 ohms, the 2 and 3 ohms become 5 ohms, and the current is 2.4 amperes; the last frame shows the original circuit again with the current and voltage of every resistor"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 섞인 회로의 축약. 붉게 표시한 두 저항이 다음 단계에서 하나로 합쳐진다. 5 Ω 하나로 줄인 뒤 전원 전류 2.4 A를 구하고, 같은 단계를 거꾸로 밟아 각 저항의 전류와 전압을 채운다.</figcaption>
</figure>

### E. 전력의 분배

1. 직렬에서는 전류가 같으므로 전력 $$I^2R$$이 저항에 비례한다. 3.A.6의 회로에서 세 저항은 2 W, 4 W, 6 W를 쓰고 합은 12 W다.
2. 병렬에서는 전압이 같으므로 전력 $$V^2/R$$이 저항에 반비례한다. 3.B.11의 회로에서 세 저항은 72 W, 36 W, 24 W를 쓰고 합은 132 W다.
3. 어느 경우든 저항들이 쓰는 전력의 합은 전원이 내는 전력 $$VI$$와 같고, 합성 저항 하나가 쓰는 전력 $$V^2/R_\text{합성}$$과도 같다.
4. 가정의 전기 기구는 병렬로 연결된다. 기구마다 같은 전압이 걸리고, 하나를 꺼도 다른 기구의 전류가 변하지 않는다(그림 2). 기구를 더 켤수록 전체 전류가 커진다.

### F. 측정 기구가 회로에 주는 영향

1. 전류계는 재려는 가지에 직렬로 넣는다. 전류계의 저항이 가지의 저항에 더해지므로, 전류계의 저항은 작을수록 좋다[[1]](#ref-1).
2. 전압계는 재려는 두 점에 병렬로 단다. 전압계로 전류가 갈라지므로, 전압계의 저항은 클수록 좋다.
3. 12 V 전원에 10 kΩ 두 개를 직렬로 이으면 각 저항에 6 V가 걸린다. 한쪽 저항에 내부 저항 100 kΩ인 전압계를 달면 그 부분이 $$10 \parallel 100 = 9.09$$ kΩ으로 바뀌어 전압계는 5.71 V를 가리킨다. 전압계의 내부 저항이 10 MΩ이면 5.997 V다.

## 4. 시험 및 검사

### A. 12 V 전원과 세 저항

| 연결 | 합성 저항 | 전원 전류 | 2 Ω | 4 Ω | 6 Ω | 전체 전력 |
|---|---|---|---|---|---|---|
| 직렬 | 12 Ω | 1 A | 1 A, 2 V, 2 W | 1 A, 4 V, 4 W | 1 A, 6 V, 6 W | 12 W |
| 병렬 | 1.091 Ω | 11 A | 6 A, 12 V, 72 W | 3 A, 12 V, 36 W | 2 A, 12 V, 24 W | 132 W |

1. 직렬에서 전압의 합 2 + 4 + 6 = 12 V, 병렬에서 전류의 합 6 + 3 + 2 = 11 A다.
2. 전체 전력은 각각 $$V^2/R_\text{합성} = 144/12$$와 $$144/1.091$$이다.
3. 같은 세 저항인데 병렬의 전력이 직렬의 11배다.

### B. 섞인 회로

3.D.5의 회로에서 구한 값이다.

| 저항 | 전류 (A) | 전압 (V) | 전력 (W) |
|---|---|---|---|
| 2 Ω (전원 쪽) | 2.4 | 4.8 | 11.52 |
| 6 Ω | 1.2 | 7.2 | 8.64 |
| 2 Ω (가지) | 1.2 | 2.4 | 2.88 |
| 4 Ω | 1.2 | 4.8 | 5.76 |
| 합 | | | 28.80 |

1. 갈림점에서 2.4 = 1.2 + 1.2 A다.
2. 전원에서 6 Ω 가지를 거쳐 돌아오는 길로 4.8 + 7.2 = 12 V, 다른 가지를 거치는 길로 4.8 + 2.4 + 4.8 = 12 V다.
3. 전력의 합 28.80 W는 전원이 내는 $$12 \times 2.4$$ W와 같다.

### C. 형식 검증

다음 관계를 Lean 4(Mathlib)에서 실수에 대한 정리로 증명했다. 2.C의 파일에 있다.

| 정리 | 내용 |
|---|---|
| `series_equiv` | $$V_1 = IR_1$$, $$V_2 = IR_2$$, $$V = V_1 + V_2$$이면 $$V = I(R_1 + R_2)$$ (3.A.3) |
| `voltage_divider` | $$V = I(R_1 + R_2)$$이면 $$IR_2 = V R_2/(R_1 + R_2)$$ (3.A.5) |
| `parallel_equiv` | $$V = I_1R_1 = I_2R_2$$, $$I = I_1 + I_2$$이면 $$V = I\,R_1R_2/(R_1 + R_2)$$ (3.B.6) |
| `current_divider` | 같은 가정에서 $$I_1 = I\,R_2/(R_1 + R_2)$$ (3.B.7) |
| `parallel_lt_left` | $$R_1, R_2 > 0$$이면 $$R_1R_2/(R_1 + R_2) < R_1$$ (3.B.8) |
| `series_ge_four_parallel` | $$R_1, R_2 > 0$$이면 $$4R_1R_2/(R_1 + R_2) \le R_1 + R_2$$ (3.B.10) |

### D. 주요 오개념

1. "전류는 저항을 지나면서 줄어든다." 직렬 회로의 전류는 어디에서나 같다. 저항을 지나며 내려가는 것은 전위다(그림 1).
2. "저항을 더 달면 합성 저항이 커진다." 직렬에서만 그렇다. 병렬로 달면 줄어든다(3.B.8).
3. "전원은 늘 같은 전류를 내보낸다." 이상적인 전원이 일정하게 유지하는 것은 전압이다. 전류는 연결된 회로가 정한다(그림 2).
4. "전류는 저항이 가장 작은 길로만 흐른다." 모든 가지에 흐르고, 저항에 반비례해 나뉜다(3.B.7).
5. "나란히 그려져 있으면 병렬이다." 그림의 모양이 아니라 연결이 정한다. 양 끝이 각각 같은 점에 이어져 있어야 병렬이다(3.D.2).

## 5. 종료

### A. 결과 정리

1. 직렬: 전류가 같고 전압이 더해진다. $$R = \sum R_k$$, 전압은 저항에 비례해 나뉜다.
2. 병렬: 전압이 같고 전류가 더해진다. $$1/R = \sum 1/R_k$$, 전류는 저항에 반비례해 나뉜다.
3. 두 규칙은 전하가 쌓이지 않는다는 것과 전위가 위치마다 하나라는 것에서 나온다. 같은 두 사실이 NOTE 41-05-03의 Kirchhoff 법칙이 된다.
4. 섞인 회로는 묶음을 하나씩 합쳐 줄이고, 순서를 거꾸로 밟아 각 저항의 값을 구한다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax UP 2권 | Ling, S. J., Moebs, W. & Sanny, J. (2016). *University Physics Volume 2*. OpenStax. 10.2 Resistors in Series and Parallel(합성 저항의 유도와 축약 절차), 10.4 Electrical Measuring Instruments(전류계와 전압계의 연결) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 41-05-01 | [Ohm 법칙]({{ '/notes/ohm-law/' | relative_url }}). $$V = IR$$, $$R = \rho L/A$$, 전력 |
| NOTE 41-05-03 | [Kirchhoff 법칙]({{ '/notes/kirchhoff-laws/' | relative_url }}). 직렬과 병렬로 줄일 수 없는 회로의 풀이 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-circuit.js' | relative_url }}"></script>
