let n = prompt("Nhap vao so nguyen N")

while (n < 0) {
  console.log("Dau vao khong hop le")
  n = prompt("Nhap vao so nguyen N")
}

let sum = 0
for (let index = 0; index < n; index++) {
  sum += index;
  console.log("Da tang them:", index)
}

console.log(sum)