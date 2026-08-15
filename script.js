// Repositório para o Checkpoint #1 de Engenharia de Software.

// Questão 1 – Verificação de Ambiente
// Saídas dos comandos solicitados:
// node -v -> v22.21.1
// npm -v -> 11.4.2
// git --version -> git version 2.43.0

// Questão 2 – Primeiro HTML + JavaScript
console.log("Mensagem inicial");
alert("Bem-vindo ao Checkpoint!");

// Questão 4 – Declaração de Variáveis
var nomeCurso = "WebDev";
var semestreAtual = 1;
let turma = "1ESS";
let periodo = "Noturno";
const faculdade = "FIAP";
const checkpointNumero = 1;

console.log("var nomeCurso:", nomeCurso);
console.log("var semestreAtual:", semestreAtual);
console.log("let turma:", turma);
console.log("let periodo:", periodo);
console.log("const faculdade:", faculdade);
console.log("const checkpointNumero:", checkpointNumero);

// Questão 5 – Operadores Aritméticos
let a = 20;
let b = 5;

console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);

// Questão 6 – Operadores de Comparação
console.log("5 == '5':", 5 == "5");
console.log("5 === '5':", 5 === "5");
console.log("10 != '10':", 10 != "10");
console.log("10 !== '10':", 10 !== "10");
console.log("8 > 3:", 8 > 3);

// Questão 7 – Operadores Lógicos
const ativo = true;
const aprovado = false;
const notaFinal = 8;

console.log("ativo && aprovado:", ativo && aprovado);
console.log("aprovado || (notaFinal >= 6):", aprovado || notaFinal >= 6);
console.log("!aprovado:", !aprovado);

// Questão 8 – Nova Branch e Merge (Git)
// Exemplo de branch e merge

// Questão 9 – Função de Comparação (Esqueleto)
function compararNumeros(a, b) {
  if (a > b) {
    return "A é maior";
  } else if (b > a) {
    return "B é maior";
  }

  return "Ambos são iguais";
}

console.log(compararNumeros(5, 10));
console.log(compararNumeros(10, 5));
console.log(compararNumeros(7, 7));

// Questão 10 – Operadores no Navegador
const numero1 = 12;
const numero2 = 18;
console.log("Soma:", numero1 + numero2);

const ligado = true;
const admin = false;
console.log("ligado && admin:", ligado && admin);
console.log("ligado || admin:", ligado || admin);
