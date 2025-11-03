document.body.addEventListener("submit", async (e) => {
  if (e.target.matches("#code-form")) {
    e.preventDefault();

    const codeForm = Object.fromEntries(new FormData(e.target));

    const response = await fetch("/auth/email/code", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(codeForm),
    }).then((res) => res.json());

    alert(response.message);

    if (response.success) location.href = '/pages/register';
  }
});
