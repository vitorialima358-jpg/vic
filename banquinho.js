const leia = require("readline-sync");

let saldo = 1000.00; 
let operacao, valor;


operacao = leia.questionInt("Digite o código da operação (1-Saldo, 2-Saque, 3-Deposito): ");

switch (operacao) {
  case 1:
    console.log("\nOperação - Saldo");
    console.log(`Saldo: R$ ${saldo.toFixed(2)}`);
    break;

  case 2:
    valor = leia.questionFloat("Digite o valor do saque: ");
    console.log("\nOperação - Saque");

    if (valor <= saldo) {
      saldo -= valor;
      console.log("Novo Saldo: R$ ${saldo.toFixed(2)}");
    } else {
      console.log("Saldo Insuficiente!");
    }
    break;

  case 3:
    valor = leia.questionFloat("Digite o valor do depósito: ");
    console.log("\nOperação - Depósito");

    saldo += valor;
    console.log("Novo Saldo: R$ ${saldo.toFixed(2)}");
    break;

  default:
    console.log("\nOperação Inválida!");
    break;
}
