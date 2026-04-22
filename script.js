class Personagem {
    constructor(nome, classe, identidade, dossie, poderes, forca, carisma, instab, ameaca, img) {
        this.nome = nome;
        this.classe = classe;
        this.identidade = identidade;
        this.dossie = dossie;
        this.poderes = poderes;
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
        99, 94, 97, 10,
        "img/homelander.webp"
    ),
    butcher: new Personagem(
        "Billy Butcher",
        "Classe: Agente Não-Oficial",
        "Identificação Civil: William Butcher — Status: Foragido",
        "Você é movido por rancor, lealdade distorcida e uma missão que virou obsessão. Não tem poderes, mas tem uma raiva que compensa tudo.",
        ["Manipulação", "Combate Corpo a Corpo", "V Temporário", "Sem Limites Morais"],
        72, 68, 85, 7,
        "img/butcher.webp"
    ),
    starlight: new Personagem(
        "Starlight",
        "Classe: Supe Dissidente",
        "Identificação Civil: Annie January — Status: Ativo",
        "Você ainda acredita que dá pra fazer diferença — e isso te torna perigosa pra Vought. Sua maior força é a honestidade num mundo de performance.",
        ["Manipulação de Luz", "Super Força", "Resistência", "Transparência"],
        80, 88, 30, 6,
        "img/starlight.webp"
    )
};

const perguntas = [
    { opcoes: [ {homelander:3, butcher:1, starlight:2}, {homelander:0, butcher:2, starlight:1}, {homelander:1, butcher:0, starlight:3} ] },
    { opcoes: [ {homelander:3, butcher:0, starlight:1}, {homelander:1, butcher:3, starlight:0}, {homelander:0, butcher:2, starlight:3} ] },
    { opcoes: [ {homelander:0, butcher:2, starlight:3}, {homelander:2, butcher:3, starlight:1}, {homelander:1, butcher:0, starlight:2} ] },
    { opcoes: [ {homelander:1, butcher:3, starlight:0}, {homelander:3, butcher:1, starlight:0}, {homelander:0, butcher:2, starlight:3} ] },
    { opcoes: [ {homelander:0, butcher:1, starlight:3}, {homelander:1, butcher:0, starlight:2}, {homelander:3, butcher:2, starlight:0} ] },
    { opcoes: [ {homelander:1, butcher:0, starlight:3}, {homelander:2, butcher:1, starlight:0}, {homelander:0, butcher:3, starlight:1} ] },
    { opcoes: [ {homelander:1, butcher:0, starlight:3}, {homelander:2, butcher:1, starlight:0}, {homelander:3, butcher:2, starlight:1} ] },
    { opcoes: [ {homelander:0, butcher:1, starlight:3}, {homelander:1, butcher:0, starlight:2}, {homelander:3, butcher:2, starlight:0} ] },
    { opcoes: [ {homelander:3, butcher:0, starlight:1}, {homelander:2, butcher:1, starlight:0}, {homelander:0, butcher:3, starlight:2} ] },
    { opcoes: [ {homelander:0, butcher:1, starlight:3}, {homelander:3, butcher:0, starlight:1}, {homelander:1, butcher:3, starlight:2} ] }
];

function atualizarProgresso() {
    let respondidas = 0;
    for (let i = 1; i <= 10; i++) {
        if (document.querySelector('input[name="q' + i + '"]:checked')) {
            respondidas++;
        }
    }
    let porcentagem = (respondidas / 10) * 100;
    document.getElementById("progressFill").style.width = porcentagem + "%";
    document.getElementById("progressText").textContent = respondidas + "/10";
}

let todosRadios = document.querySelectorAll('input[type="radio"]');
for (let i = 0; i < todosRadios.length; i++) {
    todosRadios[i].addEventListener("click", atualizarProgresso);
}

function verResultado() {
    let pontuacao = { homelander: 0, butcher: 0, starlight: 0 };
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        let marcada = document.querySelector('input[name="q' + i + '"]:checked');
        if (marcada) {
            total++;
            let pts = perguntas[i - 1].opcoes[parseInt(marcada.value)];
            pontuacao.homelander += pts.homelander;
            pontuacao.butcher    += pts.butcher;
            pontuacao.starlight  += pts.starlight;
        }
    }

    if (total < 10) {
        alert("Responda todas as 10 perguntas antes de ver o resultado!");
        return;
    }

    let vencedor = "homelander";
    if (pontuacao.butcher   > pontuacao[vencedor]) vencedor = "butcher";
    if (pontuacao.starlight > pontuacao[vencedor]) vencedor = "starlight";

    localStorage.setItem("resultado", vencedor);
    localStorage.setItem("pontuacao", pontuacao[vencedor]);
    window.location.href = "resultado.html";
}

document.getElementById("btnResultado").addEventListener("click", verResultado);
