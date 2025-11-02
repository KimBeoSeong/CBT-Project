const checkIdBtn = document.querySelector('#check-id');

checkIdBtn.addEventListener('click', async () => {
  /** @type {HTMLInputElement} */
  const id = document.querySelector('#id');

  const response = await fetch('/auth/check-id', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: id.value }),
  }).then((res) => res.json());

  document.querySelector('#check-id-result').textContent = response.message;
});