# EV-Care 🚗⚡

전기차 배터리 모니터링 및 관리 시스템

## 📋 프로젝트 개요

EV-Care는 전기차의 배터리 상태를 실시간으로 모니터링하고 관리하는 시스템입니다. 배터리 온도, 셀 전압, 충전 상태 등을 추적하여 안전하고 효율적인 전기차 운영을 지원합니다.

## 🛠️ 기술 스택

- **Backend**: Node.js, Express.js
- **Database**: MySQL (AWS RDS)
- **Deployment**: AWS EC2
- **Process Manager**: PM2
- **Additional**: Twilio (SMS 알림), Axios (HTTP 클라이언트)

## 📊 데이터베이스 스키마

### 주요 테이블

- **user**: 사용자 정보
- **car**: 차량 등록 정보
- **battery_status**: 배터리 상태 정보
- **battery_temp_01~06**: 배터리 모듈별 온도 데이터
- **cell_voltage_0~9**: 셀 전압 데이터 (98개 셀)
- **chargers**: 충전소 정보

## 📡 API 명세서

### Base URL

- **로컬**: `http://localhost:4000`

---

## 👤 사용자 관리 API

### 회원가입

```http
POST /register
Content-Type: application/json

{
  "nickname": "사용자명",
  "email": "user@example.com",
  "password": "password123"
}
```

**응답:**

```json
{
  "success": true
}
```

### 로그인

```http
POST /login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**응답:**

```json
{
  "success": true
}
```

---

## 🚗 차량 관리 API

### 차량 등록

```http
POST /cars
Content-Type: application/json

{
  "email": "user@example.com",
  "device_number": "12341234",
  "car_type": "cona"
}
```

**응답:**

```json
{
  "success": true
}
```

---

## 🌡️ 배터리 온도 API

### 배터리 온도 저장

```http
POST /cars/batteryTemp
Content-Type: application/json

{
  "device_number": "12341234",
  "module_number": "1",
  "module_temp": "25.5"
}
```

**응답:**

```json
{
  "success": true
}
```

**특별 기능**: 온도가 50도 이상일 때 자동 SMS 알림 발송

### 배터리 온도 조회 (최신 데이터)

```http
POST /cars/batteryTemp/app
Content-Type: application/json

{
  "device_number": "12341234",
  "module_number": "1"
}
```

**응답:**

```json
{
  "device_number": "12341234",
  "module_number": 1,
  "module_temp": "25.50",
  "created_at": "2025-08-12T07:33:55.000Z"
}
```

### 배터리 온도 목록 조회 (페이징)

```http
POST /cars/batteryTemp/list/app
Content-Type: application/json

{
  "device_number": "12341234",
  "module_number": "1",
  "page": 1
}
```

**응답:**

```json
[
  {
    "device_number": "12341234",
    "module_number": 1,
    "module_temp": "25.50",
    "created_at": "2025-08-12T07:33:55.000Z"
  }
]
```

---

## ⚡ 셀 전압 API

### 셀 전압 저장

```http
POST /cars/cellVoltage
Content-Type: application/json

{
  "device_number": "12341234",
  "ten_num": "6",
  "cell_60": "3.8",
  "cell_61": "3.1",
  "cell_62": "3.1",
  "cell_63": "3.2",
  "cell_64": "3.2",
  "cell_65": "3.2",
  "cell_66": "3.4",
  "cell_67": "3.5",
  "cell_68": "3.6",
  "cell_69": "3.7"
}
```

**응답:**

```json
{
  "success": true
}
```

**셀 전압 구조:**

- `ten_num`: 0-9 (각각 10개씩 셀 그룹)
- `cell_00` ~ `cell_97`: 총 98개 셀
- 마지막 그룹(9)은 8개 셀만 포함

### 셀 전압 조회 (최신 데이터)

```http
POST /cars/cellVoltage/app
Content-Type: application/json

{
  "device_number": "12341234",
  "ten_num": "6"
}
```

**응답:**

```json
{
  "device_number": "12341234",
  "cell_60": "3.800",
  "cell_61": "3.100",
  "cell_62": "3.100",
  "cell_63": "3.200",
  "cell_64": "3.200",
  "cell_65": "3.200",
  "cell_66": "3.400",
  "cell_67": "3.500",
  "cell_68": "3.600",
  "cell_69": "3.700",
  "created_at": "2025-08-12T07:33:55.000Z"
}
```

### 개별 셀 전압 목록 조회 (페이징)

```http
POST /cars/cellVoltage/list/app
Content-Type: application/json

