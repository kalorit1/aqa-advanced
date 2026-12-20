// Гра «Битва з монстром»

// Гравець
const player = {
  name: "Герой",
  health: 100,
  attackPower: 20,
};

// Монстр
const monster = {
  name: "Гоблін",
  health: 80,
  attackPower: 15,
};

// Інвентар гравця
const inventory = ["меч", "щит", "зілля здоров'я"];

// Гравець атакує монстра
function attack() {
  console.log(player.name + " атакує монстра!");
  monster.health = monster.health - player.attackPower;
  if (monster.health < 0) {
    monster.health = 0;
  }
  console.log("Здоров'я монстра: " + monster.health + " HP");
}

// Монстр атакує гравця
function monsterAttack() {
  console.log("Монстр атакує героя!");
  player.health = player.health - monster.attackPower;
  if (player.health < 0) {
    player.health = 0;
  }
  console.log("Здоров'я героя: " + player.health + " HP");
}

// Показує стан гравця та монстра
function showStatus() {
  console.log("Гравець: " + player.name);
  console.log("Здоров'я: " + player.health + " HP");
  console.log("");
  console.log("Монстр: " + monster.name);
  console.log("Здоров'я: " + monster.health + " HP");
}

// Початок гри
console.log("Гра «Битва з монстром»");
console.log("");
console.log("Інвентар: " + inventory.join(", "));
console.log("");
showStatus();

// Битва
let round = 1;

while (player.health > 0 && monster.health > 0) {
  console.log("");
  console.log("=== Раунд " + round + " ===");

  attack();

  // монстр б'є, тільки якщо ще живий
  if (monster.health > 0) {
    console.log("");
    monsterAttack();
  }

  round++;
}

// Результат
console.log("");
if (player.health > 0) {
  console.log("🏆 Перемога!");
  console.log(player.name + " переміг монстра!");
} else {
  console.log("💀 Поразка!");
  console.log(monster.name + " переміг героя!");
}
