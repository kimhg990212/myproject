# 백엔드 전달용 최종 API 명세서

## 프로젝트명

공공기관 HR 이탈 예측 및 조직 건강도 분석 플랫폼

## 목적

본 문서는 프론트엔드/백엔드 분리 구조에서, 백엔드 개발자가 실제 API를 구현할 수 있도록 엔드포인트, 요청값, 응답값, 내부 데이터 출처, 처리 규칙을 정의한 문서이다.

## 1. 공통 규칙

### 1-1. 응답 형식

모든 API는 기본적으로 JSON 반환.
권장 공통 형식:

```json
{
  "success": true,
  "message": "ok",
  "data": {}
}
```

에러 시:

```json
{
  "success": false,
  "message": "기관 정보를 찾을 수 없습니다.",
  "data": null
}
```

### 1-2. 인증/기관 처리 규칙

페이지3 직원 예측 API에서는 프론트엔드가 기관명을 직접 보내지 않는다.
기관명은 로그인 사용자 정보에서 백엔드가 추출한다.

예시:

- JWT
- 세션
- 로그인 사용자 DB 정보

즉:

- 프론트 request body: institution 없음
- 백엔드 service 호출 시: institution 내부 주입

### 1-3. 데이터 출처 통일 규칙

| 데이터 유형             | 최종 사용 파일                      |
| ----------------------- | ----------------------------------- |
| 기관 기본정보 + KPI     | institution_kpi_table.csv           |
| 유연근무 비율           | institution_flexible_work_table.csv |
| 분기 퇴사위험도         | institution_quarter_kpi_table.csv   |
| 직원 평균 비교용 데이터 | employee_feature_table.csv          |
| 직원 예측 서비스        | service/predict_employee_ml.py      |

보조 집계용:

- 전체기관 평균 보수: alio_master_table.csv
- 전체기관 평균 유연근무 비율: institution_flexible_work_table.csv

## 2. 페이지2 기관 대시보드 API

### 2-1. 기관 대시보드 조회

**Endpoint**  
`GET /api/institutions/{institution}/dashboard`
**설명**
기관 HR 대시보드 메인 정보 조회

#### Path Parameter

| 이름        | 타입   | 설명   |
| ----------- | ------ | ------ |
| institution | string | 기관명 |

예시:

```http
GET /api/institutions/한국전력공사/dashboard
```

### 2-2. 내부 처리 규칙

백엔드는 아래 작업을 수행한다.

- institution_kpi_table.csv에서 해당 기관 1건 조회
- institution_flexible_work_table.csv에서 해당 기관 1건 조회
- alio_master_table.csv 전체 평균 보수 계산
- institution_flexible_work_table.csv 전체 평균 유연근무 비율 계산
- 최종 응답 JSON 조합

### 2-3. Response

```json
{
  "success": true,
  "message": "ok",
  "data": {
    "institution": "한국전력공사",
    "institution_type": "공기업",
    "ministry": "산업부",
    "region": "전라남도",
    "institution_size": 10000,
    "avg_salary": 72000.0,
    "overall_avg_salary": 64520.4,
    "hiring_rate": 5.2,
    "org_health_score": 68.4,
    "org_health_level": "medium",
    "hiring_competitiveness_score": 71.2,
    "hiring_competitiveness_level": "high",
    "hiring_competitiveness_top_percent": 12.4,
    "risk_signal_summary": "고위험 직원 비율이 높습니다. 업무강도와 이탈위험을 함께 관리할 필요가 있습니다. 조직 건강도 보완이 필요합니다.",
    "flex_time_ratio": 0.86,
    "remote_ratio": 0.09,
    "compress_ratio": 0.05,
    "overall_flex_time_ratio": 0.61,
    "overall_remote_ratio": 0.23,
    "overall_compress_ratio": 0.16
  }
}
```

### 2-4. 필드 정의

