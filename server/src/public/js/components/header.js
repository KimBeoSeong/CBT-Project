const header = document.querySelector("#top-bar");

(async () => {
  const response = await fetch("/auth/session", {
    method: "GET",
    credentials: "include",
  }).then((res) => res.json());

  console.log(response);

  const { isLoggedIn, user } = response;

  if (isLoggedIn) {
    header.innerHTML = /* html */ `
      <div class='logo-bind'>
        <span 
          class='logo' 
          onclick="location.href='/pages'"
        >
          CBT TEST
        </span>
        <span>|</span>
        <span>안녕하세요 ${user.username}님</span>
      </div>
      <div>
        <ul class="auth-nav">
          <li><a href="/pages/exam-list">시험 목록</a></li>
          <li><a href="/pages/logout">로그아웃</a></li>
          <li><a href="/pages/my-page">마이페이지</a></li>
        </ul>
      </div>
    `;
  } else {
    header.innerHTML = /* html */ `
      <div class='logo-bind'>
         <span 
          class='logo' 
          onclick="location.href='/pages'"
        >
          CBT TEST
        </span>
      </div>
      <div>
        <ul class="auth-nav">
          <li><a href="/pages/exam-list">시험목록</a></li>
          <li><a href="/pages/admin/login">관리자 로그인</a></li>
          <li><a href="/pages/login">개인 로그인</a></li>
          <li><a href="/pages/agreement">회원가입</a></li>
        </ul>
      </div>
    `;
  }
})();
