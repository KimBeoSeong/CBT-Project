import { pool } from '../../libs/mysql.js';


export const updatePersonal = async (req, res) => {
  const { username, password_hash, old_password_hash } = req.body;

  if (!username || !old_password_hash || !password_hash) {
    return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
  }

  try {
    const [result] = await pool.query(
      'UPDATE examinee_user SET username = ?, password_hash = ? WHERE password_hash = ?',
      [username, password_hash, old_password_hash]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: '동일한 비밀번호 없음.' });
    }

    res.json({ message: '사용자 정보가 성공적으로 수정되었습니다.' });
  } catch (err) {
    console.error('업데이트 오류:', err);
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
};