/**
 * Node modules
 */
import bcrypt from "bcrypt";

/**
 * Custom modules
 */
import { generateToken } from "../../lib/jwt.js";
import { dbPool } from "../../lib/mysql.js";
/**
 * Login student service
 * @param {{ studentCode: string, birthday: string }}
 */
export const loginStudent = async ({ studentCode, birthday }) => {
  if (!studentCode || !birthday) {
    throw new Error("수험번호 및 생년월일을 입력해주세요.");
  }

  const query = "SELECT * FROM users WHERE student_code = ?";
  const [rows] = await dbPool.query(query, [studentCode]);

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("수험번호 및 생년월일이 맞는 지 다시 확인해주세요.");
  }

  const { student_id, birthday: hashedBirthday, role } = rows[0];

  // Verify if hashed private info is correct with entered input
  const isMatch = await bcrypt.compare(birthday, hashedBirthday);
  if (!isMatch) {
    throw new Error("수험번호 및 생년월일이 맞는 지 다시 확인해주세요.");
  }

  // Verify role
  if (role !== "student") {
    throw new Error("권한 오류입니다. 나중에 다시 시도해주세요.");
  }

  const token = generateToken({ id: student_id, role });

  return { message: "로그인 성공", token };
};
