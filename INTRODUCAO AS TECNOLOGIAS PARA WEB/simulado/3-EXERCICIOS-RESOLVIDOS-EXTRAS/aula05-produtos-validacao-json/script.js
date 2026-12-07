// ============================================================================
// EXERCÍCIO RESOLVIDO: AULA 05 — PRODUTOS DE E-COMMERCE (100% PRONTO)
// Tema aleatório diferente de músicas para consulta e estudo de sintaxe
// ============================================================================

// 1. Seleção dos elementos do DOM
const formProduto = document.querySelector("#formProduto");
const campoNome = document.querySelector("#nomeProduto");
const campoCategoria = document.querySelector("#categoriaProduto");
const campoPreco = document.querySelector("#precoProduto");

const erroNome = document.getElementById("erroNomeProduto");
const erroCategoria = document.getElementById("erroCategoriaProduto");
const erroPreco = document.getElementById("erroPrecoProduto");
const saidaJsonProduto = document.getElementById("saidaJsonProduto");

// 2. Ouvinte de evento 'submit' no formulário
formProduto.addEventListener("submit", function (event) {
  // Impede o recarregamento tradicional da página
  event.preventDefault();

  // Reset visual das mensagens de erro e bordas vermelhas
  erroNome.innerText = "";
  campoNome.classList.remove("is-invalid");

  erroCategoria.innerText = "";
  campoCategoria.classList.remove("is-invalid");

  erroPreco.innerText = "";
  campoPreco.classList.remove("is-invalid");

  // Captura dos valores digitados com trim e Number
  const nome = campoNome.value.trim();
  const categoria = campoCategoria.value;
  const preco = Number(campoPreco.value);

  // Flag de controle: começa em true
  let valido = true;

  // Regra 1: Nome do produto não pode ser vazio
  if (nome === "") {
    erroNome.innerText = "O nome do produto é obrigatório.";
    campoNome.classList.add("is-invalid");
    valido = false;
  }

  // Regra 2: Categoria deve ser selecionada
  if (categoria === "") {
    erroCategoria.innerText = "Por favor, selecione uma categoria.";
    campoCategoria.classList.add("is-invalid");
    valido = false;
  }

  // Regra 3: Preço deve ser numérico e maior que zero
  if (!preco || preco <= 0) {
    erroPreco.innerText = "Informe um preço positivo válido em reais.";
    campoPreco.classList.add("is-invalid");
    valido = false;
  }

  // Se qualquer regra falhou, interrompe a execução imediatamente
  if (!valido) {
    return;
  }

  // Criação do objeto literal JavaScript
  const novoProduto = {
    nome: nome,
    categoria: categoria,
    preco: preco,
    dataCadastro: new Date().toISOString()
  };

  // Conversão para JSON formatado com 2 espaços de indentação
  const jsonTexto = JSON.stringify(novoProduto, null, 2);
  saidaJsonProduto.innerText = jsonTexto;
});
