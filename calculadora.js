alert("Bem-vindo(a)")

let tabuada
let numero = 1
let resultado

tabuada = Number(prompt("selecione um numero de 1 a 10 para tabuada"));
while (numero <=10){
    resultado = tabuada * numero;
    console.log(`${tabuada} X ${numero} = ${resultado}`);
    numero = numero + 1;
}