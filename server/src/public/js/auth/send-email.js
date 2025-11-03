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

  alert(response.message);
  if (!response.success) return;

  const codeForm = /* html */`
    <form id='code-form'>
      <label for='code'>인증코드</label>
      <input type='text' name='code' />
      <input type='hidden' name='email' value='${emailForm.email}' />
      <button type='submit'>확인</button>
    </form>
  `;

  const button = `<button type='button'></button>`;

  document.querySelector('#code-field').innerHTML = codeForm;
});
