const leia = require("readline-sync");

let numero

numero = leia.questionInt("Digite um numero: " )

numero % 2 

if (numero % 2 == 0) {

  if (numero > 0) {
    console.log("O número é par e positivo!")
  } else {
    console.log("O número é par e negativo!")
  }
} else {
  
  if (numero > 0) {
    console.log("O número é ímpar e positivo!")
  } else {
    console.log("O número é ímpar e negativo!")
  }
}


