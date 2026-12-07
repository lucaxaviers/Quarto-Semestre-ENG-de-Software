// ============================================================================
// EXEMPLO 0 (100% PRONTO E COMENTADO): FLUXO DA AULA 05
// Caminho dos dados: HTML -> Evento -> DOM -> Validação -> Objeto -> JSON
// ============================================================================

// 1. Primeiro selecionamos os elementos do DOM que vamos ler ou alterar:
//    - querySelector("#id") usa seletor CSS (# para ID, . para classe)
//    - getElementById("id") busca diretamente pelo nome do ID
const formExemplo = document.querySelector("#formExemplo");
const campoTituloExemplo = document.querySelector("#tituloExemplo");
const campoPrioridadeExemplo = document.querySelector("#prioridadeExemplo");
const erroTituloExemplo = document.getElementById("erroTituloExemplo");
const saidaExemplo = document.getElementById("saidaExemplo");

// 2. Registramos o ouvinte de evento 'submit' no FORMULÁRIO (e não no botão)
formExemplo.addEventListener("submit", function (event) {
  // 3. OBRIGATÓRIO: preventDefault() bloqueia o envio tradicional do navegador
  //    Sem isso, a página recarrega e perdemos os dados no JavaScript!
  event.preventDefault();

  // 4. Limpamos as mensagens de erro e classes CSS de tentativas anteriores
  erroTituloExemplo.innerText = "";
  campoTituloExemplo.classList.remove("is-invalid");

  // 5. Capturamos o valor digitado (.value) e usamos .trim() para remover
  //    espaços em branco antes e depois do texto (evita validar "   " como válido)
  const titulo = campoTituloExemplo.value.trim();
  const prioridade = campoPrioridadeExemplo.value;

  // 6. Validamos antes de continuar usando comparação estrita (=== compara valor e tipo)
  if (titulo === "") {
    erroTituloExemplo.innerText = "O título da demanda é obrigatório.";
    campoTituloExemplo.classList.add("is-invalid"); // Destaca o campo em vermelho
    return; // O return interrompe a função imediatamente quando a regra falha!
  }

  // 7. Agrupamos os dados relacionados em um Objeto JavaScript
  const demanda = {
    titulo: titulo,
    prioridade: prioridade
  };

  // 8. Convertemos o Objeto JS para texto JSON com JSON.stringify()
  const jsonTexto = JSON.stringify(demanda, null, 2);
  saidaExemplo.innerText = jsonTexto; 
});


// ============================================================================
// EXERCÍCIO 1: VALIDAÇÃO COMPLETA E GERAÇÃO DE JSON (AULA 05)
// ============================================================================

const formMusica = document.querySelector("#formMusica");
const campoTituloMusica = document.querySelector("#tituloMusica");
const campoArtistaMusica = document.querySelector("#artistaMusica");
const campoDuracaoMusica = document.querySelector("#duracaoMusica");

const erroTituloMusica = document.getElementById("erroTituloMusica");
const erroArtistaMusica = document.getElementById("erroArtistaMusica");
const erroDuracaoMusica = document.getElementById("erroDuracaoMusica");
const saidaExercicio1 = document.getElementById("saidaExercicio1");

formMusica.addEventListener("submit", function (event) {
  // CONCEITO 1: event.preventDefault() - Impede o reload da página ao enviar o form
  event.preventDefault();

  // CONCEITO 2: Reset visual - Limpa as mensagens de texto e bordas vermelhas anteriores
  erroTituloMusica.innerText = "";
  campoTituloMusica.classList.remove("is-invalid");
  erroArtistaMusica.innerText = "";
  campoArtistaMusica.classList.remove("is-invalid");
  erroDuracaoMusica.innerText = "";
  campoDuracaoMusica.classList.remove("is-invalid");

  // 1. Capture o valor do campo de título (usando .value e .trim())
  const titulo = campoTituloMusica.value.trim();

  // 2. Capture o valor do campo de artista (usando .value e .trim())
  const artista = campoArtistaMusica.value.trim();
  
  // 3. Capture a duração e converta para número com Number()
  const duracao = Number(campoDuracaoMusica.value);

  // 4. Crie uma variável (flag) iniciando como true para monitorar se há erros
  let flag = true;

  // 5. Se o título for vazio (""):
  //    - Mostre uma mensagem em erroTituloMusica.innerText
  //    - Adicione a classe "is-invalid" no campoTituloMusica
  //    - Mude a flag para false
  if(titulo === ""){
    erroTituloMusica.innerText = "Titulo Vazio.";
    campoTituloMusica.classList.add("is-invalid");
    flag = false;
  }

  // 6. Se o artista for vazio (""):
  //    - Mostre uma mensagem em erroArtistaMusica.innerText
  //    - Adicione a classe "is-invalid" no campoArtistaMusica
  //    - Mude a flag para false
  if(artista === ""){
    erroArtistaMusica.innerText = "Artista vazio."
    campoArtistaMusica.classList.add("is-invalid");
    flag = false;
  }

  // 7. Se a duração for inválida (NaN) ou menor/igual a zero:
  //    - Mostre uma mensagem em erroDuracaoMusica.innerText
  //    - Adicione a classe "is-invalid" no campoDuracaoMusica
  //    - Mude a flag para false
  if(!duracao || duracao <= 0 ){
    erroDuracaoMusica.innerText = "Duração Invalida";
    campoDuracaoMusica.classList.add("is-invalid")
    flag = false;
  }

  // 8. Se a flag for false, interrompa a função imediatamente com return
  if(flag === false){
    return;
  }

  // 9. Agrupe os dados validados em um objeto { titulo, artista, duracao }
  const novaMusica = {
    titulo: titulo,
    artista: artista,
    duracao: duracao
  }
  
  // 10. Converta o objeto para JSON formatado e mostre dentro de saidaExercicio1.innerText
  const jsonMusica = JSON.stringify(novaMusica, null, 3);
  saidaExercicio1.innerText = jsonMusica;
});


