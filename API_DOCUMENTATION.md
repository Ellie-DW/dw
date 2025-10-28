# 딤딤빵빵 API 문서 - 재고확인 및 판매량 기능

## 개요
이 문서는 딤딤빵빵 프로젝트의 재고확인 및 판매량(그래프) 기능에 대한 API 명세서입니다.

## 기술 스택
- Java 17
- Spring Boot 3.5.7
- Spring Data JPA
- MySQL
- Lombok

## 데이터베이스 설정

### application.properties 수정
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ddbb
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 데이터베이스 생성
```sql
CREATE DATABASE ddbb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## 📦 재고 관리 API

### 1. 모든 재고 조회
```
GET /api/inventory
```

**응답 예시:**
```json
[
  {
    "id": 1,
    "breadId": 1,
    "breadName": "크루아상",
    "quantity": 50,
    "minStockLevel": 10,
    "isLowStock": false,
    "lastRestockedAt": "2025-10-27T10:00:00",
    "updatedAt": "2025-10-27T10:00:00"
  }
]
```

### 2. 특정 빵의 재고 조회
```
GET /api/inventory/bread/{breadId}
```

**응답 예시:**
```json
{
  "id": 1,
  "breadId": 1,
  "breadName": "크루아상",
  "quantity": 50,
  "minStockLevel": 10,
  "isLowStock": false,
  "lastRestockedAt": "2025-10-27T10:00:00",
  "updatedAt": "2025-10-27T10:00:00"
}
```

### 3. 재고 부족 품목 조회
```
GET /api/inventory/low-stock
```

**설명:** 재고가 최소 재고 수준 이하인 품목만 조회합니다.

### 4. 재고 업데이트
```
PUT /api/inventory/bread/{breadId}
```

**요청 본문:**
```json
{
  "quantity": 100,
  "minStockLevel": 20
}
```

### 5. 재고 증가 (입고)
```
POST /api/inventory/bread/{breadId}/increase?quantity=50
```

**파라미터:**
- `quantity`: 증가시킬 재고 수량

### 6. 재고 감소
```
POST /api/inventory/bread/{breadId}/decrease?quantity=10
```

**파라미터:**
- `quantity`: 감소시킬 재고 수량

---

## 📊 판매량 API (그래프용)

### 1. 판매 기록 생성
```
POST /api/sales
```

**요청 본문:**
```json
{
  "breadId": 1,
  "quantity": 5
}
```

**설명:** 판매 시 자동으로 재고가 감소됩니다.

**응답 예시:**
```json
{
  "id": 1,
  "breadId": 1,
  "breadName": "크루아상",
  "quantity": 5,
  "totalPrice": 15000,
  "saleDate": "2025-10-27T14:30:00"
}
```

### 2. 기간별 판매 내역 조회
```
GET /api/sales?startDate=2025-10-01T00:00:00&endDate=2025-10-31T23:59:59
```

**파라미터:**
- `startDate`: 시작 날짜 (ISO-8601 형식)
- `endDate`: 종료 날짜 (ISO-8601 형식)

### 3. 특정 빵의 기간별 판매 내역 조회
```
GET /api/sales/bread/{breadId}?startDate=2025-10-01T00:00:00&endDate=2025-10-31T23:59:59
```

### 4. 기간별 판매 요약 (빵별 집계) ⭐ 그래프용
```
GET /api/sales/summary?startDate=2025-10-01T00:00:00&endDate=2025-10-31T23:59:59
```

**응답 예시:**
```json
[
  {
    "breadId": 1,
    "breadName": "크루아상",
    "totalQuantity": 150,
    "totalRevenue": 450000
  },
  {
    "breadId": 2,
    "breadName": "바게트",
    "totalQuantity": 120,
    "totalRevenue": 240000
  }
]
```

**사용 예시:** 빵 종류별 판매량 막대 그래프, 원형 그래프

### 5. 일별 판매 통계 ⭐ 그래프용
```
GET /api/sales/daily?startDate=2025-10-01T00:00:00&endDate=2025-10-31T23:59:59
```

**응답 예시:**
```json
[
  {
    "date": "2025-10-01",
    "totalQuantity": 45,
    "totalRevenue": 135000
  },
  {
    "date": "2025-10-02",
    "totalQuantity": 52,
    "totalRevenue": 156000
  }
]
```

**사용 예시:** 일별 판매 추이 꺾은선 그래프

### 6. 오늘 판매 통계
```
GET /api/sales/statistics/today
```

**응답 예시:**
```json
{
  "date": "2025-10-27",
  "totalQuantity": 38,
  "totalRevenue": 114000
}
```

### 7. 최근 7일 판매 통계 ⭐ 그래프용
```
GET /api/sales/statistics/weekly
```

**설명:** 최근 7일간의 일별 판매 통계를 반환합니다.

### 8. 최근 30일 판매 통계 ⭐ 그래프용
```
GET /api/sales/statistics/monthly
```

**설명:** 최근 30일간의 일별 판매 통계를 반환합니다.

---

## 그래프 구현 추천

### React에서 Chart.js 사용 예시

#### 1. 빵별 판매량 막대 그래프
```javascript
// /api/sales/summary 사용
import { Bar } from 'react-chartjs-2';

const data = {
  labels: summary.map(item => item.breadName),
  datasets: [{
    label: '판매량',
    data: summary.map(item => item.totalQuantity),
    backgroundColor: 'rgba(75, 192, 192, 0.6)'
  }]
};
```

#### 2. 일별 판매 추이 꺾은선 그래프
```javascript
// /api/sales/statistics/monthly 사용
import { Line } from 'react-chartjs-2';

const data = {
  labels: monthlyStats.map(item => item.date),
  datasets: [{
    label: '일별 판매량',
    data: monthlyStats.map(item => item.totalQuantity),
    borderColor: 'rgb(75, 192, 192)',
    tension: 0.1
  }]
};
```

#### 3. 빵별 매출 원형 그래프
```javascript
// /api/sales/summary 사용
import { Pie } from 'react-chartjs-2';

const data = {
  labels: summary.map(item => item.breadName),
  datasets: [{
    data: summary.map(item => item.totalRevenue),
    backgroundColor: [
      'rgba(255, 99, 132, 0.6)',
      'rgba(54, 162, 235, 0.6)',
      'rgba(255, 206, 86, 0.6)',
    ]
  }]
};
```

---

## 에러 응답 형식

```json
{
  "timestamp": "2025-10-27T14:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "재고가 부족합니다. 현재 재고: 5"
}
```

---

## 실행 방법

1. MySQL 데이터베이스 생성
```bash
mysql -u root -p
CREATE DATABASE ddbb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. application.properties에서 DB 정보 수정

3. 프로젝트 실행
```bash
./gradlew bootRun
```

4. API 테스트
```bash
# 서버 확인
curl http://localhost:8080/api/inventory

# 재고 조회
curl http://localhost:8080/api/inventory/low-stock

# 판매 통계
curl http://localhost:8080/api/sales/statistics/weekly
```

---

## 추가 기능 구현 가능 사항

1. **재고 알림 기능**
   - 재고 부족 시 자동 알림
   - `/api/inventory/low-stock` 활용

2. **대시보드 통계**
   - 실시간 판매 현황
   - 인기 상품 TOP 5
   - 일/주/월 매출 비교

3. **예측 기능**
   - 재고 소진 예상 시간
   - 향후 판매량 예측

4. **엑셀 다운로드**
   - 판매 데이터 엑셀 출력
   - 재고 현황 리포트

---

## 문의
담당: 고동욱  
기능: 재고확인 및 판매량(그래프)