{
  "device_number": "12341234",
  "cell_number": "60",
  "page": 1
}
```

**응답:**

```json
[
  {
    "cell_value": "3.800",
    "created_at": "2025-08-12T07:33:55.000Z"
  }
]
```

---

## 🔋 배터리 상태 API

### 배터리 상태 저장

```http
POST /cars/batteryStatus
Content-Type: application/json

{
  "device_number": "888777",
  "charging_percent": "52",
  "battery_power": "64",
  "charging": "1",
  "latitude": "37.5665",
  "longitude": "126.9780"
}
```

**응답:**

```json
{
  "success": true
}
```

### 배터리 상태 조회 (충전 시간 계산)

```http
POST /cars/batteryStatus/app
Content-Type: application/json

{
  "device_number": "888777"
}
```

**응답:**

```json
{
  "Hour": 0,
  "Minit": 28
}
```

**충전 시간 계산 로직:**

- 배터리 총 용량: 64kWh
- SOC = charging_percent / 100
- 남은 용량 = 64 × (1 - SOC)
- 충전 시간 = 남은 용량 / 충전 속도

---

## 🗺️ 충전소 API

### 충전소 데이터 저장 (서울 지역)

```http
GET /save-chargers
```

**응답:**

```json
{
  "message": "서울 충전소 데이터 저장 완료"
}
```

### 가까운 충전소 찾기

```http
POST /find-charger
Content-Type: application/json

{
  "latitude": 37.5665,
  "longitude": 126.9780
}
```

**응답:**

```json
{
  "name": "충전소명",
  "address": "서울특별시 중구 ...",
  "latitude": 37.5665,
  "longitude": 126.978
}
```

---

## 🚨 알림 기능

### SMS 알림 (Twilio)

- **조건**: 배터리 온도 50도 이상
- **메시지**: "차량 화재 발생! 출동 부탁드립니다."
- **발신번호**: +16506814150
- **수신번호**: ***REMOVED***

---

## 📄 응답 형식

### 성공 응답

```json
{
  "success": true
}
```

### 오류 응답

```json
{
  "success": false,
  "message": "오류 메시지"
}
```

---

## 🔧 환경 설정

### 데이터베이스 연결

```javascript
// config/db.js
const db = mysql.createConnection({
  host: "***REMOVED***",
  user: "yoo",
  password: "***REMOVED***",
  database: "MoonChul",
});
```

### 서버 포트

- **개발**: 4000
- **프로덕션**: 4000

---

## 📝 테스트

### HTTP 파일 사용

프로젝트에 포함된 HTTP 테스트 파일들:

- `test_login_temp.http`: 사용자 관련 API 테스트
- `test_temp.http`: 배터리 온도 API 테스트
- `test_voltage.http`: 셀 전압 API 테스트
- `test_status.http`: 배터리 상태 API 테스트
- `test_chargers.http`: 충전소 API 테스트

### 사용 예시

```bash
# 회원가입 테스트
curl -X POST http://13.125.75.159:4000/register \
  -H "Content-Type: application/json" \
  -d '{"nickname":"test","email":"test@test.com","password":"1234"}'
```

---

## 🛡️ 보안 설정

### AWS 보안 그룹

- **EC2 인바운드**: 4000 (HTTP), 22 (SSH)
- **RDS 인바운드**: 3306 (MySQL) - EC2 보안 그룹에서만 접근

### 데이터베이스 보안

- VPC 내부 통신
- 암호화된 연결 권장

---

## 📊 모니터링

### PM2 명령어

```bash
# 상태 확인
pm2 status

# 로그 확인
pm2 logs ev-care

# 재시작
pm2 restart ev-care

# 모니터링
pm2 monit
```

---

## 📞 문의

프로젝트 관련 문의사항이 있으시면 Issue를 생성해주세요.

---

## 📄 라이센스

이 프로젝트는 MIT 라이센스 하에 배포됩니다.
