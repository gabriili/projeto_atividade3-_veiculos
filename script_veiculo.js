import { calcularIPVA, calcularSeguro } from "./script_calculo.js";

document.getElementById("formVeiculo").addEventListener("submit", function(e) {
  e.preventDefault();

  const modelo = document.getElementById("modelo").value;
  const marca = document.getElementById("marca").value;
  const placa = document.getElementById("placa").value;
  const ano = parseInt(document.getElementById("ano").value);
  const valor = parseFloat(document.getElementById("valor").value);
  const combustivel = document.querySelector("input[name='combustivel']:checked").value;

  const seguro = calcularSeguro(valor);
  const ipva = calcularIPVA(valor, combustivel, ano);
  const idade = new Date().getFullYear() - ano;

  let ipvaTexto = (ipva === "Isento") ? "Isento" : `R$ ${ipva.toFixed(2)}`;
  let seguroTexto = `R$ ${seguro.toFixed(2)}`;

  const li = document.createElement("li");
  li.textContent = `Placa: ${placa} | Modelo: ${modelo} | Marca: ${marca} | Ano: ${ano} | Idade: ${idade} anos | Seguro: ${seguroTexto} | IPVA: ${ipvaTexto}`;
  
  document.getElementById("listaVeiculos").appendChild(li);

  // Resetar formulário
  document.getElementById("formVeiculo").reset();
});
