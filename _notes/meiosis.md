---
note: "51-10-02"
subject: Biology
order: 16
date: 2026-11-30
title: "감수분열"
tags: [Biology, Cell Division, Meiosis, Chromosome, Crossing Over, JavaScript, Simulation]
description: "감수분열은 DNA 복제 한 번 뒤 분열이 두 번 일어난다. 감수 1분열에서 상동 염색체가 갈라져 핵상이 2n에서 n이 되고, 감수 2분열에서 자매 염색 분체가 갈라져 DNA가 2c에서 1c가 된다. 사람 세포로는 염색체 46 → 23 → 23, 염색 분체 92 → 46 → 23이다."
prerequisites: [mitosis]
---

NOTE 51-10-02 · 감수분열
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 감수분열(meiosis)의 각 시기에서 세포 하나의 염색체 수, 염색 분체 수, DNA 양, 핵상을 센다.
2. 체세포분열과 다른 두 지점, 감수 1분열의 상동 염색체 분리와 교차(crossing over)를 보인다.

### B. 적용 범위

1. 세는 규칙은 NOTE 51-10-01 의 3.A 를 그대로 쓴다.
2. 그림은 2n = 4 모형 세포(긴 쌍 A, 짧은 쌍 B, 모계 빨강, 부계 파랑)를 쓴다. 교차는 쌍마다 한 번 그렸다.
3. 감수 1분열과 2분열 사이의 간기(interkinesis)는 따로 그리지 않는다. 이 시기에는 S기가 없다.

### C. 결과 요약

1. 감수 1분열: 상동 염색체가 갈라진다. 염색체 4 → 2, 핵상 2n → n, DNA 4c → 2c.
2. 감수 2분열: 자매 염색 분체가 갈라진다. 염색체 수는 2로 같고 DNA 2c → 1c.
3. 결과는 핵상 n인 세포 4개이며, 교차 때문에 서로 유전적으로 다르다.

## 2. 준비 정보

### A. 필요한 개념

