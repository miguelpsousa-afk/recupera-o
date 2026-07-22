const prompt = require('prompt-sync')();

const n = Number(prompt("A partir de qual número: "))
for (let i = n; i >= 1; i--){
    console.log(i)
}
console.log("Finalizado!")