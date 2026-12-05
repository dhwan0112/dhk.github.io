---
note: "51-10-01"
subject: Biology
order: 15
date: 2026-11-30
title: "체세포분열"
tags: [Biology, Cell Division, Mitosis, Chromosome, JavaScript, Simulation]
description: "염색체 수는 동원체 수, 염색 분체 수는 DNA 분자 수로 센다. 체세포분열에서 DNA는 S기에 2c에서 4c로 늘고, 염색체 수는 후기에 자매 염색 분체가 갈라질 때만 두 배가 된다. 사람 세포로는 46 → 92 → 46이다."
related: [meiosis]
---

NOTE 51-10-01 · 체세포분열
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 세포 주기의 각 시기에서 세포 하나에 든 염색체 수, 염색 분체 수, DNA 양을 세는 규칙을 정한다.
2. 그 규칙을 체세포분열(mitosis)의 간기, 전기, 중기, 후기, 말기에 적용한다.

### B. 적용 범위

1. 진핵세포의 핵 DNA만 다룬다. 미토콘드리아·엽록체 DNA는 세지 않는다.
2. 그림은 2n = 4인 모형 세포를 쓴다. 긴 상동 염색체 쌍 A와 짧은 쌍 B가 있고, 모계는 빨강, 부계는 파랑이다.
3. 전중기(prometaphase)는 전기에 포함해 4단계로 다룬다.

### C. 결과 요약

1. 염색체 수 = 동원체 수, 염색 분체 수 = DNA 분자 수, DNA 양(c) = 염색 분체 수 ÷ n.
2. DNA 양은 S기에 2c → 4c, 세포질 분열 뒤 2c로 돌아온다.
3. 염색체 수는 후기에만 2배(사람 92개)가 되고, 세포질 분열 뒤 46개로 돌아온다.

## 2. 준비 정보

### A. 필요한 개념

