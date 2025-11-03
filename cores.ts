
import leia = require("readline-sync"); 

const cores: Array<string> = new Array<string>(); 

for (let i = 0; i < 5; i++) {
  const cor = leia.question(`Digite a ${i + 1} cor: `);
  cores.push(cor);
}

console.log("\nCores cadastradas:");


for (let cor of cores) {
  console.log(cor.toString()); 
}


cores.sort();

console.log("\nAs cores em ordem alfabética são:");
console.log(cores);
