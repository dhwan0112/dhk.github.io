# 블로그 포스트 작성 가이드

## 파일 생성

### 위치
`_posts/` 폴더

### 파일명
```
YYYY-MM-DD-제목.md
```
예: `2025-01-18-lammps-tutorial.md`

---

## 템플릿

```markdown
---
title: "포스트 제목"
date: 2025-01-18
category: Tutorial
tags: [태그1, 태그2]
description: "목록 페이지에 표시될 2~3문장 요약 (생략하면 본문 앞부분 320자가 대신 표시됨)"
---

본문 시작. `description`을 쓰지 않으면 코드 블록까지 포함한 본문 앞부분이 그대로 미리보기에 노출되므로, 가능하면 직접 써 주는 것이 좋습니다.

## 소제목

본문 내용...

### 코드

```python
print("Hello World")
```

### 수학 공식

인라인: $E = mc^2$

블록:
$$\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}$$

### 이미지

![설명](/assets/images/example.jpg)

### 표

| 항목 | 값 |
|------|-----|
| A | 100 |
| B | 200 |
```

---

## 목록 페이지 동작

- `/blog/`는 모든 글을 최신순으로 한 줄 구분선 목록으로 보여줍니다 (카드 없음).
- 상단의 태그 줄과 각 글의 태그를 누르면 `?tag=이름`으로 필터링됩니다.
- 글 페이지에서는 `##`/`###` 제목이 자동으로 우측 목차(1280px 이상 화면)에 올라갑니다. 제목을 두 개 이상 써야 목차가 나타납니다.

## 카테고리 목록

| Category | 설명 |
|----------|------|
| `Tutorial` | 튜토리얼, 가이드 |
| `Computation` | 계산화학, 시뮬레이션 |
| `Research` | 연구 노트, 논문 리뷰 |
| `Study` | 공부 정리, 개념 설명 |
| `Thoughts` | 생각, 에세이 |
| `Project` | 프로젝트 기록 |

**새 카테고리 추가:** 위 표에 추가하고, 포스트에서 `category: 새카테고리` 사용

---

## 태그 예시

- 과목: `Chemistry`, `Physics`, `Math`, `Biology`
- 도구: `LAMMPS`, `Python`, `VASP`, `Gaussian`
- 유형: `Tutorial`, `Review`, `Notes`

---

## 서술 방식: AMM(Aircraft Maintenance Manual) 형식

블로그 포스트, Notes, LAMMPS 가이드는 모두 항공기 정비 교범(AMM, ATA iSpec 2200 계열)의 형식을 빌려 노트(NOTE)로 쓴다. 문서 하나가 노트 하나다.

### 노트 번호

문서 맨 위(front matter 바로 아래)에 노트 번호를 둔다.

```markdown
NOTE 11-30-01 · 유수 정리를 이용한 실적분 계산
{: .amm-id}
```

LAMMPS 가이드 소스(`guides/lammps/.build/src/`)는 `convert.py` 가 `{: ...}` 줄을 지우므로 HTML 로 쓴다: `<p class="amm-id">NOTE 32-04-00 · 정전기 방법</p>`.

번호는 `장-절-항목` 이다. 장 번호는 아래 표를 따르고, 새 문서는 아래 "노트 번호 목록"에 먼저 등록한다.

| 장 | 분야 |
|----|------|
| 11 | 미적분·해석 (극한, 미분, 적분, 복소해석) |
| 12 | 대수·함수 |
| 21 | 물리·천문 |
| 31 | LAMMPS 기초 (가이드 intro) |
| 32 | LAMMPS 응용: Cu 표면 경쟁 흡착 (가이드 cu) |
| 33 | LAMMPS 예제 (가이드 examples) |
| 35 | 분자동역학 결과 분석·비교 |
| 36 | 무기화학 (전이 금속 착물) |
| 40 | 파동 |
| 41 | 양자화학 |
| 42 | 분광학 |
| 43 | 반응속도론 |
| 44 | 결정학 |
| 45 | 고체물리 |
| 46 | 양자역학 |
| 47 | 핵물리 |
| 48 | 상대성이론 |
| 51 | 생물학: 세포 (세포 분열) |

### 문서 구성

절 번호와 제목은 아래를 그대로 쓴다. 해당 내용이 없는 절은 생략하되 번호는 당기지 않는다.

노트(`_notes/`)의 출처는 본문 앞이 아니라 맨 끝의 `6. 참고 문헌` 에 적는다. 읽는 사람이 개념을 먼저 보게 하기 위해서다.

