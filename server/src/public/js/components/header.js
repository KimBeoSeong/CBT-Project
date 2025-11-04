const header = document.querySelector("#top-bar");

(async () => {
  const response = await fetch("/auth/session", {
    method: "GET",
    credentials: 'include',
  }).then((res) => res.json());

  console.log(response);

  const { isLoggedIn, user } = response;

  if (isLoggedIn) {
    header.innerHTML = /* html */ `
      <div>안녕하세요 ${user.id}님</div>
      <div>
        <ul class="auth-nav">
          <li><a href="/pages/examList">시험 목록</a></li>
          <li><a href="/pages/admin/login">관리자 로그인</a></li>
          <li><a href="/pages/logout">로그아웃</a></li>
          <li><a href="/pages/my-page">마이페이지</a></li>
        </ul>
      </div>
    `;
  } else {
    header.innerHTML = /* html */ `
      <div>로고</div>
      <div>
        <ul class="auth-nav">
<<<<<<< HEAD
<<<<<<< HEAD
          <li><a href="/pages/examList">시험목록</a></li>
=======
          <li><a href="/pages/examList">시험 목록</a></li>
>>>>>>> origin/feature/examApply
=======
          <li><a href="/pages/examList">시험목록</a></li>
>>>>>>> origin/feature/question-register
          <li><a href="/pages/admin/login">관리자 로그인</a></li>
          <li><a href="/pages/login">개인 로그인</a></li>
          <li><a href="/pages/auth">회원가입</a></li>
        </ul>
      </div>
    `;
  }
})();
