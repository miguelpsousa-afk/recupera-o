const prompt = require('prompt-sync')();

const frete = Number(prompt("Digite o tipo de frete (1 - Padrão, 2 - Expresso, 3 - Econômico) : "))

switch (frete){
    case 1:
        console.log("Frete: Padrão")
        console.log("Prazo: Será entregue no mesmo dia.")
        break;
    case 2:        
        console.log("Frete: Expresso")
        console.log("Prazo: 1 dia útil")
        break;
    case 3:
        console.log("Frete: Econômico")
        console.log("Prazo: 3 dias úteis")
        break;
    default:
        console.log("ERRO: FRETE NÃO EXISTENTE")
}