1. 상동 염색체: 크기와 유전자 자리가 같은 모계·부계 염색체 한 쌍.
2. 핵상: 세포 하나에 든 염색체 세트 수. 세트가 둘이면 2n, 하나면 n.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 염색체 모형과 단계별 개수를 그 자리에서 그림 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-bio.js`]({{ '/assets/js/notesviz-bio.js' | relative_url }}) | 애니메이션 코드. `chromosome-count-rules`, `mitosis-counts` 장면이 이 노트의 그림이다. |

## 3. 절차

### A. 세는 규칙

1. 염색체 수는 동원체 수로 센다. 복제된 염색체도 동원체가 하나이므로 1개다.
2. 염색 분체 수는 DNA 이중 나선 분자 수로 센다. 복제되지 않은 염색체는 염색 분체 1개, 복제된 염색체는 2개다.
3. DNA 양은 염색 분체 수에 비례한다. 2n = 4 모형에서는 염색 분체 2개가 1c[[1]](#ref-1)다.

$$\text{DNA 양 (c)} = \frac{\text{염색 분체 수}}{n}$$

<figure>
<div class="nv-player" data-nv="chromosome-count-rules" aria-label="Four cases of counting: an unreplicated chromosome has 1 chromosome, 1 chromatid and 1 DNA molecule; a replicated chromosome 1, 2 and 2; a synapsed homologous pair 2, 4 and 4; separated sister chromatids 2, 2 and 2. Black discs mark centromeres and orange tags mark chromatids."></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 네 가지 모양에서 세는 법. 검은 원(동원체)의 수가 염색체 수, 주황 번호표의 수가 염색 분체 수다.</figcaption>
</figure>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
복제된 염색체(X 모양)를 2개로 세면 염색체 수가 두 배로 틀린다. 동원체가 하나면 염색체 하나다.
</div>

### B. 세포 주기에 적용

1. G1기: 염색체 4개, 염색 분체 4개, 2c, 2n.
2. S기: DNA가 복제되어 염색 분체가 8개, DNA가 4c가 된다. 동원체 수는 그대로라 염색체는 4개다.
3. 전기·중기: 염색체가 응축해 보이게 될 뿐 개수는 G2기와 같다. 상동 염색체는 짝을 짓지 않는다.
4. 후기: 자매 염색 분체가 동원체에서 갈라져 각각 염색체가 된다. 세포질 분열 전까지 세포 하나에 염색체 8개, 염색 분체 8개, 4c다.
5. 말기·세포질 분열: 두 딸세포가 각각 염색체 4개, 2c, 2n을 받는다. 어미 세포의 G1기와 같다.

<figure>
<div class="nv-player" data-nv="mitosis-counts" aria-label="A model cell with 2n = 4 goes through G1, S, G2, prophase, metaphase, anaphase and telophase with cytokinesis. Numbered badges count centromeres at each stage, a panel gives chromosomes, chromatids, DNA content and ploidy for the model and for human cells, and a step chart traces chromosome and chromatid number per cell."></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 체세포분열의 단계별 개수. 번호는 동원체를 센 것이다. 아래 그래프의 실선(염색 분체 수)은 오른쪽 축의 DNA 양과 같은 선이다. 세포가 둘 이상이면 굵은 테두리의 세포를 센다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
후기의 핵상은 "2n + 2n"으로 적었다. 양극으로 가는 두 무리가 각각 완전한 2n 세트다. 교재에 따라 후기 세포 전체를 4n으로 적기도 하므로 문제의 정의를 먼저 확인한다.
</div>

## 4. 시험 및 검사

### A. 사람 세포(2n = 46)의 값

| 시기 | 염색체 | 염색 분체 | DNA | 핵상 |
|---|---|---|---|---|
| G1기 | 46 | 46 | 2c | 2n |
| G2기 ~ 중기 | 46 | 92 | 4c | 2n |
| 후기 (세포질 분열 전) | 92 | 92 | 4c | 2n + 2n |
| 말기 뒤 딸세포 | 46 | 46 | 2c | 2n |

1. 사람 체세포는 염색체 46개(상동 염색체 23쌍), 생식세포는 23개다(OpenStax 10.1 [[2]](#ref-2)).
2. 모형 값에 23/2를 곱하면 위 표가 된다. 그림 2의 아래 줄이 이 값이다.

<div class="amm-caution" markdown="1">
<span class="amm-label">주의</span>
문제집의 "DNA 상대량"은 기준이 정해져 있지 않다. 이 노트는 G1기 2n 세포를 2c로 둔다. 다른 기준(G1기 = 1 등)을 쓰는 자료와 비교할 때는 축의 기준값부터 맞춘다.
</div>

## 5. 종료

### A. 결과 정리

1. 염색체는 동원체로, 염색 분체는 DNA 분자로 센다.
2. DNA 양은 S기에만 늘고 세포질 분열에서만 준다.
3. 염색체 수는 후기에만 늘며, 체세포분열 전후의 딸세포는 어미 세포와 같은 2n이다.
4. 감수분열은 같은 규칙으로 세되, 복제 한 번 뒤 분열이 두 번 일어난다(NOTE 51-10-02).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | 1c | 복제되지 않은 염색체 한 세트(n)의 DNA 양. C값(C-value)의 정의를 따른다 |
| <span id="ref-2">[2]</span> | OpenStax 10.1 | OpenStax. (2018). *Biology 2e*, 10.1 Cell Division. <https://openstax.org/books/biology-2e/pages/10-1-cell-division> |
| <span id="ref-3">[3]</span> | OpenStax 10.2 | OpenStax. (2018). *Biology 2e*, 10.2 The Cell Cycle. <https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle> |
| <span id="ref-4">[4]</span> | Swift | Swift, H. (1950). The constancy of desoxyribose nucleic acid in plant nuclei. *PNAS* 36, 643–654. C값 표기의 출처. <span class="ref-unverified">(원문 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 51-10-02 | [감수분열]({{ '/notes/meiosis/' | relative_url }}) |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-bio.js' | relative_url }}"></script>
