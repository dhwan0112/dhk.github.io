---
note: "40-10-01"
subject: Physics
order: 53
date: 2026-12-05
title: "Doppler 효과"
tags: [Physics, Waves, Doppler Effect, Sound, Mach Cone, Special Relativity, JavaScript, Simulation]
description: "파원이 다가오면 파면 사이 간격이 줄고, 관측자가 다가가면 파면을 만나는 빈도가 늘어난다. 음파에서는 두 경우의 식이 1/(1 − u)와 1 + u로 다르고 속력비 u의 2차항에서 갈린다. 매질이 없는 빛에서는 시간 팽창이 더해져 두 식이 √((1 + β)/(1 − β)) 하나로 합쳐지며, 이 값은 두 고전 식의 기하 평균이다. 옆을 지나가는 사이렌의 진동수 곡선, 음속을 넘을 때 생기는 Mach 원뿔, 시선에 수직으로 움직이는 광원의 가로 Doppler 이동을 계산한다."
prerequisites: [trigonometric-functions]
related: [special-relativity, lorentz-transformation, length-contraction-and-time-dilation, cherenkov-radiation, redshift-and-blueshift]
---

NOTE 40-10-01 · Doppler 효과
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 파원과 관측자가 매질에 대해 움직일 때 관측되는 진동수를 유도한다. $$v$$는 파동의 속력, $$v_s$$와 $$v_o$$는 파원과 관측자가 서로를 향해 움직이는 속력이다.

$$f' = f\,\frac{v + v_o}{v - v_s}$$

2. 같은 상대 속력이라도 파원이 움직일 때와 관측자가 움직일 때 결과가 다른 이유를 보인다.
3. 매질이 없는 빛에서는 두 경우가 구별되지 않음을 보이고, 시간 팽창을 넣어 상대론적 Doppler 식을 유도한다.

$$f' = \frac{f}{\gamma\,(1 - \beta\cos\theta)}, \qquad \beta = \frac{v}{c}, \quad \gamma = \frac{1}{\sqrt{1 - \beta^2}}$$

### B. 적용 범위

1. 매질은 균일하고 파동의 속력은 진동수와 무관하다고 본다. 음파의 수치 예에는 20 °C 공기의 음속 343 m/s를 쓴다.
2. 파원과 관측자는 등속 직선 운동을 한다. 가속하는 파원과 회전하는 파원은 다루지 않는다.
3. 빛은 진공에서 진행한다. 매질 속의 빛, 중력에 의한 진동수 변화, 우주 팽창에 의한 파장 변화는 다루지 않는다. 뒤의 둘은 NOTE 21-20-02에서 다룬다.

### C. 결과 요약

1. 파원이 속력 $$v_s$$로 다가오면 앞쪽 파장이 $$(v - v_s)/f$$로 줄어든다. 관측 진동수는 $$f/(1 - u)$$, $$u = v_s/v$$다(그림 1).
2. 관측자가 속력 $$v_o$$로 다가가면 파장은 그대로이고 파면을 만나는 상대 속력이 $$v + v_o$$가 된다. 관측 진동수는 $$f(1 + u)$$, $$u = v_o/v$$다.
3. 두 식은 $$u$$의 1차까지 같고 2차항 $$u^2$$부터 다르다. 매질에 대해 누가 움직이는지가 구별되기 때문이다(그림 2).
4. 700 Hz 사이렌이 30 m/s로 지나가면 멀리서 다가올 때 767.1 Hz, 멀어질 때 643.7 Hz로 들린다. 길에서 20 m 떨어진 관측자에게는 진동수가 두 값 사이를 연속으로 내려간다(그림 3).
5. $$v_s > v$$이면 파원 앞쪽으로는 파동이 가지 못하고, 파면이 반꼭지각 $$\sin\mu = v/v_s$$인 원뿔에 겹친다(그림 4).
6. 빛에서는 시선 방향으로 $$f' = f\sqrt{(1 + \beta)/(1 - \beta)}$$다. 이 값은 $$1/(1 - \beta)$$와 $$1 + \beta$$의 기하 평균이다. 시선에 수직으로 움직이는 광원도 $$f' = f/\gamma$$로 진동수가 낮아진다(그림 5).

## 2. 준비 정보

### A. 필요한 개념

