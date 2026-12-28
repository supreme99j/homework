
// 1
for (let i = 1; i <= 20; i++) {
  if (i % 4 == 0) {
    continue;
  }
  console.log(i);
}

// 2
const number = +prompt("Число");
let result = 1;
for (let i = 1; i <= number; i++) {
  result *= i;
}
console.log(`${number}! = ${result}`);

// 3
const SIZE = 8;
for (let i = 0; i < SIZE; i++) {
  let row = "";
  for (let j = 0; j < SIZE; j++) {
    row += ((i + j) % 2 == 1) ? "   ◼" : "   ▢";
  }
  console.log(row);
}
