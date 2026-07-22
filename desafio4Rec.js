const prompt = require('prompt-sync')();

let noPrazo = 0;
let atrasado = 0;
let extraviado = 0;
let resultado = "";
let resultadoFinal = "";

const qntsEntregas = Number(prompt("Digite a quantidade de entregas serão registradas: "))

for (let i = 1; i <= qntsEntregas; i++ ){
    code = prompt("Código Ex:(PKG001) : ")
    diasTransito = Number(prompt("Quantos dias no trânsito?: "))

    if (diasTransito <= 3){
        resultado = "No Prazo!"
        noPrazo++
    }else if (diasTransito <= 7){
        resultado = "Atrasado"
        atrasado++
    }else{
        resultado = "Extraviado"
        extraviado++

    }
    resultadoFinal += `Entrega ${i} - Código: ${code} - Dias: ${diasTransito} → ${resultado}\n`
}

console.log(resultadoFinal)
console.log(`===== RESUMO =====`);
console.log(`No Prazo: ${noPrazo} | Atrasado: ${atrasado} | Extraviado: ${extraviado}`);