1. 파동의 속력, 진동수, 파장의 관계 $$v = f\lambda$$와 주기 $$T = 1/f$$.
2. 삼각함수(NOTE 12-40-01). 속도의 시선 방향 성분은 $$v\cos\theta$$다.
3. 빛에 대해서는 시간 팽창(NOTE 48-10-03)과 Lorentz 변환(NOTE 48-10-02).

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1~5의 파면과 곡선을 페이지를 열 때 계산해 SVG로 그린다 |
| Node.js 22 | 4절의 표. 그림과 같은 함수를 불러 값을 계산했다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-doppler.js`]({{ '/assets/js/notesviz-doppler.js' | relative_url }}) | `doppler-wavefronts`, `doppler-compare`, `doppler-passby`, `doppler-mach`, `doppler-relativistic` 장면 |

## 3. 절차

### A. 파원이 움직이는 경우

1. 매질에 대해 정지한 관측자를 향해 파원이 속력 $$v_s < v$$로 다가온다. 파원은 주기 $$T = 1/f$$마다 마루를 하나씩 낸다.
2. 마루 하나가 나온 뒤 다음 마루가 나올 때까지, 먼저 나온 마루는 $$vT$$만큼 나아가고 파원은 $$v_sT$$만큼 따라간다. 파원 앞쪽에서 이웃한 마루 사이의 간격은 다음과 같다.

$$\lambda' = (v - v_s)\,T = \lambda\left(1 - \frac{v_s}{v}\right)$$

3. 마루가 파원을 떠난 뒤의 속력은 매질이 정한다. 파원의 운동은 속력 $$v$$를 바꾸지 않는다. 정지한 관측자가 세는 진동수는 다음과 같다.

$$f' = \frac{v}{\lambda'} = \frac{f}{1 - v_s/v}$$

4. 파원 뒤쪽에서는 간격이 $$(v + v_s)T$$로 늘어나고 $$f' = f/(1 + v_s/v)$$다.
5. 파원이 내는 마루는 나온 순간의 위치를 중심으로 하는 원(공간에서는 구)으로 퍼진다. 중심이 차례로 옮겨 가므로 원들이 앞쪽으로 몰린다.

<figure>
<div class="nv-player" data-nv="doppler-wavefronts" aria-label="Animation: a source at rest sends out concentric circular crests that reach observers A on the left and B on the right with the same spacing; the source then moves to the right at half the wave speed, each new circle is centred where the source was when it was emitted, so the circles bunch up ahead and spread out behind; the readout gives wavelength 0.50 and frequency 2.00 times the emitted value at B, and 1.50 and 0.67 at A"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 정지해 있다가 파동 속력의 절반(\(v_s = 0.5v\))으로 움직이기 시작한 파원의 마루. 원 하나하나는 나온 뒤에 중심이 움직이지 않는다. 앞쪽 관측자 B에서는 간격이 \(0.5\lambda\)로 줄어 진동수가 2배가 되고, 뒤쪽 관측자 A에서는 간격이 \(1.5\lambda\)로 늘어 진동수가 0.67배가 된다. 값이 바뀌는 시점은 움직인 뒤에 나온 첫 마루가 각 관측자에 닿을 때다.</figcaption>
</figure>

### B. 관측자가 움직이는 경우

1. 매질에 대해 정지한 파원을 향해 관측자가 속력 $$v_o$$로 다가간다. 파원이 정지해 있으므로 매질 속의 파장은 $$\lambda = v/f$$ 그대로다.
2. 관측자에 대한 마루의 상대 속력은 $$v + v_o$$다. 관측자가 단위 시간에 만나는 마루의 수는 다음과 같다.

$$f' = \frac{v + v_o}{\lambda} = f\left(1 + \frac{v_o}{v}\right)$$

3. 멀어지는 관측자에게는 $$f' = f(1 - v_o/v)$$다. $$v_o = v$$이면 관측자가 마루와 나란히 가므로 $$f' = 0$$이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
Doppler[[3]](#ref-3)는 1842년에 쌍성의 색을 다룬 논문에서 이 효과를 제안했다. Buys Ballot[[4]](#ref-4)는 1845년에 네덜란드 철도에서 한 음향 실험으로 음파에서 이를 확인했다.
</div>

### C. 일반식과 두 경우의 차이

1. 둘 다 움직이면 3.A의 파장과 3.B의 상대 속력을 함께 쓴다. $$v_s$$와 $$v_o$$는 상대를 향할 때 양수, 멀어질 때 음수로 둔다.

$$f' = \frac{v + v_o}{\lambda'} = f\,\frac{v + v_o}{v - v_s}$$

2. 같은 속력비 $$u$$로 다가올 때 파원이 움직이면 $$1/(1 - u)$$, 관측자가 움직이면 $$1 + u$$다. 급수로 쓰면 차이가 드러난다.

$$\frac{1}{1 - u} = 1 + u + u^2 + u^3 + \cdots$$

3. 두 값은 1차항까지 같고, 차이는 $$u^2/(1 - u)$$다. $$u = 0.5$$에서 파원이 움직이면 2배, 관측자가 움직이면 1.5배다.
4. 차이가 생기는 까닭은 매질이다. 속력 $$v$$는 매질에 대한 값이므로, 매질에 대해 누가 움직이는지를 실험으로 가릴 수 있다. $$u \to 1$$에서 파원이 움직이는 쪽은 발산하고 관측자가 움직이는 쪽은 2에 머문다(그림 2).
5. 매질 자체가 움직이면(바람) 모든 속도를 매질에 대한 값으로 바꾼다. 파원에서 관측자 쪽으로 속력 $$w$$의 바람이 불면 다음과 같다.

$$f' = f\,\frac{v + (v_o + w)}{v - (v_s - w)}$$

6. $$v_s = v_o = 0$$이면 $$w$$와 무관하게 $$f' = f$$다. 바람만으로는 진동수가 변하지 않는다.

<figure>
<div class="nv-player" data-nv="doppler-compare" aria-label="Animation: frequency ratio on a logarithmic axis against speed divided by wave speed from minus one, receding, to plus one, approaching; a red curve for a moving source, one over one minus u, rises without limit toward u equals one; a blue curve for a moving observer, one plus u, falls to zero toward u equals minus one; a dashed curve for light lies exactly midway between them; a vertical marker sweeps across and the readout lists the three ratios and the square root of the product of the first two, which always equals the third"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 속력비 \(u\)에 따른 진동수비(세로축 로그). 붉은 선은 파원이 움직일 때, 푸른 선은 관측자가 움직일 때, 파선은 빛이다. \(u = 0\) 근처에서는 세 선이 겹치고 \(\lvert u\rvert\)가 커질수록 벌어진다. 로그 축에서 파선은 두 실선의 한가운데를 지난다. 빛의 값이 두 고전 값의 기하 평균이기 때문이다(3.F.5).</figcaption>
</figure>

### D. 비스듬히 지나가는 파원

1. 파원의 속도와 파원에서 관측자를 향하는 방향 사이의 각을 $$\theta$$라 한다. 관측자는 정지해 있고 거리 $$r$$은 $$v_sT$$보다 훨씬 크다.
2. 이웃한 두 마루가 나오는 사이에 파원과 관측자 사이의 거리는 $$v_sT\cos\theta$$만큼 줄어든다. 뒤에 나온 마루는 그만큼 짧은 거리를 간다. 도착 간격과 진동수는 다음과 같다.

$$T' = T\left(1 - \frac{v_s}{v}\cos\theta\right), \qquad f' = \frac{f}{1 - (v_s/v)\cos\theta}$$

3. 진동수를 정하는 것은 속력이 아니라 속도의 시선 방향 성분 $$v_s\cos\theta$$다. $$\theta = 90°$$에서 나온 소리는 $$f' = f$$로 들린다.
4. $$\theta$$는 소리가 도착한 때가 아니라 나온 때의 각이다. 시각 $$t$$에 들리는 소리가 나온 시각 $$t_e$$는 다음 식의 근이다. 파원은 직선 위를 $$x = v_st$$로 움직이고 관측자는 직선에서 $$d$$만큼 떨어져 있다.

$$t = t_e + \frac{\sqrt{v_s^2t_e^2 + d^2}}{v}$$

5. $$f = 700$$ Hz, $$v_s = 30$$ m/s, $$d = 20$$ m, $$v = 343$$ m/s를 넣는다. 멀리서 다가올 때의 극한은 $$700 \times 343/313 = 767.1$$ Hz, 멀어질 때의 극한은 $$700 \times 343/373 = 643.7$$ Hz다.
6. 파원이 가장 가까운 점을 지나는 순간($$t = 0$$)에 들리는 소리는 그보다 먼저, 1.76 m 앞에서 나온 것이어서 705.4 Hz다. 700 Hz로 들리는 때는 가장 가까운 점에서 나온 소리가 도착하는 $$t = d/v = 0.058$$ s다.

<figure>
<div class="nv-player" data-nv="doppler-passby" aria-label="Animation: above, a source moves along a straight road past an observer standing 20 metres from it; a filled dot marks the source now and an open dot marks where the sound being heard now was emitted, joined to the observer by a dashed line; below, the heard frequency against time falls smoothly from 767.1 hertz to 643.7 hertz, passing the emitted 700 hertz just after the source passes the nearest point"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 700 Hz 음원이 30 m/s로 관측자 옆 20 m를 지나갈 때 들리는 진동수. 위 그림의 채운 점은 지금의 음원, 빈 점은 지금 들리는 소리가 나온 위치다. 진동수는 다가오는 동안 거의 일정하다가 가장 가까운 점을 지나는 앞뒤 1초 사이에 103 Hz 내려간다. 파선은 두 극한값과 방출 진동수다.</figcaption>
</figure>

### E. 파원이 파동보다 빠른 경우

1. $$v_s \to v$$이면 3.A.2의 앞쪽 파장이 0으로 간다. 마루가 파원 바로 앞에 쌓인다.
2. $$v_s > v$$이면 파원이 자기가 낸 마루를 앞지른다. 파원 앞쪽에는 파동이 도달하지 못한다.
3. 시간 $$\tau$$ 전에 나온 마루는 반지름 $$v\tau$$의 원이고, 그 중심은 파원보다 $$v_s\tau$$만큼 뒤에 있다. 모든 $$\tau$$에 대해 반지름과 거리의 비가 같으므로, 원들은 파원에서 그은 한 쌍의 직선에 접한다. 그 직선이 진행 방향과 이루는 각 $$\mu$$는 다음과 같다.

$$\sin\mu = \frac{v\tau}{v_s\tau} = \frac{v}{v_s} = \frac{1}{M}$$

4. $$M = v_s/v$$는 Mach 수, 이 원뿔은 Mach 원뿔이다. $$M = 1.5$$에서 $$\mu = 41.8°$$, $$M = 2$$에서 $$\mu = 30.0°$$다. 원뿔 면에서는 여러 마루가 겹쳐 압력이 급하게 변한다(충격파).
5. 굴절률 $$n$$인 매질에서 전하가 $$c/n$$보다 빠를 때 생기는 Cherenkov 복사의 원뿔도 같은 작도에서 나온다(NOTE 41-40-01). 그 노트의 방출각 $$\cos\theta_c = 1/(\beta n)$$은 파면의 법선 방향이어서 $$\theta_c = 90° - \mu$$다.

<figure>
<div class="nv-player" data-nv="doppler-mach" aria-label="Animation: circular crests of a source moving to the right while its Mach number rises from 0 to 0.6, then to 1, then to 2; below Mach 1 the circles are nested and crowded ahead of the source, at Mach 1 they all touch at the source, and above Mach 1 the source is outside its own circles, which are tangent to a red cone whose half-angle falls to 30 degrees at Mach 2"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 4. Mach 수 \(M\)을 0에서 2까지 올릴 때의 마루. 각 \(M\)에서 그 속력으로 계속 움직여 온 파원의 마루를 그렸다. \(M &lt; 1\)에서는 원이 서로 포개져 앞쪽 간격이 \((1 - M)\lambda\)로 줄고, \(M = 1\)에서 모두 파원에서 만나며, \(M &gt; 1\)에서는 반꼭지각 \(\mu = \arcsin(1/M)\)인 원뿔(붉은 선)에 접한다.</figcaption>
</figure>

### F. 빛의 Doppler 효과

1. 빛에는 매질이 없다. 진공에서 빛의 속력은 모든 관성계에서 $$c$$다(NOTE 48-10-01). 누가 움직이는지를 가릴 기준이 없으므로 결과는 상대 속도에만 의존해야 한다. 3.C의 두 고전 식은 서로 달라서 어느 쪽도 그대로는 쓸 수 없다.
2. 관측자의 관성계에서 계산한다. 광원은 속력 $$v = \beta c$$로 움직이고, 광원의 속도와 광원에서 관측자를 향하는 방향 사이의 각이 $$\theta$$다. 광원이 자기 시계로 주기 $$T_0 = 1/f$$마다 마루를 낸다.
3. 움직이는 시계는 느리게 간다(NOTE 48-10-03). 관측자의 관성계에서 두 마루가 나오는 시간 간격은 $$\gamma T_0$$다.
4. 그 사이에 광원은 $$v\gamma T_0$$만큼 움직이고, 관측자까지의 거리는 $$v\gamma T_0\cos\theta$$만큼 줄어든다. 3.D.2와 같은 계산으로 도착 간격과 진동수를 얻는다.

$$T' = \gamma T_0\,(1 - \beta\cos\theta), \qquad f' = \frac{f}{\gamma\,(1 - \beta\cos\theta)}$$

5. 정면으로 다가올 때($$\theta = 0$$)와 멀어질 때($$\theta = 180°$$)는 다음과 같다. $$\sqrt{1 - \beta^2} = \sqrt{(1 - \beta)(1 + \beta)}$$를 썼다.

$$f' = f\,\frac{\sqrt{1 - \beta^2}}{1 - \beta} = f\sqrt{\frac{1 + \beta}{1 - \beta}}, \qquad f' = f\sqrt{\frac{1 - \beta}{1 + \beta}}$$

6. 같은 상황을 광원의 관성계에서 계산한다. 이번에는 관측자가 다가오므로 마루를 만나는 빈도는 광원의 시계로 $$f(1 + \beta)$$다(3.B.2). 관측자의 시계는 $$\gamma$$배 느리게 가므로, 관측자가 자기 시계로 세는 진동수는 $$\gamma$$배 크다.

$$f' = \gamma f(1 + \beta) = f\,\frac{1 + \beta}{\sqrt{1 - \beta^2}} = f\sqrt{\frac{1 + \beta}{1 - \beta}}$$

7. 두 관성계의 계산이 같은 값을 준다. 고전 식 $$1/(1 - \beta)$$는 $$\gamma$$로 나뉘고 $$1 + \beta$$는 $$\gamma$$가 곱해져 한 값에서 만난다. 그 값은 두 고전 값의 기하 평균이다.

$$\sqrt{\frac{1 + \beta}{1 - \beta}} = \sqrt{\frac{1}{1 - \beta}\times(1 + \beta)}$$

8. $$\theta = 90°$$이면 시선 방향 속도가 0인데도 $$f' = f/\gamma$$로 진동수가 낮아진다. 가로 Doppler 효과(transverse Doppler effect)이고, 음파에는 없는 순수한 시간 팽창이다(3.D.3과 비교). $$\beta = 0.5$$에서 $$f' = 0.866f$$다.
9. 진동수가 변하지 않는 각 $$\theta_0$$는 $$\gamma(1 - \beta\cos\theta_0) = 1$$에서 정해진다. $$\theta_0$$보다 앞쪽으로 나간 빛은 진동수가 높아지고 나머지는 낮아진다.

$$\cos\theta_0 = \frac{1 - \sqrt{1 - \beta^2}}{\beta}$$

10. $$\beta \ll 1$$이면 $$f'/f \approx 1 + \beta\cos\theta$$로 음파의 식과 같아진다. 천체의 스펙트럼선이 시선 속도에 비례해 이동한다는 관계가 여기서 나온다(NOTE 21-20-02).

<figure>
<div class="nv-player" data-nv="doppler-relativistic" aria-label="Animation: a polar diagram around a light source moving to the right; the distance of the curve from the source in each direction is the frequency ratio seen by an observer in that direction, and a dashed circle marks ratio one; as beta rises from 0 to 0.9 the curve stretches forward to 4.36 and shrinks behind to 0.23; the forward part outside the circle is blue and the rest is red, the sideways point lies inside the circle at one over gamma, and two dotted lines mark the angle of no shift, which closes from 90 to 51 degrees"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 5. 오른쪽으로 움직이는 광원에서 각 방향의 관측자가 받는 진동수비 \(f'/f\)를 광원에서의 거리로 나타낸 그림. 파선 원은 \(f' = f\)다. \(\beta\)가 커지면 곡선이 앞쪽으로 길어지고, 진동수가 높아지는 범위(푸른 부분)는 점선 사이로 좁아진다. 광원 바로 위의 점은 \(\theta = 90°\)의 값 \(1/\gamma\)이며 언제나 원 안쪽에 있다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 세 식의 값

같은 속력비에서 세 식을 계산했다. 마지막 열은 앞의 두 고전 값의 곱의 제곱근이다.

| 속력비 | 파원 이동 $$1/(1 \mp u)$$ | 관측자 이동 $$1 \pm u$$ | 빛 | $$\sqrt{\text{파원}\times\text{관측자}}$$ |
|---|---|---|---|---|
| 0.1, 접근 | 1.1111 | 1.1000 | 1.1055 | 1.1055 |
| 0.5, 접근 | 2.0000 | 1.5000 | 1.7321 | 1.7321 |
| 0.9, 접근 | 10.000 | 1.9000 | 4.3589 | 4.3589 |
| 0.1, 후퇴 | 0.9091 | 0.9000 | 0.9045 | 0.9045 |
| 0.5, 후퇴 | 0.6667 | 0.5000 | 0.5774 | 0.5774 |
| 0.9, 후퇴 | 0.5263 | 0.1000 | 0.2294 | 0.2294 |

1. 빛의 값은 모든 행에서 두 고전 값의 기하 평균과 같다(3.F.7).
2. 자동차 속력에서는 두 고전 값의 차이가 작다. $$u = 30/343 = 0.0875$$에서 $$1/(1 - u) - (1 + u) = 0.0084$$이고, 700 Hz 음원이면 767.1 Hz와 761.2 Hz다.

### B. 지나가는 음원

3.D.4의 식을 $$t_e$$에 대해 풀어 구한 값이다($$f = 700$$ Hz, $$v_s = 30$$ m/s, $$d = 20$$ m, $$v = 343$$ m/s).

| 들리는 시각 $$t$$ (s) | 소리가 나온 위치 (m) | 들리는 진동수 (Hz) |
|---|---|---|
| −4 | −131.7 | 766.3 |
| −1 | −33.4 | 756.8 |
| 0 | −1.8 | 705.4 |
| 0.058 | 0.0 | 700.0 |
| 1 | 27.1 | 654.0 |
| 4 | 110.2 | 644.5 |

1. $$t \to \pm\infty$$의 극한 767.1 Hz와 643.7 Hz는 3.A의 식과 같다.
2. 진동수가 방출 진동수와 같아지는 시각은 $$d/v = 20/343 = 0.058$$ s로, 3.D.6과 같다.

### C. 빛의 각 의존성

| $$\beta$$ | $$\gamma$$ | 정면 $$\sqrt{(1+\beta)/(1-\beta)}$$ | 수직 $$1/\gamma$$ | 뒤 $$\sqrt{(1-\beta)/(1+\beta)}$$ | $$\theta_0$$ |
|---|---|---|---|---|---|
| 0.1 | 1.0050 | 1.1055 | 0.9950 | 0.9045 | 87.13° |
| 0.5 | 1.1547 | 1.7321 | 0.8660 | 0.5774 | 74.46° |
| 0.9 | 2.2942 | 4.3589 | 0.4359 | 0.2294 | 51.19° |

1. 정면의 값과 뒤의 값의 곱은 모든 행에서 1이다.
2. $$\beta \to 0$$에서 $$\theta_0 \to 90°$$다. 느린 광원에서는 음파와 마찬가지로 수직 방향이 경계다.
3. Ives[[5]](#ref-5)와 Stilwell은 1938년에 빠르게 움직이는 수소 원자가 앞과 뒤로 낸 빛의 파장을 함께 재어, 두 이동의 평균이 정지 파장에서 $$\beta^2$$에 비례해 벗어남을 보였다. 3.F.4의 $$\gamma$$에 해당하는 이동이다(NOTE 48-10-01의 실험 근거 표).

### D. 주요 오개념

1. "다가오는 동안 음이 계속 높아진다." 등속으로 정면에서 다가오는 음원의 진동수는 일정하다. 다가오면서 커지는 것은 세기다. 진동수가 변하는 것은 시선 방향 성분이 바뀌는, 옆을 지나치는 구간이다(그림 3).
2. "파원이 움직이면 파동이 더 빨리 온다." 매질 속 파동의 속력은 파원의 운동과 무관하다. 바뀌는 것은 파장이다(3.A.3).
3. "누가 움직이든 상대 속도가 같으면 결과가 같다." 음파에서는 다르다(4.A). 빛에서만 같고, 그렇게 되려면 시간 팽창이 있어야 한다(3.F.7).
4. "시선에 수직으로 움직이면 진동수가 변하지 않는다." 음파에서는 맞고 빛에서는 틀리다. 빛은 $$1/\gamma$$배가 된다(3.F.8).

## 5. 종료

### A. 결과 정리

1. 음파의 Doppler 식은 $$f' = f(v + v_o)/(v - v_s)$$다. 파원의 운동은 파장을 바꾸고 관측자의 운동은 마루를 만나는 상대 속력을 바꾼다.
2. 두 효과는 속력비의 1차까지 같고 2차부터 다르다. 속도는 매질에 대한 값이다.
3. 비스듬한 운동에서는 방출 순간의 시선 방향 성분만 진동수에 들어간다. 파원이 파동보다 빠르면 $$\sin\mu = 1/M$$의 Mach 원뿔이 생긴다.
4. 빛에서는 $$f' = f/[\gamma(1 - \beta\cos\theta)]$$다. 시선 방향의 값 $$\sqrt{(1 + \beta)/(1 - \beta)}$$는 두 고전 식의 기하 평균이고, 수직 방향에서도 $$1/\gamma$$의 이동이 남는다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | OpenStax UP 1권 | Moebs, W., Ling, S. J. & Sanny, J. (2016). *University Physics Volume 1*. OpenStax. 17.2 Speed of Sound(20 °C에서 343 m/s, $$v = 331\ \mathrm{m/s}\sqrt{T/273\ \mathrm{K}}$$), 17.7 The Doppler Effect(일반식과 부호 규약), 17.8 Shock Waves |
| <span id="ref-2">[2]</span> | OpenStax UP 3권 | Ling, S. J., Sanny, J. & Moebs, W. (2016). *University Physics Volume 3*. OpenStax. 5.7 Doppler Effect for Light. 시선 방향의 식만 다룬다 <span class="ref-unverified">(저자 순서와 연도 미확인)</span> |
| <span id="ref-3">[3]</span> | Doppler | Doppler, C. (1842). Über das farbige Licht der Doppelsterne und einiger anderer Gestirne des Himmels. *Abh. Königl. Böhm. Ges. Wiss.* <span class="ref-unverified">(권, 쪽과 본문 미확인)</span> |
| <span id="ref-4">[4]</span> | Buys Ballot | Buys Ballot, C. H. D. (1845). Akustische Versuche auf der Niederländischen Eisenbahn, nebst gelegentlichen Bemerkungen zur Theorie des Hrn. Prof. Doppler. *Ann. Phys.* 142(11), 321–351. doi:10.1002/andp.18451421102 <span class="ref-unverified">(본문 미확인)</span> |
| <span id="ref-5">[5]</span> | Ives & Stilwell | Ives, H. E. & Stilwell, G. R. (1938). An Experimental Study of the Rate of a Moving Atomic Clock. *J. Opt. Soc. Am.* 28(7), 215. doi:10.1364/JOSA.28.000215 <span class="ref-unverified">(본문 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 단위원에서 정의한 cos과 sin |
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). 두 가정과 실험 근거 |
| NOTE 48-10-02 | [Lorentz 변환]({{ '/notes/lorentz-transformation/' | relative_url }}). 3.F에서 빛의 파형 폭이 $$\sqrt{(1+\beta)/(1-\beta)}$$배가 됨을 보인다 |
| NOTE 48-10-03 | [길이 수축과 시간 팽창]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}). 움직이는 시계의 주기 $$\gamma T_0$$ |
| NOTE 41-40-01 | [Cherenkov 복사]({{ '/notes/cherenkov-radiation/' | relative_url }}). 빛에서 나타나는 같은 구조의 원뿔 |
| NOTE 21-20-02 | [적색편이와 청색편이]({{ '/notes/redshift-and-blueshift/' | relative_url }}). 천체 스펙트럼에 적용한 결과 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-doppler.js' | relative_url }}"></script>
