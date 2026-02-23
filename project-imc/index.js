const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const result = document.getElementById("resultado");

const form = document.querySelector("#imc-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const pesoValue = peso.value;
  const alturaValue = altura.value;

  result.innerText = `IMC: ${calcImc(pesoValue, alturaValue)}`;

})


function calcImc(peso, altura) {
  return (peso / (altura ** 2)).toFixed(1);
}