| 필드명                             | 타입   | 설명                            | 출처                                     |
| ---------------------------------- | ------ | ------------------------------- | ---------------------------------------- |
| institution                        | string | 기관명                          | institution_kpi_table.csv                |
| institution_type                   | string | 기관 유형                       | institution_kpi_table.csv                |
| ministry                           | string | 주무부처                        | institution_kpi_table.csv                |
| region                             | string | 소재지                          | institution_kpi_table.csv                |
| institution_size                   | int    | 임직원수                        | institution_kpi_table.csv                |
| avg_salary                         | float  | 직원 평균 보수                  | institution_kpi_table.csv                |
| overall_avg_salary                 | float  | 전체기관 평균 보수              | alio_master_table.csv 집계               |
| hiring_rate                        | float  | 채용률                          | institution_kpi_table.csv                |
| org_health_score                   | float  | 조직 건강도 점수                | institution_kpi_table.csv                |
| org_health_level                   | string | 조직 건강도 수준                | institution_kpi_table.csv                |
| hiring_competitiveness_score       | float  | 채용 경쟁력 점수                | institution_kpi_table.csv                |
| hiring_competitiveness_level       | string | 채용 경쟁력 수준                | institution_kpi_table.csv                |
| hiring_competitiveness_top_percent | float  | 채용 경쟁력 상위 백분율         | institution_kpi_table.csv                |
| risk_signal_summary                | string | 위험 신호 요약 문장             | institution_kpi_table.csv                |
| flex_time_ratio                    | float  | 시간유연근무 비율               | institution_flexible_work_table.csv      |
| remote_ratio                       | float  | 원격근무 비율                   | institution_flexible_work_table.csv      |
| compress_ratio                     | float  | 압축근무 비율                   | institution_flexible_work_table.csv      |
| overall_flex_time_ratio            | float  | 전체기관 평균 시간유연근무 비율 | institution_flexible_work_table.csv 집계 |
| overall_remote_ratio               | float  | 전체기관 평균 원격근무 비율     | institution_flexible_work_table.csv 집계 |
| overall_compress_ratio             | float  | 전체기관 평균 압축근무 비율     | institution_flexible_work_table.csv 집계 |

### 2-5. 예외 처리

#### 기관 없음

```json
{
  "success": false,
  "message": "해당 기관 정보를 찾을 수 없습니다.",
  "data": null
}
```

#### 유연근무 정보 없음

기관 기본 KPI는 있는데 유연근무 테이블에 누락된 경우:

- 방법1: 에러 반환
- 방법2: 유연근무 값만 null
  MVP 기준 권장: 유연근무 값만 null 반환

예시:

```json
{
  "success": true,
  "message": "ok",
  "data": {
    "institution": "기관A",
    "institution_type": "준정부기관",
    "ministry": "기획재정부",
    "region": "서울특별시",
    "institution_size": 500,
    "avg_salary": 61000.0,
    "overall_avg_salary": 64520.4,
    "hiring_rate": 4.7,
    "org_health_score": 63.1,
    "org_health_level": "medium",
    "hiring_competitiveness_score": 55.3,
    "hiring_competitiveness_level": "medium",
    "hiring_competitiveness_top_percent": 38.9,
    "risk_signal_summary": "주의가 필요한 수준입니다.",
    "flex_time_ratio": null,
    "remote_ratio": null,
    "compress_ratio": null,
    "overall_flex_time_ratio": 0.61,
    "overall_remote_ratio": 0.23,
    "overall_compress_ratio": 0.16
  }
}
```

## 3. 페이지2 분기별 퇴사위험도 API

### 3-1. 기관 분기 위험도 조회

**Endpoint**  
`GET /api/institutions/{institution}/quarter-risk`
**설명**
기관의 분기별 평균 퇴사위험도 조회

### 3-2. 내부 처리 규칙

- institution_quarter_kpi_table.csv에서 해당 기관 전체 row 조회
- quarter 기준 정렬
- 프론트 그래프용 리스트 반환

### 3-3. Response

```json
{
  "success": true,
  "message": "ok",
  "data": {
    "institution": "한국전력공사",
    "quarter_risks": [
      {
        "quarter": "2024Q1",
        "quarter_avg_quit_probability": 0.28
      },
      {
        "quarter": "2024Q2",
        "quarter_avg_quit_probability": 0.3
      },
      {
        "quarter": "2024Q3",
        "quarter_avg_quit_probability": 0.33
      },
      {
        "quarter": "2024Q4",
        "quarter_avg_quit_probability": 0.31
      }
    ]
  }
}
```

### 3-4. 필드 정의