1. 염색체·염색 분체·DNA 양을 세는 규칙 (NOTE 51-10-01).
2. 상동 염색체와 핵상.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 염색체 모형과 단계별 개수를 그 자리에서 그림 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-bio.js`]({{ '/assets/js/notesviz-bio.js' | relative_url }}) | 애니메이션 코드. `meiosis-counts` 장면이 이 노트의 그림이다. |

## 3. 절차

### A. 감수 1분열 전: 간기

1. G1기: 염색체 4개, 염색 분체 4개, 2c, 2n.
2. S기: DNA를 한 번만 복제한다. 염색 분체 8개, 4c가 되고 염색체는 4개 그대로다.

### B. 감수 1분열: 상동 염색체의 분리

1. 전기 I: 상동 염색체가 붙어 2가 염색체(bivalent, 4분 염색체 tetrad)를 만든다. 이를 접합(synapsis)이라 한다.
   1. 2가 염색체 하나는 염색체 2개, 염색 분체 4개다. 모형에는 2가 염색체 2개, 곧 염색체 4개가 있다.
   2. 상동 염색체의 비자매 염색 분체끼리 일부를 바꾼다(교차). 바꾼 자리는 키아즈마(chiasma)로 보인다.
2. 중기 I: 2가 염색체가 적도판에 늘어선다. 상동 염색체는 서로 반대 극을, 자매 염색 분체는 같은 극을 향한다.
3. 후기 I: 상동 염색체가 양극으로 갈라진다. 자매 염색 분체는 동원체에서 붙은 채 움직이므로 세포 하나의 개수는 변하지 않는다.
4. 말기 I·세포질 분열: 딸세포 2개가 각각 염색체 2개, 염색 분체 4개, 2c를 받는다. 상동 염색체가 한 쌍씩 없으므로 핵상은 n이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
감수 1분열 뒤 세포는 핵상이 n이지만 DNA는 2c다. 각 염색체가 아직 염색 분체 2개로 되어 있기 때문이다. "n이면 1c"로 세면 틀린다.
</div>

### C. 감수 2분열: 자매 염색 분체의 분리

1. 전기 II·중기 II: DNA 복제 없이 바로 분열한다. 자매 염색 분체가 체세포분열처럼 반대 극을 향한다.
2. 후기 II: 자매 염색 분체가 갈라져 각각 염색체가 된다. 세포질 분열 전 세포 하나에 염색체 4개, 염색 분체 4개, 2c다.
3. 말기 II·세포질 분열: 세포 4개가 각각 염색체 2개, 염색 분체 2개, 1c, n이 된다.

<figure>
<div class="nv-player" data-nv="meiosis-counts" aria-label="A model cell with 2n = 4 goes through G1, S, G2 and the stages of meiosis I and II. Homologous chromosomes pair in prophase I and exchange tips between non-sister chromatids, homologues separate in anaphase I, sisters separate in anaphase II, and four haploid cells result. Numbered badges count centromeres, a panel gives chromosomes, chromatids, DNA content and ploidy for the model and for human cells, and a step chart traces the counts per cell."></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 감수분열의 단계별 개수. 번호는 동원체를 센 것이고, 주황 원은 키아즈마다. 아래 그래프의 실선(염색 분체 수)은 오른쪽 축의 DNA 양과 같은 선이다. 세포가 둘 이상이면 굵은 테두리의 세포를 센다. 마지막 세포 4개는 교차 때문에 색 구성이 모두 다르다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
중기 I에서 쌍마다 어느 쪽이 어느 극을 향할지는 독립적으로 정해진다(독립 분리). 그림은 A쌍의 모계와 B쌍의 부계를 같은 쪽에 둔 한 경우다. 사람은 23쌍이므로 교차를 빼고도 2²³(약 840만) 가지 조합이 나온다.
</div>

## 4. 시험 및 검사

### A. 사람 세포(2n = 46)의 값

| 시기 | 염색체 | 염색 분체 | DNA | 핵상 |
|---|---|---|---|---|
| G1기 | 46 | 46 | 2c | 2n |
| G2기 ~ 후기 I | 46 | 92 | 4c | 2n |
| 말기 I 뒤 ~ 중기 II | 23 | 46 | 2c | n |
| 후기 II (세포질 분열 전) | 46 | 46 | 2c | n + n |
| 말기 II 뒤 | 23 | 23 | 1c | n |

### B. 체세포분열과 비교

| 항목 | 체세포분열 | 감수분열 |
|---|---|---|
| DNA 복제 | 1회 | 1회 |
| 분열 | 1회 | 2회 |
| 상동 염색체 접합·교차 | 없음 | 전기 I |
| 염색체 수가 반으로 주는 때 | 없음 | 말기 I 세포질 분열 |
| 자매 염색 분체 분리 | 후기 | 후기 II |
| 결과 | 2n 세포 2개, 어미와 같음 | n 세포 4개, 서로 다름 |

1. 두 분열 모두 DNA 양은 S기에만 늘고, 세포질 분열에서만 준다.
2. 후기 II의 세포는 체세포분열 후기와 같은 일을 하지만, 시작이 n 세포이므로 개수가 반이다.

## 5. 종료

### A. 결과 정리

1. 감수 1분열은 상동 염색체를 나눠 핵상을 2n에서 n으로 줄인다. DNA는 4c에서 2c가 된다.
2. 감수 2분열은 자매 염색 분체를 나눠 DNA를 2c에서 1c로 줄인다. 핵상은 n 그대로다.
3. 교차와 독립 분리 때문에 감수분열의 결과 세포 4개는 서로 다르다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax 11.1 | OpenStax. (2018). *Biology 2e*, 11.1 The Process of Meiosis. <https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis> |
| <span id="ref-2">[2]</span> | OpenStax 10.1 | OpenStax. (2018). *Biology 2e*, 10.1 Cell Division (사람 염색체 수). <https://openstax.org/books/biology-2e/pages/10-1-cell-division> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 51-10-01 | [체세포분열]({{ '/notes/mitosis/' | relative_url }}) |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-bio.js' | relative_url }}"></script>
