document.querySelector('#code-field')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const codeField = Object.fromEntries(new FormData(e.target));

  console.log(codeField);

  const response = await fetch('/test/verify-code', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(codeField),
  }).then((res) => res.json());

  console.log(response);
});