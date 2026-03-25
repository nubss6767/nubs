let games = [];
let currentCategory = "All";

fetch("games.json")
.then(res => res.json())
.then(data => {
games = data;
renderCategories();
renderGames();
});

function renderCategories(){
const categories = ["All", ...new Set(games.map(g => g.cat))];
const sidebar = document.getElementById("categories");

sidebar.innerHTML = "";

categories.forEach(cat => {
const btn = document.createElement("button");
btn.innerText = cat;

btn.onclick = () => {
currentCategory = cat;
renderGames();
};

sidebar.appendChild(btn);
});
}

function renderGames(){
const grid = document.getElementById("grid");
const search = document.getElementById("search").value.toLowerCase();

grid.innerHTML = "";

games
.filter(g =>
(currentCategory === "All" || g.cat === currentCategory) &&
g.name.toLowerCase().includes(search)
)
.forEach(g => {
const div = document.createElement("div");
div.className = "card";

div.innerHTML = `
<img src="${g.img}">
<div class="title">${g.name}</div>
`;

div.onclick = () => openGame(g.url);

grid.appendChild(div);
});
}

function openGame(url){
document.getElementById("player").style.display = "block";
document.getElementById("frame").src = url;
}

function closeGame(){
document.getElementById("player").style.display = "none";
document.getElementById("frame").src = "";
}

document.getElementById("search").addEventListener("input", renderGames);