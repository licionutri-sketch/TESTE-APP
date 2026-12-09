// Regra da meta de água, usada pelo app (index.html) e pelos testes (testes.html).
// Recebe o peso como foi digitado. Devolve { litros, copos } ou { aviso }.
function calcularMeta(texto) {
  const peso = Number(texto.trim().replace(",", "."));

  if (!(peso >= 20 && peso <= 300)) {
    return { aviso: "Digite um peso entre 20 e 300 kg." };
  }

  const ml = peso * 50;
  return {
    litros: (Math.round(ml / 10) / 100).toFixed(2).replace(".", ","),
    copos: Math.ceil(ml / 250)
  };
}
