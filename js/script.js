const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const emoji =['💖', '😜', '😶‍🌫️', '🍒', '😘']

numero.style.fontSize = "100px";

btn.addEventListener("click", ()=>{
    numero.textContent = emoji[Math.floor(Math.random()*5)];
});

const auto = setInterval(() =>{
    numero.textContent=emoji[Math.floor(Math.random()*5)];
},2000);

const jogos = ['Red Dead Redemption', 'roblox', 'minecraft', 'COD', "Block Buster"]
numero.textContent = jogos[2];
