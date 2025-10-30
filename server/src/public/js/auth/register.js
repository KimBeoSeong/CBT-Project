const id = document.querySelector("#id");
const password = document.querySelector("#password");
const reEnterPassword = document.querySelector("#reEnterPassword");
const email = document.querySelector("#email");
const username = document.querySelector("#username");

const submitButton = document.querySelector("#submit-btn");

const fields = [id, password, reEnterPassword, email, username];
const values = {
  id: "",
  password: "",
  reEnterPassword: "",
  email: email.value,
  username: "",
};

fields.forEach((field) => {
  const key = field.id;

  field.addEventListener("input", (e) => {
    values[key] = e.target.value;
    const omitted = Object.values(values).some((input) => !input);
    submitButton.disabled = omitted || password.value !== reEnterPassword.value;
  });
});

const registerForm = document.querySelector('#registerForm');

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = Object.fromEntries(new FormData(e.target));

  const { reEnterPassword, ...registerData } = formData;

  const response = await fetch('/auth/register', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(registerData),
  }).then((res) => res.json());

  alert(response.message);

  if (response.success) location.href = '/pages/login';
});
