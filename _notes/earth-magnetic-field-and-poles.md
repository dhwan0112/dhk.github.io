---
note: "22-10-01"
subject: Earth Science
order: 10
date: 2026-11-29
title: "지구 자기장과 자극"
tags: [Earth Science, Geomagnetism, IGRF, JavaScript, Simulation]
description: "지구 자기장을 자전축에서 9.2° 기운 쌍극자로 보면 복각은 tan I = 2 tan λ를 따른다. 자북(복각극)과 지자기극은 다른 점이며, IGRF-14로 계산하면 복각극은 1900년 캐나다 북부에서 2025년 시베리아 쪽까지 움직였고 2000–2005년에는 연 56 km로 가장 빨랐다."
prerequisites: [biot-savart-current-element, current-loop-magnetic-dipole, cylindrical-and-spherical-coordinates]
related: [ampere-circuital-law, maxwell-equations-fdtd]
---

NOTE 22-10-01 · 지구 자기장과 자극
{: .amm-id}

## 1. 일반 사항

### A. 목적

1. 이 노트는 지구 자기장을 기울어진 자기 쌍극자로 근사해, 복각과 자기장 세기가 위도에 따라 어떻게 바뀌는지 구한다.
2. 자북(복각극)과 지자기극이 서로 다른 점임을 정의로 구분하고, 국제 표준 지구 자기장 모델 IGRF-14로 1900–2030년 두 극의 위치를 직접 계산한다.
3. 지자기 역전이 해저 지각에 대칭 줄무늬로 남는 과정을 극성 연대표로 재현한다.

### B. 적용 범위

1. 지구 내부(주로 외핵)에서 만들어지는 주 자기장만 다룬다. 자기권·전리층 전류가 만드는 외부 자기장과 지각 암석의 국지 이상은 다루지 않는다.
2. 3.A 는 1차항(쌍극자)만 쓰는 근사다. 3.B 는 IGRF-14의 13차항까지 모두 쓴다.
3. 3.C 의 해저 확장 속도와 자기 이상 곡선은 설명용 모식도다(4.D).

### C. 결과 요약

1. 2025년 쌍극자 축은 자전축에서 9.21° 기울어 있다.
2. 복각극은 1900년 70.46°N 96.19°W에서 2025년 85.76°N 139.66°E로 옮겨 갔다. 가장 빨랐던 구간은 2000–2005년의 연 55.7 km다.
3. 같은 기간 쌍극자 모멘트는 8.32에서 7.69 × 10²² A m²로 7.6 % 줄었다.
4. 서울의 복각은 전체 IGRF로 54.6°, 쌍극자만으로 47.8°다. 차이 6.8°가 비쌍극자 성분의 크기다.

## 2. 준비 정보

### A. 필요한 개념

1. 자기 쌍극자의 자기장과 자기력선 식을 쓴다. 전류 고리가 멀리서 쌍극자가 되는 과정은 NOTE 41-10-02 에서 다룬다.
2. 자기장의 세 성분을 다음처럼 부른다. 북쪽 성분 $$X$$, 동쪽 성분 $$Y$$, 아래쪽 성분 $$Z$$. 수평 성분은 $$H = \sqrt{X^2 + Y^2}$$이다.

$$\text{편각 } D = \arctan\frac{Y}{X}, \qquad \text{복각 } I = \arctan\frac{Z}{H}$$

### B. 사용 프로그램

| 항목 | 용도 |
|---|---|
| Python, numpy | IGRF-14 계수로 극 위치·쌍극자 모멘트·서울 값을 계산해 JSON으로 저장 |
| 브라우저 JavaScript | 이 페이지의 애니메이션. 저장한 JSON과 해석식으로 SVG를 그린다 |

### C. 관련 파일

