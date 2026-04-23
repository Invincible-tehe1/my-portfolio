document.addEventListener("DOMContentLoaded", () => {
  const goLogin = document.querySelector("#goLogin");
  if (goLogin) {
    goLogin.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }
});