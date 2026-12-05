---
note: "46-05-01"
subject: Physics
order: 27
date: 2026-12-02
title: "흑체 복사"
tags: [Physics, Quantum Mechanics, Thermal Radiation, Blackbody Radiation, JavaScript, Simulation]
description: "들어온 빛을 모두 흡수하는 물체가 열평형에서 내는 복사는 재질과 무관하고 온도만으로 정해진다. 작은 구멍이 뚫린 공동이 그런 물체다. 열역학만으로 전체 세기는 σT⁴(Stefan-Boltzmann 법칙), 봉우리 파장은 b/T(Wien 변위 법칙)임을 알 수 있고, σ = 5.670×10⁻⁸ W m⁻² K⁻⁴, b = 2.898×10⁻³ m·K다. 5772 K의 태양은 502 nm에서 봉우리를 갖고 표면 1 m²에서 62.9 MW를 낸다. 스펙트럼의 모양 자체는 열역학으로 정해지지 않는다."
prerequisites: [cylindrical-and-spherical-coordinates]
related: [rayleigh-jeans-law, planck-constant, cosmic-microwave-background, maxwell-equations-fdtd, bohr-model]
---

NOTE 46-05-01 · 흑체 복사
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 흑체(blackbody)를 정의하고, 열평형에 있는 흑체의 복사 스펙트럼이 재질과 무관하게 온도만의 함수가 되는 이유(Kirchhoff 법칙)를 보인다.
2. 열역학만으로 얻을 수 있는 두 결과를 유도한다.

$$M = \sigma T^4, \qquad \lambda_\text{max}\,T = b$$

3. 열역학이 정하지 못하고 남기는 것이 무엇인지 밝힌다. 그 남은 함수를 고전 물리로 계산한 결과가 NOTE 46-05-02(Rayleigh-Jeans 법칙)이고, 측정과 맞는 식과 거기서 나온 상수가 NOTE 46-05-03(Planck 상수)이다.

### B. 적용 범위

1. 열평형에 있는 복사만 다룬다. 레이저나 방전등처럼 평형이 아닌 광원은 다루지 않는다.
2. 3.C와 3.D의 유도는 고전 열역학과 전자기학만 쓴다. 상수 $$\sigma$$와 $$b$$의 값은 이 범위에서 정해지지 않으므로 NOTE 46-05-03의 결과를 가져와 쓴다.
3. 실제 물체의 방출률, 태양 대기의 흡수선은 4.B에서 언급만 한다.

### C. 결과 요약

1. 흡수율 $$a$$인 벽으로 된 구형 공동에 면적 비 $$f$$의 구멍을 뚫으면, 구멍의 유효 흡수율은 $$a/[a + f(1-a)]$$다. $$a = 0.5$$, $$f = 0.01$$이면 0.990이다(그림 1).
2. 흑체가 단위 면적에서 내는 전체 일률은 $$M = \sigma T^4$$, $$\sigma = 5.670\,374\times10^{-8}$$ W m⁻² K⁻⁴다. 온도가 2배면 16배다(그림 2).
3. 파장당 세기의 봉우리는 $$\lambda_\text{max} = b/T$$, $$b = 2.897\,772\times10^{-3}$$ m·K에 있다. 봉우리 높이는 $$T^5$$에 비례한다(그림 3).
4. 5772 K에서 $$\lambda_\text{max} = 502.0$$ nm, $$M = 62.94$$ MW/m²이고 전체 일률의 43.8 %가 380~750 nm에 있다. 300 K에서는 $$\lambda_\text{max} = 9.66$$ μm, $$M = 459$$ W/m²다.
5. 전체 일률의 25.0 %가 $$\lambda_\text{max}$$보다 짧은 파장에 있다. 일률을 절반씩 나누는 파장은 $$\lambda T = 4107$$ μm·K다.

## 2. 준비 정보

### A. 필요한 개념

