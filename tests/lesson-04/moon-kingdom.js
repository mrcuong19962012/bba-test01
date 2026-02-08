// Ex1
const charaterArr = [
  {
    name: "Cuong",
    level: 1,
    health: 300,
  },
  {
    name: "Hoang",
    level: 3,
    health: 448,
  },
  {
    name: "Linh",
    level: 4,
    health: 500,
  },
];

const charactersPowerUp = charaterArr.map((character) => ({
  name: character.name.toUpperCase(),
  level: character.level * 2,
  health: character.health * 3,
}));

console.log(charactersPowerUp);

const possibleWinners = charactersPowerUp.filter(
  (character) => character.health > 1000,
);

console.log(possibleWinners);

//Ex2

const players = [
  { name: "Mario", score: 1000 },
  { name: "Buggy", score: 1999 },
  { name: "Lucy", score: 1500 },
  { name: "Mimi", score: 800 },
  { name: "Marco", score: 2000 },
];

players.sort((a, b) => b.score - a.score);

console.log(players);

let medal = "";
for (const index in players) {
  if (index === 0) {
    medal = "🥇";
  } else if (index === 1) {
    medal = "🥈";
  } else if (index === 2) {
    medal = "🥉";
  } else {
    medal = "";
  }
  console.log(
    `${medal} ${index + 1}. ${players[index].name} - ${players[index].score} pts`,
  );
}
