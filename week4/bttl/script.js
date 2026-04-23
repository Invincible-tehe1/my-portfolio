//Mảng dữ liệu
const JSA51 = ["Dinh Anh", "Duc", "Minh", "Giang", "Lam", "Quan"]
console.log(JSA51[3]); //Giang

console.log("Before:", JSA51);

for(let i = 0; i <JSA51.length; i++) {
    console.log("Bạn " + (i+1) + " : " + JSA51[i])
}

//Thêm 1 phần tử vào cuối mảng
JSA51.push("Thầy Vũ");
console.log("Push:", JSA51)

//Tìm vị trí chỉ số của phần tử
const quan = JSA51.indexOf("Quan");
console.log("Vị trí của Quan trong mảng: ", quan)

//Xóa phần tử
JSA51.splice(4, 2);
console.log("before: ", JSA51);

const thayVu = {
    fullname: "Tran Duc Vu",
    age: 99,
    gender: "male",
    isHandsome: true,
}

console.log(thayVu.fullname);
console.log(thayVu.age);

//Duyệt các key
for (let key in thayVu) {
    console.log(key);
}

thayVu.id = "ABC123";
console.log("id:", thayVu.id)

let hocSinh = [
    { ten: 'An', tuoi: 15, lop: '10A1'},
    { ten: 'Binh', tuoi: 16, lop: '11A2'},
    { ten: 'Chau', tuoi: 15, lop: '10A1'},
]

hocSinh.push({ten:'Dung', tuoi: 17, lop:'11A3'})
console.log("Push", hocSinh)

hocSinh.splice(2, 1);
console.log("after: ", hocSinh)