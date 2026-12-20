// Завдання 5: масив об'єктів і for...of

const users = [
  { name: "Марк", email: "mark@gmail.com", age: 20 },
  { name: "Оля", email: "olya@gmail.com", age: 22 },
  { name: "Іван", email: "ivan@gmail.com", age: 25 },
];

for (const { name, email, age } of users) {
  console.log(name, email, age);
}
