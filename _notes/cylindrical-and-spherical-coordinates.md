---
note: "12-50-02"
subject: Math
order: 37
date: 2026-12-02
title: "원통좌표계와 구좌표계"
tags: [Math, Coordinates, Cylindrical Coordinates, Spherical Coordinates, Solid Angle, JavaScript]
prerequisites: [polar-coordinates, trigonometric-functions]
related: [coordinate-plane-and-graph-sketching, plane-transformations-and-rotation, general-relativity]
description: "공간의 점을 Cartesian 좌표 (x, y, z), 원통좌표 (ρ, φ, z), 구좌표 (r, θ, φ)로 나타내고 서로 바꾸는 식을 유도한다. 구좌표의 변환식 x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ는 극좌표 변환을 두 번 한 것이다. 물리와 수학에서 θ와 φ의 뜻이 서로 바뀌는 표기 관례, 좌표 하나만 바꿀 때 점이 그리는 곡선, 위도·경도와의 관계, 넓이 요소 r² sin θ dθ dφ와 입체각, 부피 요소를 다룬다."
---

NOTE 12-50-02 · 원통좌표계와 구좌표계
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 공간의 점을 Cartesian 좌표, 원통좌표, 구좌표로 나타내고 세 표현 사이의 변환식을 유도한다.
2. 구면 위의 넓이, 입체각, 부피를 구좌표로 계산하는 데 필요한 넓이 요소와 부피 요소를 정한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
세 좌표계는 같은 점을 다르게 읽을 뿐이다. 축 하나를 중심으로 도는 대상(도선, 원통, 고리)은 원통좌표가, 한 점을 중심으로 퍼지는 대상(점전하, 원자, 지구, 복사)은 구좌표가 식을 짧게 만든다.
</div>

### B. 적용 범위

1. 오른손 Cartesian 좌표계를 기준으로 한다.
2. 구좌표의 기호는 물리와 국제 표준의 관례를 따른다. r은 원점까지의 거리, θ는 양의 z축에서 잰 각, φ는 z축 둘레의 각이다. 다른 관례는 3.C 에서 정리한다.
3. 3.I 와 3.J 는 정적분을 쓴다. 3.A 부터 3.H 까지는 적분 없이 읽을 수 있다.
4. 단위벡터, 기울기·발산·회전 연산자의 구좌표 표현은 다루지 않는다.

### C. 결과 요약

1. 원통좌표 → Cartesian: $$x = \rho\cos\varphi,\ y = \rho\sin\varphi,\ z = z$$.
2. 구좌표 → Cartesian: $$x = r\sin\theta\cos\varphi,\ y = r\sin\theta\sin\varphi,\ z = r\cos\theta$$.
3. Cartesian → 구좌표: $$r = \sqrt{x^2 + y^2 + z^2}$$, $$\theta = \arccos(z/r)$$, φ는 $$(x, y)$$의 극좌표 각이다.
4. 구좌표 ↔ 원통좌표: $$\rho = r\sin\theta,\ z = r\cos\theta$$.
5. 구면 위의 넓이 요소는 $$dA = r^2\sin\theta\,d\theta\,d\varphi$$, 입체각 요소는 $$d\Omega = \sin\theta\,d\theta\,d\varphi$$이다.
6. 부피 요소는 원통좌표에서 $$dV = \rho\,d\rho\,d\varphi\,dz$$, 구좌표에서 $$dV = r^2\sin\theta\,dr\,d\theta\,d\varphi$$이다.

## 2. 준비 정보

### A. 필요한 개념

