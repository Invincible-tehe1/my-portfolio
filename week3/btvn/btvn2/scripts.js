let n = 5;

for (let i = 1; i <= n; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += j;
  }
  console.log(line);
}

let str = "abc";
let reversed = str.split("").reverse().join("");
let result = str + reversed.slice(1);

console.log(result);