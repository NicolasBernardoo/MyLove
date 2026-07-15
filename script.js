// =======================
// DATA DO NAMORO
// =======================

// Data: 18/04/2026 às 00:00
const namoro = new Date("2026-04-18T00:00:00");


// =======================
// CONTADOR
// =======================

function atualizarContador() {

    const agora = new Date();

    const diferenca = agora - namoro;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);

    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);

    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById("dias").innerText = dias;
    document.getElementById("horas").innerText = horas;
    document.getElementById("minutos").innerText = minutos;
    document.getElementById("segundos").innerText = segundos;

}

setInterval(atualizarContador, 1000);

atualizarContador();


// =======================
// CARTINHAS
// =======================

const cartas = document.querySelectorAll(".letter");

cartas.forEach(carta => {

    carta.addEventListener("click", () => {

        const texto = carta.querySelector("p");

        if (texto.style.display === "block") {

            texto.style.display = "none";

        } else {

            texto.style.display = "block";

        }

    });

});


// =======================
// BOTÃO SURPRESA
// =======================

document.getElementById("surpresa").addEventListener("click", () => {

    alert(`❤️

Meu amor...

Se você chegou até aqui é porque viu tudo o que preparei.

Espero que esse site consiga demonstrar um pouquinho do quanto você é especial pra mim.

Obrigado por estar ao meu lado.

Eu te amo infinitamente! ❤️`);

});


// =======================
// CORAÇÕES FLUTUANDO
// =======================

const particles = document.getElementById("particles");

function criarCoracao() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.opacity = Math.random();
    heart.style.animation = "subir 8s linear forwards";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "-1";

    particles.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(criarCoracao, 350);


// =======================
// ANIMAÇÃO DOS CORAÇÕES
// =======================

const style = document.createElement("style");

style.innerHTML = `
@keyframes subir{

0%{
transform:translateY(0);
opacity:1;
}

100%{
transform:translateY(-120vh);
opacity:0;
}

}
`;

document.head.appendChild(style);


// =======================
// ANIMAÇÃO AO ROLAR
// =======================

const elementos = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(sec => {

    sec.style.opacity = 0;
    sec.style.transform = "translateY(60px)";
    sec.style.transition = ".8s";

    observer.observe(sec);

});