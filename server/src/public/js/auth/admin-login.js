document.querySelector("#admin-login").addEventListener("submit", async (e) => {
  e.preventDefault();

  const loginForm = Object.fromEntries(new FormData(e.target));

  const response = await fetch("/auth/admin-login", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(loginForm),
  }).then((res) => res.json());

  alert(response.message);
});
