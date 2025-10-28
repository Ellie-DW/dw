# 프론트엔드 마이그레이션 노트

## 개요

바닐라 JavaScript로 구현된 프론트엔드를 React + TypeScript로 완전히 재구성했습니다.

## 변경 사항

### 기술 스택 변경

**이전:**
- 바닐라 JavaScript
- HTML + CSS
- Bootstrap 5 (CDN)

**현재:**
- React 19
- TypeScript
- React Router
- Axios
- Bootstrap 5 (npm)

### 디렉토리 구조

기존 정적 파일들은 `src/main/resources/static/`에 보관되어 있습니다.

새로운 React 애플리케이션은 `frontend/` 디렉토리에 있습니다.

## 기능 매핑

### 1. 대시보드
- **이전:** `static/index.html` - `showSection('dashboard')`
- **현재:** `frontend/src/pages/Dashboard.tsx`

### 2. 재고 관리
- **이전:** `static/index.html` - `showSection('inventory')`
- **현재:** `frontend/src/pages/Inventory.tsx`

### 3. 매출 관리
- **이전:** `static/index.html` - `showSection('sales')`
- **현재:** `frontend/src/pages/Sales.tsx`

### 4. 통계
- **이전:** `static/index.html` - `showSection('statistics')`
- **현재:** `frontend/src/pages/Statistics.tsx`

## API 호출 변경

### 이전 (Vanilla JS)
```javascript
const response = await fetch(`${API_BASE_URL}/inventory`);
const data = await response.json();
```

### 현재 (React + Axios)
```typescript
import { inventoryApi } from '../services/api';

const response = await inventoryApi.getAll();
const data = response.data;
```

## 실행 방법

### 개발 환경

**백엔드:**
```bash
./gradlew bootRun
# 또는
gradlew.bat bootRun
```

**프론트엔드:**
```bash
cd frontend
npm install
npm start
```

### 프로덕션 빌드

**프론트엔드 빌드:**
```bash
cd frontend
npm run build
```

빌드된 정적 파일은 `frontend/build/`에 생성되며, 이를 Spring Boot의 `src/main/resources/static/`으로 복사하여 통합 배포할 수 있습니다.

## 장점

### 1. 타입 안정성
TypeScript를 사용하여 컴파일 시점에 오류를 발견할 수 있습니다.

### 2. 컴포넌트 재사용
React 컴포넌트를 통해 코드 재사용성이 크게 향상되었습니다.

### 3. 상태 관리
React의 useState, useEffect 훅을 사용하여 상태 관리가 명확해졌습니다.

### 4. 라우팅
React Router를 통해 SPA(Single Page Application)로 구현되어 페이지 전환이 빠릅니다.

### 5. 개발 경험
- Hot Module Replacement (HMR)
- 자동 리로드
- TypeScript 인텔리센스
- 더 나은 디버깅

### 6. 확장성
새로운 기능을 추가하거나 기존 기능을 수정하기가 훨씬 쉬워졌습니다.

## 향후 개선 사항

### 1. 상태 관리 라이브러리
- Redux 또는 Zustand 도입 고려
- 전역 상태 관리 개선

### 2. 차트 라이브러리
- Chart.js 또는 Recharts 도입
- 시각화 개선

### 3. 테스트
- Jest + React Testing Library
- 단위 테스트 및 통합 테스트 추가

### 4. 성능 최적화
- React.memo 활용
- 코드 스플리팅
- 레이지 로딩

### 5. UI/UX 개선
- 로딩 스켈레톤
- 토스트 알림
- 더 나은 에러 처리

### 6. 접근성
- ARIA 속성 추가
- 키보드 네비게이션 개선

### 7. PWA (Progressive Web App)
- 오프라인 지원
- 푸시 알림
- 앱처럼 설치 가능

## 문제 해결

### CORS 오류
`src/main/java/com/ddbb/config/SecurityConfig.java`에서 CORS 설정을 확인하세요.

### 프록시 오류
`frontend/package.json`의 `proxy` 설정을 확인하세요.

### 포트 충돌
- 백엔드: 기본 포트 8080
- 프론트엔드: 기본 포트 3000

포트가 사용 중이면 다른 포트로 변경하세요.

## 참고 자료

- [React 공식 문서](https://react.dev/)
- [TypeScript 공식 문서](https://www.typescriptlang.org/)
- [React Router 문서](https://reactrouter.com/)
- [Axios 문서](https://axios-http.com/)
- [Bootstrap 문서](https://getbootstrap.com/)

