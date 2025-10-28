# 📁 config 폴더 안내

## 🧭 개요

`config` 폴더는 **프로젝트 전역에서 공통적으로 사용되는 설정 값**을 모아두는 곳입니다.
서버가 실행될 때 필요한 **환경 변수**, **DB 연결 정보**, **보안 키**, **로그 설정**, **Redis 설정** 등을 한곳에서 관리합니다.

이렇게 따로 분리해두면 👇

* 코드 안에 비밀번호나 API 키 같은 민감한 정보가 직접 노출되지 않아요.
* 환경(개발 / 운영)에 따라 설정을 쉽게 바꿀 수 있어요.
* 유지보수할 때 훨씬 편해집니다.

---

## 🧩 구조 예시

```
📦 server
 ┣ 📂 src
 ┃ ┗ 📂 config
 ┃ ┃ ┣ 📜 index.js        ← 실제 설정 값을 불러오고 export 하는 파일
 ┃ ┃ ┗ 📜 .env.example     ← 환경 변수 예시 파일
 ┃ ┗ 📂 controllers
 ┗ 📜 package.json
```

---

## ⚙️ 주요 파일 설명

### 1️⃣ `.env` 파일

* **환경 변수(Environment Variable)**를 저장하는 파일입니다.
* `.env` 파일은 Git에 올리지 말고, 각 환경(개발/운영 서버)에 따로 보관합니다.
* 예시:

```bash
# 서버 기본 설정
PORT=8080
NODE_ENV=development

# 데이터베이스 설정
DB_HOST=localhost
DB_USER=root
DB_PASS=1234
DB_PORT=3306
DB_NAME=cbt_system

# 보안 및 토큰
JWT_SECRET=my-secret-key

# 로깅 및 모니터링
LOG_LEVEL=info
LOKI_URL=http://localhost:3100

# Redis 캐시 서버
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_USER=default
REDIS_PASS=redis123
```

---

### 2️⃣ `index.js`

환경 변수를 불러와서 Node.js에서 사용할 수 있게 정리해주는 파일입니다.

```js
/**
 * Node modules
 */
import dotenv from "dotenv";
import { add } from "date-fns";

// .env 파일을 읽어서 process.env에 등록
dotenv.config();

// 환경 변수 정리
export const config = {
  PORT: process.env.PORT || 8080,
  NODE_ENV: process.env.NODE_ENV || "development",

  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_PORT: Number(process.env.DB_PORT) || 3306,
  DB_NAME: process.env.DB_NAME,

  JWT_SECRET: process.env.JWT_SECRET,
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  LOKI_URL: process.env.LOKI_URL,

  // 현재 시간으로부터 1시간 뒤를 CBT 종료 시간으로 설정
  CBT_END_TIME: add(new Date(), { hours: 1 }),

  // Redis 설정
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
  REDIS_USER: process.env.REDIS_USER,
  REDIS_PASS: process.env.REDIS_PASS,
};
```

---

## 💡 동작 원리

1. `dotenv`가 `.env` 파일을 읽음
2. 읽은 내용을 `process.env` 객체에 저장
3. `config` 객체로 정리해서 프로젝트 어디서든 `import` 가능

```js
// 사용 예시 (server.js)
import express from "express";
import { config } from "./config/index.js";

const app = express();

app.listen(config.PORT, () => {
  console.log(`🚀 서버 실행 중: http://localhost:${config.PORT}`);
});
```

---

## 🧠 요약

| 구분                | 설명                                       |
| ----------------- | ---------------------------------------- |
| `.env`            | 민감한 정보를 담은 환경 변수 파일 (Git에 올리지 않음)        |
| `dotenv`          | `.env` 파일을 읽어서 Node.js에서 사용할 수 있게 해주는 모듈 |
| `config/index.js` | 환경 변수들을 모아서 내보내는 중앙 설정 파일                |
| `config` 폴더의 역할   | 프로젝트 전체 설정을 한 곳에서 관리 (보안 + 유지보수 효율 ↑)    |

---

## 🚨 주의할 점

* `.env` 파일은 **절대 GitHub에 올리지 마세요.**