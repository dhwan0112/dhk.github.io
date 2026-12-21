---
note: "48-10-02"
subject: Physics
order: 44
date: 2026-12-02
title: "Lorentz 변환"
tags: [Physics, Relativity, Special Relativity, Lorentz Transformation, Spacetime Diagram, JavaScript, Simulation]
description: "상대성 원리와 광속 불변을 만족하는 선형 좌표 변환은 x′ = γ(x − vt), t′ = γ(t − vx/c²) 하나뿐이다. 이 변환은 (ct)² − x²을 보존하고, 시공간 도표에서는 두 축이 빛의 세계선 쪽으로 같은 각만큼 기우는 쌍곡 회전이다. 신속도 φ = artanh β는 그대로 더해지므로 속도는 (u′ + v)/(1 + u′v/c²)로 더해진다. 0.5c와 0.5c의 합은 0.8c다."
prerequisites: [special-relativity, plane-transformations-and-rotation]
related: [length-contraction-and-time-dilation, trigonometric-functions, exponential-function, maxwell-equations-fdtd, relativistic-effects-in-chemistry]
---

NOTE 48-10-02 · Lorentz 변환
{: .amm-id}

달리는 기차 안에서 잰 사건의 위치와 시각을 땅에서 잰 값으로 바꾸려면 어떤 규칙을 써야 하는가? 일상의 속도에서는 $$x' = x - vt$$, $$t' = t$$로 충분하지만, 이 규칙은 빛의 속력이 어느 관성계에서나 같다는 사실과 맞지 않는다. 이 노트는 상대성 원리와 광속 불변만으로 그 자리를 대신하는 Lorentz 변환을 유도하고, 이 변환이 시공간 도표 위에서 어떻게 보이는지와 속도가 더해지는 규칙을 다룬다.

## 1. 일반 사항

### A. 목적

1. 특수상대성이론의 두 가정(NOTE 48-10-01, 3.B)에서 두 관성계의 좌표를 잇는 변환식을 유도한다(Lorentz 변환).

$$x' = \gamma\,(x - vt), \qquad y' = y, \qquad z' = z, \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right)$$

2. 이 변환이 시공간 간격 $$(ct)^2 - x^2$$을 보존함을 보인다.
3. 변환을 시공간 도표 위에서 해석하고, 평면의 회전(NOTE 12-05-02)과 비교한다.
4. 속도 덧셈 식을 유도한다.

### B. 적용 범위

1. 두 관성계 S와 S′은 표준 배치에 있다. 축이 나란하고, S′이 S에 대해 $$+x$$ 방향으로 $$v$$로 움직이며, $$t = t' = 0$$에 원점이 겹친다.
2. $$\lvert v\rvert < c$$다.
3. 회전이 섞인 변환과 임의 방향의 운동은 다루지 않는다. 3.E에서 운동에 수직인 속도 성분의 변환만 적는다.
4. 전기장과 자기장의 변환, 4차원 벡터 표기는 다루지 않는다.

### C. 결과 요약

