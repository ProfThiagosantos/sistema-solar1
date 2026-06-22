const dados = {

    sol: {
        nome: "☀️ Sol",
        descricao:
        "O Sol é uma estrela localizada no centro do Sistema Solar. Sua gravidade mantém todos os planetas em órbita."
    },

    mercurio: {
        nome: "☿ Mercúrio",
        descricao:
        "Mercúrio é o planeta mais próximo do Sol e também o menor do Sistema Solar."
    },

    venus: {
        nome: "♀ Vênus",
        descricao:
        "Vênus possui uma atmosfera extremamente densa e é o planeta mais quente do Sistema Solar."
    },

    terra: {
        nome: "🌍 Terra",
        descricao:
        "A Terra é o único planeta conhecido que abriga vida."
    },

    marte: {
        nome: "🔴 Marte",
        descricao:
        "Marte é conhecido como o Planeta Vermelho devido ao óxido de ferro presente em sua superfície."
    },

    jupiter: {
        nome: "🪐 Júpiter",
        descricao:
        "Júpiter é o maior planeta do Sistema Solar e possui dezenas de luas."
    },

    saturno: {
        nome: "🪐 Saturno",
        descricao:
        "Saturno é famoso por seus impressionantes anéis."
    },

    urano: {
        nome: "🔵 Urano",
        descricao:
        "Urano gira praticamente de lado em relação aos demais planetas."
    },

    netuno: {
        nome: "🌊 Netuno",
        descricao:
        "Netuno é o planeta mais distante do Sol e possui ventos extremamente rápidos."
    }

};

function mostrarInfo(planeta){

    document.getElementById("info").innerHTML = `
        <h2>${dados[planeta].nome}</h2>
        <p>${dados[planeta].descricao}</p>
    `;
}