- `6.A 문헌` 은 표(번호 | 참조 | 내용)로 쓴다. 번호 칸은 `<span id="ref-1">[1]</span>` 처럼 적어 본문에서 연결할 수 있게 한다. 근거 문헌, 자료 출처, 본문에서 인용하는 정리와 상수 값을 여기에 적는다.
- 본문에서 문헌에 기대는 자리에는 `[[1]](#ref-1)` 로 번호를 단다. 예: `Stefan[[2]](#ref-2)이 1879년에`, `(Wien & Lummer [[6]](#ref-6))`, `(CODATA 2022 [[8]](#ref-8))`. HTML 블록(`<figcaption>` 등) 안에서는 `<a href="#ref-1">[1]</a>` 로 쓴다.
- 본문에서 따로 인용하지 않는 교재는 번호만 받고 표에 남는다.
- 다른 노트는 `6.B 관련 노트` 표(노트 | 내용)에 적는다. 본문에서는 지금처럼 `NOTE 44-10-02` 로 가리킨다.
- 원문이나 목차로 확인하지 못한 서지 정보(판, 장·절 번호, 쪽)는 그 행 끝에 `<span class="ref-unverified">(절 번호 미확인)</span>` 처럼 표시한다.

```markdown
## 1. 일반 사항
### A. 목적
### B. 적용 범위
### C. 결과 요약

## 2. 준비 정보
### A. 필요한 개념      (읽기 전에 알아야 할 개념, 이전 노트 번호)
### B. 사용 프로그램    (소프트웨어, 패키지, 버전)
### C. 관련 파일        (데이터 파일, 입력 파일, 스크립트, 그림 원본)

## 3. 절차
### A. (하위 절차 제목)
1. 단계
   1. 세부 단계
### B. ...

## 4. 시험 및 검사
### A. (검증 항목)

## 5. 종료
### A. 결과 정리
### B. 후속 작업

## 6. 참고 문헌
### A. 문헌             (표: 번호 | 참조 | 내용. 본문의 [1] 이 여기로 연결된다. 모든 노트에 쓴다)
### B. 관련 노트        (표: 노트 | 내용)
```

- 고장 탐구(troubleshooting) 문서는 `## 3. 절차` 대신 `## 3. 결함 분리 절차` 를 쓰고, 증상별로 `### A. 증상: ...` 아래에 "가능한 원인 → 점검 → 조치" 순으로 단계를 쓴다.
- 개요·목차 문서(가이드 index)는 `1. 일반 사항`, `2. 준비 정보`, `3. 노트 목록`(표: 노트 번호 | 제목 | 내용) 으로 쓴다.
- 해설이 중심인 문서(수학 증명 등)도 같은 틀을 쓴다. 증명·유도의 각 논리 단계를 절차 단계로 쓰고, 수치 확인은 `4. 시험 및 검사` 로 보낸다. Notes 의 3절은 예외다(아래 "Notes: 3절은 줄글로 쓴다").

### 단계 번호

- `##` 는 `1.`, `2.` 처럼, `###` 는 `A.`, `B.` 처럼 제목에 직접 쓴다.
- 절차 단계는 Markdown 순서 목록(`1.`)으로 쓴다. 화면에는 `(1)`, `(2)` 로, 한 단계 들여 쓴 목록은 `(a)`, `(b)` 로 표시된다(CSS). 단계 번호는 `###` 절 안에서 이어지므로 중간에 수식·코드·표가 끼어도 다시 1부터 시작하지 않는다.
- 세부 단계는 두 단계까지만 쓴다.

### 경고 · 주의 · 참고

```markdown
<div class="amm-warning" markdown="1">
<span class="amm-label">경고</span>
틀린 결과가 오류 없이 나오는 경우를 적는다.
</div>

<div class="amm-caution" markdown="1">
<span class="amm-label">주의</span>
계산이 멈추거나 시간·자원을 낭비하는 경우를 적는다.
</div>

<div class="amm-note" markdown="1">
<span class="amm-label">참고</span>
절차를 돕는 보충 정보를 적는다.
</div>
```

- **경고**: 결과가 조용히 틀어지는 위험(잘못된 물리량, 잘못된 결론, 데이터 손상).
- **주의**: 실행 실패, 계산 낭비, 파일 덮어쓰기.
- **참고**: 배경, 이유, 대안. 절차 단계 안에 "왜"를 길게 쓰지 않고 참고로 뺀다.
- 경고·주의는 해당 단계 **앞**에 둔다. 참고는 해당 단계 뒤에 둔다.

### 문장

