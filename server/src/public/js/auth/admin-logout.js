
const logoutBtn = document.getElementById("logout-btn");

logoutBtn.addEventListener("click", async () => {
  try {
    if (!confirm('로그아웃 하시겠습니까?')) return;

    const response = await fetch("/admin/logout", {
      method: "DELETE",
    });
    
    if (response.ok) {
      window.location.href = "/pages/admin/login";
    } else {
      console.error("로그아웃 실패");
    }
  } catch (error) {
    console.error("로그아웃 중 오류 발생:", error);
  }
});