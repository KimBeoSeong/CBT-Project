document.querySelector('#login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const loginForm = Object.fromEntries(new FormData(e.target));

  const response = await fetch('/auth/user-login', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(loginForm),
  }).then((res) => res.json());

  alert(response.message);

  if (response.success) location.href = '/pages';
});