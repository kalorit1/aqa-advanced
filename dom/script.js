// Завдання 2: зміна тексту заголовка

const title = document.getElementById("title");
const changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function () {
  title.textContent = "Текст заголовка змінено!";
  title.style.color = "blue";
  title.style.fontSize = "40px";
});

// Завдання 3: привітання з перевіркою

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");

greetBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();

  if (name === "") {
    result.textContent = "Помилка: введіть ім'я!";
    result.style.color = "red";
  } else {
    result.textContent = "Привіт, " + name + "!";
    result.style.color = "green";
  }
});

clearBtn.addEventListener("click", function () {
  nameInput.value = "";
  result.textContent = "";
});
