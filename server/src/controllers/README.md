## Controller - 컨트롤러

 * 각 요청에 대해 분기 처리를 담당하는 함수들을 정의하는 곳입니다.
 * 예: 로그인, 회원가입, 게시글 작성 등 요청 단위의 로직

---

예제:
```js
// DB 정보가 들어있다고 가정
const loginData = [
  { id: 1, name: 'kim', password: '1111' },
  { id: 2, name: 'ollie', password: '2222' },
]

/** 로그인 요청에 대한 처리를 담당하는 컨트롤러 */
export const authController = (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(401).json({ 
        message: '사용자명이나 비밀번호가 없습니다.' 
      });
    }

    const found = loginData.find(({ name }) => name === username);

    if (!found) return res.status(401).json({
      message: '아이디나 패스워드를 확인해주세요.'
    });

    if (found.password !== password) {
      return res.status(401).json({ 
        message: '아이디나 패스워드를 확인해주세요.' 
      });
    }

    // 유저 세션에 로그인한 정보를 저장해서 로그인 처리
    req.user = {
      username,
      loginAt: new Date().toISOString(),
    };

    res.status(200).json({ success: true, message: '로그인 성공' });
  } catch (err) {
    console.error(err.message || err);
    res.status(500).json({ message: '서버 에러입니다. 잠시 후 다시 시도해주세요.' });
  }
}
```