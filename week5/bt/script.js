const cards = [
  { name: "item1", image: "bird.png" },
  { name: "item2", image: "cloud.png" },
  { name: "item3", image: "flower.png" },
  { name: "item4", image: "moon.png" },
];

let gameCards = [...cards, ...cards];


gameCards.sort(() => 0.5 - Math.random());

const container = document.getElementById("container");
const result = document.getElementById("result");
