// ============================================================================
// AULA 08: SERVIÇO DE API COM FETCH (api.js / api-service.js)
// Prof. José Guilherme Picolo — PUC-Campinas
// Concentra as 5 chamadas HTTP assíncronas com fetch() e async/await (Slides 06 a 16)
// ============================================================================

const API_BASE_URL = "http://localhost:3000";

// 1. GET: Listar músicas (com filtro opcional de query parameter) (Slide 08)
async function listarMusicasApi(situacao = "") {
  let url = API_BASE_URL + "/musicas";

  // Se passou filtro, concatena ?situacao=... na URL
  if (situacao !== "") {
    url += "?situacao=" + encodeURIComponent(situacao);
  }

  // fetch() faz requisição GET por padrão
  const resposta = await fetch(url);
  const dados = await resposta.json();
  return dados;
}

// 2. GET por ID: Buscar uma música específica e tratar erro 404 (Slide 11 e 16)
async function buscarMusicaPorIdApi(id) {
  const resposta = await fetch(API_BASE_URL + "/musicas/" + id);
  const dados = await resposta.json();

  // ATENÇÃO DE PROVA: fetch NÃO lança erro no catch para status 404!
  // resposta.ok só é true para códigos entre 200 e 299 (Slide 16)
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Música não encontrada");
  }

  return dados;
}

// 3. POST: Cadastrar nova música enviando JSON no body (Slide 12)
async function cadastrarMusicaApi(musicaObjeto) {
  const resposta = await fetch(API_BASE_URL + "/musicas", {
    method: "POST", // Método HTTP
    headers: {
      "Content-Type": "application/json" // Avisa ao Express que o corpo é JSON
    },
    body: JSON.stringify(musicaObjeto) // Serializa o objeto JS para texto
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao cadastrar música");
  }

  return dados;
}

// 4. PUT: Atualizar música existente (ID na URL + novos dados no body) (Slide 13)
async function atualizarMusicaApi(id, musicaObjeto) {
  const resposta = await fetch(API_BASE_URL + "/musicas/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(musicaObjeto)
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao atualizar música");
  }

  return dados;
}

// 5. DELETE: Inativação lógica da música pelo ID (Slide 14)
async function inativarMusicaApi(id) {
  const resposta = await fetch(API_BASE_URL + "/musicas/" + id, {
    method: "DELETE"
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao inativar música");
  }

  return dados;
}
