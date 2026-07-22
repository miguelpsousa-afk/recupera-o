const prompt = require('prompt-sync')();

let valor = 0;
let soma = 0;
let nome = ""

console.log("======== TIPOS DE VEÍCULOS ========\n1 - Moto    R$ 120,00\n2 - Carro R$ 250,00\n3 - Caminhonete R$ 380,00\n4 - Caminhão    R$ 550,00\n==========================");

const quantosVeiculos = Number(prompt("Quantos veículos?: "));
for (let i = 1; i <= quantosVeiculos; i++){
    const qualPedido = Number(prompt("Qual pedido?: "));
    switch (qualPedido){
        case 1: 
            nome = "Moto"
            valor += 120.00
            console.log(`--- Veículo ${i} --- Tipo: 1 → ${nome} = R$ 120,00`); break;
        case 2: 
            nome = "Carro"
            valor += 250.00
            console.log(`--- Veículo ${i} --- Tipo: 2 → ${nome} = R$ 250,00`); break;
        case 3: 
            nome = "Caminhonete"
            valor += 380.00
            console.log(`--- Veículo ${i} --- Tipo: 3 → ${nome} = R$ 380,00`); break;
        case 4: 
            nome = "Caminhão"
            valor += 550.00
            console.log(`--- Veículo ${i} --- Tipo: 4 → ${nome} = R$ 550,00`); break;   
    }
}
console.log(`===== TOTAL ARRECADADO: R$ ${valor.toFixed(2)} =====`);