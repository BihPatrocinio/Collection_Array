//Exercicio 3 - Criar um set tipo number

//Importação para entrada de dados
import rosa = require("readline-sync");

//Cria um conjunto (Set) para armazenar números inteiros sem repetição
const valoresInteiros: Set<number> = new Set<number>(); //cria o Set

let valor: number;


//Processamento
for (let indice = 1; indice <= 10; indice++) {
    console.log(`Digite o ${indice}º número: `);
  valor = rosa.questionInt();
  valoresInteiros.add(valor); //adiciona o número ao Set
}

console.log("\nListar dados do Set: ");
for (let numero of valoresArray.length; numero++) {
  console.log(numero);
}