// Лабораторная работа: Аналіз оцінок студентів

// Завдання 1: масив оцінок
const grades = [10, 8, 12, 7, 9, 11];

console.log("Усі оцінки:");
for (let i = 0; i < grades.length; i++) {
  console.log(grades[i]);
}
console.log("Загальна кількість оцінок:", grades.length);

// Завдання 2: середній бал
function calculateAverage(grades) {
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum = sum + grades[i];
  }
  const average = sum / grades.length;
  return average;
}

// Завдання 3: найвища оцінка
function findMaxGrade(grades) {
  let max = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > max) {
      max = grades[i];
    }
  }
  return max;
}

// Завдання 4: кількість високих оцінок (10 і більше)
function countHighGrades(grades) {
  let count = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 10) {
      count++;
    }
  }
  return count;
}

// Завдання 5: загальний результат
function showResults(grades) {
  const average = calculateAverage(grades);
  const max = findMaxGrade(grades);
  const highCount = countHighGrades(grades);

  // збираємо оцінки в один рядок
  let gradesText = "";
  for (let i = 0; i < grades.length; i++) {
    if (i > 0) {
      gradesText = gradesText + ", ";
    }
    gradesText = gradesText + grades[i];
  }

  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("");
  console.log("Оцінки студента: " + gradesText);
  console.log("");
  console.log("Кількість оцінок: " + grades.length);
  console.log("Середній бал: " + average);
  console.log("Найвища оцінка: " + max);
  console.log("Кількість високих оцінок: " + highCount);
  console.log("");
  console.log("=========================");
}

showResults(grades);
