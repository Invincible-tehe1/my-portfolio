// Tạo mảng users ban đầu
let users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "C" }
];

console.log(users);

// Thêm một user mới
function addUser(id, name) {
  users.push({ id, name });
}

// Cập nhật tên user theo id
function updateUser(id, newName) {
  const user = users.find(u => u.id === id);
  if (user) {
    user.name = newName;
  }
}

// Xóa user theo id
function deleteUser(id) {
  users = users.filter(u => u.id !== id);
}

let person = {
  name: "DINHANH",
  age: 16,
  city: "Hà Nội"
};

// Thêm thuộc tính email
person.email = "nguyendinhanh692@example.com";

// Xóa thuộc tính tuổi
delete person.age;

console.log(person);