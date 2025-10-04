import Redis from "ioredis";
const redis = new Redis();

import { io } from "../server";

const pickRandomQuestions = (questions, count) => {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

io.on("connection", (socket) => {
  const userId = socket.user;

  socket.on("requestQuestions", async ({ examId }) => {
    const examData = await redis.get(`exam:${examId}:questions`);
    if (!examData) return socket.emit("error", { message: "시험 데이터 없음" });

    const allExamData = JSON.parse(examData);
    const { questions: allQeustions, ...examSubject } = allExamData;

    let selectedQuestions = [];

    const existing = await redis.get(`exam:${examId}:user:${userId}`);
    if (existing) {
      const { questions } = JSON.parse(existing);
      selectedQuestions = questions;
    } else {
      // TODO: Pick up random questions
      selectedQuestions = pickRandomQuestions(allQeustions, 20);

      await redis.set(
        `exam:${examId}:user:${userId}`,
        JSON.stringify({ questions: selectedQuestions, ...examSubject }),
        "EX",
        3600 // TTL: 1시간 (시험 시간에 맞춰 조정 가능)
      );
    }

    socket.emit(
      "responseQuestions",
      randomData.map(({ answer, ...rest }) => rest)
    );
  });
});