1. 선형성, 상대성 원리, 광속 불변의 세 조건이 변환의 계수를 $$\gamma = 1/\sqrt{1 - \beta^2}$$로 정한다(3.A).
2. $$(ct')^2 - x'^2 = (ct)^2 - x^2$$이다. 사건 $$(x, ct) = (3, 4.5)$$는 $$\beta = 0.6$$에서 $$(0.375, 3.375)$$가 되고, 두 좌표 모두 간격이 11.25다(그림 1).
3. 시공간 도표에서 $$ct'$$축과 $$x'$$축은 빛의 세계선 쪽으로 같은 각 $$\arctan\beta$$만큼 기운다. 빛의 세계선은 움직이지 않는다.
4. $$\beta = \tanh\varphi$$로 두면 변환은 $$\cos, \sin$$이 $$\cosh, \sinh$$로 바뀐 회전 식이다. 회전이 원 $$x^2 + y^2 = r^2$$ 위에서 점을 옮기듯, Lorentz 변환은 쌍곡선 $$(ct)^2 - x^2 = s^2$$ 위에서 사건을 옮긴다(그림 2).
5. 속도는 $$u = (u' + v)/(1 + u'v/c^2)$$로 더해진다. $$0.5c$$와 $$0.5c$$의 합은 $$0.8c$$, $$0.9c$$와 $$0.9c$$의 합은 $$0.9945c$$이고, $$u' = c$$이면 $$v$$와 무관하게 $$u = c$$다(그림 3).

## 2. 준비 정보

### A. 필요한 개념

1. 특수상대성이론의 두 가정과 동시성의 상대성(NOTE 48-10-01).
2. 원점 둘레의 회전 $$x' = x\cos\theta - y\sin\theta$$, $$y' = x\sin\theta + y\cos\theta$$와 회전이 거리를 보존한다는 사실(NOTE 12-05-02, 3.B와 4.A).
3. 삼각함수의 덧셈정리(NOTE 12-40-01), 지수함수(NOTE 12-30-01).
4. 쌍곡선 함수 $$\cosh\varphi = (e^\varphi + e^{-\varphi})/2$$, $$\sinh\varphi = (e^\varphi - e^{-\varphi})/2$$, $$\tanh\varphi = \sinh\varphi/\cosh\varphi$$와 항등식 $$\cosh^2\varphi - \sinh^2\varphi = 1$$.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 그림 1–3을 페이지를 열 때 계산해 SVG로 그린다 |
| Python | 4절의 대조값(노트 작성 때 한 번 계산) |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-relativity.js`]({{ '/assets/js/notesviz-relativity.js' | relative_url }}) | `lorentz-minkowski`, `lorentz-hyperbolic-rotation`, `lorentz-velocity-addition` 장면이 이 노트의 계산이다. |

## 3. 절차

### A. 변환식의 유도

같은 사건을 두 관성계가 각자의 좌표로 적는다. S에서는 $$(x, t)$$, S′에서는 $$(x', t')$$이다. 한쪽 좌표에서 다른 쪽 좌표를 얻는 규칙을 찾는 것이 목표이고, 재료는 상대성 원리와 광속 불변 둘뿐이다.

먼저 변환의 꼴을 좁힌다. 변환은 일차식이어야 한다. 힘을 받지 않는 물체의 등속 직선 운동은 어느 관성계에서도 등속 직선 운동이어야 하기 때문이다.

$$x' = Ax + Bt$$

계수 둘 가운데 하나는 바로 정해진다. S′의 원점 $$x' = 0$$은 S에서 $$x = vt$$로 움직이므로, 위 식에 넣으면 $$B = -vA$$다.

$$\displaystyle x' = A\,(x - vt) \tag{1}$$

이제 같은 상황을 S′에서 본다. S′에서 보면 S가 $$-v$$로 움직인다. 상대성 원리에 따르면 두 관성계는 대등하므로, 역변환은 $$v$$의 부호만 바뀐 같은 꼴이고 계수 $$A$$도 같다.

$$\displaystyle x = A\,(x' + vt') \tag{2}$$

남은 미지수는 $$A$$ 하나이고, 이것을 정하는 데 광속 불변을 쓴다. 두 원점이 겹친 순간 원점에서 $$+x$$ 방향으로 빛을 보낸다. 이 빛은 S에서 $$x = ct$$, S′에서 $$x' = ct'$$을 따른다. 식 (1)과 (2)에 넣으면 다음과 같다.

$$ct' = A\,(c - v)\,t, \qquad ct = A\,(c + v)\,t'$$

두 식을 변끼리 곱하고 $$tt'$$으로 나누면 $$t$$와 $$t'$$이 사라지고 $$A$$만 남는다.

$$c^2 = A^2\,(c^2 - v^2) \quad\Longrightarrow\quad A = \frac{1}{\sqrt{1 - v^2/c^2}} = \gamma$$

제곱근의 부호는 양으로 잡는다. 두 관성계의 $$x$$축이 같은 방향을 향하고, $$v \to 0$$에서 변환이 $$x' = x$$로 돌아가야 하기 때문이다.

공간 좌표의 변환이 정해졌으니 시간의 변환은 따라 나온다. 식 (2)에 식 (1)을 넣어 $$t'$$에 대해 풀고 $$1 - 1/\gamma^2 = \beta^2$$을 쓴다.

$$t' = \frac{1}{v}\left(\frac{x}{\gamma} - x'\right) = \frac{\gamma}{v}\left[\left(\frac{1}{\gamma^2} - 1\right)x + vt\right] = \gamma\left(t - \frac{vx}{c^2}\right)$$

운동에 수직인 방향의 좌표는 바뀌지 않는다. $$y' = ky$$라 두면 상대성 원리에 따라 역변환도 $$y = ky'$$이어야 하므로 $$k^2 = 1$$이고, $$v \to 0$$에서 $$k = 1$$이다.

결과를 한 줄에 모은다. 시간을 길이의 단위 $$ct$$로 적으면 두 식의 꼴이 같아지고, 공간과 시간이 서로 섞인다는 점이 잘 드러난다.

$$\displaystyle x' = \gamma\,(x - \beta\,ct), \qquad ct' = \gamma\,(ct - \beta\,x) \tag{3}$$

역변환은 $$\beta$$의 부호를 바꾼 것이다.

$$\displaystyle x = \gamma\,(x' + \beta\,ct'), \qquad ct = \gamma\,(ct' + \beta\,x') \tag{4}$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
$$t'$$의 식에 있는 $$-vx/c^2$$ 항이 동시성의 상대성이다. S에서 같은 시각 $$t$$에 일어난 두 사건도 $$x$$가 다르면 $$t'$$이 다르다. Galilei 변환은 $$\gamma \to 1$$, $$vx/c^2 \to 0$$인 극한이다(3.F).
</div>

### B. 시공간 간격

좌표가 관성계마다 달라진다면, 달라지지 않는 것은 무엇인가? 식 (3)의 두 식을 제곱해 빼 보면 답이 나온다.

$$(ct')^2 - x'^2 = \gamma^2\left[(ct - \beta x)^2 - (x - \beta\,ct)^2\right] = \gamma^2\,(1 - \beta^2)\left[(ct)^2 - x^2\right] = (ct)^2 - x^2$$

$$\gamma^2(1 - \beta^2) = 1$$이어서 $$\beta$$가 식에서 사라졌다. 두 사건 사이의 좌표 차에도 같은 식이 성립한다. 다음 양을 시공간 간격이라 하고, 모든 관성계에서 값이 같다.

$$s^2 = (c\,\Delta t)^2 - (\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2$$

값이 같으니 부호도 관성계와 무관하다. 그래서 두 사건의 관계는 $$s^2$$의 부호에 따라 셋으로 나뉜다.

| $$s^2$$ | 이름 | 뜻 |
|---|---|---|
| 양수 | 시간꼴(timelike) | 두 사건이 같은 자리에서 일어나는 관성계가 있다. 순서는 모든 관성계에서 같다 |
| 0 | 빛꼴(lightlike) | 빛 신호 하나가 두 사건을 잇는다 |
| 음수 | 공간꼴(spacelike) | 두 사건이 동시인 관성계가 있다. 순서는 관성계에 따라 뒤바뀔 수 있다 |

공간꼴로 떨어진 두 사건의 순서가 뒤바뀔 수 있다면 원인과 결과도 뒤집히는가? 그렇지 않다. 그런 두 사건은 $$c$$ 이하의 신호로 이을 수 없다. 순서가 뒤바뀌어도 한 사건이 다른 사건의 원인이 될 수 없으므로 인과 관계는 깨지지 않는다.

<figure>
<div class="nv-player" data-nv="lorentz-minkowski" aria-label="Animation: a spacetime diagram with x horizontal and ct vertical; as beta grows from 0 to 0.6 the ct-prime axis and the x-prime axis tilt toward the dashed light line by the same angle and the primed unit grid shears with them; a fixed event E at x = 3, ct = 4.5 is projected along the primed grid onto the primed axes, giving x-prime 0.375 and ct-prime 3.375 at beta 0.6, while the interval stays 11.25"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 가로축이 \(x\), 세로축이 \(ct\)인 시공간 도표. \(\beta\)가 0에서 0.6까지 커지는 동안 S′의 두 축과 단위 격자(푸른 선)가 빛의 세계선(점선) 쪽으로 기운다. 사건 E는 움직이지 않고 좌표만 바뀐다. 푸른 점선은 E를 S′의 격자를 따라 두 축에 내린 것이다.</figcaption>
</figure>

### C. 시공간 도표에서의 두 축

식 (3)을 그림으로 옮기려면 S의 도표 위에 S′의 두 축을 그리면 된다. $$ct'$$축은 $$x' = 0$$인 사건들이다. 식 (3)에서 $$x = \beta\,ct$$이고, 이것은 S′ 원점의 세계선이다. $$x'$$축은 $$ct' = 0$$인 사건들이다. 식 (3)에서 $$ct = \beta\,x$$이고, 이것은 S′에서 $$t' = 0$$과 동시인 사건들이다.

두 직선은 직선 $$ct = x$$에 대해 서로 대칭이다. $$ct'$$축은 $$ct$$축에서, $$x'$$축은 $$x$$축에서 각 $$\arctan\beta$$만큼 빛의 세계선 쪽으로 기운다. 그 사이에 낀 빛의 세계선 $$ct = x$$는 $$ct' = x'$$으로 옮겨지므로 두 관성계에서 같은 직선이다.

기운 축이 뜻하는 바는 이렇다. $$x'$$축에 나란한 직선들은 S′에서 동시인 사건들의 모임인데, $$x$$축에 나란하지 않으므로 S에서는 동시가 아니다. 그림 1에서 기운 격자가 동시성의 상대성을 나타낸다.

눈금에는 주의할 점이 있다. 도표 위에서 S′ 축의 눈금 한 칸은 S 축의 눈금보다 길게 그려진다. $$(x', ct') = (1, 0)$$은 $$(x, ct) = (\gamma, \gamma\beta)$$이므로 종이 위의 길이는 다음 배율로 늘어난다. $$\beta = 0.6$$에서 1.458이다.

$$\gamma\sqrt{1 + \beta^2} = \sqrt{\frac{1 + \beta^2}{1 - \beta^2}}$$

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
시공간 도표에서 종이 위의 길이는 시공간 간격이 아니다. 기운 축 위의 길이를 자로 재어 S 축의 길이와 비교하면 틀린 결론이 나온다. 기운 축의 눈금은 위의 배율이나 3.D의 쌍곡선으로 정한다.
</div>

### D. 쌍곡 회전

두 축이 함께 기우는 모습은 좌표축의 회전을 떠올리게 한다. 실제로 Lorentz 변환은 회전과 거의 같은 꼴로 적을 수 있다. 그렇게 하려면 속도 대신 쓸 매개변수가 필요하다. $$\beta = \tanh\varphi$$가 되는 $$\varphi$$를 신속도(rapidity)라 한다. $$-1 < \beta < 1$$이 $$-\infty < \varphi < \infty$$에 대응한다.

항등식 $$\cosh^2\varphi - \sinh^2\varphi = 1$$에서 식 (3)의 두 계수가 쌍곡선 함수가 된다.

$$\gamma = \frac{1}{\sqrt{1 - \tanh^2\varphi}} = \cosh\varphi, \qquad \gamma\beta = \sinh\varphi$$

그러므로 식 (3)을 $$\varphi$$로 적으면 다음과 같다.

$$x' = x\cosh\varphi - ct\,\sinh\varphi, \qquad ct' = -x\sinh\varphi + ct\,\cosh\varphi$$

좌표축을 각 $$\theta$$만큼 돌렸을 때의 새 좌표(NOTE 12-05-02, 3.G)와 나란히 놓고 본다.

$$x' = x\cos\theta + y\sin\theta, \qquad y' = -x\sin\theta + y\cos\theta$$

두 식의 차이는 두 가지다. $$\cos, \sin$$이 $$\cosh, \sinh$$로 바뀌고, 첫 식의 부호가 달라진다. 이 작은 차이가 아래 표의 차이를 모두 만든다.

| | 회전 | Lorentz 변환 |
|---|---|---|
| 매개변수 | 각 $$\theta$$ | 신속도 $$\varphi$$ |
| 보존되는 양 | $$x^2 + y^2$$ | $$(ct)^2 - x^2$$ |
| 점이 따라 움직이는 곡선 | 원 | 쌍곡선 |
| 두 축의 움직임 | 같은 방향으로 $$\theta$$ | 서로 마주 보며 빛의 세계선 쪽으로 |
| 합성 | $$\theta_1 + \theta_2$$ | $$\varphi_1 + \varphi_2$$ |

표의 셋째 줄부터 본다. S′ 축의 단위점은 쌍곡선 위에 있다. $$(x', ct') = (1, 0)$$은 $$(\cosh\varphi, \sinh\varphi)$$로 $$x^2 - (ct)^2 = 1$$ 위에, $$(0, 1)$$은 $$(\sinh\varphi, \cosh\varphi)$$로 $$(ct)^2 - x^2 = 1$$ 위에 있다.

마지막 줄은 신속도를 쓰는 가장 큰 이유다. 같은 방향의 Lorentz 변환을 두 번 하면 신속도가 더해진다. 쌍곡선 함수의 덧셈정리가 삼각함수의 덧셈정리와 같은 꼴이기 때문이다.

$$\cosh(\varphi_1 + \varphi_2) = \cosh\varphi_1\cosh\varphi_2 + \sinh\varphi_1\sinh\varphi_2, \qquad \sinh(\varphi_1 + \varphi_2) = \sinh\varphi_1\cosh\varphi_2 + \cosh\varphi_1\sinh\varphi_2$$

<figure>
<div class="nv-player" data-nv="lorentz-hyperbolic-rotation" aria-label="Animation in two panels: on the left the x-prime and y-prime axes rotate together by an angle theta and their unit points move along the unit circle; on the right the x-prime and ct-prime axes close toward the dashed light lines as the rapidity phi grows and their unit points move along the hyperbolas x squared minus ct squared equals 1 and ct squared minus x squared equals 1; readouts list cos, sin and cosh, sinh"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 왼쪽은 각 \(\theta\)의 회전, 오른쪽은 신속도 \(\varphi\)의 Lorentz 변환이다. 두 그림에서 매개변수의 값은 같다. 회전에서는 두 축의 단위점이 원 위를 돌고, Lorentz 변환에서는 두 쌍곡선 위를 움직인다. 오른쪽의 점선은 빛의 세계선이다.</figcaption>
</figure>

### E. 속도 덧셈

$$0.6c$$로 달리는 기차 안에서 앞쪽으로 $$0.6c$$로 공을 던지면 땅에서 본 공의 속력은 $$1.2c$$인가? 속도를 그냥 더하는 Galilei의 규칙은 그렇게 답하지만, Lorentz 변환의 답은 다르다.

상황을 일반적으로 적는다. S′에서 물체가 $$x$$ 방향으로 속도 $$u'$$으로 움직이고, S′ 자체는 S에 대해 $$v$$로 움직인다. S에서 본 물체의 속도 $$u$$는 역변환 식 (4)의 미소 변화를 나누어 구한다.

$$\displaystyle u = \frac{dx}{dt} = \frac{\gamma\,(dx' + v\,dt')}{\gamma\,(dt' + v\,dx'/c^2)} = \frac{u' + v}{1 + u'v/c^2} \tag{5}$$

분자는 Galilei의 합 그대로이고, 분모가 그것을 줄인다. 같은 식을 신속도로도 얻을 수 있다. 3.D에서 본 대로 물체의 신속도는 $$\varphi_{u'} + \varphi_v$$이고, $$\tanh$$의 덧셈정리가 곧 식 (5)다.

$$\tanh(\varphi_1 + \varphi_2) = \frac{\tanh\varphi_1 + \tanh\varphi_2}{1 + \tanh\varphi_1\tanh\varphi_2}$$

식 (5)에 값을 넣어 보면 성질이 드러난다. $$u' = c$$를 넣으면 $$u = (c + v)/(1 + v/c) = c$$다. 빛의 속력은 $$v$$와 무관하게 $$c$$로 남는다. 또 $$\lvert u'\rvert < c$$이고 $$\lvert v\rvert < c$$이면 $$\lvert u\rvert < c$$다. $$c$$보다 느린 속도를 몇 번 더해도 $$c$$에 이르지 못한다. 처음의 기차와 공에서는 $$u = 1.2c/1.36 = 0.882c$$다. 반대로 $$u'v \ll c^2$$이면 분모가 1이 되어 Galilei의 $$u = u' + v$$로 돌아간다.

운동에 수직인 속도 성분도 바뀐다. $$dy = dy'$$이지만 $$dt \ne dt'$$이기 때문이다.

$$u_y = \frac{u'_y}{\gamma\left(1 + u'_xv/c^2\right)}$$

<figure>
<div class="nv-player" data-nv="lorentz-velocity-addition" aria-label="Animation: speed u in frame S against speed u-prime in the moving frame for a frame speed v that grows from 0 to 0.95 c; the relativistic curve always ends at u = c when u-prime = c and never crosses the dashed line u = c, while the dotted Galilean line u-prime plus v rises above it; the readout follows u-prime = 0.5 c"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. S′에서의 속력 \(u'\)과 S에서의 속력 \(u\). 관성계의 속력 \(v\)를 0에서 \(0.95c\)까지 키운다. 굵은 곡선은 식 (5)이고, 가는 점선은 Galilei의 \(u' + v\)다. 두 점은 \(u' = 0.5c\)에서의 값이다.</figcaption>
</figure>

### F. 저속 극한과 빛의 파동

새 변환은 느린 속도에서 익숙한 Galilei 변환으로 돌아가야 하고, 빛에 대해서는 Galilei 변환이 하지 못한 일을 해야 한다. 두 가지를 차례로 확인한다.

$$\beta \to 0$$이면 $$\gamma \to 1$$이다. $$t' = \gamma(t - vx/c^2)$$에서 $$vx/c^2$$은 $$x$$가 $$ct$$보다 훨씬 크지 않은 한 $$t$$에 비해 $$\beta$$배 이하다. 그래서 변환은 $$x' = x - vt$$, $$t' = t$$로 돌아간다.

빛에 대해서는 식 (3)의 두 식을 더하고 뺀 꼴이 편하다.

$$\displaystyle x' - ct' = \sqrt{\frac{1 + \beta}{1 - \beta}}\,(x - ct), \qquad x' + ct' = \sqrt{\frac{1 - \beta}{1 + \beta}}\,(x + ct) \tag{6}$$

$$x - ct$$는 $$x' - ct'$$의 상수배일 뿐이다. 따라서 $$+x$$ 방향으로 $$c$$로 나아가는 파동 $$f(x - ct)$$는 S′에서도 $$x' - ct'$$만의 함수다. 파형은 속력 $$c$$를 유지하고 폭만 $$\sqrt{(1 + \beta)/(1 - \beta)}$$배가 된다. 이 배율이 빛의 Doppler 효과다.

Maxwell 방정식에서 나온 파동 방정식(NOTE 41-30-01, 3.A)은 Lorentz 변환에서 꼴이 바뀌지 않는다. Galilei 변환에서는 $$f(x - ct)$$가 $$f(x' - (c - v)t')$$이 되어 속력이 달라진다.

## 4. 시험 및 검사

### A. 좌표와 간격

$$\beta = 0.6$$($$\gamma = 1.25$$)에서 식 (3)으로 계산한 값이다.

| $$(x, ct)$$ | $$(x', ct')$$ | $$(ct)^2 - x^2$$ | $$(ct')^2 - x'^2$$ |
|---|---|---|---|
| $$(1, 0)$$ | $$(1.25, -0.75)$$ | $$-1$$ | $$-1$$ |
| $$(0, 1)$$ | $$(-0.75, 1.25)$$ | 1 | 1 |
| $$(3, 4.5)$$ | $$(0.375, 3.375)$$ | 11.25 | 11.25 |
| $$(5, 5)$$ | $$(2.5, 2.5)$$ | 0 | 0 |
| $$(4, 2)$$ | $$(3.5, -0.5)$$ | $$-12$$ | $$-12$$ |

1. 빛꼴 사건 $$(5, 5)$$는 빛꼴로 남고, 좌표는 $$\sqrt{(1 - \beta)/(1 + \beta)} = 0.5$$배가 된다(식 (6)).
2. 공간꼴 사건 $$(4, 2)$$는 S에서 원점보다 나중이고 S′에서 원점보다 먼저다(3.B).

### B. 신속도의 합

1. $$\beta = 0.5$$의 신속도는 $$\operatorname{artanh} 0.5 = 0.5493$$이다. 두 번 더하면 1.0986이고 $$\tanh 1.0986 = 0.8$$이다.
2. 속도 덧셈 식으로는 $$(0.5 + 0.5)/(1 + 0.25) = 0.8$$이다. 두 값이 같다.
3. $$\beta = 0.6$$에서 $$\varphi = 0.6931 = \ln 2$$, $$\cosh\varphi = 1.25$$, $$\sinh\varphi = 0.75$$다. 식 (3)의 계수 $$\gamma$$, $$\gamma\beta$$와 같다.

### C. 속도 덧셈

| $$u'/c$$ | $$v/c$$ | $$u/c$$ | Galilei $$(u' + v)/c$$ |
|---|---|---|---|
| 0.001 | 0.001 | 0.002000 | 0.002 |
| 0.5 | 0.5 | 0.8000 | 1.0 |
| 0.6 | 0.6 | 0.8824 | 1.2 |
| 0.9 | 0.9 | 0.9945 | 1.8 |
| 1 | 0.9 | 1 | 1.9 |

### D. 그림 확인

1. 그림 1에서 $$\beta = 0.60$$일 때 읽음 줄이 $$(x', ct') = (0.38, 3.38)$$인지, 두 간격이 모두 11.25인지 본다.
2. 그림 1에서 두 푸른 축이 점선에 대해 대칭인지 본다.
3. 그림 2에서 $$\varphi = 1.00$$일 때 $$\beta = 0.762$$, $$(\cosh\varphi, \sinh\varphi) = (1.543, 1.175)$$인지 본다.
4. 그림 3에서 $$v = 0.50c$$일 때 $$u = 0.800c$$인지 본다.

### E. 주요 오개념

1. Lorentz 변환은 물체가 "실제로 변형되는" 과정을 적은 식이 아니다. 같은 사건에 두 관성계가 붙이는 좌표 사이의 관계다. 그림 1에서 사건 E는 제자리에 있다.
2. $$t' = \gamma t$$는 일반적인 변환이 아니다. $$x = 0$$인 사건에만 맞는다. $$-vx/c^2$$ 항을 빠뜨리면 동시성의 상대성이 사라지고, 길이 수축과 시간 팽창이 서로 모순되어 보인다.
3. 속도 덧셈의 분모는 근사가 아니다. $$u'v/c^2$$ 항이 있어야 빛의 속력이 모든 관성계에서 같다.

## 5. 종료

### A. 결과 정리

1. 일차 변환, 상대성 원리, 광속 불변에서 $$x' = \gamma(x - vt)$$, $$t' = \gamma(t - vx/c^2)$$이 나온다.
2. 이 변환은 $$(ct)^2 - x^2$$을 보존한다. 평면의 회전이 $$x^2 + y^2$$을 보존하는 것과 같은 구조이고, 각의 자리에 신속도 $$\varphi = \operatorname{artanh}\beta$$가 온다.
3. 신속도는 더해지고 속도는 $$(u' + v)/(1 + u'v/c^2)$$로 더해진다. 빛의 속력은 변환에서 바뀌지 않는다.

### B. 후속 작업

1. 변환식에서 시간 팽창과 길이 수축을 얻는다: [NOTE 48-10-03]({{ '/notes/length-contraction-and-time-dilation/' | relative_url }}).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Einstein | Einstein, A. (1905). Zur Elektrodynamik bewegter Körper. *Ann. Phys.* 322(10), 891–921. doi:10.1002/andp.19053221004. 두 가정에서 변환식을 유도 |
| <span id="ref-2">[2]</span> | Lorentz | Lorentz, H. A. (1904). Electromagnetic phenomena in a system moving with any velocity smaller than that of light. *Proc. R. Neth. Acad. Arts Sci.* 6, 809–831 <span class="ref-unverified">(권·쪽 미확인)</span> |
| <span id="ref-3">[3]</span> | Minkowski | Minkowski, H. (1909). Raum und Zeit. *Phys. Z.* 10, 104–111. 시공간 도표와 불변 간격 <span class="ref-unverified">(권·쪽 미확인)</span> |
| <span id="ref-4">[4]</span> | OpenStax | Ling, S. J., Sanny, J. & Moebs, W. *University Physics Volume 3* (OpenStax, 2016), 5.5 The Lorentz Transformation, 5.6 Relativistic Velocity Transformation. openstax.org <span class="ref-unverified">(저자와 발행 연도 미확인, 절 제목은 목차에서 확인)</span> |
| <span id="ref-5">[5]</span> | Griffiths | Griffiths, D. J. *Introduction to Electrodynamics*, 4th ed. (Pearson, 2013), 12장 Electrodynamics and Relativity <span class="ref-unverified">(장 번호 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 48-10-01 | [특수상대성이론]({{ '/notes/special-relativity/' | relative_url }}). 두 가정, 표준 배치, Lorentz 인자 |
| NOTE 12-05-02 | [도형의 이동과 회전]({{ '/notes/plane-transformations-and-rotation/' | relative_url }}). 회전 변환과 거리의 보존, 쌍곡선의 회전 |
| NOTE 12-40-01 | [삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }}). 덧셈정리 |
| NOTE 12-30-01 | [지수함수]({{ '/notes/exponential-function/' | relative_url }}) |
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 속력 $$c$$로 나아가는 전자기파 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-relativity.js' | relative_url }}"></script>
