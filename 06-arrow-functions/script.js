/*
  EXERCÍCIO 06 — ARROW FUNCTIONS
*/

// TODO:
// Reescreva as funções abaixo utilizando arrow functions.



const somar = (a, b) => a + b

const subtrair = (a, b) => a - b

const multiplicar = (a, b) => a * b


const dividir = (a, b) => b === 0 ? "Não é possível dividir por 0" : a / b

const operacoes = {
  somar: somar,
  subtrair: subtrair,
  multiplicar: multiplicar,
  dividir: dividir
}

const calcular = (a, b, operacao) => !(operacao in operacoes) ? "Operação inexistente" : operacoes[operacao](a, b)
  

console.log(calcular())
// TODO:
// Identifique quais funções podem utilizar retorno implícito.

// TODO:
// Crie uma arrow function calcular() mantendo o comportamento do exercício anterior.
