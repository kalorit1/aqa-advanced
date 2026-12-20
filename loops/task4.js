// Задание 4: проверка пароля (do...while)

const correctPassword = "admin123";
const passwords = ["12345", "password", "admin123"];

let i = 0;
let access = false;

do {
  if (passwords[i] === correctPassword) {
    console.log("Доступ дозволено");
    access = true;
  } else {
    console.log("Неправильний пароль");
  }
  i++;
} while (i < passwords.length && access === false);

// Если ни один пароль не подошёл
if (access === false) {
  console.log("Усі паролі неправильні");
}
