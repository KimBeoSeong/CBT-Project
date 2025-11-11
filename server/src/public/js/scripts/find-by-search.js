// @ts-check

document.querySelector("#search-btn")?.addEventListener("click", async () => {
  const query = /** @type {HTMLInputElement} */ (
    document.querySelector("#search-content")
  ).value;

  const response = await fetch(`/admin/get-test?q=${query}`, { method: "GET" });
});
