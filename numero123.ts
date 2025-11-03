//biblioteca
import leia = require("readline-sync"); 


// o set
const numeros: Set<number> = new Set<number>();

//pedindo os dados
console.log("Digite 10 numeros inteiros :");

//set comeca no 0 e vai ate o 10
for (let i = 0; i < 10; i++) {
    //preqnchimento coms os daods
  const valor = leia.questionInt(`Digite o ${i + 1} número: `);
  //add dados ao set
  numeros.add(valor);
}
//listando dados em crescente
console.log("\nListar dados do Set:");

for (const n of numeros) {
  console.log(n);
}


