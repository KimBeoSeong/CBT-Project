document.querySelector("#email-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailForm = Object.fromEntries(new FormData(e.target));

  const response = await fetch('/auth/email', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(emailForm),
  }).then((res) => res.json());

  console.log(response);
});
