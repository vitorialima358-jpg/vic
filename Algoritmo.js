
const leia = require("readline-sync");

let ValorA, ValorB, ValorC, total

ValorA = leia.questionInt("Digite o primeiro numero: " )
ValorB = leia.questionInt("Digite o Segundo numero:  " )
ValorC = leia.questionInt("Digite o terceiro numero: " )


total = ValorA + ValorB


if (total < ValorC) {

    console.log (" O terceiro valor maior que a soma do primeiro e do segundo valor")



} else if ( total == ValorC){

      console.log (" O terceiro valor e igual a soma do primeiro e do segundo valor")

}

  

else{

     ( total > ValorC)

    console.log (" O terceiro menor que a soma do primeiro e do segundo valor")
} 


    
        
