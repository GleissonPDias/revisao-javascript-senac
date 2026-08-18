/*
  EXERCÍCIO 05 — CALCULADORA UTILIZANDO FUNÇÕES
*/

function somar(a, b) {
  return a+b
}

function subtrair(a, b) {
  return a-b
}

function multiplicar(a, b) {
  return a * b
}

function dividir(a, b) {

  if(b === 0){
    return "Não pode dividir por 0"
  }
  return a/b
}

function calcular(a, b, operacao) {

  const operacoes = {
    somar: somar,
    subtrair: subtrair,
    multiplicar: multiplicar,
    dividir: dividir
  }

  if(!(operacao in operacoes))
      return "Operação inexistente"
  
  if(operacao === null)
    return "Informe qual operação deseja realizar."


  return operacoes[operacao](a,b)
  
  // TODO:
  // Escolha a função correta conforme a operação.
  // Trate também uma operação desconhecida.
}

console.log(calcular(10, 5, "dividir"))

// TODO:
// Faça alguns testes com calcular().
