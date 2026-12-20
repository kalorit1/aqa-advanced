// Задание 3: накопление суммы (while)

let sum = 0;
let count = 0;
let i = 1;

while (sum <= 100) {
  sum = sum + i;
  count++;
  i++;
}

console.log("Сумма:", sum);
console.log("Количество добавленных чисел:", count);
