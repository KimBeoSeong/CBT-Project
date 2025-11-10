document.querySelector('#list-option').addEventListener('change', (e) => {
  location.href = `/admin/examinee?page=1&limit=${e.target.value}`;
});