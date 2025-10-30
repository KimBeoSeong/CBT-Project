/**
 * 이메일 존재여부 검증하고 응답으로 돌려주는 컨트롤러
 * 이메일 미 존재 시, 리다이렉트 필수
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const verifyEmail = (req, res) => {
  const email = req.email;

  if (!email) return res.status(401).json({ success: false });

  res.status(200).json({ success: true, email });
};