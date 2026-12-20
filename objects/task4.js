// Завдання 4: додати і видалити властивість

const person = {
  firstName: "Марк",
  lastName: "Петренко",
  age: 20,
};

person.email = "mark@gmail.com";
delete person.age;

console.log(person);