- 절차 단계는 한 문장에 동작 하나, "~한다." 로 끝낸다. 예: "박스 높이를 30 Å 으로 설정한다."
- 한 문장은 25어절을 넘기지 않는다.
- 1인칭, 감상, 구어체를 쓰지 않는다("봤다", "볼 만하다", "결론부터" 등).
- 수치에는 단위를 붙이고, 조건(온도, timestep, 버전)을 같이 적는다.
- 같은 대상은 같은 용어로 부른다. 처음 나올 때 원어를 괄호로 한 번 적는다.
- 인명과 인명에서 온 용어는 한글로 옮겨 적지 않고 원어 철자로 쓴다. 이름만 원어로 두고 뒤의 일반 명사는 한국어로 쓴다. 예: Bloch 정리, Bragg 법칙, Maxwell-Boltzmann 분포, Ampère 법칙, L'Hôpital 정리, Cartesian 좌표, Hamiltonian. 조사는 원어 발음에 맞춰 바로 붙인다(Maxwell의, Coulomb은).
- 그림·표·수식·코드·링크·수치는 형식을 바꿀 때도 빠뜨리지 않는다.

### 피할 표현

영어 직역투와 상투적인 요약 어조를 쓰지 않는다. 제목과 `description` 에서 특히 지킨다.

| 피할 표현 | 대신 |
|-----------|------|
| 자주 보는 실수 (common mistakes) | 자주 하는 실수 |
| 끝 행동 (end behavior) | 양 끝에서의 경향(end behavior) |
| ~과정을 따라간다 (following the process) | ~과정을 다룬다, ~과정을 풀어낸다 |
| ~로 읽는 법, ~로 읽기 (how to read) | ~로 해석하는 법, ~로 이해하기 |
| ~라는 것 (제목 끝) | ~인 이유, ~임을 보이는 증명 |
| ~을 정리했다, ~까지 정리했다 (요약 끝 반복) | 다룬다, 확인한다, 보인다, 짚는다, 또는 결론 문장으로 끝낸다 |
| 같은 문장 안의 "정리(theorem)"와 "정리했다" | 서술어를 바꾼다 |

- `description` 은 핵심 결론을 먼저 쓴다. 목록 페이지에서 여러 글의 요약 끝이 같은 어미로 반복되지 않게 한다.
- 제목에는 LaTeX 를 쓰지 않는다(목록에서 렌더링되지 않는다). ε, δ, ² 같은 유니코드 문자를 쓴다.
- 제목은 다루는 대상을 평이하게 적는다. 부제(콜론 뒤 설명), 수사적 질문("왜 되는가"), 결론 요약, 숫자 강조("40줄", "780일")를 넣지 않는다. 예: "유수 정리를 이용한 실적분 계산", "조립제법과 Horner 방법". NOTE 번호 줄의 제목도 같은 문구를 쓴다.

### Notes: 3절은 줄글로 쓴다

Notes 의 `3. 절차` 는 번호 단계가 아니라 문단으로 쓴다. 1, 2, 4, 5, 6절은 위의 틀(번호 목록과 표)을 그대로 쓴다. 블로그 포스트와 가이드의 실행 절차는 번호 단계를 유지한다. 2026-12-21 에 `ohm-law`, `lorentz-transformation`, `derivative-definition` 세 편에 먼저 적용했고, 그 뒤에 새로 쓴 노트(`d-d-transitions`, `charge-transfer-transitions`)도 줄글로 썼다. 그 전의 노트는 번호 단계로 남아 있다.

- 노트 번호 줄과 `## 1. 일반 사항` 사이에 서너 문장의 도입 문단을 둔다. 이 노트가 답하는 물음과 다루는 순서를 적는다.
- 각 `###` 소절은 그 소절이 답하려는 물음이나 앞 소절과의 연결로 시작한다. 본문에서는 질문 문장("왜 ~인가?")을 쓸 수 있다. 제목에는 여전히 쓰지 않는다.
- 문장은 반말 평서체("~다")로 쓴다. "~보자" 같은 청유형은 쓸 수 있다. 1인칭, 감탄, 합니다체는 쓰지 않는다.
- 식과 식 사이에는 왜 그 식으로 넘어가는지를 적는다("이제", "그래서", "남은 미지수는 ~ 하나이고"). 단순 대입만 하는 문장은 앞뒤 문장에 붙인다.
- 다른 곳에서 가리키는 식에는 노트 안에서 이어지는 번호를 단다: `$$\displaystyle ... \tag{3}$$`. `\displaystyle` 을 빼면 번호가 붙은 식의 분수가 작게 그려진다. 본문에서는 "식 (3)", 다른 노트에서는 "NOTE 48-10-02, 식 (3)" 으로 가리킨다.
- 식이 아닌 내용은 소절로 가리킨다("3.C"). "3.C.4" 같은 단계 번호는 쓰지 않는다.
- 줄글로 옮길 때 수식, 수치와 단위, 그림, 표, 경고·참고 상자, 인용 번호는 하나도 빼지 않는다. 새로 넣은 수치나 수학적 주장은 Lean 4 로 확인한다.

