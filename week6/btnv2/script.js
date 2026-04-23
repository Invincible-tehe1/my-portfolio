document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let verifyPassword = document.getElementById("verifyPassword").value;

  let isValid = true;

  // USERNAME
  if (username.length < 6 || username.length > 18) {
    document.getElementById("err-username").innerText = "Username phải từ 6-18 ký tự";
    isValid = false;
  } else {
    document.getElementById("err-username").innerText = "";
  }

  // EMAIL (regex cơ bản)
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("err-email").innerText = "Email không hợp lệ";
    isValid = false;
  } else {
    document.getElementById("err-email").innerText = "";
  }

  // PASSWORD
  if (password.length < 8 || password.length > 20) {
    document.getElementById("err-password").innerText = "Password phải từ 8-20 ký tự";
    isValid = false;
  } else {
    document.getElementById("err-password").innerText = "";
  }

  // VERIFY PASSWORD
  if (verifyPassword !== password) {
    document.getElementById("err-verify").innerText = "Mật khẩu không trùng";
    isValid = false;
  } else {
    document.getElementById("err-verify").innerText = "";
  }

  // Nếu hợp lệ hết
  if (isValid) {
    alert("Đăng ký thành công!");
  }
});