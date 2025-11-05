import bcrypt from "bcrypt";
import { pool } from "../../libs/mysql.js";

export const updatePersonal = async (req, res) => {
  const sessionId = req.session?.user?.id;
  if (!sessionId) {
    return res.status(400).json({ message: "세션 정보 없음" });
  }

  const { id, old_password, password } = req.body;
  if (!id || !old_password || !password) {
    return res.status(400).json({ message: "모든 필드를 입력해주세요." });
  }

  console.log(id, sessionId);

  // 세션 사용자와 요청된 ID 일치 여부 확인
  if (id !== sessionId) {
    return res.status(403).json({ message: "권한이 없습니다." });
  }

  try {
    const [rows] = await pool.query(
      /* sql */ `SELECT id, password_hash FROM examinee_user WHERE id = ?`,
      [sessionId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "사용자를 찾을 수 없습니다." });
    }

    const { password_hash } = rows[0];

    // 기존 비밀번호 검증
    const isMatch = await bcrypt.compare(old_password, password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "기존 비밀번호가 일치하지 않습니다." });
    }

    // 기존 비밀번호와 동일한지 검사
    if (password === old_password) {
      return res.status(400).json({ message: "새 비밀번호는 기존 비밀번호와 달라야 합니다." });
    }

    // 새 비밀번호 해시화 및 업데이트
    const newHash = await bcrypt.hash(password, 12);
    await pool.query(
      /* sql */ `UPDATE examinee_user SET password_hash = ? WHERE id = ?`,
      [newHash, sessionId]
    );

    res.json({ message: "비밀번호가 성공적으로 변경되었습니다." });
  } catch (err) {
    console.error("업데이트 오류:", err);
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
};