1. 열역학 제1·제2법칙과 엔트로피. $$dU = T\,dS - p\,dV$$.
2. 전자기파가 에너지와 운동량을 나른다는 사실(NOTE 41-30-01). 등방 복사의 압력은 에너지 밀도의 3분의 1이다.
3. 입체각. 반구 전체는 $$2\pi$$ sr이고, 면에 수직인 방향과 각 $$\theta$$를 이루는 방향으로는 면이 $$\cos\theta$$만큼 좁게 보인다.

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| 브라우저 JavaScript | 스펙트럼과 $$\sigma T^4$$를 페이지를 열 때 계산해 SVG로 그린다 |
| Python, SciPy | 3.D와 4.A의 수치(봉우리 방정식의 근, 구간 적분). 노트 작성 때 한 번 계산 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`notesviz-blackbody.js`]({{ '/assets/js/notesviz-blackbody.js' | relative_url }}) | `bb-cavity`, `bb-wien-shift`, `bb-stefan` 장면 |

## 3. 절차

### A. 흑체와 Kirchhoff 법칙

1. 물체에 닿은 복사 가운데 흡수되는 비율을 흡수율 $$\alpha_\lambda$$라 한다. 모든 파장에서 $$\alpha_\lambda = 1$$인 물체가 흑체다.
2. 벽의 온도가 $$T$$로 고른 닫힌 공동 안의 복사를 생각한다. 평형에서 이 복사의 세기 $$B_\lambda$$는 위치, 방향, 벽의 재질에 의존하지 않는다. 의존한다면 재질이 다른 두 공동을 그 파장만 통과시키는 창으로 이었을 때 온도가 같은 두 물체 사이에 에너지가 한쪽으로 흐르고, 이것은 열역학 제2법칙에 어긋난다.
3. 공동 안에 놓인 작은 물체가 평형을 유지하려면 파장마다 흡수한 만큼 내야 한다.

$$\frac{\text{방출 세기}}{\alpha_\lambda} = B_\lambda(T)$$

