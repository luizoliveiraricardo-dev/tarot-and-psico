// Base de dados expandida de cartas com imagens personalizadas
const tarotDeck = [
    {
        name: "O Louco (0)",
        keyword: "Novos Começos & Potencial",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXmx22nENQl4sjwtf1T2_PbxA9iwE_IaQ7jG2li0bm7p8e--tHqUm2FtI&s=10",
        advice: "Permita-se dar o primeiro passo sem a exigência do controle absoluto. O Louco nos convida a confiar no processo e abraçar a espontaneidade com curiosidade infantil."
    },
    {
        name: "A Estrela (XVII)",
        keyword: "Esperança & Restauração",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYlT1lPpH-TBr0Gr5LTmB5lter5pB8nhVZr-1WMi8bzLVBJ8FaaziDBp9_&s=10",
        advice: "Momento de reconexão com sua essência e vulnerabilidade. A Estrela lembra que, após momentos difíceis, a clareza e a paz interna sempre encontram espaço para florescer."
    },
    {
        name: "A Lua (XVIII)",
        keyword: "Inconsciente & Intuição",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXmx22nENQl4sjwtf1T2_PbxA9iwE_IaQ7jG2li0bm7p8e--tHqUm2FtI&s=10",
        advice: "Nem tudo o que sentimos no escuro reflete a realidade concreta. A Lua nos estimula a acolher nossas sombras e medos sem julgamento, ouvindo a intuição sem se perder na ilusão."
    },
    {
        name: "O Sol (XIX)",
        keyword: "Clareza & Autenticidade",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYlT1lPpH-TBr0Gr5LTmB5lter5pB8nhVZr-1WMi8bzLVBJ8FaaziDBp9_&s=10",
        advice: "Hora de expressar sua verdade com confiança. O Sol ilumina o ego saudável e a alegria de ocupar o seu espaço no mundo com vivacidade e energia solar."
    }
];

// Elementos do DOM
const tarotCard = document.getElementById('tarotCard');
const cardImage = document.getElementById('cardImage');
const cardTitle = document.getElementById('cardTitle');
const resultPanel = document.getElementById('resultPanel');
const cardKeyword = document.getElementById('cardKeyword');
const resultTitle = document.getElementById('resultTitle');
const cardDescription = document.getElementById('cardDescription');
const btnReset = document.getElementById('btnReset');

let isFlipped = false;

// Lógica de Sorteio e Animação
tarotCard.addEventListener('click', () => {
    if (isFlipped) return;

    const randomIndex = Math.floor(Math.random() * tarotDeck.length);
    const selectedCard = tarotDeck[randomIndex];

    cardImage.src = selectedCard.image;
    cardTitle.textContent = selectedCard.name;

    tarotCard.classList.add('flipped');
    isFlipped = true;

    cardKeyword.textContent = selectedCard.keyword;
    resultTitle.textContent = selectedCard.name;
    cardDescription.textContent = selectedCard.advice;

    setTimeout(() => {
        resultPanel.classList.remove('hidden');
    }, 600);
});

// Reiniciar sorteio
btnReset.addEventListener('click', () => {
    tarotCard.classList.remove('flipped');
    resultPanel.classList.add('hidden');
    isFlipped = false;
});