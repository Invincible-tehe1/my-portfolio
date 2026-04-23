
let str = "Nguyen Dinh";
// Nối chuỗi
let newStr = str + "Anh";
// Cắt chuỗi
let subStr = str.substring(0, 5);
// Độ dài
let length = str.length;
console.log("Chuỗi mới:", newStr);
console.log("Chuỗi cắt:", subStr);
console.log("Độ dài:", length);
// Nhập chuỗi in hoa
let input = prompt("Nhập một chuỗi:");
let upper = input.toUpperCase();
console.log("Chuỗi in hoa:", upper);
// Tên tuổi
let name = prompt("Nhập tên của bạn:");
let age = prompt("Nhập tuổi của bạn:");
console.log("Tên bạn là " + name + " và bạn " + age + " tuổi.");
// Đếm số kí tự
let sentence = prompt("Nhập một câu:");
let count = sentence.length;

console.log("Số ký tự trong câu là:", count);