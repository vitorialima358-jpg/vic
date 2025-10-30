const leia = require("readline-sync");

let cod, quant, produto, preco, valorConta;

console.log("# ## ### #### #########   Menu dos Lanches   ########## #### ### ## #");

cod = leia.questionInt("Digite o codigo do produto (1 a 6): ");
quant = leia.questionInt("Digite a quantidade comprada: ");

switch (cod) {
  case 1:
    produto = "Cachorro Quente";
    preco = 10.00;
    break;
  case 2:
    produto = "X-Salada";
    preco = 15.00;
    break;
  case 3:
    produto = "X-Bacon";
    preco = 18.00;
    break;
  case 4:
    produto = "Bauru";
    preco = 12.00;
    break;
  case 5:
    produto = "Refrigerante";
    preco = 8.00;
    break;
  case 6:
    produto = "Suco de Laranja";
    preco = 13.00;
    break;
  default:
    console.log("Código inválido! Digite um número entre 1 e 6.");
  
}

valorConta = quant * preco;


console.log("Produto: " + produto);
console.log("Valor total: R$ " + valorConta.toFixed(2));
