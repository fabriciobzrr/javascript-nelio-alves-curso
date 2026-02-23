let peso, altura;

peso = 95;
altura = 1.80;

const imc = peso / (Math.pow(altura, 2))
console.log(`Seu IMC é ${imc.toFixed(1)}`)