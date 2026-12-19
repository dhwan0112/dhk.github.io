---
note: "46-10-01"
subject: Physics
order: 23
date: 2026-12-02
title: "Bell 부등식"
tags: [Physics, Quantum Mechanics, Entanglement, Bell Inequality, JavaScript, Simulation]
description: "멀리 떨어진 두 입자의 측정 결과가 미리 정해진 값(숨은 변수)과 각자의 측정 방향만으로 결정된다면, 네 가지 방향 조합의 상관을 더한 CHSH 값은 2를 넘지 못한다. 양자역학의 singlet 상태는 방향을 45° 간격으로 잡을 때 2√2 = 2.828을 준다. 숨은 변수 모형과 양자역학의 확률로 각각 2만 쌍을 뽑으면 1.983과 2.833이 나온다."
related: [maxwell-boltzmann-distribution-from-collisions, bloch-theorem, schrodinger-equation, stern-gerlach-experiment]
---

NOTE 46-10-01 · Bell 부등식
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 떨어진 두 곳의 측정 결과 $$A, B = \pm 1$$이 숨은 변수 $$\lambda$$와 그 자리의 측정 방향만으로 정해진다는 가정(국소 숨은 변수)에서 CHSH 부등식[[3]](#ref-3)을 유도한다.

$$S = E(\mathbf a, \mathbf b) - E(\mathbf a, \mathbf b') + E(\mathbf a', \mathbf b) + E(\mathbf a', \mathbf b'), \qquad \lvert S\rvert \le 2$$

2. 양자역학의 singlet 상태가 주는 상관 $$E(\mathbf a, \mathbf b) = -\mathbf a\cdot\mathbf b$$를 구하고, 이것이 부등식을 $$2\sqrt2$$까지 어긴다는 것을 보인다.
3. 숨은 변수 모형 하나와 양자역학의 확률에서 각각 표본을 뽑아, 유한한 쌍 수에서 $$S$$가 어떻게 추정되는지 확인한다.

### B. 적용 범위

1. 스핀 1/2 입자 두 개가 singlet 상태에 있고, 왼쪽과 오른쪽에서 각각 한 방향의 스핀 성분을 잰다. 결과는 $$\hbar/2$$ 단위로 $$\pm 1$$이다.
2. 측정 방향은 모두 한 평면 안에 둔다. 두 방향 사이의 각을 $$\theta$$로 쓴다.
3. 검출기는 이상적이라고 본다(모든 쌍이 검출되고, 잡음이 없다). 실제 실험의 조건은 4.C에서 다룬다.
4. 광자 편광 실험에서는 상관이 $$\cos 2\theta$$ 꼴이라 이 노트의 각이 모두 절반이 된다(45° 대신 22.5°).

### C. 결과 요약

1. 결과가 미리 정해져 있으면 $$A(B - B') + A'(B + B')$$은 쌍마다 $$\pm 2$$다. 평균을 내면 $$\lvert S\rvert \le 2$$다(3.C).
2. Singlet 상태의 상관은 $$-\cos\theta$$이고, 이 노트의 숨은 변수 모형은 $$-1 + 2\theta/\pi$$다. 둘은 0°, 90°, 180°에서만 같다(그림 1).
3. 방향을 $$\mathbf a, \mathbf b, \mathbf a', \mathbf b'$$ 순서로 45°씩 벌리면 양자역학은 $$\lvert S\rvert = 2\sqrt2 = 2.828$$을 준다. 양자역학에서 이보다 큰 값은 나오지 않는다(Tsirelson 한계, 그림 2).
4. 2만 쌍을 뽑은 추정값은 숨은 변수 모형이 1.983, 양자역학이 2.833이다. 표준 오차는 각각 0.024, 0.020이다(그림 3, 4.B).

## 2. 준비 정보

### A. 필요한 개념

1. 스핀 1/2과 Pauli 행렬(NOTE 46-08-01의 3.G), 두 입자 상태의 텐서곱.
2. 연산자의 기댓값과 교환자. 교환하는 연산자의 동시 고유 상태는 NOTE 45-10-01에서도 쓴 도구다.
3. 표본 평균의 표준 오차가 $$1/\sqrt N$$로 줄어든다는 것(NOTE 31-20-01의 입자 수에 따른 수렴과 같은 성질).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 상관 곡선과 $$S$$를 계산하고, 고정한 씨앗의 난수로 2만 쌍을 뽑아 SVG로 그린다 |
| Node.js | 4.A, 4.B의 표 값을 같은 코드로 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-quantum.js`]({{ '/assets/js/notesviz-quantum.js' | relative_url }}) | `bell-correlation`, `chsh-angles`, `chsh-sampling` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. Singlet 상태의 상관

1. 두 스핀의 singlet 상태는 다음과 같다. 전체 스핀이 0이라 어느 방향을 양자화 축으로 잡아도 같은 꼴이다.

$$\lvert\psi\rangle = \frac{1}{\sqrt2}\bigl(\lvert\uparrow\downarrow\rangle - \lvert\downarrow\uparrow\rangle\bigr)$$

2. 왼쪽에서 방향 $$\mathbf a$$의 스핀 $$\boldsymbol\sigma_1\cdot\mathbf a$$를, 오른쪽에서 방향 $$\mathbf b$$의 스핀 $$\boldsymbol\sigma_2\cdot\mathbf b$$를 잰다. 결과를 $$A, B = \pm 1$$로 쓰고, 곱의 평균을 상관 $$E(\mathbf a, \mathbf b)$$라 한다.
3. 전체 스핀이 0이므로 $$(\boldsymbol\sigma_1 + \boldsymbol\sigma_2)\lvert\psi\rangle = 0$$이다. 그래서 $$\boldsymbol\sigma_2\cdot\mathbf b$$를 $$-\boldsymbol\sigma_1\cdot\mathbf b$$로 바꿔 쓸 수 있다. $$(\boldsymbol\sigma\cdot\mathbf a)(\boldsymbol\sigma\cdot\mathbf b) = \mathbf a\cdot\mathbf b + i\,\boldsymbol\sigma\cdot(\mathbf a\times\mathbf b)$$이고 singlet에서 $$\langle\boldsymbol\sigma_1\rangle = 0$$이다.

$$E(\mathbf a, \mathbf b) = \langle\psi\rvert\,(\boldsymbol\sigma_1\cdot\mathbf a)(\boldsymbol\sigma_2\cdot\mathbf b)\,\lvert\psi\rangle = -\mathbf a\cdot\mathbf b = -\cos\theta$$

4. 두 결과가 같을 확률은 $$(1 + E)/2 = \sin^2(\theta/2)$$다. 같은 방향($$\theta = 0$$)으로 재면 두 결과는 언제나 반대다.
5. 한쪽만 보면 $$+1$$과 $$-1$$이 절반씩이고, 이 비율은 반대쪽 방향과 무관하다. 그래서 측정 방향을 고르는 것으로 반대쪽에 신호를 보낼 수는 없다.

### B. 국소 숨은 변수

1. EPR[[1]](#ref-1)의 논증은 이렇다. 같은 방향으로 재면 왼쪽 결과에서 오른쪽 결과를 확실하게 예측할 수 있다. 왼쪽 측정이 멀리 있는 오른쪽 입자를 건드리지 않는다면, 오른쪽 결과는 재기 전에 이미 정해져 있어야 한다. 양자역학의 상태 $$\lvert\psi\rangle$$에는 그런 값이 없으므로 기술이 완전하지 않다는 것이다.
2. 이 생각을 식으로 쓴다. 쌍마다 숨은 변수 $$\lambda$$가 있고, 결과는 $$\lambda$$와 그 자리의 측정 방향으로 정해진다.

$$A = A(\mathbf a, \lambda) = \pm 1, \qquad B = B(\mathbf b, \lambda) = \pm 1, \qquad E(\mathbf a, \mathbf b) = \int \rho(\lambda)\,A(\mathbf a, \lambda)\,B(\mathbf b, \lambda)\,d\lambda$$

3. 가정은 두 가지다. $$A$$가 반대쪽 방향 $$\mathbf b$$에 의존하지 않는다(국소성). $$\lambda$$의 분포 $$\rho(\lambda)$$가 $$\mathbf a$$, $$\mathbf b$$의 선택과 무관하다(측정 방향을 자유롭게 고를 수 있다).
4. 예를 하나 든다. $$\lambda$$를 평면 안의 방향(각도)으로 두고 $$[0, 2\pi)$$에서 고르게 뽑는다. 방향 $$\mathbf a$$, $$\mathbf b$$의 각도를 $$\alpha$$, $$\beta$$라 하고 다음처럼 정한다.

$$A = \operatorname{sgn}\cos(\lambda - \alpha), \qquad B = -\operatorname{sgn}\cos(\lambda - \beta)$$

5. 두 부호 함수는 원 둘레 $$2\pi$$ 가운데 길이 $$2\theta$$인 구간에서만 서로 다르다. 그 비율이 $$\theta/\pi$$이므로 상관은 직선이다.

$$E_\text{local}(\theta) = -\Bigl(1 - \frac{\theta}{\pi}\Bigr) + \frac{\theta}{\pi} = -1 + \frac{2\theta}{\pi}$$

6. 이 모형은 $$\theta = 0$$에서 완전한 반대 상관을, 90°에서 0을, 180°에서 $$+1$$을 주어 양자역학과 같다. 그 사이에서는 다르다. 45°에서 양자역학은 $$-0.707$$, 모형은 $$-0.5$$다.

<figure>
<div class="nv-player" data-nv="bell-correlation" aria-label="Animation: correlation E against the angle between the two analysers from 0 to 180 degrees; the quantum curve minus cos theta and the straight line minus 1 plus 2 theta over pi of the local model, with a marker on each curve moving together"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 두 측정 방향 사이의 각 \(\theta\)에 따른 상관. 실선은 singlet 상태의 \(-\cos\theta\), 점선은 3.B.4의 숨은 변수 모형이 주는 \(-1 + 2\theta/\pi\)다. 두 곡선은 0°, 90°, 180°에서 만나고, 그 사이에서는 양자역학의 상관이 절댓값이 더 크다.</figcaption>
</figure>

### C. CHSH 부등식

1. 그림 1의 직선은 모형 하나의 결과일 뿐이다. 다른 모형이 코사인을 재현할 수 있는지는 모형을 정하지 않고 따져야 한다.
2. 왼쪽에서 $$\mathbf a$$ 또는 $$\mathbf a'$$, 오른쪽에서 $$\mathbf b$$ 또는 $$\mathbf b'$$을 잰다. 같은 $$\lambda$$에 대해 네 값 $$A = A(\mathbf a, \lambda)$$, $$A' = A(\mathbf a', \lambda)$$, $$B$$, $$B'$$이 모두 정해져 있고 각각 $$\pm 1$$이다.
3. $$B$$와 $$B'$$이 같으면 $$B - B' = 0$$, $$B + B' = \pm 2$$다. 다르면 그 반대다. 어느 쪽이든 다음 값은 $$\pm 2$$다.

$$A\,(B - B') + A'\,(B + B') = \pm 2$$

4. $$\rho(\lambda)$$로 평균한다. $$\pm 2$$만 갖는 양의 평균은 $$-2$$와 $$2$$ 사이에 있다.

$$\lvert S\rvert = \bigl\lvert E(\mathbf a, \mathbf b) - E(\mathbf a, \mathbf b') + E(\mathbf a', \mathbf b) + E(\mathbf a', \mathbf b')\bigr\rvert \le 2$$

   한 쌍에서 실제로 재는 것은 네 조합 가운데 하나뿐이다. 재지 않은 조합의 값도 정해져 있다는 가정과, $$\rho(\lambda)$$가 네 조합에서 같다는 가정이 이 단계에 들어 있다.
5. Bell[[2]](#ref-2)의 1964년 부등식은 방향 셋을 쓰고, 같은 방향에서의 완전한 반대 상관 $$B(\mathbf b, \lambda) = -A(\mathbf b, \lambda)$$를 가정한다.

$$1 + E(\mathbf b, \mathbf c) \ge \lvert E(\mathbf a, \mathbf b) - E(\mathbf a, \mathbf c)\rvert$$

   $$\mathbf a, \mathbf b, \mathbf c$$를 0°, 60°, 120°에 두면 양자역학에서 좌변은 $$1 - 0.5 = 0.5$$, 우변은 $$\lvert -0.5 - 0.5\rvert = 1$$이어서 성립하지 않는다. CHSH 꼴은 완전한 반대 상관을 요구하지 않아 실제 실험에 쓸 수 있다.
6. 결과가 $$\lambda$$로 확률만 정해지는 모형에서도 같다. $$A$$, $$B$$ 자리에 $$\lambda$$가 주어졌을 때의 평균 $$\bar A, \bar B \in [-1, 1]$$을 넣으면, 위 식이 네 변수 각각에 대해 일차식이므로 최댓값은 끝값 $$\pm 1$$에서 나오고 여전히 2다.

### D. 양자역학의 값

1. 네 방향을 한 평면에서 $$\mathbf a, \mathbf b, \mathbf a', \mathbf b'$$ 순서로 $$\varphi$$씩 벌린다(0, $$\varphi$$, $$2\varphi$$, $$3\varphi$$). 3.A.3을 넣는다.

$$S_\text{QM}(\varphi) = -3\cos\varphi + \cos 3\varphi$$

2. $$\varphi = 45°$$에서 $$S_\text{QM} = -3/\sqrt2 - 1/\sqrt2 = -2\sqrt2$$이고, 이때 $$\lvert S\rvert = 2.828$$이 최대다. $$0 < \varphi < 68.5°$$ 구간 전체에서 $$\lvert S_\text{QM}\rvert > 2$$다.
3. 3.B.4의 모형은 $$\varphi \le 60°$$에서 $$S = 3(-1 + 2\varphi/\pi) - (-1 + 6\varphi/\pi) = -2$$로, 한계에 정확히 닿지만 넘지 않는다.
4. 양자역학에서 더 큰 값이 나올 수 없다는 것은 다음처럼 보인다. $$A^2 = A'^2 = B^2 = B'^2 = 1$$이고 왼쪽 연산자와 오른쪽 연산자가 교환하면

$$\mathcal S = A(B - B') + A'(B + B'), \qquad \mathcal S^2 = 4 + [A, A']\,[B, B']$$

   이다. 고유값이 $$\pm 1$$인 두 연산자의 교환자는 크기가 2를 넘지 않으므로 $$\mathcal S^2 \le 8$$, 곧 $$\lvert\langle\mathcal S\rangle\rvert \le 2\sqrt2$$다(Tsirelson 한계 [[4]](#ref-4)).

<figure>
<div class="nv-player" data-nv="chsh-angles" aria-label="Animation: four analyser directions a, b, a prime, b prime fan out with equal spacing phi from 0 to 90 degrees; below, the CHSH value against phi for quantum mechanics, which rises above 2 and peaks at 2.828 at 45 degrees, and for the local model, which stays at 2 up to 60 degrees and then falls"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 네 측정 방향의 간격 \(\varphi\)에 따른 \(\lvert S\rvert\). 실선은 양자역학, 굵은 점선은 3.B.4의 모형이다. 가로 점선은 국소 숨은 변수의 한계 2와 양자역학의 한계 \(2\sqrt2\)다.</figcaption>
</figure>

### E. 표본으로 추정한 S

1. 실험에서는 $$E$$를 직접 얻지 못하고, 쌍을 많이 모아 결과의 곱을 평균한다. 같은 일을 난수로 한다.
2. 방향은 $$\mathbf a = 0°$$, $$\mathbf a' = 90°$$, $$\mathbf b = 45°$$, $$\mathbf b' = 135°$$로 고정한다. 쌍마다 왼쪽과 오른쪽의 방향을 각각 절반 확률로 고른다.
3. 숨은 변수 모형에서는 $$\lambda$$를 하나 뽑아 3.B.4의 식으로 $$A$$, $$B$$를 정한다. 양쪽은 자기 방향과 $$\lambda$$만 쓴다.
4. 양자역학에서는 두 결과가 같을 확률 $$\sin^2(\theta/2)$$로 곱 $$AB$$를 뽑는다. 이 확률에는 두 방향이 함께 들어간다. 양쪽이 각자의 방향만으로 결과를 내는 방식으로는 이 분포를 만들 수 없다는 것이 3.C의 내용이다.
5. 네 조합마다 곱의 평균으로 $$E$$를 추정하고 $$S$$를 계산한다.

<figure>
<div class="nv-player" data-nv="chsh-sampling" aria-label="Animation: running estimate of the CHSH value against the number of sampled pairs from 20 to 20000 on a logarithmic axis; the local model trace settles at 2 and the quantum trace at 2.83"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 쌍의 수 \(N\)에 따른 \(\lvert S\rvert\)의 추정값. 쌍이 적을 때는 두 선이 모두 크게 흔들리고 숨은 변수 모형도 2를 넘나든다. \(N\)이 커지면 모형은 2로, 양자역학은 \(2\sqrt2\)로 모인다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 간격에 따른 S

그림 2의 두 곡선 값이다.

| $$\varphi$$ | $$S_\text{QM}$$ | $$S_\text{local}$$ |
|---|---|---|
| 0° | −2.000 | −2.000 |
| 22.5° | −2.389 | −2.000 |
| 30° | −2.598 | −2.000 |
| 45° | −2.828 | −2.000 |
| 60° | −2.500 | −2.000 |
| 67.5° | −2.072 | −1.500 |
| 90° | 0.000 | 0.000 |

1. $$\varphi = 0$$에서는 네 방향이 겹쳐 네 상관이 모두 $$-1$$이고 $$S = -2$$다. 양자역학도 이때는 한계 위에 있다.
2. $$\varphi > 60°$$에서는 $$\mathbf a$$와 $$\mathbf b'$$ 사이의 각 $$3\varphi$$가 180°를 넘어 $$360° - 3\varphi$$로 접힌다. 모형의 $$\lvert S\rvert$$가 여기서부터 줄어든다.

### B. 표본 오차

1. $$\pm 1$$ 값의 평균 $$E_j$$를 $$N/4$$쌍으로 추정하면 분산은 $$(1 - E_j^2)/(N/4)$$다. 네 조합을 더한다.

$$\sigma_S = \sqrt{\frac{4}{N}\sum_{j=1}^{4}\bigl(1 - E_j^2\bigr)}$$

2. 모형은 네 상관이 모두 $$\pm 0.5$$여서 $$\sigma_S = \sqrt{12/N}$$, 양자역학은 $$\pm 1/\sqrt2$$여서 $$\sigma_S = \sqrt{8/N}$$다.

| | 기댓값 | $$\sigma_S$$ ($$N = 20\,000$$) | 그림 3의 끝 값 | 씨앗 200개의 평균 ± 표준편차 |
|---|---|---|---|---|
| 숨은 변수 모형 | 2.000 | 0.024 | 1.983 | 2.002 ± 0.022 |
| 양자역학 | 2.828 | 0.020 | 2.833 | 2.828 ± 0.019 |

3. 그림 3의 모형 값은 $$N \approx 1000$$에서 2.066까지 올라간다. 이때 $$\sigma_S = 0.11$$이므로 통계 요동 안이다. 부등식은 기댓값에 대한 것이어서, 실험에서 위반을 말하려면 $$S - 2$$가 $$\sigma_S$$의 몇 배인지를 함께 밝혀야 한다.
4. 양자역학 쪽 끝 값 2.833은 2에서 $$\sigma_S$$의 42배 떨어져 있다.

### C. 실험

1. Freedman[[5]](#ref-5)과 Clauser(1972)가 칼슘 원자의 연쇄 방출 광자쌍으로 처음 위반을 보였다. Aspect, Grangier, Roger(1982) [[6]](#ref-6)는 같은 종류의 광원과 두 채널 편광기로 $$S = 2.697 \pm 0.015$$를 얻었다 <span class="ref-unverified">(측정값 미확인)</span>.
2. 위반이라고 결론짓기 전에 막아야 할 빈틈이 있다.
   - 국소성: 한쪽의 방향 선택과 측정이 끝나기 전에 그 정보가 빛의 속도로 반대쪽에 닿을 수 있으면 3.B.3의 첫 가정을 시험하지 못한다. Aspect, Dalibard, Roger(1982) [[7]](#ref-7)가 광자가 날아가는 동안 방향을 바꾸는 장치로 이 문제를 처음 다뤘다.
   - 검출: 쌍의 일부만 검출되면 검출된 쌍이 전체를 대표하지 않을 수 있다. 최대로 얽힌 상태와 CHSH 부등식에서는 검출 효율이 $$2(\sqrt2 - 1) = 82.8\,\%$$를 넘어야 한다(Garg & Mermin [[8]](#ref-8)) <span class="ref-unverified">(문턱값 미확인)</span>.
3. 2015년에 두 빈틈을 한 실험에서 함께 막은 결과가 나왔다. Hensen 등 [[9]](#ref-9)은 1.3 km 떨어진 다이아몬드 속 전자 스핀으로 $$S = 2.42 \pm 0.20$$을 얻었고 <span class="ref-unverified">(측정값 미확인)</span>, Giustina 등 [[10]](#ref-10)은 얽힌 광자쌍으로 같은 결론을 냈다.
4. Aspect, Clauser, Zeilinger가 이 실험들로 2022년 Nobel 물리학상을 받았다 [[11]](#ref-11).

### D. 부등식이 말하지 않는 것

1. 위반은 3.B.3의 가정을 모두 지키는 모형이 없다는 뜻이다. 어느 가정을 버릴지는 부등식이 정해 주지 않는다. 국소성을 버린 숨은 변수 이론은 배제되지 않는다.
2. 빛보다 빠른 신호가 가능하다는 뜻이 아니다. 3.A.5처럼 한쪽의 통계는 반대쪽 방향과 무관하고, 상관은 두 쪽의 기록을 모아야 보인다.
3. 3.B.4의 모형은 예일 뿐이다. 다른 국소 모형은 다른 곡선을 주지만 어느 것도 $$\lvert S\rvert \le 2$$를 벗어나지 못한다.

## 5. 종료

### A. 결과 정리

1. 결과가 숨은 변수와 그 자리의 측정 방향으로 정해지면 $$\lvert S\rvert \le 2$$다.
2. Singlet 상태의 상관 $$-\cos\theta$$는 방향을 45°씩 벌릴 때 $$\lvert S\rvert = 2\sqrt2$$를 주며, 이것이 양자역학의 최댓값이다.
3. 유한한 표본에서는 $$S$$가 $$\sqrt{8/N}$$에서 $$\sqrt{12/N}$$ 크기로 흔들리므로, 위반은 표준 오차와 함께 말한다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | EPR | Einstein, A., Podolsky, B. & Rosen, N. (1935). Can Quantum-Mechanical Description of Physical Reality Be Considered Complete? *Phys. Rev.* 47, 777–780. doi:10.1103/PhysRev.47.777 |
| <span id="ref-2">[2]</span> | Bell | Bell, J. S. (1964). On the Einstein Podolsky Rosen paradox. *Physics Physique Fizika* 1, 195–200. doi:10.1103/PhysicsPhysiqueFizika.1.195. 3.C.5의 원래 부등식 |
| <span id="ref-3">[3]</span> | CHSH | Clauser, J. F., Horne, M. A., Shimony, A. & Holt, R. A. (1969). Proposed Experiment to Test Local Hidden-Variable Theories. *Phys. Rev. Lett.* 23, 880–884. doi:10.1103/PhysRevLett.23.880. 이 노트의 부등식 |
| <span id="ref-4">[4]</span> | Cirel'son | Cirel'son, B. S. (1980). Quantum generalizations of Bell's inequality. *Lett. Math. Phys.* 4, 93–100. doi:10.1007/BF00417500. 양자역학의 한계 $$2\sqrt2$$. 저자 이름은 Tsirelson으로도 적는다 |
| <span id="ref-5">[5]</span> | Freedman & Clauser | Freedman, S. J. & Clauser, J. F. (1972). Experimental Test of Local Hidden-Variable Theories. *Phys. Rev. Lett.* 28, 938–941. doi:10.1103/PhysRevLett.28.938 |
| <span id="ref-6">[6]</span> | Aspect 1982a | Aspect, A., Grangier, P. & Roger, G. (1982). Experimental Realization of Einstein-Podolsky-Rosen-Bohm *Gedankenexperiment*: A New Violation of Bell's Inequalities. *Phys. Rev. Lett.* 49, 91–94. doi:10.1103/PhysRevLett.49.91. $$S = 2.697 \pm 0.015$$ <span class="ref-unverified">(측정값 미확인)</span> |
| <span id="ref-7">[7]</span> | Aspect 1982b | Aspect, A., Dalibard, J. & Roger, G. (1982). Experimental Test of Bell's Inequalities Using Time-Varying Analyzers. *Phys. Rev. Lett.* 49, 1804–1807. doi:10.1103/PhysRevLett.49.1804 |
| <span id="ref-8">[8]</span> | Garg & Mermin | Garg, A. & Mermin, N. D. (1987). Detector inefficiencies in the Einstein-Podolsky-Rosen experiment. *Phys. Rev. D* 35, 3831–3835. doi:10.1103/PhysRevD.35.3831. 검출 효율 문턱 $$2(\sqrt2 - 1) = 82.8\,\%$$ <span class="ref-unverified">(문턱값 미확인)</span> |
| <span id="ref-9">[9]</span> | Hensen | Hensen, B. et al. (2015). Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres. *Nature* 526, 682–686. doi:10.1038/nature15759. $$S = 2.42 \pm 0.20$$ <span class="ref-unverified">(측정값 미확인)</span> |
| <span id="ref-10">[10]</span> | Giustina | Giustina, M. et al. (2015). Significant-Loophole-Free Test of Bell's Theorem with Entangled Photons. *Phys. Rev. Lett.* 115, 250401. doi:10.1103/PhysRevLett.115.250401 |
| <span id="ref-11">[11]</span> | Nobel 2022 | The Nobel Prize in Physics 2022. Alain Aspect, John F. Clauser, Anton Zeilinger, "for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science". nobelprize.org/prizes/physics/2022/summary |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 45-10-01 | [Bloch 정리]({{ '/notes/bloch-theorem/' | relative_url }}). 교환하는 연산자와 동시 고유 상태 |
| NOTE 31-20-01 | [Maxwell-Boltzmann 분포]({{ '/notes/maxwell-boltzmann-distribution-from-collisions/' | relative_url }}). 표본 수에 따른 $$1/\sqrt N$$ 수렴 |
| NOTE 46-08-01 | [Stern-Gerlach 실험]({{ '/notes/stern-gerlach-experiment/' | relative_url }}). 스핀 1/2의 측정과 기울인 분석기의 확률 $$\cos^2(\theta/2)$$ |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-quantum.js' | relative_url }}"></script>
