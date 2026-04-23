console.log("=========Buoi 3=========");

// Toán tử số học
const a = 6;
const b = 8;

console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);

//+= -= *= /=
let c = 10;
c+= 5
console.log("c += 5", c);

//Toán tử so sánh
const number1 = 10;
const number2 = 20;

console.log(number1 == number2);
console.log(number1 != number2);
console.log(number1 > number2);
console.log(number1 < number2);
console.log(number1 >= number2);
console.log(number1 <= number2);


const str = "10";
const num = 10;
console.log(str == num);
console.log(str === num); //So sánh cả giá trị và cả kiểu dữ liệu
console.log(str != num);
console.log(str !== num);

const quanInClass = true;
const giangInClass = false;
const isStart = quanInClass && giangInClass;
console.log("isStart:", isStart);

const ducInClass = false;
const isStart2 = quanInClass || ducInClass;
console.log("isStart2:", isStart2);

const account = "admin";
if(account === "admin") {
    console.log("Welcome admin!")
}

const temp = 30;
if (temp > 25) {
    console.log("troi nong");
} else {
    console.log("troi mat");
}

//Da nhanh
const score = 85;
if(score >= 90) {
    console.log("Grade A")
} else if(score >= 80) {
    console.log("Grade B")
} else if(score >= 70) {
    console.log("Grade C")
} else{
    console.log("Grade E")
}

const number = 3;
if( number % 2 == 0) {
    console.log("Số chẵn")
} else {
    console.log("Số lẻ")
}

//Loop
for (let index = 1; index <=50; index++) {
    console.log("Lan lap thu:", index)
}

let index = 1;
while (index <= 50) {
    console.log("Lan lap while thu", index);
    index++;
}