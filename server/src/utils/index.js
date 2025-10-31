import fs from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";

// __dirname 수동 설정 (ESM 환경용)
const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

export const transUse = (middleware) => (socket, next) =>
  middleware(socket.request, socket.request.res || {}, next);

/** 
 * 타이머 포맷 조정 함수
 * @param {number} time 
 */
export const formatTime = (time) => String(time).padStart(2, "0");

//  JSON 파일 읽기 함수
export async function readJsonFile(fileName) {
  try {
    console.log("파일이름", fileName);
    const filePath = path.join(
      __dirname,
      "../mocks/questions",
      `${fileName}.json`
    );
    console.log("filepath", filePath);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.log(" JSON 읽기 실패:", err.message);
    throw err;
  }
}

export async function createJson(QQ) {
  try {
    const dir = path.join(__dirname, "../mocks/questions");
    await fs.mkdir(dir, { recursive: true });
    const filePath = path.join(dir, `${QQ.qname}.json`);
    await fs.writeFile(filePath, JSON.stringify(QQ, null, 2), "utf-8");
    console.log(" JSON 파일 생성 성공:", path.basename(filePath));
  } catch (err) {
    console.log(" JSON 파일 생성 실패:", err.message);
  }
}