| 필드명                       | 타입   | 설명                 | 출처                              |
| ---------------------------- | ------ | -------------------- | --------------------------------- |
| institution                  | string | 기관명               | institution_quarter_kpi_table.csv |
| quarter                      | string | 분기                 | institution_quarter_kpi_table.csv |
| quarter_avg_quit_probability | float  | 분기 평균 퇴사위험도 | institution_quarter_kpi_table.csv |

### 3-5. 예외 처리

```json
{
  "success": false,
  "message": "해당 기관의 분기 위험도 정보를 찾을 수 없습니다.",
  "data": null
}
```

## 4. 페이지3 직원 이탈/번아웃 예측 API

### 4-1. 직원 예측

**Endpoint**  
`POST /api/employees/predict`
**설명**
직원 입력값을 바탕으로 퇴사위험도, 번아웃위험도, 예상 총근속, 예상 잔여근속, 위험요인, 추천 솔루션을 반환한다.

### 4-2. Request Body

```json
{
  "age": 34,
  "gender": "M",
  "tenure_years": 5,
  "performance_grade": "A",
  "workload_level": "high",
  "flexible_work": "Y"
}
```

### 4-3. Request 필드 정의

| 필드명            | 타입   | 설명                         | 필수 여부 |
| ----------------- | ------ | ---------------------------- | --------- |
| age               | int    | 나이                         | 필수      |
| gender            | string | 성별 (M, F)                  | 필수      |
| tenure_years      | float  | 현재 근속연수                | 필수      |
| performance_grade | string | 성과등급 (A, B, C)           | 필수      |
| workload_level    | string | 업무강도 (low, medium, high) | 필수      |
| flexible_work     | string | 유연근무 사용 여부 (Y, N)    | 필수      |

### 4-4. 내부 처리 규칙

- 로그인 사용자 인증정보에서 institution 추출
- request body와 합쳐서 내부 예측 입력 구성
- service/predict_employee_ml.py 호출
- 필요 시 employee_feature_table.csv 기반 비교값 포함
- 최종 응답 JSON 반환
  내부적으로는 아래 형태로 service에 전달해도 된다.

```json
{
  "institution": "한국전력공사",
  "age": 34,
  "gender": "M",
  "tenure_years": 5,
  "performance_grade": "A",
  "workload_level": "high",
  "flexible_work": "Y"
}
```

### 4-5. Response

```json
{
  "success": true,
  "message": "ok",
  "data": {
    "quit_risk_probability": 0.41,
    "quit_risk_level": "B",
    "burnout_risk_probability": 0.6,
    "burnout_risk_level": "B",
    "expected_total_tenure": 11.3,
    "expected_remaining_tenure": 6.3,
    "risk_factors": [
      "업무강도 높음",
      "번아웃 위험 중간 이상",
      "기관 평균 대비 퇴사위험 높음"
    ],
    "recommendation_summary": "업무부하 조정이 필요합니다. 면담 우선순위를 높여 이탈 위험 원인을 점검해야 합니다. 가능하다면 유연근무 활용 여부를 함께 검토하는 것이 좋습니다.",
    "quit_risk_diff": 0.09,
    "expected_total_tenure_diff": -1.2,
    "remaining_tenure_diff": -0.8,
    "institution_avg_quit_risk": 0.32
  }
}
```

### 4-6. Response 필드 정의

| 필드명                     | 타입         | 설명                         | 출처                                                     |
| -------------------------- | ------------ | ---------------------------- | -------------------------------------------------------- |
| quit_risk_probability      | float        | 퇴사위험 확률                | predict_employee_ml.py                                   |
| quit_risk_level            | string       | 퇴사위험 수준 (A,B,C)        | predict_employee_ml.py                                   |
| burnout_risk_probability   | float        | 번아웃위험 확률              | predict_employee_ml.py                                   |
| burnout_risk_level         | string       | 번아웃위험 수준 (A,B,C)      | predict_employee_ml.py                                   |
| expected_total_tenure      | float        | 예상 총 근속                 | predict_employee_ml.py                                   |
| expected_remaining_tenure  | float        | 예상 잔여 근속               | predict_employee_ml.py                                   |
| risk_factors               | list[string] | 위험 요인 설명               | predict_employee_ml.py                                   |
| recommendation_summary     | string       | 추천 솔루션 요약             | predict_employee_ml.py                                   |
| quit_risk_diff             | float        | 기관 평균 대비 퇴사위험 차이 | predict_employee_ml.py / employee_feature_table.csv 기반 |
| expected_total_tenure_diff | float        | 기관 평균 대비 총근속 차이   | predict_employee_ml.py / employee_feature_table.csv 기반 |
| remaining_tenure_diff      | float        | 기관 평균 대비 잔여근속 차이 | predict_employee_ml.py / employee_feature_table.csv 기반 |
| institution_avg_quit_risk  | float        | 기관 평균 퇴사위험           | predict_employee_ml.py / employee_feature_table.csv 기반 |

