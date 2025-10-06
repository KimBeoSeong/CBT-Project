import Redis from "ioredis";
import { config } from "../config/index.js";

const redisConfig = {
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  username: config.REDIS_USER,
  password: config.REDIS_PASS,
};

export const redis = new Redis(redisConfig);

const pickRandomQuestions = (questions, count = 20) => {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const redisFetcher = {
  async getQuestions(examId) {
    try {
      const raw = await redis.get(`exam:${examId}`);
      if (!raw) throw new Error("시험 데이터가 없습니다.");

      return JSON.parse(raw);
    } catch (err) {
      logger.warn(`[RedisFetcher] getQuestions: ${err.message}`);
      throw err;
    }
  },

  async setExamData(examId, examData, ttl = 3600) {
    await redis.set(`exam:${examId}`, JSON.stringify(examData), "EX", ttl);
  },

  async getUserExam(examId, userId) {
    try {
      const cacheKey = `exam:${examId}:user:${userId}`;
      const existingExam = await redis.get(cacheKey);

      if (existingExam) {
        const examData = JSON.parse(existingExam);
        const { questions, ...subject } = examData;
        const safeQuestions = questions.map(({ answer, ...rest }) => rest);
        return { ...subject, questions: safeQuestions };
      }

      // 신규 세션 생성
      const examData = await this.getQuestions(examId);
      const { questions, ...subject } = examData;

      const pickedQuestions = pickRandomQuestions(questions);
      const userExamData = { ...subject, questions: pickedQuestions };

      await redis.set(cacheKey, JSON.stringify(userExamData), "EX", 3600);

      const safeQuestions = pickedQuestions.map(({ answer, ...rest }) => rest);
      return { ...subject, questions: safeQuestions };
    } catch (err) {
      logger.error(`[RedisFetcher] getUserExam: ${err.message}`);
      throw new Error("서버 내부 오류로 시험 데이터를 불러올 수 없습니다.");
    }
  },
};