### Notes: 개념 설명 문서로 쓴다

- 과외·수업·학생 같은 외부 맥락을 쓰지 않는다("과외에서 설명할 때", "학생들이 자주 틀리는" 등). 수학적 대상과 논리 구조만 다룬다. 과외 관련 소개는 Teaching 페이지에만 둔다.
- 요령·팁 어조("적는 다섯 줄", "한 줄로 읽기") 대신 정확한 수학 용어를 쓴다(대수적 구조, 동치성, 점근적 거동 등).
- "자주 하는 실수"는 "자주 발생하는 논리적 오류" 또는 "주요 오개념"으로 쓴다.
- "끝 행동"은 "양 끝에서의 극한" 또는 "점근적 거동(asymptotic behavior)"으로 쓴다.
- 앞머리에 `note: "11-10-01"` 과 `subject: Math` 를 넣는다. 과목 홈(`/notes/math/` 등)은 `_data/notes.yml` 의 과목·장·주제 목록을 읽고, `note` 의 앞 다섯 자리(예: `11-10`)가 같은 주제 아래에 노트를 놓는다.
- 새 주제(예: 11-30)나 새 과목을 시작하면 `_data/notes.yml` 에 먼저 추가한다. 새 과목은 `_pages/notes-<slug>.md` 도 만든다(`layout: notes-subject`, `subject:`, `permalink: /notes/<slug>/`). 노트가 하나도 없는 과목이나 주제는 넣지 않는다.

### 노트 번호 목록

