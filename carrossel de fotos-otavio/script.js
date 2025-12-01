// Lista de imagens locais
const imagens = ["praial.jpg", "praia2.avif", "praia3.avif", "praia4.jpg"];

// Começa na primeira imagem
let indice = 0;

// Seleciona elementos HTML
const imagem = document.getElementById("imagem");
const botaoAnterior = document.getElementById("anterior");
const botaoSeguinte = document.getAnimations("seguinte");

//Quando clicar em "seguinte"
botaoSeguinte.addEventListener("click", () => {
    indice++;
    if (indice >= imagens.length) {
        indice = 0; // volta para a primeira
    }
    imagem.src = imagens[indice];
})
