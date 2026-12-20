// Елементи форми
const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const termsError = document.getElementById("termsError");

const clearBtn = document.getElementById("clearBtn");
const showPasswordBtn = document.getElementById("showPasswordBtn");
const successMessage = document.getElementById("successMessage");

// Поле правильне: зелена рамка, без помилки
function setValid(input, errorElement) {
  input.classList.remove("invalid");
  input.classList.add("valid");
  errorElement.textContent = "";
}

// Поле неправильне: червона рамка і повідомлення
function setInvalid(input, errorElement, message) {
  input.classList.remove("valid");
  input.classList.add("invalid");
  errorElement.textContent = message;
}

// Перевірки полів (повертають true або false)
function checkName() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    setInvalid(nameInput, nameError, "Ім'я має містити мінімум 2 символи");
    return false;
  }
  setValid(nameInput, nameError);
  return true;
}

function checkEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === "") {
    setInvalid(emailInput, emailError, "Введіть email");
    return false;
  }
  if (!emailPattern.test(value)) {
    setInvalid(emailInput, emailError, "Некоректний формат email");
    return false;
  }
  setValid(emailInput, emailError);
  return true;
}

function checkPassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    setInvalid(passwordInput, passwordError, "Пароль має містити мінімум 6 символів");
    return false;
  }
  setValid(passwordInput, passwordError);
  return true;
}

function checkConfirm() {
  const value = confirmInput.value;
  if (value === "") {
    setInvalid(confirmInput, confirmError, "Підтвердіть пароль");
    return false;
  }
  if (value !== passwordInput.value) {
    setInvalid(confirmInput, confirmError, "Паролі не збігаються");
    return false;
  }
  setValid(confirmInput, confirmError);
  return true;
}

function checkTerms() {
  if (!termsInput.checked) {
    termsError.textContent = "Потрібно погодитись з умовами";
    return false;
  }
  termsError.textContent = "";
  return true;
}

// Подія input: перевірка під час введення
nameInput.addEventListener("input", checkName);
emailInput.addEventListener("input", checkEmail);
passwordInput.addEventListener("input", function () {
  checkPassword();
  // якщо підтвердження вже вводили, перевіряємо його ще раз
  if (confirmInput.value !== "") {
    checkConfirm();
  }
});
confirmInput.addEventListener("input", checkConfirm);
termsInput.addEventListener("change", checkTerms);

// Подія blur: перевірка після втрати фокуса
nameInput.addEventListener("blur", checkName);
emailInput.addEventListener("blur", checkEmail);
passwordInput.addEventListener("blur", checkPassword);
confirmInput.addEventListener("blur", checkConfirm);

// Подія click: показати/сховати пароль
showPasswordBtn.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    confirmInput.type = "text";
    showPasswordBtn.textContent = "Сховати пароль";
  } else {
    passwordInput.type = "password";
    confirmInput.type = "password";
    showPasswordBtn.textContent = "Показати пароль";
  }
});

// Подія click: очистити форму
clearBtn.addEventListener("click", function () {
  form.reset();

  const inputs = [nameInput, emailInput, passwordInput, confirmInput];
  for (let i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove("valid");
    inputs[i].classList.remove("invalid");
  }

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  termsError.textContent = "";
  successMessage.textContent = "";

  passwordInput.type = "password";
  confirmInput.type = "password";
  showPasswordBtn.textContent = "Показати пароль";
});

// Подія submit: перевірка всіх полів
form.addEventListener("submit", function (event) {
  // не даємо формі надіслатися (дані на сервер не відправляємо)
  event.preventDefault();

  const nameOk = checkName();
  const emailOk = checkEmail();
  const passwordOk = checkPassword();
  const confirmOk = checkConfirm();
  const termsOk = checkTerms();

  if (nameOk && emailOk && passwordOk && confirmOk && termsOk) {
    successMessage.textContent = "Форму успішно заповнено!";
  } else {
    successMessage.textContent = "";
  }
});
