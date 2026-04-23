const userInput = document.querySelector("#user");
const passInput = document.querySelector("#pass");

const exampleUser = "admin";
const examplePass = "123456";

if (userInput === exampleUser && passInput === examplePass) {
    alert("Đăng nhập thành công");
} else {
    alert("Sai tên tk hoặc mk")
}
