//Exercicio 2 - Criar array de objetos tipo number

// Importação para entrada de dados
import rosa = require("readline-sync");

const vetorInteiros: Array<number> = new Array<number>(2, 5, 1, 3, 4, 9, 7, 8, 10, 6);

let numero, indice, posicao = -1; //posição do número no vetor (-1 significa "não encontrado")

console.log("Vetor:", vetorInteiros.join(" | "));
console.log("Digite o número que você deseja encontrar: ");
numero = rosa.questionInt();

//Processamento
for (indice = 0; indice < 10; indice++) {
  
  if (vetorInteiros[indice] === numero) {
    posicao = indice; 
    break; 
  }
}
if (posicao !== -1) {
  console.log(`O número ${numero} está localizado na posição: ${posicao}`);
} else {
  console.log(`O número ${numero} não foi encontrado!`);
}
