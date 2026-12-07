// ============================================================================
// EXERCÍCIO RESOLVIDO: AULA 08 — CATÁLOGO DE FILMES (100% PRONTO)
// Tema aleatório diferente de músicas para você estudar a sintaxe exata do exame
// ============================================================================

const filmesMock = [
  { id: 1, titulo: "Interestelar", diretor: "Christopher Nolan", genero: "Ficção", ano: 2014 },
  { id: 2, titulo: "Matrix", diretor: "Lana e Lilly Wachowski", genero: "Ficção", ano: 1999 },
  { id: 3, titulo: "Mad Max: Estrada da Fúria", diretor: "George Miller", genero: "Ação", ano: 2015 },
  { id: 4, titulo: "Toy Story", diretor: "John Lasseter", genero: "Animação", ano: 1995 }
];

// ============================================================================
// 1. RENDERIZAÇÃO DINÂMICA DA TABELA
// ============================================================================
function renderizarTabela(lista) {
  // 1. Busca o <tbody> pelo ID
  const tabela = document.getElementById("tabelaFilmes");

  // 2. Limpa o conteúdo anterior para evitar duplicação
  tabela.innerHTML = "";

  // 3. Percorre cada filme e monta a linha <tr>
  lista.forEach(function (filme) {
    tabela.innerHTML += `
      <tr>
        <td>${filme.id}</td>
        <td>${filme.titulo}</td>
        <td>${filme.diretor}</td>
        <td>${filme.genero}</td>
        <td>${filme.ano}</td>
      </tr>
    `;
  });
}

// Inicializa a tabela assim que a página carrega
renderizarTabela(filmesMock);

// ============================================================================
// 2. FILTRAGEM COM .filter()
// ============================================================================
const btnFiltrar = document.getElementById("btnFiltrarFilmes");
const filtroGenero = document.getElementById("filtroGenero");

btnFiltrar.addEventListener("click", function () {
  const generoSelecionado = filtroGenero.value;

  // Se o usuário selecionou um gênero específico:
  if (generoSelecionado !== "") {
    const filmesFiltrados = filmesMock.filter(function (filme) {
      return filme.genero === generoSelecionado;
    });
    renderizarTabela(filmesFiltrados);
  } else {
    // Se selecionou "Todos os gêneros", mostra a lista original completa
    renderizarTabela(filmesMock);
  }
});

// Botão para limpar o filtro
const btnLimpar = document.getElementById("btnLimparFiltro");
btnLimpar.addEventListener("click", function () {
  filtroGenero.value = "";
  renderizarTabela(filmesMock);
});

// ============================================================================
// 3. CONSUMO DE API REST COM FETCH E ASYNC/AWAIT
// ============================================================================
const API_URL = "http://localhost:3000";

// 3.1 GET: Listar todos ou com query parameter ?genero=...
async function listarFilmesApi(genero = "") {
  let url = `${API_URL}/filmes`;
  if (genero !== "") {
    url += `?genero=${encodeURIComponent(genero)}`;
  }

  const resposta = await fetch(url);
  const dados = await resposta.json();
  return dados;
}

// 3.2 GET por ID: Buscar um filme específico
async function buscarFilmePorIdApi(id) {
  const resposta = await fetch(`${API_URL}/filmes/${id}`);
  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Filme não encontrado");
  }

  return dados;
}

// 3.3 POST: Cadastrar novo filme
async function cadastrarFilmeApi(novoFilme) {
  const resposta = await fetch(`${API_URL}/filmes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(novoFilme)
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao cadastrar filme");
  }

  return dados;
}

// 3.4 PUT: Atualizar filme existente
async function atualizarFilmeApi(id, filmeAtualizado) {
  const resposta = await fetch(`${API_URL}/filmes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(filmeAtualizado)
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao atualizar filme");
  }

  return dados;
}

// 3.5 DELETE: Inativação lógica
async function inativarFilmeApi(id) {
  const resposta = await fetch(`${API_URL}/filmes/${id}`, {
    method: "DELETE"
  });

  const dados = await resposta.json();
  return dados;
}

// Botão de simulação da interface
const btnSimularFetch = document.getElementById("btnSimularFetch");
const saidaFetch = document.getElementById("saidaFetch");

btnSimularFetch.addEventListener("click", async function () {
  try {
    saidaFetch.innerText = "Chamando GET http://localhost:3000/filmes...";
    const lista = await listarFilmesApi();
    saidaFetch.innerText = JSON.stringify(lista, null, 2);
  } catch (erro) {
    saidaFetch.innerText = "Aviso: para o fetch funcionar de verdade, suba o backend da API Express na porta 3000.\nDetalhes do erro: " + erro;
  }
});
