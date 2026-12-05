---
note: "45-10-01"
subject: Physics
order: 21
date: 2026-12-01
title: "Bloch 정리"
tags: [Physics, Solid State Physics, Band Structure, Quantum Mechanics, JavaScript, Simulation]
description: "주기 퍼텐셜 속 전자의 파동함수는 한 칸 옮기면 위상 e^{ika}만 바뀐다. 그래서 k는 2π/a를 더해도 같은 상태를 가리키고, 에너지는 k의 함수인 띠가 된다. 영역 경계 k = π/a에서는 전자의 파장이 2a가 되어 Bragg 반사가 일어나고 띠 간격이 열린다. 코사인 퍼텐셜에서 계산한 띠 끝 에너지는 Mathieu 방정식의 특성값과 소수 여섯째 자리까지 같다."
prerequisites: [reciprocal-lattice-ewald-sphere, schrodinger-equation]
related: [bragg-law]
---

NOTE 45-10-01 · Bloch 정리
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 주기 $$a$$인 퍼텐셜 $$V(x+a) = V(x)$$ 속에서 Hamiltonian의 고유 상태를 다음 꼴로 고를 수 있음을 보인다(Bloch 정리 [[1]](#ref-1)).

$$\psi_k(x+a) = e^{ika}\,\psi_k(x)
\quad\Longleftrightarrow\quad
\psi_k(x) = e^{ikx}\,u_k(x),\;\; u_k(x+a) = u_k(x)$$

2. 이 정리에서 결정 운동량 $$\hbar k$$, Brillouin 영역, 에너지 띠가 나오는 과정을 따라간다.
3. 영역 경계에서 띠 간격이 열리는 까닭이 Bragg 반사(NOTE 44-10-01)와 같은 조건임을 보인다.

### B. 적용 범위

1. 1차원, 전자 하나(독립 전자 근사), 스핀은 무시한다. 3차원에서는 $$ka$$가 $$\mathbf k\cdot\mathbf R$$로 바뀔 뿐 논리가 같다.
2. 결정은 완전하고, 양 끝은 주기 경계 조건(Born–von Kármán)으로 이어 붙인다.
3. 띠 계산에는 $$V(x) = -2\lvert V_1\rvert\cos(2\pi x/a)$$ 하나만 쓴다. 이온 위치 $$x = na$$가 퍼텐셜의 바닥이다.
4. 이 노트는 물리학 관례 $$\mathbf a_i\cdot\mathbf b_j = 2\pi\delta_{ij}$$를 쓴다. 1차원 역격자 벡터는 $$G = 2\pi n/a$$다. NOTE 44-10-02의 결정학 관례($$\mathbf a^*\cdot\mathbf a = 1$$)와는 $$2\pi$$배 차이다.

### C. 결과 요약

1. Hamiltonian $$H$$와 한 칸 병진 연산자 $$T_a$$는 교환하므로 동시 고유 상태가 있고, $$T_a$$의 고유값은 $$e^{ika}$$ 꼴이다. 칸마다 $$\psi$$는 위상만 $$ka$$씩 돌고 $$\lvert\psi\rvert^2$$는 모든 칸에서 같다(그림 1).
2. $$k$$와 $$k + 2\pi/a$$는 같은 고유값을 주므로 $$k$$는 $$-\pi/a < k \le \pi/a$$(첫째 Brillouin 영역) 안에서만 세면 된다. 길이 $$Na$$인 결정에서 띠 하나에 $$k$$가 $$N$$개 있다(그림 2).
3. 주기 퍼텐셜은 $$k = \pm\pi/a$$와 $$k = 0$$에서 띠 간격을 연다. 첫 간격은 1차 섭동으로 $$2\lvert V_1\rvert$$, 둘째 간격은 2차로 $$\lvert V_1\rvert^2/2E_R$$다(그림 3). 평면파 13개로 푼 띠 끝 에너지는 Mathieu 특성값과 소수 여섯째 자리까지 같다(4.A).
4. $$k = \pi/a$$에서 전자의 파장은 $$2a$$로, Bragg 조건 $$2a\sin 90° = \lambda$$를 만족한다. 띠 1과 띠 2는 이온 위에 쌓인 정상파와 이온 사이에 쌓인 정상파가 되고, 둘의 에너지 차가 간격이다(그림 4).

## 2. 준비 정보

### A. 필요한 개념

1. 역격자와 역격자 벡터(NOTE 44-10-02), Bragg 법칙(NOTE 44-10-01).
2. 시간에 무관한 Schrödinger 방정식(NOTE 46-07-01의 3.G), 교환하는 연산자의 동시 고유 상태.
3. 주기 함수의 Fourier 급수, 대칭 행렬의 고유값 문제.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 평면파 13개 행렬의 고유값·고유벡터를 페이지를 열 때 계산해 SVG로 그린다 |
| SciPy `scipy.special.mathieu_a`, `mathieu_b` | 4.A의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-solid.js`]({{ '/assets/js/notesviz-solid.js' | relative_url }}) | `bloch-phase`, `zone-folding`, `band-gap`, `zone-boundary-waves` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 병진 연산자와 Bloch 정리 {#a-병진-연산자와-블로흐-정리}

1. 한 칸 병진 연산자를 $$T_a\psi(x) = \psi(x+a)$$로 정의한다.
2. 운동 에너지 항은 $$x$$를 옮겨도 그대로이고, $$V(x+a) = V(x)$$이므로 $$T_a H = H T_a$$다. 교환하는 두 연산자는 동시 고유 상태를 가진다. 그래서 $$H\psi = E\psi$$이면서 $$T_a\psi = \lambda\psi$$인 $$\psi$$를 고를 수 있다.
3. 길이 $$L = Na$$인 결정에 주기 경계 조건 $$\psi(x + Na) = \psi(x)$$를 둔다. $$T_a$$를 $$N$$번 걸면 제자리이므로 $$\lambda^N = 1$$이다.

$$\lambda = e^{ika}, \qquad k = \frac{2\pi}{Na}\,n, \quad n = 0, 1, \dots, N-1$$

4. $$u_k(x) = e^{-ikx}\psi_k(x)$$로 두면 $$u_k(x+a) = e^{-ik(x+a)}e^{ika}\psi_k(x) = u_k(x)$$다. 곧 $$\psi_k = e^{ikx}u_k$$이고 $$u_k$$는 격자 주기를 가진다.
5. $$\lvert\psi_k(x+a)\rvert^2 = \lvert\psi_k(x)\rvert^2$$이다. 전자 밀도는 모든 칸에서 같고, 칸마다 다른 것은 위상뿐이다.

<figure>
<div class="nv-player" data-nv="bloch-phase" aria-label="Animation: the lowest-band Bloch wave in a cosine potential over eight cells while k goes from 0 to pi/a; the real part of psi changes from cell to cell, the phase arrows at the ions turn by ka per cell, and the density |psi|^2 stays the same in every cell"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 코사인 퍼텐셜(\(\lvert V_1\rvert = 0.6\,E_R\))의 가장 낮은 띠에서 \(k\)를 0에서 \(\pi/a\)까지 바꾼 Bloch 함수. 가운데 화살표는 이온 위치에서의 \(\psi(na)/\psi(0)\)로, 칸마다 \(ka\)씩 돈다. 아래 \(\lvert\psi\rvert^2\)는 어느 \(k\)에서나 칸마다 같다. \(k = \pi/a\)에서는 위상이 칸마다 180° 바뀌어 \(\mathrm{Re}\,\psi\)의 부호가 번갈아 뒤집힌다.</figcaption>
</figure>

### B. 결정 운동량과 Brillouin 영역 {#b-결정-운동량과-브릴루앙-영역}

1. $$k$$에 역격자 벡터 $$G = 2\pi m/a$$를 더해도 $$e^{i(k+G)a} = e^{ika}$$다. $$T_a$$의 고유값이 같으므로 $$k$$와 $$k+G$$는 같은 상태를 가리킨다. 실제로 $$\psi = e^{i(k+G)x}\,[e^{-iGx}u]$$로 쓰면 대괄호 안도 격자 주기 함수다.
2. 그래서 $$k$$는 첫째 Brillouin 영역 $$-\pi/a < k \le \pi/a$$ 안에서만 세면 된다. 3.A.3의 $$n$$이 $$0, \dots, N-1$$이므로 영역 안의 $$k$$는 $$N$$개, 곧 띠 하나에 상태가 $$N$$개(스핀을 넣으면 $$2N$$개) 있다.
3. 같은 $$k$$에 고유 상태가 여럿 있고, 에너지 순서대로 띠 번호 $$n$$을 붙인다. $$E_n(k)$$가 띠 구조다.
4. $$\hbar k$$를 결정 운동량이라 한다. $$\psi_k$$는 운동량 연산자 $$-i\hbar\,d/dx$$의 고유 상태가 아니므로(3.C.1처럼 여러 평면파의 합이다) $$\hbar k$$는 전자의 운동량 자체와 다르다.

<figure>
<div class="nv-player" data-nv="zone-folding" aria-label="Animation: the free-electron parabola E = hbar^2 k^2 / 2m from minus 3 pi/a to 3 pi/a; the pieces outside the first Brillouin zone slide by multiples of 2 pi/a into the zone and stack as higher bands"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 퍼텐셜이 0일 때의 포물선 \(E = \hbar^2k^2/2m\)을 영역 밖 조각마다 \(G = \pm 2\pi/a\)만큼 옮겨 첫째 Brillouin 영역(음영) 안에 접은 것. 상태와 에너지는 그대로이고 이름 \(k\)만 바뀐다. 접힌 조각이 위 띠가 된다.</figcaption>
</figure>

### C. 평면파 전개로 띠 구하기

1. $$u_k$$는 격자 주기 함수이므로 $$e^{iGx}$$의 Fourier 급수로 쓸 수 있다.

$$\psi_k(x) = \sum_m c_m\, e^{i(k + G_m)x}, \qquad G_m = \frac{2\pi m}{a}$$

2. 퍼텐셜도 $$V(x) = \sum_G V_G e^{iGx}$$로 쓴다. 이 노트의 퍼텐셜은 $$V_{\pm 2\pi/a} = -\lvert V_1\rvert$$만 0이 아니다. Schrödinger 방정식에 넣고 $$e^{i(k+G_m)x}$$의 계수를 비교하면 중심 방정식이 된다.

$$\frac{\hbar^2 (k+G_m)^2}{2m_e}\,c_m - \lvert V_1\rvert\,(c_{m-1} + c_{m+1}) = E\,c_m$$

3. 에너지 단위를 영역 경계의 자유 전자 에너지 $$E_R = \hbar^2\pi^2/2m_e a^2$$로 잡는다. $$a = 3$$ Å이면 $$E_R = 3.810 \times \pi^2/9 = 4.18$$ eV다 [[6]](#ref-6). $$m = -6, \dots, 6$$의 평면파 13개로 자른 $$13\times 13$$ 대칭 행렬을 $$k$$마다 대각화한다.
4. $$z = \pi x/a$$로 바꾸면 이 방정식은 Mathieu 방정식 $$y'' + (A - 2q\cos 2z)\,y = 0$$이 된다($$A = E/E_R$$, $$q = -\lvert V_1\rvert/E_R$$). $$k = 0$$의 띠 끝은 특성값 $$a_0, b_2, a_2, \dots$$이고, $$k = \pi/a$$의 띠 끝은 $$b_1, a_1, \dots$$이다(DLMF §28.2 [[5]](#ref-5)). 4.A에서 이 값과 대조한다.

<figure>
<div class="nv-player" data-nv="band-gap" aria-label="Animation: the three lowest bands in the first Brillouin zone while the cosine potential grows from zero to E_R; gaps open at k = plus and minus pi/a between bands 1 and 2 and at k = 0 between bands 2 and 3; the readout compares each gap with its first or second order estimate"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. \(\lvert V_1\rvert\)를 0에서 \(E_R\)까지 키울 때의 가장 낮은 띠 세 개. 점선은 \(\lvert V_1\rvert = 0\)일 때(그림 2의 접힌 포물선)다. 붉은 음영은 \(k = \pm\pi/a\)의 간격, 노란 음영은 \(k = 0\)의 간격이다.</figcaption>
</figure>

### D. 영역 경계의 간격과 Bragg 반사 {#d-영역-경계의-간격과-브래그-반사}

1. $$V = 0$$이면 $$k = \pi/a$$에서 $$e^{i\pi x/a}$$와 $$e^{-i\pi x/a}$$의 에너지가 $$E_R$$로 같다. 두 평면파는 정확히 $$G = 2\pi/a$$만큼 떨어져 있어 $$V_G$$가 둘을 직접 잇는다.
2. 이 조건을 파장으로 쓰면 $$\lambda = 2\pi/k = 2a$$이고, Bragg 법칙 $$2d\sin\theta = n\lambda$$에서 $$d = a$$, $$\theta = 90°$$, $$n = 1$$인 경우다. 오른쪽으로 가는 파가 격자에서 반사되어 왼쪽으로 가는 파와 섞인다.
3. 두 상태만 남긴 $$2\times 2$$ 행렬의 고유 상태는 정상파 $$\cos(\pi x/a)$$와 $$\sin(\pi x/a)$$이고, 에너지는 $$E_R \mp \lvert V_1\rvert$$다.

$$\lvert\psi_-\rvert^2 \propto \cos^2\frac{\pi x}{a}, \qquad \lvert\psi_+\rvert^2 \propto \sin^2\frac{\pi x}{a}, \qquad E_g \approx 2\lvert V_1\rvert$$

   $$\cos^2$$ 상태는 이온 위(퍼텐셜 바닥)에 전자가 모여 에너지가 낮고, $$\sin^2$$ 상태는 이온 사이에 모여 높다.
4. $$k = 0$$의 둘째 간격은 $$e^{\pm 2\pi i x/a}$$ 사이에 있다. 둘은 $$4\pi/a$$ 떨어져 있는데 코사인 퍼텐셜에는 $$V_{4\pi/a}$$가 없다. 그래서 $$c_0$$(에너지 0)를 거치는 2차 과정으로만 이어지고, 유효 결합 $$\lvert V_1\rvert^2/(4E_R)$$의 두 배인 $$\lvert V_1\rvert^2/2E_R$$가 간격이 된다. 실제 결정 퍼텐셜은 $$V_{4\pi/a}$$도 가지므로 둘째 간격이 1차로 열린다.

<figure>
<div class="nv-player" data-nv="zone-boundary-waves" aria-label="Animation: electron density of band 1 and band 2 over four cells as k goes from pi/2a to pi/a with |V1| = 0.3 E_R; both densities start almost uniform, and at the zone boundary band 1 piles up on the ions and band 2 between them"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. \(\lvert V_1\rvert = 0.3\,E_R\)에서 \(k\)를 \(\pi/2a\)에서 \(\pi/a\)로 옮길 때 띠 1(위)과 띠 2(아래)의 전자 밀도. 높이는 칸 평균을 1로 맞췄다. 영역 경계에 가까워질수록 진행파가 정상파로 바뀌어, 띠 1은 이온 위에, 띠 2는 이온 사이에 쌓인다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. Mathieu 특성값과의 대조 {#a-마티외-특성값과의-대조}

그림 3과 같은 평면파 13개 계산의 띠 끝 에너지($$E_R$$ 단위)를 SciPy `mathieu_a`, `mathieu_b`와 비교했다. 표의 모든 값이 소수 여섯째 자리까지 같다.

| $$\lvert V_1\rvert/E_R$$ | $$a_0$$ (띠 1 바닥) | $$b_1$$, $$a_1$$ ($$k=\pi/a$$) | $$b_2$$, $$a_2$$ ($$k=0$$) | 간격 1 | 간격 2 |
|---|---|---|---|---|---|
| 0.1 | −0.004995 | 0.898766, 1.098734 | 3.999167, 4.004161 | 0.199969 | 0.004994 |
| 0.2 | −0.019913 | 0.795124, 1.194874 | 3.996667, 4.016579 | 0.399750 | 0.019912 |
| 0.5 | −0.121766 | 0.470654, 1.466767 | 3.979189, 4.100901 | 0.996112 | 0.121711 |
| 1.0 | −0.455139 | −0.110249, 1.859108 | 3.917025, 4.371301 | 1.969357 | 0.454276 |

1. 작은 $$\lvert V_1\rvert$$에서 간격 1은 $$2\lvert V_1\rvert$$, 간격 2는 $$\lvert V_1\rvert^2/2E_R$$에 다가간다. DLMF 식 28.6.2–28.6.5 [[5]](#ref-5)의 급수 $$a_1 - b_1 = 2q + O(q^3)$$, $$a_2 - b_2 = q^2/2 + O(q^4)$$와 같다.
2. $$\lvert V_1\rvert = E_R$$에서 간격 1은 1차 근사보다 1.5 % 작다. 그림 3의 읽음 줄에서 확인할 수 있다.

### B. 그림 확인

1. 그림 1에서 $$k$$가 어떤 값이든 $$\lvert\psi\rvert^2$$의 여덟 칸이 같은 모양인지 본다.
2. 그림 2의 접힌 조각이 그림 3의 $$\lvert V_1\rvert = 0$$ 점선과 겹치는지 본다.
3. 그림 4의 끝 장면에서 두 띠의 에너지 차가 그림 3에서 $$\lvert V_1\rvert = 0.3\,E_R$$일 때의 간격 1과 같은지 본다.

### C. 실제와 다른 점

1. 실제 결정은 3차원이고, 퍼텐셜에는 코사인 하나가 아니라 많은 Fourier 성분이 있다. 띠의 모양과 간격 크기는 물질마다 다르지만 Bloch 정리 자체는 그대로 성립한다.
2. 전자 사이의 상호작용은 평균 퍼텐셜 $$V(x)$$ 안에 넣었다고 가정했다(독립 전자 근사).
3. 불순물, 결함, 표면이 있으면 병진 대칭이 깨져 Bloch 정리가 엄밀히는 성립하지 않는다.

## 5. 종료

### A. 결과 정리

1. 주기 퍼텐셜의 고유 상태는 $$\psi_k(x+a) = e^{ika}\psi_k(x)$$를 만족하고, $$\psi_k = e^{ikx}u_k$$로 쓸 수 있다.
2. $$k$$는 역격자 벡터만큼의 차이를 구별하지 않으므로 첫째 Brillouin 영역 하나로 충분하고, 그 안에서 $$E_n(k)$$가 띠 구조가 된다.
3. 영역 경계 $$k = \pi/a$$는 전자에 대한 Bragg 조건이며, 거기서 두 정상파의 에너지 차가 띠 간격이다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Bloch | Bloch, F. (1929). Über die Quantenmechanik der Elektronen in Kristallgittern. *Z. Physik* 52, 555–600. doi:10.1007/BF01339455 |
| <span id="ref-2">[2]</span> | Floquet | Floquet, G. (1883). Sur les équations différentielles linéaires à coefficients périodiques. *Ann. Sci. Éc. Norm. Supér.* 12, 47–88. doi:10.24033/asens.220. 1차원 주기 계수 미분방정식에 대한 같은 결과 |
| <span id="ref-3">[3]</span> | Kittel | Kittel, C. *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), 7장 Energy Bands: 거의 자유 전자 모형, 간격의 기원, Bloch functions(p. 167) |
| <span id="ref-4">[4]</span> | Ashcroft & Mermin | Ashcroft, N. W. & Mermin, N. D. *Solid State Physics* (Holt, Rinehart and Winston, 1976), 8장(주기 퍼텐셜 속 전자 준위), 9장(약한 주기 퍼텐셜) <span class="ref-unverified">(장 번호 미확인)</span> |
| <span id="ref-5">[5]</span> | DLMF 28 | NIST Digital Library of Mathematical Functions, §28.2 Mathieu 방정식과 특성값의 순서, §28.6 특성값 $$a_m(q)$$, $$b_m(q)$$의 거듭제곱 급수(식 28.6.1–28.6.5). dlmf.nist.gov/28 |
| <span id="ref-6">[6]</span> | CODATA | $$\hbar c = 1973.270$$ eV·Å, $$m_ec^2 = 510\,998.95$$ eV에서 $$\hbar^2/2m_e = 3.810$$ eV·Å² (NIST CODATA 권장값) |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 44-10-02 | [역격자와 Ewald 구]({{ '/notes/reciprocal-lattice-ewald-sphere/' | relative_url }}). 역격자 벡터 $$\mathbf G$$, 면 가족과의 관계 |
| NOTE 44-10-01 | [Bragg 법칙]({{ '/notes/bragg-law/' | relative_url }}). $$n\lambda = 2d\sin\theta$$ |
| NOTE 46-07-01 | [Schrödinger 방정식]({{ '/notes/schrodinger-equation/' | relative_url }}). 시간 비의존 방정식 $$\hat{H}\varphi = E\varphi$$와 자유 전자의 $$E = \hbar^2k^2/2m$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-solid.js' | relative_url }}"></script>
