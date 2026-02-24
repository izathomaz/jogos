const btn = document.getElementById("btn");
function criarElemento() {
    const obj = document.createElement("div");

    obj.style.width = "300px";
    obj.style.height = "300px";
    obj.style.backgroundColor = "blue";
    obj.style.position = "absolute";

    let x = Math.random() * (window.innerWidth - 300);
    let y = Math.random() * (window.innerHeight - 300);

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);

    setTimeout(() => {
        obj.remove();
    }, 5000);
}

setInterval(() => {
    criarElemento();
}, 1000);