// ============================================================================
// EXERCÍCIO 2: TABELA DINÂMICA E FILTRO EM MEMÓRIA (AULA 08)
// ============================================================================

const musicasMock = [
  { id: 1, titulo: "Bohemian Rhapsody", artista: "Queen", situacao: "Ativa" },
  { id: 2, titulo: "Billie Jean", artista: "Michael Jackson", situacao: "Ativa" },
  { id: 3, titulo: "Garota de Ipanema", artista: "Tom Jobim", situacao: "Ativa" },
  { id: 4, titulo: "Lose Yourself", artista: "Eminem", situacao: "Inativa" }
];

function renderizarTabela(listaDeMusicas) {
  // 1. Busque o elemento <tbody> da tabela pelo ID ("tabelaMusicas")
  // 2. Limpe o conteúdo do <tbody> para evitar duplicação de linhas ao filtrar
  // 3. Percorra cada item da lista (com .forEach) e adicione as linhas <tr> com as 4 colunas <td>
  const tabela

}

const btnFiltrar = document.getElementById("btnFiltrar");
btnFiltrar.addEventListener("click", function () {
  // 1. Obtenha o valor selecionado no <select id="filtroSituacao"> (.value)
  // 2. Se houver filtro selecionado (diferente de ""), filtre musicasMock com .filter() e renderize a lista filtrada
  // 3. Se não houver filtro (estiver vazio ""), renderize a lista completa musicasMock
});


// ============================================================================
// EXERCÍCIO 5: CONSUMO DE API REST COM FETCH (AULA 08)
// ============================================================================

const API_BASE_URL = "http://localhost:3000";

// 5.1 GET: Listar músicas (com filtro opcional por query parameter ?situacao=...)
async function listarMusicasApi(situacao = "") {
  // 1. Monte a URL base apontando para /musicas
  // 2. Se o parâmetro 'situacao' foi fornecido, concatene o query parameter ?situacao= na URL
  // 3. Faça a requisição assíncrona usando fetch()
  // 4. Converta a resposta para JSON e retorne o resultado
}

// 5.2 GET por ID: Buscar uma música específica e tratar erro 404
async function buscarMusicaPorIdApi(id) {
  // 1. Faça o fetch() para o endpoint /musicas/:id
  // 2. Converta a resposta para JSON
  // 3. Se a resposta não for bem-sucedida (!resposta.ok), lance um Error com a mensagem recebida
  // 4. Retorne os dados da música
}

// 5.3 POST: Cadastrar nova música enviando JSON no corpo
async function cadastrarMusicaApi(musicaObjeto) {
  // 1. Faça o fetch() com método POST para /musicas
  // 2. Passe os cabeçalhos (Content-Type: application/json) e o corpo serializado com JSON.stringify
  // 3. Converta a resposta para JSON
  // 4. Se !resposta.ok lance um Error, caso contrário retorne os dados cadastrados
}

// 5.4 PUT: Atualizar música existente (ID na URL + dados no corpo)
async function atualizarMusicaApi(id, musicaObjeto) {
  // 1. Faça o fetch() com método PUT para /musicas/:id
  // 2. Passe os cabeçalhos JSON e o objeto serializado no corpo
  // 3. Converta para JSON, valide resposta.ok e retorne os dados atualizados
}

// 5.5 DELETE Lógico: Inativar música pelo ID
async function inativarMusicaApi(id) {
  // 1. Faça o fetch() com método DELETE para /musicas/:id
  // 2. Converta e retorne o JSON de resposta
}