| 노트 번호 | 문서 |
|-----------|------|
| 11-10-01 | Notes: ε-δ 논법과 극한의 정의 (`epsilon-delta-limit-definition`) |
| 11-10-02 | Notes: L'Hôpital 정리가 성립하는 이유 |
| 11-15-01 | Notes: 미분의 정의 (`derivative-definition`) |
| 11-20-01 | Notes: 다항함수·유리함수 개형 (`polynomial-rational-function-graphing`) |
| 11-25-01 | Notes: 구분구적법 (`mensuration-by-parts`) |
| 11-25-02 | Notes: 정적분의 정의 (`definite-integral-definition`) |
| 11-30-01 | Notes: 유수 정리로 실적분 계산 |
| 12-05-01 | Notes: 좌표평면과 그래프 작도 (`coordinate-plane-and-graph-sketching`) |
| 12-05-02 | Notes: 도형의 이동과 회전 (`plane-transformations-and-rotation`) |
| 12-10-01 | Notes: 함수 변환과 역함수 |
| 12-20-01 | Notes: 조립제법과 Horner 방법 (`synthetic-division-and-horner-method`) |
| 12-30-01 | Notes: 지수함수 (`exponential-function`) |
| 12-30-02 | Notes: 로그함수 (`logarithmic-function`) |
| 12-40-01 | Notes: 삼각함수 (`trigonometric-functions`) |
| 12-40-02 | Notes: 삼각함수의 기본 항등식 (`basic-trigonometric-identities`) |
| 12-40-03 | Notes: 삼각함수의 덧셈정리 (`trigonometric-addition-formulas`) |
| 12-40-04 | Notes: 삼각함수의 곱과 합 공식 (`trigonometric-product-and-sum-formulas`) |
| 12-50-01 | Notes: 극좌표계 (`polar-coordinates`) |
| 12-50-02 | Notes: 원통좌표계와 구좌표계 (`cylindrical-and-spherical-coordinates`) |
| 13-10-01 | Notes: 행렬 (`matrix`) |
| 13-10-02 | Notes: 행렬 연산 기초 (`matrix-operations-basic`) |
| 13-10-03 | Notes: 행렬 연산 중급 (`matrix-operations-intermediate`) |
| 13-10-04 | Notes: 행렬 연산 고급 (`matrix-operations-advanced`) |
| 13-20-01 | Notes: 고유값과 고유벡터 (`eigenvalues-and-eigenvectors`) |
| 21-10-01 | Notes: 화성 역행과 회합 주기 |
| 21-20-01 | Notes: 우주배경복사 (`cosmic-microwave-background`) |
| 21-20-02 | Notes: 적색편이와 청색편이 (`redshift-and-blueshift`) |
| 21-20-03 | Notes: Hubble-Lemaître 법칙 (`hubble-lemaitre-law`) |
| 51-10-01 | Notes: 체세포분열 (`mitosis`) |
| 51-10-02 | Notes: 감수분열 (`meiosis`) |
| 31-10-02 | Notes: Millikan 기름방울 실험 (`millikan-oil-drop-experiment`) |
| 31-10-03 | Notes: Bohr 모형 (`bohr-model`) |
| 31-15-01 | Notes: 상대론적 효과 (`relativistic-effects-in-chemistry`) |
| 36-10-01 | Notes: 결정장 이론 (`crystal-field-theory`) |
| 36-10-02 | Notes: 리간드장 이론 (`ligand-field-theory`) |
| 36-10-03 | Notes: Jahn-Teller 효과 (`jahn-teller-effect`) |
| 36-20-01 | Notes: d-d 전이 (`d-d-transitions`) |
| 36-20-02 | Notes: 전하 이동 전이 (`charge-transfer-transitions`) |
| 31-00-00 ~ 31-08-00 | 가이드 LAMMPS 기초: 개요, 1~8장 |
| 32-00-00 ~ 32-08-00 | 가이드 Cu 응용: 개요, 1~8장 |
| 33-01-00 ~ 33-04-00 | 가이드 예제 1~4 |
| 35-10-01 | Blog: LAMMPS z 밀도 프로파일 (ASE, pandas) |
| 35-20-01 | Blog: PPPM vs MSM, Cu–벤젠–에탄올 |
| 40-10-01 | Notes: Doppler 효과 (`doppler-effect`) |
| 41-05-01 | Notes: Ohm 법칙 (`ohm-law`) |
| 41-05-02 | Notes: 저항의 직렬과 병렬 연결 (`resistors-in-series-and-parallel`) |
| 41-05-03 | Notes: Kirchhoff 법칙 (`kirchhoff-laws`) |
| 41-40-01 | Notes: Cherenkov 복사 (`cherenkov-radiation`) |
| 44-05-01 | Notes: Miller 지수 (`miller-indices`) |
| 44-10-01 | Notes: Bragg 법칙 (`bragg-law`) |
| 44-10-02 | Notes: 역격자와 Ewald 구 (`reciprocal-lattice-ewald-sphere`) |
| 44-10-03 | Notes: 구조 인자와 소멸 규칙 (`structure-factor-systematic-absences`) |
| 44-20-01 | Notes: 분말 X선 회절 (`powder-x-ray-diffraction`) |
| 45-10-01 | Notes: Bloch 정리 (`bloch-theorem`) |
| 45-20-01 | Notes: Fermi-Dirac 분포 (`fermi-dirac-distribution`) |
| 46-05-01 | Notes: 흑체 복사 (`blackbody-radiation`) |
| 46-05-02 | Notes: Rayleigh-Jeans 법칙 (`rayleigh-jeans-law`) |
| 46-05-03 | Notes: Planck 상수 (`planck-constant`) |
| 46-07-01 | Notes: Schrödinger 방정식 (`schrodinger-equation`) |
| 46-08-01 | Notes: Stern-Gerlach 실험 (`stern-gerlach-experiment`) |
| 46-10-01 | Notes: Bell 부등식 (`bell-inequality`) |
| 47-10-01 | Notes: Chadwick 중성자 실험 (`chadwick-neutron-experiment`) |
| 47-20-01 | Notes: 방사성 붕괴 (`radioactive-decay`) |
| 48-10-01 | Notes: 특수상대성이론 (`special-relativity`) |
| 48-10-02 | Notes: Lorentz 변환 (`lorentz-transformation`) |
| 48-10-03 | Notes: 길이 수축과 시간 팽창 (`length-contraction-and-time-dilation`) |
| 48-20-01 | Notes: 일반상대성이론 (`general-relativity`) |

---

## 업로드 방법

### GitHub 웹에서
1. `_posts/` 폴더 → "Add file" → "Create new file"
2. 파일명: `2025-01-18-my-post.md`
3. 템플릿 복사 후 내용 작성
4. "Commit changes" 클릭

### 로컬 Git
```bash
# 파일 생성 후
git add _posts/2025-01-18-my-post.md
git commit -m "Add blog post: 제목"
git push
```
