const prompt = require('prompt-sync')();

const velocidade = Number(prompt("Digite uma velocidade em km/h: "))

if (velocidade < 40 ){
    console.log(`Velocidade: ${velocidade} km/h`);
    console.log("Classificação: Lento");
}else if (velocidade <= 80){
    console.log(`Velocidade: ${velocidade} km/h`);
    console.log("Classificação: Normal");
}else{
    console.log(`Velocidade: ${velocidade} km/h`);
    console.log("Classificação: Rápido");
}

