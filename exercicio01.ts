//Exercicio 1 - Criar array de objetos tipo string

// Importa a biblioteca readline-sync para permitir entrada de dados pelo teclado
import rosa = require("readline-sync");

let cor, indice; //variável para armazenar cada cor digitada
const cores: string[] = []; // vetor que guardará todas as cores

//Laço para pedir 5 cores ao usuario
for(indice = 1; indice <= 5; indice++){
    console.log(`Digite a ${indice}ª cor: `);

     // Solicita uma cor e armazena na variável 'cor'
     cor = rosa.question();
    
     // Adiciona a cor digitada ao vetor 'cores'
  cores.push(cor);
}

// Exibe todas as cores digitadas na ordem original
console.log("\nListar todas as cores: ");
for(cor of cores){
    console.log(cor);
}

// Ordena o vetor de cores em ordem alfabética (A-Z)
cores.sort();
console.log("\nOrdenar as cores (A-Z): ");
for(cor of cores){
    console.log(cor);
}