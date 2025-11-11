document.querySelector("#search-btn").addEventListener("click", (e) => {
  const search = document.querySelector("#search-keyword")?.value;
  const filter = document.querySelector("#filter-banned")?.checked;

  const page = e.target?.dataset?.page;
  const limit = e.target?.dataset?.limit;

  location.href = `/admin/examinee?page=${page}&limit=${limit}&blacklist=${filter}&search=${search}`;
});
