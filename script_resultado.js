class Personagem {
    constructor(nome, classe, identidade, dossie, poderes, facao, poderPrimario, fraqueza, forca, carisma, instab, ameaca, img) {
        this.nome = nome;
        this.classe = classe;
        this.identidade = identidade;
        this.dossie = dossie;
        this.poderes = poderes;
        this.facao = facao;
        this.poderPrimario = poderPrimario;
        this.fraqueza = fraqueza;
        this.forca = forca;
        this.carisma = carisma;
        this.instab = instab;
        this.ameaca = ameaca;
        this.img = img;
    }
}

const personagens = {
    homelander: new Personagem(
        "The Homelander",
        "Classe: Ameaça Nível 10",
        "Identificação Civil: John — Status: Ativo",
        "Sua necessidade de controle absoluto mascara um vazio emocional profundo. Você performa heroísmo para as câmeras enquanto opera sem qualquer empatia real. Altamente instável sob crítica.",
        ["Voo Supersônico", "Visão Laser", "Invulnerabilidade", "Super Força"],
        "The Seven", "Visão Laser", "Aprovação Pública",
        99, 94, 97, 10,
        "img/capitaoPatria.jpg"
    ),
    butcher: new Personagem(
        "Billy Butcher",
        "Classe: Agente Não-Oficial",
        "Identificação Civil: William Butcher — Status: Foragido",
        "Você é movido por rancor, lealdade distorcida e uma missão que virou obsessão. Não tem poderes, mas tem uma raiva que compensa tudo.",
        ["Manipulação", "Combate Corpo a Corpo", "V Temporário", "Sem Limites Morais"],
        "The Boys", "V Temporário", "Lealdade Obsessiva",
        72, 68, 85, 7,
        "img/butcher.jpg"
    ),
    starlight: new Personagem(
        "Starlight",
        "Classe: Supe Dissidente",
        "Identificação Civil: Annie January — Status: Ativo",
        "Você ainda acredita que dá pra fazer diferença — e isso te torna perigosa pra Vought. Sua maior força é a honestidade num mundo de performance.",
        ["Manipulação de Luz", "Super Força", "Resistência", "Transparência"],
        "The Seven", "Manipulação de Luz", "Excesso de Honestidade",
        80, 88, 30, 6,
        "img/luzEstrela.jpg"
    )
};

let resultado = localStorage.getItem("resultado");

if (!resultado) {
    window.location.href = "quiz.html";
}

let p = personagens[resultado];

document.querySelector(".nome-heroi").textContent = p.nome;
document.querySelector(".classe-heroi").textContent = p.classe;
document.querySelector(".identidade-heroi").textContent = p.identidade;
document.querySelector(".texto-dossie").textContent = p.dossie;

let foto = document.getElementById("heroImagem");
foto.src = p.img;
foto.alt = p.nome;

let estatisticas = document.querySelectorAll(".valor-estatistica");
estatisticas[0].textContent = p.forca;
estatisticas[1].textContent = p.carisma;
estatisticas[2].textContent = p.instab;
estatisticas[3].textContent = localStorage.getItem("pontuacao") + " pts";

document.getElementById("infoFaccao").textContent = p.facao;
document.getElementById("infoPoder").textContent = p.poderPrimario;
document.getElementById("infoFraqueza").textContent = p.fraqueza;

let poderes = document.querySelector(".linha-poderes");
poderes.innerHTML = "";

for (let i = 0; i < p.poderes.length; i++) {
    let span = document.createElement("span");
    span.className = "etiqueta-poder";
    span.textContent = p.poderes[i];
    poderes.appendChild(span);
}

let barras = document.querySelectorAll(".segmento-ameaca");
for (let i = 0; i < barras.length; i++) {
    if (i >= p.ameaca) {
        barras[i].style.opacity = "0.2";
    }
}

document.querySelector(".btn-tentar-novamente").addEventListener("click", function () {
    localStorage.removeItem("resultado");
    localStorage.removeItem("pontuacao");
    window.location.href = "quiz.html";
});
