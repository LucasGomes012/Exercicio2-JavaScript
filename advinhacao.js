alert("Boas Vindas ao Jogo de Advinhação")

let tentativas = 10
let numeroSecreto = 12

let numero = Number(prompt("Advinha o número de 0 a 20"));

if (numero == numeroSecreto){
    alert("ACERTOU!!!")
} else{
    alert("ERROU!!!")
}