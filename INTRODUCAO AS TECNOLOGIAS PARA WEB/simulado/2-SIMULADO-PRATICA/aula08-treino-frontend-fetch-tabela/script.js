// ============================================================================
// SIMULADO PRÁTICO: AULA 08 — TABELA DINÂMICA E FETCH (PARA VOCÊ FAZER)
// ============================================================================

// Base de dados mockada para treinar a tabela antes de conectar na API real:
const musicasMock = [
  { id: 1, titulo: "Bohemian Rhapsody", artista: "Queen", situacao: "Ativa" },
  { id: 2, titulo: "Billie Jean", artista: "Michael Jackson", situacao: "Ativa" },
  { id: 3, titulo: "Garota de Ipanema", artista: "Tom Jobim", situacao: "Ativa" },
  { id: 4, titulo: "Lose Yourself", artista: "Eminem", situacao: "Inativa" }
];


// ============================================================================
// EXERCÍCIO 1: RENDERIZAÇÃO DINÂMICA NO <tbody>
// ============================================================================
function renderizarTabela(listaDeMusicas) {
  // PASSO 1: Busque o elemento <tbody> pelo ID ("tabelaMusicas")
  const tabela = document.getElementById("tabelaMusicas");

  // PASSO 2: Limpe o conteúdo do <tbody> para evitar duplicação (innerHTML = "")
  tabela.innerHTML = "";

  // PASSO 3: Percorra a lista com .forEach(...) e injete cada linha <tr> com as 4 colunas <td>:
  //          - id, titulo, artista, situacao
  listaDeMusicas.forEach(function(musica) {
    tabela.innerHTML = `
      <tr>
        <td>${musica.id}</td>
        <td>${musica.titulo}</td>
        <td>${musica.artista}</td>
        <td>${musica.situacao}</td>
      </tr>
    `
  });
}

renderizarTabela(musicasMock);


// ============================================================================
// EXERCÍCIO 2: FILTRO NO FRONTEND COM .filter()
// ============================================================================
const btnFiltrar = document.getElementById("btnFiltrar");
const filtroSituacao = document.getElementById("filtroSituacao");

btnFiltrar.addEventListener("click", function () {
  // PASSO 1: Obtenha o valor selecionado no select filtroSituacao (.value)
  const filtro = filtroSituacao.value.trim();
  // PASSO 2: Se houver filtro selecionado (diferente de ""):
  //          - Filtre musicasMock com .filter(m => m.situacao === valor)
  //          - Chame renderizarTabela(listaFiltrada)
  if(filtro !== ""){
    const listaFiltrada = musicasMock.filter(m => m.situacao === filtro);
    renderizarTabela(listaFiltrada);
  }

  // PASSO 3: Se não houver filtro (estiver vazio ""):
  //          - Chame renderizarTabela(musicasMock) com a lista inteira
  if(filtro === ""){
    renderizarTabela(musicasMock);
  }

});

// Botão para resetar o filtro e mostrar tudo:
const btnRecarregar = document.getElementById("btnRecarregar");
btnRecarregar.addEventListener("click", function () {
  filtroSituacao.value = "";
  renderizarTabela(musicasMock);
});


// ============================================================================
// EXERCÍCIO 3: CONSUMO DA API REST COM FETCH E ASYNC/AWAIT
// ============================================================================
const API_URL = "http://localhost:3000";

// 3.1 Listar músicas da API (GET /musicas)
async function listarMusicasApi(situacao = "") {

  let url = `${API_URL}/musicas`;
  // 1. Se 'situacao' foi passada, monte a URL com query param: `${API_URL}/musicas?situacao=${situacao}`
  if(situacao){
    url = `${API_URL}/musicas?situacao=${situacao}`;
  }

  // 2. Chame const resposta = await fetch(url), um GET puxa/ler os dados
  const resposta = await fetch(url);

  if(!resposta.ok){
    throw new Error("Error ao buscar musicas");
  }

  // 3. Converta para JSON: const dados = await resposta.json()
  const dados = await resposta.json;

  // 4. Retorne os dados
  return dados

}

// 3.2 Buscar música específica por ID (GET /musicas/:id)
async function buscarMusicaPorIdApi(id) {
  // 1. Faça o fetch na URL `${API_URL}/musicas/${id}`
  let url = `${API_URL}/musicas`
  
  if(id){
    url = `${API_URL}/musicas/${id}`;
  }

  // 2. Converta a resposta para JSON
  const resposta = resposta.json;

  // 3. Se !resposta.ok lance um Error com a mensagem recebida
  if(!resposta.ok){
    throw new Error("Error")
  }

  // 4. Retorne a música
  return resposta;

}

// 3.3 Cadastrar nova música (POST /musicas)
async function cadastrarMusicaApi(novaMusica) {
  // 1. Faça fetch com método "POST" para `${API_URL}/musicas`
  //    Passando headers: { "Content-Type": "application/json" }
  //    e body: JSON.stringify(novaMusica)
  let url = `${API_URL}/musicas`;
  const resposta = await fetch (url,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novaMusica)
  }

)

  // 2. Converta para JSON e valide se resposta.ok
  if(!resposta.ok){
    throw new Error("Error ao cadastrar nova musica");
  }

  const musicaCadastrada = await resposta.json();

  // 3. Retorne a música cadastrada
  return musicaCadastrada;

}

// 3.4 Atualizar música (PUT /musicas/:id)
async function atualizarMusicaApi(id, dadosAtualizados) {
  // 1. Faça fetch com método "PUT" para `${API_URL}/musicas/${id}`
  let url = `${API_URL}/musica/${id}`

  const resposta = await fetch (url,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dadosAtualizados)
    });

  // 2. Converta para JSON, valide resposta.ok e retorne
  const musicaAtualizada = await resposta.json();
  return musicaAtualizada;

}

// 3.5 Inativar música (DELETE /musicas/:id)
async function inativarMusicaApi(id) {
  // 1. Faça fetch com método "DELETE" para `${API_URL}/musicas/${id}`
  let url = `${API_URL}/musicas/${id}`

  const resposta = await fetch(url,
    {
      method: "DELETE",
    });
    
  // 2. Converta para JSON e retorne o resultado
  const musicaInativa = await resposta.json();
  return musicaInativa;

}

// Botão da interface para testar a chamada da API:
const btnTestarFetch = document.getElementById("btnTestarFetch");
const saidaApi = document.getElementById("saidaApi");

btnTestarFetch.addEventListener("click", async function () {
  try {
    saidaApi.innerText = "Consultando API na porta 3000...";
    const musicas = await listarMusicasApi();
    saidaApi.innerText = JSON.stringify(musicas, null, 2);
    renderizarTabela(musicas);
  } catch (erro) {
    saidaApi.innerText = "Erro ao conectar com a API:\n" + erro;
  }
});
