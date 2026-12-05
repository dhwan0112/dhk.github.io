---
note: "47-10-01"
subject: Physics
order: 31
date: 2026-12-02
title: "Chadwick 중성자 실험"
tags: [Physics, Nuclear Physics, Neutron, Elastic Collision, JavaScript, Simulation]
description: "폴로늄 알파 입자를 맞은 베릴륨에서 나오는 투과성 방사선은 파라핀에서 최대 3.3 × 10⁹ cm/s(5.7 MeV)의 양성자를, 질소에서 4.7 × 10⁸ cm/s의 되튐 원자를 만든다. 이를 감마선의 Compton 되튐으로 보면 양성자에는 55 MeV, 질소에는 90 MeV의 양자가 필요해 서로 맞지 않고, 핵반응이 낼 수 있는 14 MeV도 넘는다. 질량 M인 중성 입자의 탄성 충돌로 보면 두 속력의 비 (M + 14)/(M + 1) = 7.0에서 M = 1.16이 나온다."
prerequisites: [rutherford-scattering-nuclear-vs-plum-pudding]
related: [radioactive-decay, maxwell-boltzmann-distribution-from-collisions]
---

NOTE 47-10-01 · Chadwick 중성자 실험
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 폴로늄의 알파 입자를 맞은 베릴륨이 내는 투과성 방사선이 파라핀에서 양성자를 쳐 내는 실험(Chadwick, 1932 [[1]](#ref-1)[[2]](#ref-2))의 장치와 측정값을 정리한다.
2. 이 방사선을 감마선(양자)으로 보면 에너지와 운동량 보존에 어긋나는 까닭을 Compton 되튐 식으로 계산한다.

$$T_{\max} = \frac{2(h\nu)^2}{mc^2 + 2h\nu}$$

3. 질량 $$M$$인 중성 입자의 탄성 충돌로 보면 수소와 질소의 되튐 속력에서 $$M$$이 정해지는 과정을 따라간다.

$$\frac{u_p}{u_N} = \frac{M + 14}{M + 1}$$

4. Chadwick이 논문에 적은 수치를 같은 식으로 다시 계산해 맞춰 보고, 현재의 질량값과 비교한다.

### B. 적용 범위

1. 측정값은 Chadwick의 1932년 논문 두 편과 1935년 Nobel 강연 [[5]](#ref-5)에 실린 값을 그대로 쓴다. 이 노트에서 새로 측정하거나 시뮬레이션한 값은 없다.
2. 충돌은 정지한 원자핵과의 정면 탄성 충돌만 다룬다. 최대 되튐 속력은 정면 충돌에서 나오므로, 측정한 최대 속력과 비교하는 데는 이것으로 충분하다.
3. 속력이 $$0.11c$$ 이하이므로 입자의 운동은 비상대론 식으로 계산한다. 양자의 되튐(3.B)만 상대론 식을 쓴다.
4. 중성자의 내부 구조, 핵력, 중성자 포획과 핵변환은 다루지 않는다.

### C. 결과 요약

1. 베릴륨 방사선은 2 cm 두께의 납을 지나도 계수기의 편향 수가 거의 줄지 않는다. 계수기 앞에 2 mm 두께의 파라핀을 두면 편향 수가 뚜렷하게 는다(그림 1).
2. 파라핀에서 나온 입자는 양성자이고, 공기 중 최대 비정이 40 cm를 조금 넘는다. 최대 속력은 $$3.3 \times 10^9$$ cm/s, 에너지는 5.7 MeV다.
3. 양자의 Compton 되튐으로 5.7 MeV의 양성자를 만들려면 55 MeV의 양자가 필요하다. 같은 양자는 질소 원자에 0.46 MeV까지만 줄 수 있는데, 관측된 질소 되튐 원자는 1.2 MeV에 이르고 여기에는 90 MeV의 양자가 필요하다(그림 2).
4. $$\mathrm{Be^9}$$가 알파 입자를 잡아 $$\mathrm{C^{13}}$$이 되면서 낼 수 있는 양자는 14 MeV 이하다. 55 MeV도 90 MeV도 나올 수 없다.
5. 질량 1, 속력 $$3.3 \times 10^9$$ cm/s인 중성 입자는 정면 충돌에서 수소에 $$3.3 \times 10^9$$ cm/s, 질소에 $$4.4 \times 10^8$$ cm/s를 준다(그림 3). 측정값 $$4.7 \times 10^8$$ cm/s와 10 % 안에서 맞는다.
6. 두 되튐 속력의 비 7.02에서 $$M = 1.16$$이 나온다(Chadwick의 값 1.15). 질소 속력의 오차 10 %를 넣으면 0.91에서 1.42 사이다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. 운동량과 운동 에너지 보존, 1차원 탄성 충돌.
2. 원자핵과 알파 입자(NOTE 31-10-01).
3. 광자의 에너지 $$h\nu$$와 운동량 $$h\nu/c$$, 상대론의 $$E^2 = (pc)^2 + (mc^2)^2$$.
4. 질량 결손과 $$E = mc^2$$. 원자 질량 단위 1 u는 931.494 MeV에 해당한다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 충돌 속력, 질량 곡선, Compton 되튐 곡선을 페이지를 열 때 계산해 SVG로 그린다 |
| Python | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-nuclear.js`]({{ '/assets/js/notesviz-nuclear.js' | relative_url }}) | `chadwick-apparatus`, `chadwick-recoil`, `chadwick-mass`, `chadwick-quantum` 장면이 이 노트의 그림이다. |

## 3. 절차

### A. 장치와 관측

1. 1930년 Bothe[[7]](#ref-7)와 Becker는 폴로늄의 알파 입자를 맞은 가벼운 원소, 특히 베릴륨에서 투과력이 큰 방사선이 나온다는 것을 보였다. 당시에는 감마선으로 여겼다.
2. 1932년 초 Curie[[8]](#ref-8)와 Joliot은 이 방사선이 파라핀처럼 수소가 든 물질에서 양성자를 쳐 낸다는 것을 발견했다. 양성자의 속력은 약 $$3 \times 10^9$$ cm/s였고, 두 사람은 이를 양자의 Compton 되튐으로 해석해 양자 에너지를 약 50 MeV로 추정했다.
3. Chadwick의 선원은 은 원판(지름 1 cm)에 입힌 폴로늄이다. 지름 2 cm의 베릴륨 원판 바로 앞에 두고, 둘을 진공으로 뺄 수 있는 작은 용기에 넣었다.
4. 검출기는 작은 이온화 상자를 증폭기에 이은 계수기다. 이온을 많이 만드는 입자가 상자에 들어오면 오실로그래프가 한 번 편향하고, 편향의 크기는 상자 안에서 생긴 이온 수에 비례한다.
5. 선원 용기를 상자에서 3 cm 거리에 두면 편향이 1분에 약 4번 생긴다. 그 사이에 2 cm 두께의 납을 넣어도 편향 수는 거의 같다. 이 편향은 상자 안 공기의 질소 원자가 방사선에 맞아 되튄 것이다.
6. 상자 바로 앞에 약 2 mm 두께의 파라핀 판을 두면 편향 수가 뚜렷하게 는다. 파라핀에서 나온 입자가 상자로 들어오기 때문이다.
7. 파라핀과 상자 사이에 알루미늄 박을 겹쳐 가며 편향 수를 세면 입자의 비정이 나온다. 최대 비정은 공기 40 cm를 조금 넘는다. 편향의 크기를 같은 비정의 양성자와 비교하면 이 입자는 양성자다.
8. 양성자의 비정과 속력의 관계에서 최대 속력과 에너지가 나온다.

$$u_p = 3.3 \times 10^9\ \mathrm{cm/s}, \qquad T_p = 5.7\ \mathrm{MeV}$$

9. 파라핀 대신 리튬, 베릴륨, 붕소, 탄소, 질소를 두거나 상자를 수소, 헬륨, 질소, 산소, 아르곤으로 채워도 편향이 생긴다. 이때 나오는 입자는 비정이 몇 mm로 짧고 이온을 많이 만든다. 방사선에 맞은 원소의 되튐 원자다.
10. 팽창 상자(안개상자)에서 찍은 질소 되튐 원자의 비정은 최대 3.5 mm이고(Feather [[3]](#ref-3)), 이는 속력 $$4.7 \times 10^8$$ cm/s에 해당한다.

<figure>
<div class="nv-player" data-nv="chadwick-apparatus" aria-label="Animation: alpha particles from a polonium disc strike a beryllium disc inside an evacuated vessel; a neutral radiation leaves the beryllium and crosses an ionisation chamber connected to an amplifier; with no screen and with 2 cm of lead in the path the record shows the same few tall deflections from nitrogen recoil atoms; when a 2 mm sheet of paraffin wax is placed in front of the chamber, protons leave the wax and the record shows many more deflections"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 선원 용기(Po, Be), 가림판, 이온화 상자와 오실로그래프 기록. 납을 넣어도 질소 되튐 원자에 의한 편향 수는 그대로이고, 파라핀을 두면 양성자에 의한 편향이 더해진다. 편향의 개수와 높이는 대소 관계만 나타낸 것이고 측정 기록이 아니다.</figcaption>
</figure>

### B. 양자 가설의 검토

1. 방사선이 에너지 $$h\nu$$인 양자라고 가정한다. 양자가 정지한 질량 $$m$$의 입자에 가장 큰 에너지를 주는 것은 정반대 방향으로 되돌아 나갈 때다. 되돌아 나간 양자의 에너지를 $$h\nu'$$, 입자의 운동 에너지와 운동량을 $$T$$, $$p$$라 한다.
2. 에너지 보존과 운동량 보존은 다음과 같다.

$$h\nu - h\nu' = T, \qquad h\nu + h\nu' = pc$$

3. 입자의 $$pc = \sqrt{T^2 + 2Tmc^2}$$를 넣고 두 식을 더하면, 되튐 에너지 $$T$$를 주는 데 필요한 양자 에너지가 나온다.

$$h\nu = \frac{1}{2}\left(T + \sqrt{T^2 + 2Tmc^2}\right)$$

4. 이 식을 $$T$$에 대해 풀면 1.A.2의 식이 된다. Chadwick이 논문에 쓴 식 $$\dfrac{2}{2 + mc^2/h\nu}\,h\nu$$와 같다.
5. 양성자($$mc^2 = 938.3$$ MeV)가 5.7 MeV를 얻으려면 $$h\nu = 54.6$$ MeV가 필요하다. Chadwick은 55 MeV로 적었다.
6. 55 MeV의 양자가 질소 원자($$mc^2 = 13\,044$$ MeV)에 줄 수 있는 에너지는 최대 0.46 MeV다. 이온 한 쌍에 35 eV가 든다고 하면 이온은 13,000쌍 이하여야 한다.
7. 관측된 질소 되튐 원자 가운데에는 이온을 30,000쌍에서 40,000쌍 만드는 것이 있다. 팽창 상자에서 본 비정으로는 속력이 $$4 \times 10^8$$ cm/s 이상, 에너지가 약 1.2 MeV다.
8. 질소가 1.2 MeV를 얻으려면 $$h\nu = 89$$ MeV가 필요하다. 맞은 원자가 무거울수록 더 큰 양자 에너지를 가정해야 하고, 하나의 $$h\nu$$로 두 관측을 함께 설명할 수 없다.
9. 양자의 에너지원도 모자란다. 가장 많은 에너지가 나오는 과정은 $$\mathrm{Be^9}$$가 알파 입자를 잡아 $$\mathrm{C^{13}}$$이 되는 것이다. 당시의 질량 결손 값으로 이때 나올 수 있는 양자는 14 MeV 이하였다.
10. 관측된 양성자 산란의 빈도도 Klein–Nishina 식이 양자에 대해 예측하는 값보다 수천 배 크다.

<figure>
<div class="nv-player" data-nv="chadwick-quantum" aria-label="Animation: largest recoil energy that a quantum of energy h nu can give to a hydrogen nucleus and to a nitrogen nucleus, for h nu from 0 to 100 MeV; the observed 5.7 MeV protons need 55 MeV and the observed 1.2 MeV nitrogen recoils need 89 MeV, while the capture of an alpha particle by beryllium-9 can give at most 14 MeV; a cursor sweeps the quantum energy and the readout lists both recoil energies"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 에너지 \(h\nu\)인 양자가 수소와 질소 원자핵에 줄 수 있는 최대 되튐 에너지. 점선은 관측값이고, 빈 원은 그 값을 내는 데 필요한 \(h\nu\)다. 회색 띠는 \(\mathrm{Be^9} + \alpha \to \mathrm{C^{13}}\)이 낼 수 있는 14 MeV 이하의 범위다.</figcaption>
</figure>

### C. 중성 입자의 탄성 충돌

1. 방사선이 질량 $$M$$, 속력 $$V$$인 입자라고 가정한다. 정지한 질량 $$A$$의 원자핵과 정면으로 탄성 충돌하면, 운동량과 운동 에너지 보존에서 충돌 뒤 두 입자의 속력이 정해진다.

$$u_A = \frac{2M}{M + A}\,V, \qquad V' = \frac{M - A}{M + A}\,V$$

2. $$M = A$$이면 $$u_A = V$$, $$V' = 0$$이다. 들어온 입자는 멈추고 맞은 입자가 같은 속력으로 나간다. $$M = 1$$이라면 양성자의 최대 속력이 곧 들어온 입자의 최대 속력이다.

$$V = 3.3 \times 10^9\ \mathrm{cm/s}$$

3. 같은 입자가 질소($$A = 14$$)에 주는 최대 속력은 $$2V/15 = 4.4 \times 10^8$$ cm/s다. 에너지로 1.4 MeV, 이온 약 40,000쌍에 해당하고, 3.B.7의 관측과 맞는다. 아르곤($$A = 40$$)에는 0.54 MeV를 준다.
4. 맞은 원자핵이 가져가는 에너지의 비율은 다음과 같다.

$$\frac{T_A}{T} = \frac{4MA}{(M + A)^2}$$

5. $$M = 1$$일 때 이 비율은 수소 1, 탄소 0.28, 질소 0.25, 납 0.019다. 질량이 같은 수소가 에너지를 가장 많이 받는다. 수소가 많이 든 파라핀에서 빠른 양성자가 나오고, 납에서는 입자가 에너지를 거의 잃지 않는 까닭이다.
6. 전하를 띤 입자는 물질 속 전자와의 충돌로 에너지를 잃는다. 같은 속력의 양성자는 mm 단위 두께의 납에서 멈춘다(Nobel 강연 [[5]](#ref-5)). 베릴륨 방사선은 2 cm의 납을 지나므로 전하가 양성자에 비해 아주 작아야 하고, 0이라고 두는 것이 가장 단순하다.
7. Chadwick은 이 입자를 질량 1, 전하 0인 입자, 중성자(neutron)라고 했다.

<figure>
<div class="nv-player" data-nv="chadwick-recoil" aria-label="Animation: a particle of mass 1 and speed V strikes a hydrogen nucleus and a nitrogen nucleus head-on; with hydrogen the incident particle stops and the proton leaves with the speed V; with nitrogen the incident particle bounces back with 13 V over 15 and the nitrogen nucleus leaves with 2 V over 15"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 질량 1, 속력 \(V\)인 입자(흰 원)가 수소 원자핵과 질소 원자핵에 정면으로 충돌할 때. 수소는 \(V\)를 그대로 받고, 질소는 \(2V/15\)만 받는다. 화살표 길이는 속력에 비례한다.</figcaption>
</figure>

### D. 되튐 속력의 비로 구한 질량

1. $$M$$을 1로 두지 않고 측정에서 구할 수 있다. 3.C.1을 수소와 질소에 쓰면 다음과 같다.

$$u_p = \frac{2M}{M + 1}\,V, \qquad u_N = \frac{2M}{M + 14}\,V$$

2. 두 식의 비에서는 알 수 없는 $$V$$가 사라진다.

$$\frac{u_p}{u_N} = \frac{M + 14}{M + 1}$$

3. 측정값 $$u_p = 3.3 \times 10^9$$ cm/s, $$u_N = 4.7 \times 10^8$$ cm/s를 넣으면 비는 7.02이고, $$M$$에 대해 풀면 다음과 같다.

$$M = \frac{14 - u_p/u_N}{u_p/u_N - 1} = 1.16$$

4. Chadwick은 1.15로 적었다. 질소 되튐 원자의 속력에 10 % 정도의 오차가 있을 수 있다고 보고, 중성자의 질량이 양성자의 질량과 거의 같다고 결론지었다.
5. $$u_N$$을 10 % 올리고 내리면 $$M$$은 1.42와 0.91이 된다. 비가 $$M$$에 따라 천천히 변하는 구간이어서 속력의 오차가 질량에서는 더 크게 나타난다.

<figure>
<div class="nv-player" data-nv="chadwick-mass" aria-label="Animation: ratio of the largest recoil speeds of hydrogen and nitrogen, (M + 14) over (M + 1), against the mass M of the incident particle from 0 to 3; the measured ratio 7.02 with a band for a 10 percent error in the nitrogen speed crosses the curve at M = 1.16, and the band covers M from 0.91 to 1.42; a cursor sweeps M"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. 들어온 입자의 질량 \(M\)에 따른 \(u_p/u_N = (M + 14)/(M + 1)\). 점선은 측정값의 비 7.02, 띠는 \(u_N\)의 오차 10 %에 해당하는 범위다. 곡선과 점선은 \(M = 1.16\)에서 만난다.</figcaption>
</figure>

### E. 핵반응과 중성자의 질량

1. 중성자가 나오는 반응은 다음과 같다. 양성자가 나오는 인공 핵변환과 같은 꼴이고, 양성자 대신 중성자가 나온다.

$$\mathrm{Be^9} + \mathrm{He^4} \to \mathrm{C^{12}} + n^1$$

2. $$\mathrm{Be^9}$$의 질량은 당시 측정되지 않았다. Chadwick은 붕소에서 나오는 같은 방사선을 썼다. 붕소 방사선이 파라핀에서 쳐 낸 양성자의 최대 비정은 공기 16 cm, 속력은 $$2.5 \times 10^9$$ cm/s다.

$$\mathrm{B^{11}} + \mathrm{He^4} \to \mathrm{N^{14}} + n^1$$

3. 질량과 운동 에너지를 함께 쓴 에너지 보존 식에서 중성자의 질량만 미지수다. 운동 에너지는 질량 단위로 적는다.

$$m(\mathrm{B^{11}}) + m(\mathrm{He^4}) + T_\alpha = m(\mathrm{N^{14}}) + m_n + T_N + T_n$$

4. Aston의 질량 $$\mathrm{B^{11}} = 11.00825$$, $$\mathrm{He^4} = 4.00106$$, $$\mathrm{N^{14}} = 14.0042$$와 $$T_\alpha = 0.00565$$, $$T_n = 0.0035$$, $$T_N = 0.00061$$을 넣으면 다음과 같다. 질량의 단위는 $$\mathrm{O^{16}} = 16$$으로 정한 당시의 단위다.

$$m_n = 11.00825 + 4.00106 + 0.00565 - 14.0042 - 0.0035 - 0.00061 = 1.0067$$

5. Chadwick은 질량 측정의 오차를 넣어 중성자의 질량이 1.005에서 1.008 사이일 것이라고 했다. 양성자와 전자의 질량 합 1.0078보다 조금 작으므로, 중성자를 양성자와 전자가 1–2 MeV로 결합한 입자로 보았다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
1935년 Nobel 강연 [[5]](#ref-5)에서 Chadwick은 중수소의 광분해에서 구한 값 1.0085(각주에서는 1.0090)를 제시하고, 수소 원자의 질량 1.0081보다 크므로 자유 중성자가 양성자, 전자, 중성미자로 붕괴할 수 있다고 했다. 같은 강연에서, 양성자와 전자의 결합체라는 처음의 해석은 양자역학과 맞지 않고 가벼운 원자핵의 스핀과 통계도 설명하지 못한다고 했다.
</div>

## 4. 시험 및 검사

### A. 논문의 수치 재계산

Chadwick이 논문에 적은 값을 3절의 식으로 다시 계산했다. 상수는 $$c = 2.998 \times 10^{10}$$ cm/s, 1 u = 931.494 MeV, 양성자 938.272 MeV, $$\mathrm{^{14}N}$$ 원자 13 044 MeV를 썼다.

| 양 | Chadwick | 재계산 |
|---|---|---|
| $$3.3 \times 10^9$$ cm/s인 양성자의 에너지 | 5.7 MeV | 5.68 MeV (상대론 식 5.74 MeV) |
| 양성자 5.7 MeV에 필요한 양자 | 55 MeV | 54.6 MeV |
| 55 MeV 양자가 질소에 주는 최대 에너지 | 0.45 MeV | 0.460 MeV |
| $$4 \times 10^8$$ cm/s인 질소 원자의 에너지 | 약 1.2 MeV | 1.16 MeV |
| 질소 1.2 MeV에 필요한 양자 | 약 90 MeV | 89.1 MeV |
| $$M = 1$$일 때 질소의 최대 속력과 에너지 | $$4.4 \times 10^8$$ cm/s, 1.4 MeV | $$4.40 \times 10^8$$ cm/s, 1.40 MeV |
| $$M = 1$$일 때 아르곤의 최대 에너지 | 0.54 MeV | 0.537 MeV |
| 속력의 비로 구한 $$M$$ | 1.15 | 1.16 |
| 붕소 반응으로 구한 중성자 질량 | 1.0067 | 1.00665 |

1. Nature 편지의 값도 같은 식으로 나온다. 52 MeV 양자가 질소에 줄 수 있는 최대 에너지는 0.41 MeV이고, 편지에는 약 0.4 MeV로 적혀 있다.
2. Nobel 강연 [[5]](#ref-5)에는 $$u_p \approx 3.7 \times 10^9$$ cm/s, $$M = 0.9$$로 적혀 있다. 3.D.3의 식에 $$3.7 \times 10^9$$과 $$4.7 \times 10^8$$을 넣으면 0.89다. 1932년 논문의 1.15와 강연의 0.9는 양성자 속력의 차이에서 온다.

### B. 방출 방향에 따른 속력

1. Chadwick은 선원 용기를 뒤집어, 알파 입자의 진행 방향과 반대쪽으로 나오는 방사선으로 같은 측정을 했다. 양성자의 최대 비정은 약 22 cm, 속력은 $$2.74 \times 10^9$$ cm/s였다.
2. 폴로늄과 베릴륨이 2 mm쯤 떨어져 있어 이 방사선은 180°가 아니라 90°를 조금 넘는 방향으로 나온 것이다. Chadwick은 0° 방향의 속력을 $$3.3 \times 10^9$$ cm/s로 놓고 90° 방향의 속력을 $$2.77 \times 10^9$$ cm/s로 계산했다.
3. 질량 4, 1, 12의 두 물체 반응으로 다시 계산했다. 알파 입자 5.25 MeV에서 0° 방향의 중성자 속력이 $$3.3 \times 10^9$$ cm/s가 되도록 반응의 방출 에너지를 맞추면(0.84 MeV), 90° 방향의 속력은 $$2.77 \times 10^9$$ cm/s다. 논문의 값과 같다.
4. 방출 방향에 따른 속력 차이가 질량을 가진 입자의 반응으로 계산한 값과 맞는다. Chadwick은 이를 중성자 가설을 뒷받침하는 또 하나의 근거로 들었다.

### C. 납에서의 충돌 반지름

1. 1인치(2.54 cm) 두께의 납을 넣으면 질소 되튐 원자 수가 시간당 190에서 166으로 13 % 준다.
2. 납 원자핵에서 거리 $$p$$ 안으로 지나간 중성자가 빔에서 빠진다고 하면 $$\pi p^2 nt = 0.13$$이다. 납의 밀도 11.34 g/cm³, 원자량 207.2에서 $$n = 3.30 \times 10^{22}$$ cm⁻³이고, $$p = 7.0 \times 10^{-13}$$ cm다. 논문의 $$7 \times 10^{-13}$$ cm와 같다.
3. 이 길이는 원자핵 크기 정도다. 중성자는 원자핵에 닿을 만큼 가까이 지나갈 때만 방향이 바뀐다.

### D. 그림 확인

1. 그림 3의 읽음 줄에서 $$u_p/u_N$$이 7.5(= 15/2)인지 본다.
2. 그림 4에서 곡선이 $$M = 1.16$$에서 점선과 만나고, 그때 읽음 줄이 7.01인지 본다.
3. 그림 2에서 $$h\nu = 55$$ MeV일 때 수소 5.8 MeV 이하, 질소 0.46 MeV 이하로 읽히는지 본다.

### E. 실제와 다른 점

1. 현재의 질량값(AME2020 [[11]](#ref-11))으로 중성자는 1.008 665 u, 수소 원자는 1.007 825 u다. 중성자가 0.782 MeV만큼 무겁다. 중성자는 양성자와 전자의 결합체가 아니며, 자유 중성자는 양성자, 전자, 반중성미자로 붕괴한다(NOTE 47-20-01의 3.F).
2. $$\mathrm{^{16}O} = 16$$인 당시의 단위로 옮기면 현재의 중성자 질량은 1.0090, 수소 원자는 1.0081이다. Chadwick의 1.0067은 0.0023 작고, 그가 제시한 범위 1.005–1.008 밖이다.
3. 붕소 반응 식에 들어간 값들도 현재 값과 다르다. 현재 질량으로 $$\mathrm{^{11}B}(\alpha, n)\mathrm{^{14}N}$$의 방출 에너지는 0.158 MeV이고, 5.25 MeV 알파 입자에서 0° 방향 중성자의 에너지는 5.0 MeV다. Chadwick이 쓴 값은 0.0035 질량 단위, 곧 3.3 MeV였다.
4. 현재 질량으로 $$\mathrm{^9Be}(\alpha, n)\mathrm{^{12}C}$$의 방출 에너지는 5.70 MeV다. 5.25 MeV 알파 입자에서 0° 방향 중성자의 에너지는 $$\mathrm{^{12}C}$$가 바닥 상태로 남으면 10.8 MeV, 4.44 MeV의 들뜬 상태<span class="ref-unverified">(준위 에너지 출처 미확인)</span>로 남으면 6.1 MeV다. Chadwick이 읽은 최대 에너지 5.7 MeV는 뒤의 값에 가깝고, 4.B.3에서 맞춘 0.84 MeV는 실제 방출 에너지와 다르다.
5. 양자 가설의 한계로 쓴 14 MeV는 $$\mathrm{Be^9}$$의 질량 결손을 0으로 둔 상한이다. 현재 질량으로 $$\mathrm{^9Be} + \alpha \to \mathrm{^{13}C}$$의 질량 차이는 10.65 MeV다. 알파 입자의 운동 에너지를 더해도 55 MeV에는 미치지 못한다.
6. 그림 1의 편향 기록은 설명을 위한 것이다. 논문에 실린 수는 납이 없을 때 1분에 약 4번이라는 값과, 납을 넣어도 거의 같고 파라핀을 두면 뚜렷이 는다는 서술뿐이다.

## 5. 종료

### A. 결과 정리

1. 베릴륨 방사선은 납을 쉽게 지나면서도 수소에서 5.7 MeV, 질소에서 1.2 MeV 이상의 되튐 원자를 만든다.
2. 양자의 Compton 되튐으로는 두 되튐에 55 MeV와 90 MeV라는 서로 다른 에너지가 필요하고, 어느 쪽도 반응이 낼 수 있는 14 MeV를 넘는다.
3. 질량이 양성자와 거의 같고 전하가 없는 입자의 탄성 충돌로 보면 수소와 질소의 되튐 속력, 방출 방향에 따른 속력 차이, 큰 투과력이 한 가지 가정에서 나온다.
4. 두 되튐 속력의 비에서 구한 질량은 1.16이고, 측정 오차 안에서 양성자의 질량과 같다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Chadwick (Nature) | Chadwick, J. (1932). Possible Existence of a Neutron. *Nature* 129, 312. doi:10.1038/129312a0. 2월 17일 자 편지. 납 흡수 계수 0.3 cm⁻¹, 양성자 속력 3.2 × 10⁹ cm/s, 양자 가설의 한계 14 MeV <span class="ref-unverified">(본문은 학술지 원본이 아니라 전사본으로 확인)</span> |
| <span id="ref-2">[2]</span> | Chadwick (Proc.) | Chadwick, J. (1932). The Existence of a Neutron. *Proc. R. Soc. Lond. A* 136, 692–708. doi:10.1098/rspa.1932.0112. 이 노트의 장치 치수, 비정, 속력, 질량 계산의 출처 <span class="ref-unverified">(본문은 학술지 원본이 아니라 chemteam.info의 전사본으로 확인)</span> |
| <span id="ref-3">[3]</span> | Feather | Feather, N. (1932). The Collisions of Neutrons with Nitrogen Nuclei. *Proc. R. Soc. Lond. A* 136, 709–727. doi:10.1098/rspa.1932.0113. 질소 되튐 원자의 최대 비정 3.5 mm <span class="ref-unverified">(값은 Chadwick의 인용으로만 확인)</span> |
| <span id="ref-4">[4]</span> | Dee | Dee, P. I. (1932). Attempts to Detect the Interaction of Neutrons with Electrons. *Proc. R. Soc. Lond. A* 136, 727–734. doi:10.1098/rspa.1932.0114 <span class="ref-unverified">(값은 Chadwick의 인용으로만 확인)</span> |
| <span id="ref-5">[5]</span> | Nobel 강연 | Chadwick, J. (1935). The Neutron and Its Properties. Nobel Lecture, December 12, 1935. nobelprize.org에 실린 강연문 PDF. $$u_p \approx 3.7 \times 10^9$$ cm/s, $$M = 0.9$$, 중성자 질량 1.0085 |
| <span id="ref-6">[6]</span> | Nobel | The Nobel Prize in Physics 1935. James Chadwick, "for the discovery of the neutron". nobelprize.org/prizes/physics/1935/summary |
| <span id="ref-7">[7]</span> | Bothe & Becker | Bothe, W. & Becker, H. (1930). Künstliche Erregung von Kern-γ-Strahlen. *Z. Phys.* 66, 289–306. doi:10.1007/BF01390908 |
| <span id="ref-8">[8]</span> | Curie & Joliot | Curie, I. & Joliot, F. (1932). *C. R. Acad. Sci. Paris* 194, 273. 파라핀에서 나오는 양성자의 발견 <span class="ref-unverified">(제목과 내용 미확인, 서지는 Chadwick의 각주에서 확인)</span> |
| <span id="ref-9">[9]</span> | Webster | Webster, H. C. (1932). *Proc. R. Soc. Lond. A* 136, 428 <span class="ref-unverified">(제목 미확인, 서지는 Chadwick의 각주에서 확인)</span> |
| <span id="ref-10">[10]</span> | Rutherford | Rutherford, E. (1920). Bakerian Lecture. *Proc. R. Soc. Lond. A* 97, 374. 양성자와 전자가 결합한 중성 입자의 제안 <span class="ref-unverified">(서지는 Chadwick의 각주에서 확인)</span> |
| <span id="ref-11">[11]</span> | AME2020 | Wang, M. et al. The AME 2020 atomic mass evaluation (II). 질량표 mass_1.mas20 (IAEA AMDC). $$n$$ 1.008 664 916, $$\mathrm{^1H}$$ 1.007 825 032, $$\mathrm{^4He}$$ 4.002 603 254, $$\mathrm{^9Be}$$ 9.012 183 06, $$\mathrm{^{11}B}$$ 11.009 305 17, $$\mathrm{^{12}C}$$ 12, $$\mathrm{^{13}C}$$ 13.003 354 835, $$\mathrm{^{14}N}$$ 14.003 074 004, $$\mathrm{^{16}O}$$ 15.994 914 619 u <span class="ref-unverified">(게재지 권·쪽 미확인, 값은 질량표 파일에서 확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 31-10-01 | [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }}). 알파 입자와 원자핵의 충돌, 핵 모형 |
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). 같은 질량의 입자가 탄성 충돌로 에너지를 주고받는 과정 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-nuclear.js' | relative_url }}"></script>
