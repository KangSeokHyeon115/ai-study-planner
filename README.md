# 📚 AI 스터디 플래너

시험 일정을 D-Day로 관리하는 학습용 풀스택 프로젝트입니다.

## 기술 스택

| 구분 | 기술 |
|---|---|
| 프론트엔드 | React, Vite, TypeScript |
| 백엔드 | Spring Boot, Java 21, Gradle |
| 데이터베이스 | MariaDB 11.8 (Docker Compose) |

## 기능

- 시험 추가 · 수정 · 삭제
- 가장 가까운 시험을 큰 D-Day로 표시
- 시험 당일은 `D-Day 🔥`, 지난 시험은 `D+n`으로 표시
- 새로고침해도 일정 유지 (브라우저 localStorage)

## 실행 방법

```bash
# 1. DB
docker compose up -d

# 2. 백엔드 (Windows: .\gradlew.bat bootRun)
cd backend
./gradlew bootRun

# 3. 프론트엔드 (새 터미널)
cd frontend
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

비밀번호를 바꾸려면 `.env.example`을 참고해 `.env`를 만드세요. `.env`는 Git에 올리지 않습니다.