### 4-7. 위험 수준 기준

프론트엔드에는 A/B/C만 내려준다.

#### 퇴사위험/번아웃위험 공통 기준

| 범위                  | 수준 |
| --------------------- | ---- |
| 0.70 이상             | A    |
| 0.40 이상 ~ 0.70 미만 | B    |
| 0.40 미만             | C    |

해석 예시:

- A: 고위험
- B: 중간위험
- C: 저위험
  프론트는 게이지 차트나 배지로 표현

### 4-8. 예외 처리

#### 인증정보 없음

```json
{
  "success": false,
  "message": "로그인 기관 정보를 확인할 수 없습니다.",
  "data": null
}
```

#### 입력값 오류

```json
{
  "success": false,
  "message": "입력값 형식이 올바르지 않습니다.",
  "data": null
}
```

예:

- gender가 M/F 아님
- flexible_work가 Y/N 아님
- performance_grade가 A/B/C 아님

#### 기관 매핑 실패

```json
{
  "success": false,
  "message": "예측에 필요한 기관 정보를 찾을 수 없습니다.",
  "data": null
}
```

## 5. FastAPI 구현 권장 구조

### 5-1. 권장 파일 구조

```text
project/
 ┣ app/
 ┃ ┣ main.py
 ┃ ┣ routers/
 ┃ ┃ ┣ institution.py
 ┃ ┃ ┗ employee.py
 ┃ ┣ services/
 ┃ ┃ ┣ institution_service.py
 ┃ ┃ ┗ employee_service.py
 ┃ ┗ schemas/
 ┃   ┣ institution_schema.py
 ┃   ┗ employee_schema.py
 ┣ data/
 ┣ service/
```

### 5-2. 라우터 분리 권장

**institution.py**

- GET /api/institutions/{institution}/dashboard
- GET /api/institutions/{institution}/quarter-risk
  **employee.py**
- POST /api/employees/predict

## 6. 프론트엔드 표시 연결 규칙

### 페이지2

| 화면 블록               | 연결 필드                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| 기관 기본정보           | institution, institution_type, ministry, region, institution_size                              |
| 평균 보수               | avg_salary, overall_avg_salary                                                                 |
| 채용률                  | hiring_rate                                                                                    |
| 조직 건강도             | org_health_score, org_health_level                                                             |
| 채용 경쟁력             | hiring_competitiveness_score, hiring_competitiveness_level, hiring_competitiveness_top_percent |
| 유연근무 현황           | flex_time_ratio, remote_ratio, compress_ratio                                                  |
| 전체 평균 유연근무 비교 | overall_flex_time_ratio, overall_remote_ratio, overall_compress_ratio                          |
| 위험 신호 요약          | risk_signal_summary                                                                            |
| 분기 위험도 그래프      | quarter_risks                                                                                  |

### 페이지3

| 화면 블록      | 연결 필드                                                                                    |
| -------------- | -------------------------------------------------------------------------------------------- |
| 퇴사위험도     | quit_risk_probability, quit_risk_level                                                       |
| 번아웃위험도   | burnout_risk_probability, burnout_risk_level                                                 |
| 예상 총근속    | expected_total_tenure                                                                        |
| 예상 잔여근속  | expected_remaining_tenure                                                                    |
| 위험 요인      | risk_factors                                                                                 |
| 추천 솔루션    | recommendation_summary                                                                       |
| 기관 평균 비교 | quit_risk_diff, expected_total_tenure_diff, remaining_tenure_diff, institution_avg_quit_risk |

## 7. 최종 구현 우선순위

### 1차 필수 구현

- GET /api/institutions/{institution}/dashboard
- GET /api/institutions/{institution}/quarter-risk
- POST /api/employees/predict

### 2차 선택 구현

- 로그인/JWT 연동
- 기관명 자동 주입
- 응답 캐싱
- Swagger 예시 보강
