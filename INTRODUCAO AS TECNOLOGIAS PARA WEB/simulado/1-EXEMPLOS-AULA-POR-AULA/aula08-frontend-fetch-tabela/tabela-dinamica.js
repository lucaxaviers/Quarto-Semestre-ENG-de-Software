// ============================================================================
// AULA 08: RENDERIZAÇÃO DE TABELA DINÂMICA E FILTRO (alunos-lista.js)
// Prof. José Guilherme Picolo — PUC-Campinas
// Preenchimento de tabela no DOM com innerHTML = "" e forEach (Slides 09 e 10)
// ============================================================================

// 1. RENDERIZAR TABELA (Slide 09):
// Transforma um array de objetos em linhas <tr> e colunas <td>
function renderizarTabela(listaDeMusicas) {
  // Passo 1: Busca o elemento <tbody> pelo ID
  const tabela = document.getElementById("tabelaMusicas");

  // Passo 2 (CUIDADO CRÍTICO DE PROVA - Slide 09):
  // Limpar a tabela antes de preencher!
  // Se não limpar innerHTML, a tabela duplica os dados a cada recarregamento/filtro!
  tabela.innerHTML = "";

  // Se a lista estiver vazia, exibe aviso amigável
  if (listaDeMusicas.length === 0) {
    tabela.innerHTML = `<tr><td colspan="4" style="text-align:center;">Nenhuma música encontrada.</td></tr>`;
    return;
  }

  // Passo 3: Percorre o array com forEach montando uma linha HTML para cada música
  listaDeMusicas.forEach(function (musica) {
    tabela.innerHTML += `
      <tr>
        <td>${musica.id}</td>
        <td>${musica.titulo}</td>
        <td>${musica.artista}</td>
        <td>${musica.situacao}</td>
      </tr>
    `;
  });
}

// 2. FILTRAR POR SITUAÇÃO USANDO FETCH (Slide 10):
async function aplicarFiltroSituacao() {
  const select = document.getElementById("filtroSituacao");
  const situacao = select.value; // "" ou "Ativa" ou "Inativa"
  const statusDiv = document.getElementById("statusConexao");

  try {
    statusDiv.innerText = "Consultando API Express na porta 3000...";
    // Chama a função fetch definida em api-service.js passando o filtro
    const musicas = await listarMusicasApi(situacao);
    
    // Atualiza a tabela na tela com o retorno da API
    renderizarTabela(musicas);
    statusDiv.innerText = `Sucesso: ${musicas.length} música(s) carregada(s) da API.`;
  } catch (erro) {
    statusDiv.innerText = `Erro de conexão: ${erro.message}. (O servidor backend está rodando em http://localhost:3000?)`;
  }
}

// 3. EVENT LISTENERS
const btnFiltrar = document.getElementById("btnFiltrar");
const btnCarregarTodas = document.getElementById("btnCarregarTodas");

btnFiltrar.addEventListener("click", aplicarFiltroSituacao);

btnCarregarTodas.addEventListener("click", function () {
  document.getElementById("filtroSituacao").value = "";
  aplicarFiltroSituacao();
});

// Ao abrir a página pela primeira vez, tenta buscar a lista inicial
window.addEventListener("DOMContentLoaded", function () {
  aplicarFiltroSituacao();
});