1. 평면 극좌표와 Cartesian 좌표의 변환, 사분면을 구분해 각을 구하는 방법을 알아야 한다([극좌표계]({{ '/notes/polar-coordinates/' | relative_url }})).
2. 단위원에 의한 sin, cos의 정의와 arccos의 값의 범위 $$[0, \pi]$$를 알아야 한다([삼각함수]({{ '/notes/trigonometric-functions/' | relative_url }})).
3. 3.I 와 3.J 에서는 정적분을 쓴다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 이 페이지의 애니메이션. 노트의 식을 그 자리에서 계산해 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-coord.js`]({{ '/assets/js/notesviz-coord.js' | relative_url }}) | 애니메이션 코드. `spherical-two-triangles`, `spherical-coordinate-curves`, `sphere-surface-patch` 장면이 이 노트의 계산이다. 플레이어는 [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }})를 쓴다. |

## 3. 절차

### A. 공간의 Cartesian 좌표

1. 원점 O에서 서로 수직인 세 축 x, y, z를 긋는다.
2. 축의 방향은 오른손 규칙으로 정한다. 양의 z축 쪽에서 내려다볼 때 양의 x축을 반시계 방향으로 90° 돌리면 양의 y축이 된다.
3. 점 P의 좌표 $$(x, y, z)$$는 P에서 세 좌표평면까지의 부호 있는 거리다.
4. P에서 xy평면에 내린 수선의 발을 $$P' = (x, y, 0)$$으로 둔다.
5. 원점까지의 거리를 구한다. 직각삼각형 $$OP'P$$에 Pythagoras 정리를 쓴다. $$OP'^2 = x^2 + y^2$$이다.

$$
OP = \sqrt{x^2 + y^2 + z^2}
$$

### B. 원통좌표

1. 원통좌표(cylindrical coordinates)는 xy평면에 극좌표를 쓰고 z는 그대로 둔다.
2. 세 좌표를 정한다.
   1. ρ는 z축에서 P까지의 거리다. $$\rho = OP'$$이다.
   2. φ는 양의 x축에서 $$OP'$$까지 반시계 방향으로 잰 각이다.
   3. z는 xy평면에서 P까지의 부호 있는 높이다.
3. 범위는 $$\rho \ge 0$$, $$0 \le \varphi < 2\pi$$, $$-\infty < z < \infty$$이다.
4. 변환식은 평면 극좌표의 식에 z를 붙인 것이다.

$$
x = \rho\cos\varphi, \qquad y = \rho\sin\varphi, \qquad z = z
$$

5. 역변환을 적는다. φ는 [극좌표계]({{ '/notes/polar-coordinates/' | relative_url }}) 3.C 의 절차로 사분면을 구분해 구한다.

$$
\rho = \sqrt{x^2 + y^2}, \qquad \cos\varphi = \frac{x}{\rho},\quad \sin\varphi = \frac{y}{\rho}
$$

6. 좌표 하나가 일정한 면을 적는다.

| 식 | 면 |
|---|---|
| $$\rho = a$$ | z축이 중심축이고 반지름이 a인 원통면 |
| $$\varphi = \alpha$$ | z축에서 시작하는 반평면 |
| $$z = c$$ | xy평면에 평행한 평면 |

### C. 구좌표의 정의

1. 구좌표(spherical coordinates)는 거리 하나와 각 둘로 점을 나타낸다.
2. 세 좌표를 정한다.
   1. r은 원점에서 P까지의 거리다.
   2. θ는 양의 z축과 선분 OP가 이루는 각이다. 극각(polar angle) 또는 여위도(colatitude)라 한다.
   3. φ는 원통좌표의 φ와 같다. 방위각(azimuthal angle)이라 한다.
3. 범위를 정한다.

$$
r \ge 0, \qquad 0 \le \theta \le \pi, \qquad 0 \le \varphi < 2\pi
$$

4. θ의 범위가 π까지인 이유를 확인한다. $$\theta = 0$$은 양의 z축, $$\theta = \tfrac{\pi}{2}$$는 xy평면, $$\theta = \pi$$는 음의 z축이다. 반대쪽 반구는 φ를 π만큼 바꿔 나타낸다.
5. 표기 관례를 확인한다. 같은 기호가 문헌에 따라 다른 각을 뜻한다.

| 관례 | 거리 | 양의 z축에서 잰 각 | z축 둘레의 각 | 사용처 |
|---|---|---|---|---|
| 이 노트 | r | θ | φ | 물리, ISO 80000-2 [[4]](#ref-4), DLMF(거리는 ρ) |
| 다른 관례 | ρ | φ | θ | 다수의 미적분 교재(Stewart 등 [[3]](#ref-3)) |

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
두 관례에서 θ와 φ의 뜻이 서로 바뀐다. 식을 옮겨 적기 전에 그 문헌에서 어느 각이 z축에서 잰 각인지 먼저 확인한다. 판별 방법은 z의 식이다. $$z = r\cos\theta$$이면 이 노트의 관례이고, $$z = \rho\cos\varphi$$이면 다른 관례다. DLMF §1.5(ii) [[1]](#ref-1)도 수학에서는 두 기호를 바꿔 쓰는 일이 많다고 적고 있다.
</div>

### D. 구좌표에서 Cartesian 좌표로

1. 변환을 두 단계로 나눈다. 두 단계 모두 평면 극좌표의 변환이다.
2. 1단계: z축과 점 P를 포함하는 반평면을 잡는다.
   1. 이 반평면에서 세로축은 z, 가로축은 z축에서 떨어진 거리 ρ이다.
   2. OP의 길이는 r이고 세로축과 이루는 각이 θ이다.
   3. 각을 세로축에서 재므로 cos이 세로 성분, sin이 가로 성분이다.

$$
z = r\cos\theta, \qquad \rho = r\sin\theta
$$

3. 2단계: xy평면을 양의 z축 쪽에서 내려다본다. $$P'$$은 원점에서 ρ만큼 떨어져 있고 x축과 각 φ를 이룬다.

$$
x = \rho\cos\varphi, \qquad y = \rho\sin\varphi
$$

4. 1단계의 ρ를 2단계에 넣는다.

$$
x = r\sin\theta\cos\varphi, \qquad y = r\sin\theta\sin\varphi, \qquad z = r\cos\theta
$$

<figure>
<div class="nv-player" data-nv="spherical-two-triangles" aria-label="Animation in two panels: on the left, the half-plane through the z axis and the point, where the radius r at angle theta from the z axis splits into the height z equals r cosine theta and the distance rho equals r sine theta; on the right, the xy-plane seen from above, where rho at angle phi splits into x and y; first theta changes, then phi"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>왼쪽은 z축과 점을 포함하는 반평면이다. 길이 r 인 선분이 z축과 각 θ 를 이루고, 높이 z = r cos θ 와 z축까지의 거리 ρ = r sin θ 로 나뉜다. 오른쪽은 위에서 본 xy평면이다. 왼쪽에서 얻은 ρ 가 각 φ 에 따라 x 와 y 로 나뉜다. 전반부에는 θ 만, 후반부에는 φ 만 변한다.</figcaption>
</figure>

5. $$\sin\theta \ge 0$$임을 확인한다. θ가 $$[0, \pi]$$에 있으므로 $$\rho = r\sin\theta$$는 음수가 되지 않는다. z축 아래쪽은 $$\cos\theta < 0$$으로 나타난다.
6. $$(r, \theta, \varphi) = (2, 60^\circ, 45^\circ)$$에 적용한다.
   1. $$\rho = 2\sin 60^\circ = \sqrt{3}$$, $$z = 2\cos 60^\circ = 1$$이다.
   2. $$x = \sqrt{3}\cos 45^\circ = \tfrac{\sqrt{6}}{2}$$, $$y = \sqrt{3}\sin 45^\circ = \tfrac{\sqrt{6}}{2}$$이다.
   3. 결과는 $$(x, y, z) = (1.224745,\ 1.224745,\ 1)$$이다.

### E. Cartesian 좌표에서 구좌표로

1. 3.D.4 의 세 식을 제곱해 더한다.

$$
x^2 + y^2 + z^2 = r^2\sin^2\theta(\cos^2\varphi + \sin^2\varphi) + r^2\cos^2\theta = r^2
$$

2. r을 구한다. 3.A.5 의 거리와 같다.

$$
r = \sqrt{x^2 + y^2 + z^2}
$$

3. $$z = r\cos\theta$$에서 θ를 구한다. $$r > 0$$일 때 성립한다.

$$
\theta = \arccos\frac{z}{r}
$$

4. 이 식에는 사분면 보정이 필요 없다. arccos의 값의 범위 $$[0, \pi]$$가 θ의 범위와 같기 때문이다.
5. φ는 $$(x, y)$$만으로 정한다. 평면 극좌표의 각과 같으므로 사분면을 구분해 구한다. 프로그램에서는 `atan2(y, x)`를 쓰고, 음수가 나오면 2π를 더한다.
6. $$(x, y, z) = (-1,\ 1,\ -\sqrt{2})$$에 적용한다.
   1. $$r = \sqrt{1 + 1 + 2} = 2$$이다.
   2. $$\theta = \arccos(-\tfrac{\sqrt{2}}{2}) = 135^\circ$$이다. z가 음수이므로 θ가 90°보다 크다.
   3. $$(x, y) = (-1, 1)$$은 2사분면이다. $$\arctan(1/(-1)) = -45^\circ$$에 180°를 더해 $$\varphi = 135^\circ$$이다.

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
θ를 $$\arctan\bigl(\sqrt{x^2 + y^2}/z\bigr)$$로 구하면 $$z < 0$$일 때 음수가 나와 범위를 벗어난다. arccos을 쓰거나 `atan2(ρ, z)`를 쓴다. φ를 $$\arctan(y/x)$$로 구하면 $$x < 0$$일 때 반대 방향이 나온다.
</div>

7. 좌표가 정해지지 않는 점을 확인한다.

| 위치 | 정해지지 않는 좌표 | 이유 |
|---|---|---|
| z축 ($$\theta = 0$$ 또는 π, $$r > 0$$) | φ | $$\rho = 0$$이라 z축 둘레의 방향이 없다 |
| 원점 ($$r = 0$$) | θ, φ | 방향 자체가 없다 |

### F. 원통좌표와 구좌표 사이의 변환

1. 두 좌표계는 φ가 같다. 나머지 두 좌표는 3.D.2 의 반평면에서 서로 바뀐다.
2. 구좌표 → 원통좌표:

$$
\rho = r\sin\theta, \qquad z = r\cos\theta
$$

3. 원통좌표 → 구좌표:

$$
r = \sqrt{\rho^2 + z^2}, \qquad \theta = \arccos\frac{z}{\sqrt{\rho^2 + z^2}}
$$

4. 이 관계는 $$(z, \rho)$$를 Cartesian 좌표로, $$(r, \theta)$$를 극좌표로 본 평면 극좌표 변환이다. 극축이 가로축이 아니라 z축일 뿐이다.

### G. 좌표 곡선과 좌표면

1. 좌표 하나만 바꾸고 나머지 둘을 고정할 때 점이 그리는 곡선을 좌표 곡선이라 한다.

| 바꾸는 좌표 | 고정하는 좌표 | 점이 그리는 곡선 | 곡선의 길이 요소 |
|---|---|---|---|
| r | θ, φ | 원점에서 나가는 반직선 | $$dr$$ |
| θ | r, φ | 양의 z축에서 음의 z축까지의 반원(자오선) | $$r\,d\theta$$ |
| φ | r, θ | z축이 중심축이고 반지름이 $$r\sin\theta$$인 원(위선) | $$r\sin\theta\,d\varphi$$ |

2. 길이 요소는 원호의 길이 (반지름) × (각)이다. θ를 바꿀 때의 반지름은 r이고, φ를 바꿀 때의 반지름은 z축까지의 거리 $$\rho = r\sin\theta$$이다.

<figure>
<div class="nv-player" data-nv="spherical-coordinate-curves" aria-label="Animation: a point on a sphere drawn with x, y and z axes; first only phi changes and the point traces a circle about the z axis, then only theta changes and it traces a half circle from the positive z axis to the negative z axis, then only r changes and it moves along a ray from the origin; readouts give the spherical, cylindrical and Cartesian coordinates"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>좌표를 하나씩만 바꾼다. φ 만 바꾸면 z축 둘레의 원(붉은색)을, θ 만 바꾸면 +z 에서 −z 까지의 반원(푸른색)을, r 만 바꾸면 원점에서 나가는 반직선을 그린다. 붉은 점선은 xy평면에 내린 그림자 OP′ 이고 길이가 ρ 이다. 아래 세 줄은 같은 점의 구좌표, 원통좌표, Cartesian 좌표다.</figcaption>
</figure>

3. 좌표 하나가 일정한 면을 적는다.

| 식 | 면 |
|---|---|
| $$r = a$$ | 원점이 중심이고 반지름이 a인 구면 |
| $$\theta = \alpha$$ | 꼭짓점이 원점이고 축이 z축인 원뿔면. $$\alpha = \tfrac{\pi}{2}$$이면 xy평면 |
| $$\varphi = \beta$$ | z축에서 시작하는 반평면 |

4. 세 좌표 곡선은 모든 점에서 서로 수직으로 만난다. 이 성질 때문에 3.I 에서 넓이와 부피를 변의 길이의 곱으로 구할 수 있다.

### H. 위도·경도와의 관계

1. 지구 중심을 원점에, 자전축을 z축에 놓고 북극을 양의 z 방향으로 잡는다. 본초 자오선이 xz평면의 $$x > 0$$ 쪽에 오도록 x축을 정한다.
2. 위도 λ는 적도면에서 잰 각이고, θ는 북극에서 잰 각이다.

$$
\theta = 90^\circ - \lambda
$$

3. 남위는 음의 λ로 적는다. 남극에서 $$\theta = 180^\circ$$이다.
4. 동경은 그대로 φ이다. 서경 L은 $$\varphi = 360^\circ - L$$이다.
5. 북위 37.5°의 점에 적용한다. $$\theta = 52.5^\circ$$이다.
6. 위도를 쓰면 식의 sin과 cos이 바뀐다. $$z = r\sin\lambda$$, $$\rho = r\cos\lambda$$이다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
이 대응은 지구를 구로 볼 때 성립한다. 지도에서 쓰는 위도는 타원체의 법선을 기준으로 정하므로, 지구 중심에서 잰 각과 조금 다르다. 지구 자기장을 여위도로 적는 예는 [지구 자기장과 자극]({{ '/notes/earth-magnetic-field-and-poles/' | relative_url }})에 있다.
</div>

### I. 넓이 요소와 입체각

1. 반지름 r인 구면에서 θ가 $$d\theta$$만큼, φ가 $$d\varphi$$만큼 변하는 작은 조각을 잡는다.
2. 3.G 의 길이 요소에서 조각의 두 변을 적는다. 자오선 방향으로 $$r\,d\theta$$, 위선 방향으로 $$r\sin\theta\,d\varphi$$이다.
3. 두 변이 수직이므로 넓이는 곱이다.

$$
dA = r^2\sin\theta\,d\theta\,d\varphi
$$

4. 유한한 조각의 넓이를 구한다. θ가 $$\theta_1$$에서 $$\theta_2$$까지, φ의 폭이 $$\Delta\varphi$$인 조각이다.

$$
A = r^2\,\Delta\varphi\int_{\theta_1}^{\theta_2}\sin\theta\,d\theta = r^2(\cos\theta_1 - \cos\theta_2)\,\Delta\varphi
$$

<figure>
<div class="nv-player" data-nv="sphere-surface-patch" aria-label="Animation: a patch of fixed angular size, 15 degrees in theta and 15 degrees in phi, slides on a sphere from the equator to the pole; its side along the meridian keeps the same length while its side along the parallel shrinks as sine theta, and the readout compares the exact area with r squared sine theta times the two angle steps"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>Δθ = Δφ = 15° 로 고정한 조각을 적도에서 극으로 옮긴다. 자오선 방향의 변 r Δθ 는 그대로이고, 위선 방향의 변 r sin θ Δφ 는 극에 가까울수록 짧아진다. 극에서는 윗변의 길이가 0 이 되어 조각이 삼각형이 된다. 아래 두 줄은 정확한 넓이와 r² sin θ Δθ Δφ 를 비교한다.</figcaption>
</figure>

5. 구 전체의 겉넓이를 구한다. θ는 0에서 π까지, φ는 0에서 2π까지다.

$$
A = r^2\int_0^{2\pi}\!\!d\varphi\int_0^{\pi}\sin\theta\,d\theta = r^2\cdot 2\pi\cdot 2 = 4\pi r^2
$$

6. 입체각(solid angle)은 구면 위의 넓이를 반지름의 제곱으로 나눈 값이다. 단위는 sr(steradian)이다.

$$
d\Omega = \frac{dA}{r^2} = \sin\theta\,d\theta\,d\varphi
$$

7. 이 정의는 평면각의 정의 (호의 길이)/(반지름)을 한 차원 올린 것이다. 모든 방향의 입체각은 $$4\pi$$ sr, 반구는 $$2\pi$$ sr이다.
8. 대상이 z축에 대해 대칭이면 φ를 먼저 적분한다. θ와 $$\theta + d\theta$$ 사이의 띠가 차지하는 입체각은 다음과 같다.

$$
d\Omega = 2\pi\sin\theta\,d\theta
$$

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
3.I.8 의 식은 [Rutherford 산란]({{ '/notes/rutherford-scattering-nuclear-vs-plum-pudding/' | relative_url }})에서 산란각 θ의 띠에 들어오는 입자 수를 입체각당 분포로 바꿀 때 쓴다. 반구의 입체각 $$2\pi$$ sr은 [흑체 복사]({{ '/notes/blackbody-radiation/' | relative_url }})에서 면이 내보내는 복사를 모든 방향에 대해 더할 때 쓴다.
</div>

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
방향에 대해 고르게 분포한다는 것은 θ와 φ에 대해 고르다는 뜻이 아니다. $$d\Omega = \sin\theta\,d\theta\,d\varphi$$이므로, θ를 $$[0, \pi]$$에서 고르게 뽑으면 극 근처에 방향이 몰린다. 구면 위에 고르게 뽑으려면 $$\cos\theta$$를 $$[-1, 1]$$에서 고르게 뽑는다.
</div>

### J. 부피 요소

1. 원통좌표의 부피 요소를 구한다. 평면 극좌표의 넓이 요소 $$\rho\,d\rho\,d\varphi$$에 높이 $$dz$$를 곱한다.

$$
dV = \rho\,d\rho\,d\varphi\,dz
$$

2. 구좌표의 부피 요소를 구한다. 구면 위의 넓이 요소에 반지름 방향의 두께 $$dr$$을 곱한다.

$$
dV = r^2\sin\theta\,dr\,d\theta\,d\varphi
$$

3. 두 식 모두 세 좌표 곡선의 길이 요소를 곱한 것이다.

| 좌표계 | 세 길이 요소 | 부피 요소 |
|---|---|---|
| Cartesian | $$dx,\ dy,\ dz$$ | $$dx\,dy\,dz$$ |
| 원통좌표 | $$d\rho,\ \rho\,d\varphi,\ dz$$ | $$\rho\,d\rho\,d\varphi\,dz$$ |
| 구좌표 | $$dr,\ r\,d\theta,\ r\sin\theta\,d\varphi$$ | $$r^2\sin\theta\,dr\,d\theta\,d\varphi$$ |

4. 반지름 R인 구의 부피를 구한다.

$$
V = \int_0^R r^2\,dr\int_0^{\pi}\sin\theta\,d\theta\int_0^{2\pi}d\varphi = \frac{R^3}{3}\cdot 2\cdot 2\pi = \frac{4}{3}\pi R^3
$$

5. 반지름 R, 높이 h인 원기둥의 부피를 구한다.

$$
V = \int_0^R \rho\,d\rho\int_0^{2\pi}d\varphi\int_0^h dz = \frac{R^2}{2}\cdot 2\pi\cdot h = \pi R^2 h
$$

### K. 두 방향 사이의 각

1. 방향 $$(\theta_1, \varphi_1)$$과 $$(\theta_2, \varphi_2)$$를 가리키는 단위 길이의 두 점을 Cartesian 좌표로 적는다.

$$
\mathbf{n}_i = (\sin\theta_i\cos\varphi_i,\ \sin\theta_i\sin\varphi_i,\ \cos\theta_i)
$$

2. 두 점 사이 거리의 제곱을 계산한다. 원점과 두 점이 이루는 삼각형의 코사인 법칙에서 $$d^2 = 2 - 2\cos\gamma$$이고, γ가 두 방향 사이의 각이다.
3. 성분으로 전개하면 $$d^2 = 2 - 2(x_1x_2 + y_1y_2 + z_1z_2)$$이다. 두 식을 비교한다.

$$
\cos\gamma = \sin\theta_1\sin\theta_2(\cos\varphi_1\cos\varphi_2 + \sin\varphi_1\sin\varphi_2) + \cos\theta_1\cos\theta_2
$$

4. 괄호 안에 cos의 덧셈정리를 쓴다.

$$
\cos\gamma = \cos\theta_1\cos\theta_2 + \sin\theta_1\sin\theta_2\cos(\varphi_1 - \varphi_2)
$$

5. 반지름 r인 구면 위에서 두 점 사이의 최단 거리는 대원의 호이며 길이는 $$r\gamma$$이다. γ는 rad 단위다.

## 4. 시험 및 검사

### A. 왕복 변환

1. 3.D.6 의 결과 $$(1.224745,\ 1.224745,\ 1)$$을 3.E 의 식에 넣는다.
2. $$r = \sqrt{1.5 + 1.5 + 1} = 2$$이다.
3. $$\theta = \arccos(1/2) = 60^\circ$$이다.
4. $$x > 0$$이므로 $$\varphi = \arctan(1.224745/1.224745) = 45^\circ$$이다.
5. 판정: 처음의 $$(2, 60^\circ, 45^\circ)$$로 돌아오므로 합격이다.

### B. 아래쪽 반구의 점

1. 3.E.6 의 결과 $$(r, \theta, \varphi) = (2, 135^\circ, 135^\circ)$$를 3.D.4 의 식에 넣는다.
2. $$\rho = 2\sin 135^\circ = \sqrt{2}$$이다.
3. $$x = \sqrt{2}\cos 135^\circ = -1$$, $$y = \sqrt{2}\sin 135^\circ = 1$$, $$z = 2\cos 135^\circ = -\sqrt{2}$$이다.
4. 판정: 처음의 $$(-1, 1, -\sqrt{2})$$로 돌아오므로 합격이다. ρ는 양수이고 z만 음수다.

### C. 구면 조각의 넓이

1. $$r = 1$$, θ가 75°에서 90°까지, $$\Delta\varphi = 15^\circ = 0.261799$$ rad인 조각을 잡는다.
2. 3.I.4 의 식으로 계산한다. $$(\cos 75^\circ - \cos 90^\circ)(0.261799) = 0.258819 \times 0.261799 = 0.067759$$이다.
3. 중간 각 82.5°에서 $$\sin\theta\,\Delta\theta\,\Delta\varphi$$를 계산한다. $$0.991445 \times 0.261799^2 = 0.067953$$이다.
4. 두 값의 비는 1.00286이다.
5. 판정: 차가 0.3 %이다. 이 비는 조각의 위치와 무관하게 $$\dfrac{\Delta\theta/2}{\sin(\Delta\theta/2)}$$이며, $$\Delta\theta \to 0$$에서 1로 간다. 3.I.3 의 넓이 요소와 일치한다.

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
4.C.5 의 비는 $$\cos\theta_1 - \cos\theta_2 = 2\sin\theta_m\sin\tfrac{\Delta\theta}{2}$$에서 나온다. $$\theta_m$$은 중간 각이다. 위 그림의 마지막 줄에서 비가 조각의 위치와 무관하게 1.0029로 유지되는 이유다.
</div>

### D. 띠의 넓이

1. 3.I.4 에서 $$\Delta\varphi = 2\pi$$로 두면 두 위선 사이의 띠의 넓이다. $$A = 2\pi r^2(\cos\theta_1 - \cos\theta_2)$$이다.
2. 띠의 높이는 $$h = r\cos\theta_1 - r\cos\theta_2$$이다. 따라서 $$A = 2\pi r h$$이다.
3. $$\theta_1 = 0$$, $$\theta_2 = \pi$$를 넣는다. $$h = 2r$$이고 $$A = 4\pi r^2$$이다.
4. 판정: 3.I.5 의 겉넓이와 일치하므로 합격이다. 띠의 넓이는 높이에만 비례하고 위도와 무관하다.

### E. 두 방향 사이의 각

1. 방향 $$(60^\circ, 45^\circ)$$와 $$(90^\circ, 120^\circ)$$를 잡는다.
2. 3.K.4 의 식으로 계산한다. $$\cos 60^\circ\cos 90^\circ + \sin 60^\circ\sin 90^\circ\cos(-75^\circ) = 0.866025 \times 0.258819 = 0.224144$$이다.
3. Cartesian 좌표로 옮긴다. $$\mathbf{n}_1 = (0.612372,\ 0.612372,\ 0.5)$$, $$\mathbf{n}_2 = (-0.5,\ 0.866025,\ 0)$$이다.
4. 성분의 곱을 더한다. $$-0.306186 + 0.530330 + 0 = 0.224144$$이다.
5. 판정: 두 값이 일치하므로 합격이다. $$\gamma = 77.047^\circ$$이다.

## 5. 종료

### A. 결과 정리

1. 원통좌표는 평면 극좌표에 z를 더한 것이고, 구좌표는 극좌표 변환을 두 번 한 것이다. 첫 번째는 z축을 포함하는 반평면에서, 두 번째는 xy평면에서 한다.
2. θ는 $$\arccos(z/r)$$로 보정 없이 정해지고, φ는 사분면을 구분해 정한다.
3. θ와 φ의 뜻은 문헌마다 다르다. z의 식으로 관례를 판별한다.
4. 구면 위의 넓이와 입체각에는 $$\sin\theta$$가, 부피에는 $$r^2\sin\theta$$가 붙는다.

### B. 후속 작업

1. 좌표계마다 달라지는 단위벡터와, 벡터의 성분을 좌표계 사이에서 바꾸는 방법은 이후 노트에서 다룬다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | DLMF §1.5(ii) | NIST Digital Library of Mathematical Functions, [§1.5(ii) Coordinate Systems](https://dlmf.nist.gov/1.5#ii). 원통좌표는 식 1.5.14, 구좌표는 식 1.5.16 이다. 반지름 기호로 원통좌표에 r, 구좌표에 ρ를 쓴다. |
| <span id="ref-2">[2]</span> | DLMF §1.5(vi) | NIST Digital Library of Mathematical Functions, [§1.5(vi) Jacobians and Change of Variables](https://dlmf.nist.gov/1.5#vi). |
| <span id="ref-3">[3]</span> | Stewart | Stewart, J. *Calculus: Early Transcendentals*, 8판, 12.1 Three-Dimensional Coordinate Systems, 15.7 Triple Integrals in Cylindrical Coordinates, 15.8 Triple Integrals in Spherical Coordinates, 15.9 Change of Variables in Multiple Integrals. |
| <span id="ref-4">[4]</span> | ISO 80000-2 | ISO 80000-2:2019, *Quantities and units — Part 2: Mathematics*. 원통좌표를 $$(\rho, \varphi, z)$$, 구좌표를 $$(r, \vartheta, \varphi)$$로 적는다 <span class="ref-unverified">(표준 원문 미확인)</span>. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-coord.js' | relative_url }}"></script>