| 파일 | 내용 |
|---|---|
| [`igrf_export.py`]({{ '/files/blog/earth-magnetic-field-and-poles/igrf_export.py' | relative_url }}) | IGRF-14 구면 조화 함수 합성. 5년 간격 복각극·지자기극 위치, 쌍극자 모멘트, 서울의 편각·복각을 계산한다. |
| [`geomag.json`]({{ '/files/blog/earth-magnetic-field-and-poles/data/geomag.json' | relative_url }}) | 위 스크립트의 출력(약 2 KB). 그림 1, 2가 읽는다. |
| [`notesviz.js`]({{ '/assets/js/notesviz.js' | relative_url }}) | 애니메이션 코드. 그림 3의 극성 연대표 값도 이 파일 안에 있다. |
| [IGRF-14 계수 파일](https://doi.org/10.5281/zenodo.14012302) | IAGA[[1]](#ref-1)가 공개한 `IGRF14.shc`. 스크립트의 입력이다. |

## 3. 절차

### A. 쌍극자 근사와 복각

1. IGRF의 1차 계수 $$g_1^0, g_1^1, h_1^1$$만 남기면 지구 자기장은 중심에 놓인 쌍극자 하나가 된다. 적도 지표면의 세기는 다음과 같다.

$$B_0 = \sqrt{(g_1^0)^2 + (g_1^1)^2 + (h_1^1)^2}$$

2. 쌍극자 축을 기준으로 잰 위도를 지자기 위도 $$\lambda$$라 하면, 지표면에서 수평·수직 성분은 다음과 같다.

$$H = B_0\cos\lambda, \qquad Z = 2B_0\sin\lambda$$

3. 두 식을 나누어 복각을 얻는다.

$$\tan I = 2\tan\lambda$$

4. 세기는 적도에서 극으로 갈수록 두 배까지 커진다.

$$F = B_0\sqrt{1 + 3\sin^2\lambda}$$

5. 자기력선은 $$r = L\cos^2\lambda$$를 따른다. $$L$$은 자기력선이 적도면을 지나는 거리(지구 반지름 단위)다.

<figure>
<div class="nv-player" data-nv="earth-dipole" data-src="{{ '/files/blog/earth-magnetic-field-and-poles/data/geomag.json' | relative_url }}" aria-label="Animation: tilted geomagnetic dipole with field lines; a dip needle walks along the magnetic meridian from south to north while inclination is plotted against geomagnetic latitude; Seoul's full IGRF inclination is compared with the dipole value"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 1. 2025년 IGRF-14 1차항으로 그린 쌍극자. 자기 축은 자전축에서 9.2° 기울어 있고, 지리상 북쪽에는 막대자석의 S극이 놓인다. 복각 바늘(채운 끝이 B 방향)이 남에서 북으로 움직이는 동안 아래 그래프가 tan I = 2 tan λ를 그린다. 마지막 장면은 서울의 전체 IGRF 복각과 쌍극자 예측을 비교한다.</figcaption>
</figure>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
나침반의 N극이 끌려가는 쪽이 지리상 북쪽이므로, 그쪽에 있는 것은 자석으로 치면 S극이다. 자기력선은 남반구에서 나와 북반구로 들어간다. 그래서 북반구에서는 $$Z > 0$$(아래 방향), 복각이 양수다.
</div>

### B. 자북과 지자기극

1. 두 극을 정의로 구분한다.
   - 복각극(자북, dip pole): 수평 성분이 0이 되어 자기장이 수직($$I = 90°$$)인 지점. 나침반이 가리키는 곳이며, 13차항까지의 전체 자기장으로 정해진다.
   - 지자기극(geomagnetic pole): 1차항 쌍극자의 축이 지표와 만나는 점. 쌍극자 근사에서만 의미가 있다.
2. 북쪽 지자기극의 여위도 $$\theta_0$$와 경도 $$\phi_0$$를 1차 계수로 구한다.

$$\cos\theta_0 = -\frac{g_1^0}{B_0}, \qquad \tan\phi_0 = \frac{-h_1^1}{-g_1^1}$$

3. 복각극은 식으로 바로 풀리지 않는다. WGS84 타원체 위(측지 위도, 고도 0)에서 $$X = Y = 0$$인 점을 Newton법으로 찾는다. 시작점은 앞선 시기의 해를 쓴다.
4. 1900년부터 2025년까지 5년 간격 계수를 쓰고, 그 사이는 선형 보간한다. 2025–2030년은 IGRF-14가 함께 내놓은 연간 변화율로 연장한 예측이다.
5. 이웃한 두 시기의 복각극 사이 대원 거리를 5로 나누어 이동 속도(km/yr)를 구한다.

<figure>
<div class="nv-player" data-nv="earth-poles" data-src="{{ '/files/blog/earth-magnetic-field-and-poles/data/geomag.json' | relative_url }}" aria-label="Animation: north polar map from 1900 to 2030; the dip pole moves from northern Canada past the geographic pole toward Siberia while the geomagnetic pole stays between 78 and 81 degrees north; bars show dip pole speed"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 2. 북위 69° 안쪽의 방위 등거리 지도. 채운 점은 복각극, 빈 점은 지자기극이다. 아래 막대는 5년 구간별 복각극 이동 속도이고, 점선 구간(2025–2030)은 모델 예측이다. 맨 아래 줄은 그 해의 쌍극자 모멘트다.</figcaption>
</figure>

### C. 지자기 역전과 해저 줄무늬

1. 해령에서 올라온 마그마가 식으면서, 그때의 자기장 방향을 띤 채 굳는다.
2. 굳은 지각은 해령 양쪽으로 같은 속도로 밀려난다. 그 사이 자기장이 뒤집히면 다음 지각은 반대 방향으로 굳는다.
3. 그 결과 해령을 중심으로 좌우 대칭인 정자극·역자극 줄무늬가 생긴다. 이것이 Vine[[4]](#ref-4)과 Matthews(1963)가 제안한 해석이다.
4. 극성의 순서와 시기는 지자기 극성 연대표(GTS2012)를 쓴다. 지난 523.5만 년에서 정자극 구간은 다음과 같다(단위 Ma).

| 구간 | 정자극 시기 (Ma) |
|---|---|
| Brunhes | 0 – 0.781 |
| Matuyama 안의 하라미요·올두바이 | 0.988 – 1.072, 1.778 – 1.945 |
| Gauss | 2.581 – 3.032, 3.116 – 3.207, 3.330 – 3.596 |
| Gilbert 안의 짧은 정자극 | 4.187 – 4.300, 4.493 – 4.631, 4.799 – 4.896, 4.997 – 5.235 |

<figure>
<div class="nv-player" data-nv="earth-stripes" aria-label="Animation: cross-section of a mid-ocean ridge; new crust records normal or reversed polarity and spreads into mirror-image stripes over 5.2 million years, with the polarity timescale below"></div>
<noscript><p>이 애니메이션은 JavaScript가 필요합니다.</p></noscript>
<figcaption>그림 3. 해령 단면. 검은 띠는 정자극, 흰 띠는 역자극 지각이다. 위 곡선은 줄무늬가 만드는 자기 이상의 모양을 흉내 낸 모식도이고, 아래 막대는 GTS2012 극성 연대표다. 확장 속도는 한쪽 2 cm/yr로 가정했다.</figcaption>
</figure>

## 4. 시험 및 검사

### A. 계수와 합성 코드

1. 2020년 북쪽 지자기극을 계산한다. 80.59°N 72.68°W다. 1차 계수 세 개로만 정해지므로, IGRF 문서의 계수로 손으로 다시 계산해 볼 수 있다.
2. 2025년 쌍극자 축의 기울기를 계산한다. $$90° - 80.79° = 9.21°$$다.

### B. 복각극의 이동

1. 1900년 복각극은 70.46°N 96.19°W로, 캐나다 북극 제도 남쪽이다.
2. 1990년대 이후 속도가 크게 늘어 2000–2005년에 연 55.7 km로 가장 빨랐다. 2020–2025년은 연 47.3 km이고, 2025–2030년 예측은 연 34.0 km다.
3. 같은 기간 지자기극은 78.5°N에서 80.8°N 사이에 머문다. 복각극보다 훨씬 적게 움직인다.

### C. 비쌍극자 성분

1. 서울(37.566°N, 126.978°E)의 2025.0 값을 전체 IGRF로 계산한다. 편각 −8.9°, 복각 54.6°, 전체 세기 51,368 nT다.
2. 같은 지점의 지자기 위도는 28.8°이고, 쌍극자만으로 예측한 복각은 47.8°다.
3. 차이 6.8°는 2차항 이상(비쌍극자 성분)이 동아시아에서 만드는 몫이다. 쌍극자 근사는 전 지구적 모양을 설명하지만 한 지점의 값을 정확히 주지는 못한다.

### D. 확인 상태

<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
3.B 의 극 위치는 이 노트의 합성 코드로 계산한 값이다. NOAA NCEI가 공개한 극 위치표와 숫자 단위로 대조하지 않았다. 3.C 의 극성 연대표 경계값도 GTS2012 원문 표(Ogg 2012 [[3]](#ref-3), 5장)와 한 줄씩 대조하지 않았다. 해저 확장 속도 2 cm/yr와 그림 3의 이상 곡선 모양은 설명용 값이다.
</div>

## 5. 종료

### A. 결과 정리

1. 쌍극자 근사에서 복각은 $$\tan I = 2\tan\lambda$$, 세기는 적도에서 극으로 두 배가 된다.
2. 나침반이 가리키는 복각극과 쌍극자 축의 끝인 지자기극은 다른 점이다. 복각극은 20세기 말부터 빠르게 시베리아 쪽으로 움직였다.
3. 자기장의 역전은 해령 양쪽의 대칭 줄무늬로 기록된다.

## 6. 참고 문헌

### A. 문헌

| 번호 | 참조 | 내용 |
|---|---|---|
| <span id="ref-1">[1]</span> | IAGA | IAGA Working Group V-MOD, IGRF-14 계수 파일. [doi:10.5281/zenodo.14012302](https://doi.org/10.5281/zenodo.14012302) |
| <span id="ref-2">[2]</span> | Butler | Butler, R. F. (1992). *Paleomagnetism: Magnetic Domains to Geologic Terranes*, 1장 (쌍극자 복각 식). |
| <span id="ref-3">[3]</span> | Ogg | Ogg, J. G. (2012). Geomagnetic Polarity Time Scale. In Gradstein et al. (eds.), *The Geologic Time Scale 2012*, 5장. Elsevier. |
| <span id="ref-4">[4]</span> | Vine | Vine, F. J. & Matthews, D. H. (1963). Magnetic anomalies over oceanic ridges. *Nature* 199, 947–949. |

<script defer src="{{ '/assets/js/notesviz.js' | relative_url }}"></script>
