const btn = document.getElementById("btn");

btn.addEventListener("click", gerarimg);

function gerarimg() {

    const valor = document.getElementById("nvazes").value;
    const container = document.getElementById("container");

    for (let i = 0; i < valor; i++) {

        const quadrado = document.createElement("div");
        quadrado.classList.add("quad");

        container.appendChild(quadrado);
    }
}