const notas = [1.1, 7.0, 10.0, 4.0, 3.3, 8.0, 5.9, 6.0];

const notasBaixas = notas.filter(nota => nota < 6);
 
console.log("Notas baixas:", notasBaixas);