4. 좌변은 물체마다 다른 두 양의 비이고 우변은 물체와 무관하다. 이것이 Kirchhoff 법칙[[1]](#ref-1)이다. $$\alpha_\lambda = 1$$인 흑체의 방출 세기는 $$B_\lambda(T)$$ 자체이므로, 공동 안의 복사와 흑체 표면의 복사는 같은 것이다.
5. $$B_\lambda(T)$$는 재질과 무관한 보편 함수다. 이 함수를 구하는 일이 세 노트의 주제다.

### B. 구멍 뚫린 공동

1. 완전한 흑체인 재질은 없다. 대신 공동에 작은 구멍을 뚫으면 구멍이 흑체처럼 행동한다(Wien & Lummer [[6]](#ref-6)). 구멍으로 들어간 빛은 벽에서 여러 번 반사되는 동안 대부분 흡수되고, 구멍을 다시 찾아 나오는 양은 적다.
2. 벽의 흡수율이 $$a$$이고 반사가 고르게 퍼지는 구형 공동을 생각한다. 구멍의 면적은 구 전체 면적의 $$f$$배다. 구 안쪽의 한 점에서 고르게 퍼진 빛은 구면 전체를 같은 세기로 비추므로, 한 번 반사된 빛 가운데 $$f$$는 구멍으로 나가고 $$1 - f$$는 다시 벽에 닿는다.
3. 흡수되는 양을 반사 횟수에 대해 더하면 등비급수다.

$$\alpha_\text{구멍} = a\sum_{n=0}^{\infty}\big[(1-a)(1-f)\big]^n = \frac{a}{a + f(1-a)}$$

4. $$a = 0.5$$, $$f = 0.01$$이면 0.990, $$f = 0.001$$이면 0.999다. 벽이 빛의 절반을 반사해도 구멍은 흑체에 가깝다. A.4에 따라 이 구멍에서 나오는 복사는 온도 $$T$$의 흑체 복사다.

<figure>
<div class="nv-player" data-nv="bb-cavity" aria-label="Animation: a ray of light enters a circular cavity through a small hole on the left and is reflected twelve times from the inner wall; each segment is drawn thinner and fainter than the one before, and the readout counts the reflections and the percentage of light left, which falls from 100 percent to 1.4 percent"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 구멍으로 들어간 빛이 흡수율 0.3인 벽에서 반사되는 모습. 선의 굵기는 남은 세기다. 12번 반사한 뒤에는 \(0.7^{12} = 1.4\) %가 남는다. 그림은 한 광선의 거울 반사만 그렸고, 본문의 식은 고르게 퍼지는 반사를 가정한다.</figcaption>
</figure>

### C. 세기를 나타내는 양

1. 분광 복사 휘도 $$B_\lambda$$는 단위 면적, 단위 입체각, 단위 파장 구간으로 나가는 일률이다(W m⁻² sr⁻¹ m⁻¹). 진동수 구간으로 나눈 $$B_\nu$$와는 $$B_\nu\,d\nu = B_\lambda\,\lvert d\lambda\rvert$$, 곧 $$B_\lambda = B_\nu\,c/\lambda^2$$로 이어진다.
2. 공동 안의 분광 에너지 밀도는 모든 방향의 복사를 더한 값이다.

$$u_\nu = \frac{4\pi}{c}\,B_\nu$$

3. 흑체 표면 단위 면적이 반구 전체로 내는 일률(복사 발산도) $$M$$은 $$B\cos\theta$$를 반구에 대해 적분한 값이다. $$B = \int B_\lambda\,d\lambda$$, $$u = \int u_\nu\,d\nu$$다.

$$M = \int_0^{2\pi}\!\!\int_0^{\pi/2} B\cos\theta\,\sin\theta\,d\theta\,d\phi = \pi B = \frac{c}{4}\,u$$

### D. Stefan-Boltzmann 법칙

1. 부피 $$V$$의 공동에 든 복사의 에너지는 $$U = u(T)\,V$$다. A.2에 따라 $$u$$는 온도만의 함수다.
2. 등방 복사의 압력은 $$p = u/3$$이다. 전자기파의 운동량이 에너지의 $$1/c$$배라는 데서 나온다.
3. $$dS = (dU + p\,dV)/T$$에 넣는다.

$$dS = \frac{V}{T}\frac{du}{dT}\,dT + \frac{4u}{3T}\,dV$$

4. $$S$$가 상태 함수이려면 두 계수의 교차 미분이 같아야 한다.

$$\frac{\partial}{\partial V}\!\left(\frac{V}{T}\frac{du}{dT}\right) = \frac{\partial}{\partial T}\!\left(\frac{4u}{3T}\right) \;\;\Rightarrow\;\; \frac{du}{dT} = \frac{4u}{T} \;\;\Rightarrow\;\; u = aT^4$$

5. C.3으로 옮기면 Stefan-Boltzmann 법칙이다. Stefan[[2]](#ref-2)이 1879년에 측정 자료에서 찾았고 Boltzmann[[3]](#ref-3)이 1884년에 위와 같이 유도했다.

$$M = \sigma T^4, \qquad \sigma = \frac{ac}{4}$$

6. 이 유도는 $$T^4$$이라는 꼴만 준다. 적분 상수 $$a$$의 값은 열역학에서 나오지 않는다. 값은 측정하거나 NOTE 46-05-03의 3.D에서처럼 스펙트럼 식을 적분해 얻는다. 2019년 SI 정의에서 $$\sigma$$는 정의 상수들로 정해지는 값이다(CODATA 2022 [[8]](#ref-8)).

$$\sigma = 5.670\,374\,419\ldots\times10^{-8}\ \mathrm{W\,m^{-2}\,K^{-4}}, \qquad a = \frac{4\sigma}{c} = 7.5657\times10^{-16}\ \mathrm{J\,m^{-3}\,K^{-4}}$$

<figure>
<div class="nv-player" data-nv="bb-stefan" aria-label="Animation: the radiant exitance sigma T to the fourth power plotted against temperature from 0 to 6500 K; a marker climbs the curve from 1000 K to 6000 K while the readout gives the temperature and the exitance in megawatts per square metre; two fixed circles mark 2886 K and the Sun at 5772 K, sixteen times higher"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 흑체 표면 1 m²가 내는 일률 \(M = \sigma T^4\). 5772 K에서 62.9 MW/m²이고, 온도가 절반인 2886 K에서는 그 16분의 1인 3.93 MW/m²다.</figcaption>
</figure>

### E. Wien 변위 법칙

1. Wien[[4]](#ref-4)은 1893년에 완전 반사 벽으로 된 공동을 천천히 압축하는 과정을 생각했다. 움직이는 벽에서 반사된 복사는 Doppler 효과로 진동수가 바뀌고, 이 과정에서 흑체 복사는 흑체 복사로 남는다. 이 조건에서 스펙트럼은 다음 꼴이어야 한다.

$$u_\nu(T) = \nu^3\,F\!\left(\frac{\nu}{T}\right) \quad\Longleftrightarrow\quad B_\lambda(T) = \frac{1}{\lambda^5}\,G(\lambda T)$$

2. 변수 두 개의 함수가 변수 하나의 함수 $$F$$로 줄었다. 한 온도에서 스펙트럼을 재면 다른 모든 온도의 스펙트럼이 정해진다.
3. $$B_\lambda$$를 $$\lambda$$로 미분해 0으로 두면 $$\lambda T$$만의 방정식이 된다. 봉우리의 위치와 높이는 다음을 따른다.

$$\lambda_\text{max}\,T = b, \qquad B_\lambda(\lambda_\text{max}) \propto T^5$$

4. $$b$$의 값과 $$F$$의 모양은 열역학으로 정해지지 않는다. Wien[[5]](#ref-5)은 1896년에 $$F = \alpha\,e^{-\beta\nu/T}$$를 제안했다(Wien 분포식). 이 식은 짧은 파장에서 측정과 맞았지만 긴 파장에서 어긋났다(NOTE 46-05-02의 3.D).
5. 측정과 맞는 $$F$$(NOTE 46-05-03)를 쓰면 봉우리 조건은 $$x = hc/\lambda k_BT$$에 대해 $$x = 5(1 - e^{-x})$$이고 근은 $$x = 4.9651$$이다.

$$b = \frac{hc}{4.9651\,k_B} = 2.897\,771\,955\ldots\times10^{-3}\ \mathrm{m\,K}$$

6. 진동수당 세기 $$B_\nu$$의 봉우리는 $$\nu_\text{max} = 58.789$$ GHz/K $$\times\,T$$에 있다. $$c/\nu_\text{max}$$는 $$\lambda_\text{max}$$의 1.76배다. 봉우리의 위치는 세기를 어떤 변수당으로 재는지에 따라 달라진다(NOTE 21-20-01의 3.B.2).

<figure>
<div class="nv-player" data-nv="bb-wien-shift" aria-label="Animation: the blackbody spectrum per unit wavelength between 0 and 3 micrometres while the temperature rises from 3000 K to 6000 K; the maximum moves from 966 nanometres to 483 nanometres into the shaded visible band and grows thirty-two times higher, following a dotted curve; the readout gives the temperature and the wavelength of the maximum"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 온도를 3000 K에서 6000 K로 올릴 때의 \(B_\lambda\). 봉우리는 966 nm에서 483 nm로 옮겨 가고 높이는 \(2^5 = 32\)배가 된다. 점선은 봉우리가 지나는 길, 음영은 380~750 nm다.</figcaption>
</figure>

### F. 온도별 값

$$\sigma$$와 $$b$$로 계산한 값이다. 마지막 열은 NOTE 46-05-03의 Planck 법칙을 380~750 nm에서 적분해 $$\sigma T^4$$으로 나눈 값이다.

| $$T$$ (K) | $$\lambda_\text{max}$$ | $$M = \sigma T^4$$ | 380~750 nm의 비율 |
|---|---|---|---|
| 300 | 9.66 μm | 459 W/m² | $$7\times10^{-24}$$ |
| 1000 | 2.90 μm | 56.7 kW/m² | $$6\times10^{-6}$$ |
| 2800 | 1.035 μm | 3.49 MW/m² | 8.2 % |
| 5772 | 502.0 nm | 62.94 MW/m² | 43.8 % |

1. 300 K의 물체는 10 μm 근처의 적외선을 내고 가시광선은 사실상 내지 않는다. 눈에 보이는 것은 반사된 빛이다.
2. 2800 K는 백열전구 필라멘트 정도의 온도다. 봉우리는 적외선에 있고 가시광선으로 나가는 몫은 8 %다.
3. 5772 K는 태양의 유효 온도다(IAU 2015 B3 [[9]](#ref-9)). 봉우리가 가시광선 안에 있다.

## 4. 시험 및 검사

### A. 수치 대조

| 양 | 이 노트의 계산 | 기준값 |
|---|---|---|
| $$\sigma = 2\pi^5k_B^4/15h^3c^2$$ | $$5.670\,374\,419\times10^{-8}$$ W m⁻² K⁻⁴ | $$5.670\,374\,419\ldots\times10^{-8}$$ (CODATA 2022 [[8]](#ref-8)) |
| $$b = hc/4.9651\,k_B$$ | $$2.897\,771\,955\times10^{-3}$$ m·K | $$2.897\,771\,955\ldots\times10^{-3}$$ (CODATA 2022 [[8]](#ref-8)) |
| $$\nu_\text{max}/T$$ | $$5.878\,925\,758\times10^{10}$$ Hz/K | $$5.878\,925\,757\ldots\times10^{10}$$ (CODATA 2022 [[8]](#ref-8)) |
| 태양 광도 $$4\pi R_\odot^2\sigma T^4$$ | $$3.828\times10^{26}$$ W | $$3.828\times10^{26}$$ W (IAU 2015 B3 [[9]](#ref-9)) |
| 1 au에서의 복사 조도 $$\sigma T^4(R_\odot/\text{au})^2$$ | 1361.2 W/m² | 1361 W/m² (IAU 2015 B3 [[9]](#ref-9)) |

1. 위 세 줄은 2019년 SI의 정의값 $$h$$, $$c$$, $$k_B$$에서 계산한 값이다. 봉우리 방정식의 근은 SciPy `brentq`로 구했다.
2. 태양의 두 줄은 $$T = 5772$$ K, $$R_\odot = 6.957\times10^8$$ m, 1 au $$= 1.495\,978\,707\times10^{11}$$ m를 넣은 값이다. 유효 온도는 원래 광도와 반지름에서 $$\sigma T^4$$으로 정의하는 양이므로, 이 일치는 독립된 검증이 아니라 공칭값들이 서로 맞게 정해져 있음을 확인한 것이다.
3. 3.F의 비율과 1.C.5의 25.0 %, 4107 μm·K는 SciPy `quad`로 적분한 값이다. 그림 2와 그림 3의 JavaScript는 같은 식을 쓴다.

### B. 실제와 다른 점

1. 실제 표면은 $$\alpha_\lambda < 1$$이고 파장에 따라 다르다. 방출 세기는 $$\alpha_\lambda B_\lambda(T)$$여서 같은 온도의 흑체보다 약하다.
2. 태양의 스펙트럼은 흑체 곡선과 정확히 같지 않다. 대기의 원소가 만드는 흡수선이 있고, 파장마다 보이는 깊이의 온도가 다르다. 5772 K는 전체 일률을 $$\sigma T^4$$에 맞춘 유효 온도다.
3. 3.B의 식은 구형 공동과 고르게 퍼지는 반사를 가정한다. 다른 모양에서는 값이 달라지지만, 구멍이 작을수록 흑체에 가까워진다는 결론은 같다.

## 5. 종료

### A. 결과 정리

1. 열평형에 있는 공동의 복사는 재질과 무관하고 온도만으로 정해지며, 작은 구멍으로 꺼내 볼 수 있다.
2. 열역학은 $$M = \sigma T^4$$과 $$u_\nu = \nu^3F(\nu/T)$$까지 준다. 온도가 오르면 전체 세기는 $$T^4$$으로 늘고 봉우리는 $$1/T$$로 짧은 파장 쪽으로 옮겨 간다.
3. 함수 $$F$$의 모양과 상수 $$\sigma$$, $$b$$의 값은 남는다. 고전 물리로 $$F$$를 계산하면 NOTE 46-05-02의 Rayleigh-Jeans 법칙이 되고, 이 식은 높은 진동수에서 발산한다. 측정과 맞는 $$F$$는 새 상수 $$h$$를 요구한다(NOTE 46-05-03).

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | Kirchhoff | Kirchhoff, G. (1860). Ueber das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht. *Ann. Phys.* 185, 275–301. doi:10.1002/andp.18601850205 |
| <span id="ref-2">[2]</span> | Stefan | Stefan, J. (1879). Über die Beziehung zwischen der Wärmestrahlung und der Temperatur. *Sitzungsber. Akad. Wiss. Wien* 79, 391–428 <span class="ref-unverified">(권·쪽 원문 미확인)</span> |
| <span id="ref-3">[3]</span> | Boltzmann | Boltzmann, L. (1884). Ableitung des Stefan'schen Gesetzes, betreffend die Abhängigkeit der Wärmestrahlung von der Temperatur aus der electromagnetischen Lichttheorie. *Ann. Phys.* 258, 291–294. doi:10.1002/andp.18842580616 |
| <span id="ref-4">[4]</span> | Wien 1893 | Wien, W. (1893). *Sitzungsber. Akad. Wiss. Berlin*, 1893년 2월 9일, 55쪽. 변위 법칙. 서지는 Planck (1901)의 각주에서 확인 <span class="ref-unverified">(논문 제목과 본문은 원문 미확인)</span> |
| <span id="ref-5">[5]</span> | Wien 1896 | Wien, W. (1896). Ueber die Energievertheilung im Emissionsspectrum eines schwarzen Körpers. *Ann. Phys.* 294, 662–669. doi:10.1002/andp.18962940803. 3.E의 Wien 분포식 |
| <span id="ref-6">[6]</span> | Wien & Lummer | Wien, W. & Lummer, O. (1895). Methode zur Prüfung des Strahlungsgesetzes absolut schwarzer Körper. *Ann. Phys.* 292, 451–456. doi:10.1002/andp.18952921103. 구멍 뚫린 공동을 흑체로 쓰는 방법 |
| <span id="ref-7">[7]</span> | Planck 1901 | Planck, M. (1901). Ueber das Gesetz der Energieverteilung im Normalspectrum. *Ann. Phys.* 309, 553–563. doi:10.1002/andp.19013090310. 서론과 6절에서 Kirchhoff 법칙과 Wien 변위 법칙을 출발점으로 든다 |
| <span id="ref-8">[8]</span> | CODATA 2022 | Mohr, P. J., Newell, D. B., Taylor, B. N. & Tiesinga, E. (2025). CODATA recommended values of the fundamental physical constants: 2022. *Rev. Mod. Phys.* 97, 025002. doi:10.1103/RevModPhys.97.025002. $$\sigma$$, $$b$$의 값은 NIST 상수 목록(physics.nist.gov/cuu/Constants)에서 읽었다 |
| <span id="ref-9">[9]</span> | IAU 2015 B3 | Prša, A. et al. (2016). Nominal Values for Selected Solar and Planetary Quantities: IAU 2015 Resolution B3. *Astron. J.* 152, 41. doi:10.3847/0004-6256/152/2/41. 태양의 공칭값 <span class="ref-unverified">(5772 K, 1361 W/m², 3.828×10²⁶ W, 6.957×10⁸ m는 원문 미확인)</span> |

### B. 관련 노트

| 노트 | 내용 |
|---|---|
| NOTE 46-05-02 | [Rayleigh-Jeans 법칙]({{ '/notes/rayleigh-jeans-law/' | relative_url }}). 이 노트가 남긴 함수를 고전 물리로 계산한 결과와 그 실패 |
| NOTE 46-05-03 | [Planck 상수]({{ '/notes/planck-constant/' | relative_url }}). 측정과 맞는 스펙트럼 식, $$\sigma$$와 $$b$$를 $$h$$, $$k_B$$, $$c$$로 쓴 식 |
| NOTE 21-20-01 | [우주배경복사]({{ '/notes/cosmic-microwave-background/' | relative_url }}). 2.7255 K 흑체 스펙트럼의 측정 |
| NOTE 41-30-01 | [Maxwell 방정식]({{ '/notes/maxwell-equations-fdtd/' | relative_url }}). 전자기파의 전파 |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notesviz-blackbody.js' | relative_url }}"></script>
