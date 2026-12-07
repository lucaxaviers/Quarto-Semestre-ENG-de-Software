// ==========================================================================
// PREPARATÓRIO P3 — TECNOLOGIAS WEB (PUC-CAMPINAS)
// Simulador de Fetch API + Sessão, Questões e Laboratórios Práticos
// ==========================================================================

const acertosTeoricos = new Set();
const acertosPraticos = new Set();

const STORAGE_KEY_TEORICO = "itw_p3_acertos_teoricos";
const STORAGE_KEY_PRATICO = "itw_p3_acertos_praticos";

const ALUNOS_INICIAIS = [
  { ra: 1, nome: "João da Silva", email: "joao@aluno.edu.br", curso: "Engenharia de Software", semestre: 2, situacao: "Ativo" },
  { ra: 2, nome: "Maria da Silva", email: "maria@aluno.edu.br", curso: "Sistemas de Informação", semestre: 8, situacao: "Formado" },
  { ra: 3, nome: "Lucas Xavier", email: "lucas@aluno.edu.br", curso: "Engenharia de Software", semestre: 4, situacao: "Ativo" },
  { ra: 4, nome: "Ana Souza", email: "ana@aluno.edu.br", curso: "Sistemas de Informação", semestre: 5, situacao: "Trancado" }
];

let alunosMemoria = JSON.parse(JSON.stringify(ALUNOS_INICIAIS));
let sessaoSimulada = "aberto";
let filtroAtualQuestoes = "todas";

const questoesP3 = [
  {
    id: 1,
    categoria: "fetch",
    aula: "Aula 08/09 — Fetch & Async",
    pergunta: "Ao chamar fetch('http://localhost:3000/alunos/999') e o servidor Express responder com status 404 e JSON { mensagem: 'Aluno não encontrado' }, o que ocorre se não testarmos resposta.ok?",
    codigo: "try {\n  const resp = await fetch(url);\n  const dados = await resp.json();\n  preencherFormulario(dados);\n} catch (erro) {\n  mostrarErro(erro.message);\n}",
    opcoes: [
      "O fetch() só rejeita a Promise em erro de rede/CORS; o 404 NÃO cai no catch, então preencherFormulario(dados) roda com dados de erro.",
      "O fetch() lança exceção automaticamente para qualquer status maior que 399 e cai direto no catch.",
      "O método resp.json() retorna null automaticamente quando o status é 404."
    ],
    correta: 0,
    explicacao: "No Fetch API, respostas HTTP 400, 404 ou 500 são respostas válidas do servidor e resolvem a Promise. Por isso o gabarito checa if (!resposta.ok) e usa throw new Error(dados.mensagem)."
  },
  {
    id: 2,
    categoria: "fetch",
    aula: "Aula 08/09 — POST com JSON",
    pergunta: "Um aluno enviou um POST /alunos via fetch, mas no Express req.body chegou vazio/undefined (ou como '[object Object]'). Qual configuração faltou no segundo argumento do fetch?",
    opcoes: [
      "Faltou definir method: 'GET' e remover o objeto de opções.",
      "Faltou headers: { 'Content-Type': 'application/json' } e serializar o objeto com body: JSON.stringify(aluno).",
      "Faltou chamar window.location.reload() logo após o fetch."
    ],
    correta: 1,
    explicacao: "Sem o cabeçalho Content-Type: application/json, o middleware express.json() não interpreta o corpo. Sem JSON.stringify(aluno), o objeto JS vira a string '[object Object]'."
  },
  {
    id: 3,
    categoria: "fetch",
    aula: "Aula 08/09 — CORS",
    pergunta: "O frontend roda em http://localhost:5500 (Live Server) e o backend em http://localhost:3000. O navegador bloqueia a requisição fetch. Por quê e como resolver?",
    opcoes: [
      "Portas diferentes formam origens diferentes (CORS). Instala-se o pacote cors no backend e adiciona-se app.use(cors()).",
      "O navegador bloqueia porque falta 'type': 'module' no HTML do frontend.",
      "O erro acontece porque o fetch não suporta requisições para localhost."
    ],
    correta: 0,
    explicacao: "Origem é a tríade protocolo + domínio + porta. Portas 5500 e 3000 são origens distintas; o navegador exige que o backend autorize via cabeçalhos CORS (app.use(cors()))."
  },
  {
    id: 4,
    categoria: "fetch",
    aula: "Aula 08/09 — DOM & Tabela",
    pergunta: "Ao clicar duas vezes em 'Carregar alunos' ou filtrar por situação, todas as linhas aparecem duplicadas na tabela HTML. Qual linha faltou em renderizarTabela(alunos)?",
    opcoes: [
      "Faltou await antes do alunos.forEach(...).",
      "Faltou limpar o conteúdo anterior com tabela.innerHTML = '' antes de percorrer o array.",
      "Faltou passar method: 'GET' dentro do fetch."
    ],
    correta: 1,
    explicacao: "Como o loop usa tabela.innerHTML += '<tr>...', se você não zerar tabela.innerHTML = '' no início da função, os novos registros são somados aos antigos (Slide 10 da Aula 08)."
  },
  {
    id: 5,
    categoria: "fetch",
    aula: "Aula 08/09 — DELETE Lógico",
    pergunta: "No projeto da disciplina, o que acontece quando o usuário confirma a exclusão na tela e o frontend executa fetch(`${API_BASE_URL}/alunos/${ra}`, { method: 'DELETE' })?",
    opcoes: [
      "O registro é apagado permanentemente com splice ou DELETE FROM alunos.",
      "Executa-se uma inativação lógica: o registro permanece guardado, sua situação muda para 'Inativo' e o frontend recarrega a lista.",
      "O navegador envia o objeto aluno inteiro no body da requisição DELETE."
    ],
    correta: 1,
    explicacao: "A disciplina adota DELETE lógico (soft delete) para preservar histórico e integridade: a situação muda para 'Inativo' e o registro continua consultável/filtrável."
  },
  {
    id: 6,
    categoria: "fetch",
    aula: "Aula 09 — Formulário & URL",
    pergunta: "Como a página manipular-aluno.html descobre se foi aberta pelo botão 'Editar' (com ?ra=1 na URL) e impede que o botão Salvar recarregue a página?",
    opcoes: [
      "Lê new URLSearchParams(window.location.search).get('ra') no DOMContentLoaded e chama evento.preventDefault() no submit.",
      "Usa document.cookie para ler o RA e chama JSON.parse(evento) no submit.",
      "Lê req.params.ra diretamente no navegador e usa return false no HTML."
    ],
    correta: 0,
    explicacao: "Em aluno-formulario.js, carregarAlunoPelaUrl() usa URLSearchParams para ler ?ra= da URL e ativar modoEdicao = true; salvarAluno(evento) chama evento.preventDefault() para controlar POST vs PUT via fetch."
  },
  {
    id: 7,
    categoria: "oracle",
    aula: "Aula 10 — OracleDB",
    pergunta: "Por que as queries SELECT no backend com oracledb usam `SELECT ra AS \"ra\", nome AS \"nome\"` junto com `oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT`?",
    opcoes: [
      "Porque sem aliases com aspas duplas, o Oracle devolve as chaves do objeto em MAIÚSCULAS (RA, NOME), quebrando aluno.ra e aluno.nome no frontend.",
      "Porque o Express não aceita SQL sem aspas duplas em todas as palavras.",
      "Para criptografar os nomes das colunas antes de enviar pela VPN."
    ],
    correta: 0,
    explicacao: "OUT_FORMAT_OBJECT transforma linhas em objetos JS, mas não altera a caixa das colunas do Oracle (maiúsculas por padrão). Os aliases com aspas duplas garantem chaves em minúsculas."
  },
  {
    id: 8,
    categoria: "oracle",
    aula: "Aula 10 — Pool & Commit",
    pergunta: "Em uma rota POST /alunos com oracledb, o INSERT executou sem erro, mas outra conexão no SQL Developer (ou um GET seguinte) não enxerga o aluno e o pool trava após 10 pedidos. O que faltou?",
    opcoes: [
      "Faltou passar { autoCommit: true } no conn.execute() e devolver a conexão com conn.close() dentro do bloco finally.",
      "Faltou chamar initPool() dentro de cada requisição GET e POST.",
      "Faltou colocar a senha do Oracle dentro do arquivo api.js no frontend."
    ],
    correta: 0,
    explicacao: "Sem autoCommit: true (ou COMMIT), a transação fica aberta só naquela sessão; sem conn.close() no finally, as conexões do pool (poolMax: 10) nunca são devolvidas."
  },
  {
    id: 9,
    categoria: "oracle",
    aula: "Aula 10 — Contrato de Respostas",
    pergunta: "Segundo o contrato da Aula 10 (Slide 30), o que o backend Oracle retorna quando GET /alunos/:ra não encontra registro, e quando PUT/DELETE têm rowsAffected === 0?",
    opcoes: [
      "GET /:ra retorna status 200 com null; PUT e DELETE com rowsAffected === 0 retornam status 404.",
      "Todos retornam status 201 com array vazio [].",
      "GET /:ra apaga o cache do navegador e PUT retorna 500."
    ],
    correta: 0,
    explicacao: "Na versão da Aula 10, GET /alunos/:ra responde 200 com o objeto ou null (exigindo conferência no front), enquanto PUT e DELETE verificam result.rowsAffected === 0 e respondem 404."
  },
  {
    id: 10,
    categoria: "auth",
    aula: "Aula 11 — 401 vs 403",
    pergunta: "Maria fez login com perfil 'Consulta' e recebe 200 em GET /alunos, mas ao tentar POST /alunos recebe 403. Já um usuário sem cookie recebe 401. Qual a diferença?",
    opcoes: [
      "401 indica falta de autenticação (sem sessão válida); 403 indica usuário autenticado, porém sem autorização/permissão Admin para aquela operação.",
      "401 significa senha forte e 403 significa erro de sintaxe no SQL.",
      "Ambos significam que o servidor Express está desligado."
    ],
    correta: 0,
    explicacao: "Autenticação ('quem é você?') usa exigirLogin e retorna 401. Autorização ('o que pode fazer?') usa exigirAdmin e retorna 403 quando o perfil não é Admin."
  },
  {
    id: 11,
    categoria: "auth",
    aula: "Aula 11 — bcryptjs & Salt",
    pergunta: "Por que geramos o hash da senha com bcrypt.hash(senha, 12) e verificamos com bcrypt.compare(senhaDigitada, senhaHash), em vez de gerar um novo hash e comparar com ===?",
    opcoes: [
      "Porque o bcrypt embute um salt aleatório diferente a cada geração; a mesma senha gera strings diferentes, e bcrypt.compare lê o salt e custo de dentro dos 60 caracteres do hash salvo.",
      "Porque o algoritmo bcrypt retorna sempre o texto original da senha ao descriptografar.",
      "Porque === não funciona com strings maiores que 30 caracteres em JavaScript."
    ],
    correta: 0,
    explicacao: "Hash não é reversível e inclui salt aleatório ($2b$12$<22 chars salt><31 chars derivado>). Só bcrypt.compare extrai o mesmo salt armazenado para recalcular e validar."
  },
  {
    id: 12,
    categoria: "auth",
    aula: "Aula 11 — Cookie & Fetch",
    pergunta: "Na Aula 11, qual opção foi adicionada em requisicaoApi() no api.js para garantir o envio do cookie portal.sid, e por que esse cookie usa httpOnly: true?",
    opcoes: [
      "credentials: 'same-origin' garante o envio do cookie na mesma origem; httpOnly: true impede que scripts via document.cookie leiam o identificador da sessão.",
      "credentials: 'omit' apaga a sessão; httpOnly: true força o navegador a enviar o hash da senha no header.",
      "body: document.cookie envia o perfil do usuário escolhido pelo navegador."
    ],
    correta: 0,
    explicacao: "Em api.js, requisicaoApi passa credentials: 'same-origin' ao fetch. No servidor, httpOnly: true protege o cookie portal.sid contra leitura por JavaScript no navegador."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  carregarProgressoLocalStorage();
  configurarAbas();
  renderizarQuestoesP3();
  carregarCenarioSimulador(1);
  configurarAtalhosTeclado();
  atualizarPlacarP3();
});

function configurarAbas() {
  document.querySelectorAll("[data-tab-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grupo = btn.dataset.tabGroup;
      const alvo = btn.dataset.tabTarget;

      document.querySelectorAll(`[data-tab-group="${grupo}"]`).forEach((b) => {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      const secao = btn.closest("section");
      if (!secao) return;
      secao.querySelectorAll(".tab-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.id === alvo);
      });
    });
  });
}

function configurarAtalhosTeclado() {
  document.querySelectorAll(".input-code").forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      if (input.id.startsWith("c1_")) corrigirPraticoP3(1);
      else if (input.id.startsWith("c2_")) corrigirPraticoP3(2);
      else if (input.id.startsWith("c3_")) corrigirPraticoP3(3);
      else if (input.id.startsWith("c4_")) corrigirPraticoP3(4);
    });
  });

  const simBody = document.getElementById("simBody");
  if (simBody) {
    simBody.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        executarFetchSimulado();
      }
    });
  }
}

// ==========================================================================
// SIMULADOR INTERATIVO DE FETCH + SESSÃO
// ==========================================================================
function selecionarSessaoSimulador(modo) {
  sessaoSimulada = modo;
  document.querySelectorAll("[data-sessao]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sessao === modo);
  });
  executarFetchSimulado();
}

function carregarCenarioSimulador(numero) {
  const selectMetodo = document.getElementById("simMetodo");
  const inputUrl = document.getElementById("simUrl");
  const textareaBody = document.getElementById("simBody");

  const cenarios = {
    1: { metodo: "GET", url: "/alunos", body: "" },
    2: { metodo: "GET", url: "/alunos?situacao=Ativo", body: "" },
    3: { metodo: "GET", url: "/alunos/1", body: "" },
    4: { metodo: "GET", url: "/alunos/999", body: "" },
    5: {
      metodo: "POST",
      url: "/alunos",
      body: JSON.stringify(
        {
          ra: 5,
          nome: "Carla Mendes",
          email: "carla@aluno.edu.br",
          curso: "Engenharia de Software",
          semestre: 3,
          situacao: "Ativo"
        },
        null,
        2
      )
    },
    6: {
      metodo: "POST",
      url: "/alunos",
      body: JSON.stringify({ ra: 6, nome: "Aluno Incompleto" }, null, 2)
    },
    7: {
      metodo: "PUT",
      url: "/alunos/1",
      body: JSON.stringify(
        {
          ra: 1,
          nome: "João da Silva",
          email: "joao@aluno.edu.br",
          curso: "Engenharia de Software",
          semestre: 3,
          situacao: "Ativo"
        },
        null,
        2
      )
    },
    8: { metodo: "DELETE", url: "/alunos/1", body: "" },
    9: { metodo: "GET", url: "/sessao", body: "" }
  };

  const c = cenarios[numero];
  if (!c) return;

  selectMetodo.value = c.metodo;
  inputUrl.value = c.url;
  textareaBody.value = c.body;
  executarFetchSimulado();
}

function renderizarCodigoFetchEquivalente(metodo, urlCompleta, rawBody) {
  const el = document.getElementById("simCodigoFetch");
  if (!el) return;

  const base = sessaoSimulada === "aberto" ? '"http://localhost:3000"' : '""';
  const cred = sessaoSimulada === "aberto" ? "" : ',\n  credentials: "same-origin"';

  if (metodo === "GET") {
    el.textContent =
      `const resposta = await fetch(${base} + "${urlCompleta}"${cred ? `, {\n  credentials: "same-origin"\n}` : ""});\n` +
      `const dados = await resposta.json();\n` +
      `if (!resposta.ok) throw new Error(dados.mensagem);`;
    return;
  }

  if (metodo === "DELETE") {
    el.textContent =
      `const resposta = await fetch(${base} + "${urlCompleta}", {\n` +
      `  method: "DELETE"${cred}\n` +
      `});\n` +
      `const dados = await resposta.json();\n` +
      `if (!resposta.ok) throw new Error(dados.mensagem);`;
    return;
  }

  el.textContent =
    `const resposta = await fetch(${base} + "${urlCompleta}", {\n` +
    `  method: "${metodo}",\n` +
    `  headers: { "Content-Type": "application/json" },\n` +
    `  body: JSON.stringify(${rawBody ? "aluno" : "{}"})${cred}\n` +
    `});\n` +
    `const dados = await resposta.json();\n` +
    `if (!resposta.ok) throw new Error(dados.mensagem);`;
}

function executarFetchSimulado() {
  const metodo = document.getElementById("simMetodo").value;
  const urlCompleta = document.getElementById("simUrl").value.trim() || "/alunos";
  const rawBody = document.getElementById("simBody").value.trim();
  const divRaioX = document.getElementById("simRaioX");

  renderizarCodigoFetchEquivalente(metodo, urlCompleta, rawBody);

  const [caminho, queryString] = urlCompleta.split("?");
  const partes = (caminho || "").split("/").filter(Boolean);

  // Rota /sessao (Aula 11)
  if (metodo === "GET" && partes.length === 1 && partes[0] === "sessao") {
    if (sessaoSimulada === "aberto") {
      atualizarVisorSimulador(404, "404 Not Found", false, { mensagem: "Rota /sessao existe apenas a partir da Aula 11." });
      divRaioX.innerHTML = "<strong>Raio-X:</strong> No projeto da Aula 08/09 ainda não existe autenticação. Troque o contexto acima para <code>Maria</code> ou <code>João</code> para testar <code>/sessao</code>.";
      return;
    }
    if (sessaoSimulada === "deslogado") {
      atualizarVisorSimulador(401, "401 Unauthorized", false, { mensagem: "Faça login para continuar." });
      divRaioX.innerHTML = "<strong>Raio-X (Middleware exigirLogin):</strong> <code>req.session.usuario</code> está indefinido porque não há cookie <code>portal.sid</code> válido. Como <code>resposta.ok</code> é <code>false</code>, o <code>tratarRespostaApi()</code> lança erro e redireciona ao login.";
      return;
    }
    const usuario = sessaoSimulada === "admin"
      ? { id: 2, nome: "João", email: "joao@exemplo.com", perfil: "Admin" }
      : { id: 1, nome: "Maria", email: "maria@exemplo.com", perfil: "Consulta" };
    atualizarVisorSimulador(200, "200 OK", true, usuario);
    divRaioX.innerHTML = `<strong>Raio-X (Aula 11):</strong> Cookie <code>portal.sid</code> enviado via <code>credentials: "same-origin"</code>. O servidor devolve o perfil <code>${usuario.perfil}</code> para preencher o cabeçalho sem expor a senha ou hash.`;
    return;
  }

  // Checagem de sessão e perfil nas rotas /alunos (quando em modo Aula 11)
  if (partes[0] === "alunos" && sessaoSimulada !== "aberto") {
    if (sessaoSimulada === "deslogado") {
      atualizarVisorSimulador(401, "401 Unauthorized", false, { mensagem: "Faça login para continuar." });
      divRaioX.innerHTML = "<strong>Raio-X (401):</strong> <code>app.use('/alunos', exigirLogin)</code> barrou antes do banco porque não há usuário autenticado na sessão.";
      return;
    }
    if (sessaoSimulada === "consulta" && (metodo === "POST" || metodo === "PUT" || metodo === "DELETE")) {
      atualizarVisorSimulador(403, "403 Forbidden", false, { mensagem: "Seu perfil permite apenas consultas." });
      divRaioX.innerHTML = "<strong>Raio-X (403):</strong> Maria passou pelo <code>exigirLogin</code> (está autenticada), mas o middleware <code>exigirAdmin</code> bloqueou a escrita porque <code>perfil !== 'Admin'</code>.";
      return;
    }
  }

  // 1. GET /alunos (com ou sem query)
  if (metodo === "GET" && partes.length === 1 && partes[0] === "alunos") {
    const query = new URLSearchParams(queryString || "");
    const situacao = query.get("situacao");
    const lista = situacao
      ? alunosMemoria.filter((a) => a.situacao.toLowerCase() === situacao.toLowerCase())
      : [...alunosMemoria];

    atualizarVisorSimulador(200, "200 OK", true, lista);
    divRaioX.innerHTML = situacao
      ? `<strong>Raio-X:</strong> <code>listarAlunosApi("${situacao}")</code> enviou <code>req.query.situacao</code>. Retornou ${lista.length} aluno(s) e <code>renderizarTabela()</code> limpa o <code>tbody</code> antes de desenhar.`
      : `<strong>Raio-X:</strong> <code>GET /alunos</code> retornou todos os ${lista.length} registro(s). <code>resposta.ok</code> é <code>true</code> e <code>atualizarCardsResumo()</code> recalcula Total, Ativos, Formados e Inativos.`;
    return;
  }

  // 2. Rotas /alunos/:ra
  if (partes.length === 2 && partes[0] === "alunos") {
    const ra = Number(partes[1]);
    const aluno = alunosMemoria.find((a) => a.ra === ra);

    if (metodo === "GET") {
      if (!aluno) {
        atualizarVisorSimulador(404, "404 Not Found", false, { mensagem: "Aluno não encontrado." });
        divRaioX.innerHTML = "<strong>Pegadinha de Fetch:</strong> O servidor devolveu <code>404</code>. O <code>fetch()</code> <strong>NÃO</strong> caiu no <code>catch</code> sozinho — foi o <code>if (!resposta.ok) throw new Error(...)</code> em <code>tratarRespostaApi()</code> que disparou o alerta vermelho.";
        return;
      }
      atualizarVisorSimulador(200, "200 OK", true, aluno);
      divRaioX.innerHTML = `<strong>Raio-X:</strong> <code>buscarAlunoApi(${ra})</code> leu <code>req.params.ra</code> no backend e retornou o objeto usado tanto no modal de detalhes quanto para preencher o formulário de edição.`;
      return;
    }

    if (metodo === "PUT") {
      if (!aluno) {
        atualizarVisorSimulador(404, "404 Not Found", false, { mensagem: "Aluno não encontrado." });
        divRaioX.innerHTML = "<strong>Raio-X:</strong> <code>rowsAffected === 0</code> (RA inexistente). Backend retornou <code>404</code> e <code>resposta.ok</code> ficou <code>false</code>.";
        return;
      }
      let bodyObj;
      try {
        bodyObj = JSON.parse(rawBody);
      } catch {
        atualizarVisorSimulador(400, "400 Bad Request", false, { mensagem: "JSON inválido no body da requisição." });
        divRaioX.innerHTML = "<strong>Raio-X:</strong> Falha ao interpretar o JSON enviado. Verifique vírgulas e aspas duplas.";
        return;
      }
      if (!bodyObj.nome || !bodyObj.email || !bodyObj.curso || !bodyObj.semestre || !bodyObj.situacao) {
        atualizarVisorSimulador(400, "400 Bad Request", false, { mensagem: "Preencha nome, email, curso, semestre e situação." });
        divRaioX.innerHTML = "<strong>Raio-X:</strong> O RA foi encontrado via <code>req.params.ra</code>, mas faltaram campos obrigatórios no <code>req.body</code> (<code>400 Bad Request</code>).";
        return;
      }
      aluno.nome = bodyObj.nome;
      aluno.email = bodyObj.email;
      aluno.curso = bodyObj.curso;
      aluno.semestre = Number(bodyObj.semestre);
      aluno.situacao = bodyObj.situacao;

      atualizarVisorSimulador(200, "200 OK", true, aluno);
      divRaioX.innerHTML = `<strong>Raio-X:</strong> <code>atualizarAlunoApi(${ra}, aluno)</code> combinou <code>req.params.ra</code> + <code>req.body</code> e retornou o aluno atualizado com status <code>200</code>.`;
      return;
    }

    if (metodo === "DELETE") {
      if (!aluno) {
        atualizarVisorSimulador(404, "404 Not Found", false, { mensagem: "Aluno não encontrado." });
        divRaioX.innerHTML = "<strong>Raio-X:</strong> RA não encontrado para inativação (<code>404 Not Found</code>).";
        return;
      }
      aluno.situacao = "Inativo";
      atualizarVisorSimulador(200, "200 OK", true, { mensagem: "Aluno inativado com sucesso!", aluno });
      divRaioX.innerHTML = `<strong>Raio-X (DELETE lógico):</strong> O aluno RA <code>${ra}</code> não foi removido do array/banco; sua propriedade <code>situacao</code> virou <code>"Inativo"</code> para preservar histórico.`;
      return;
    }
  }

  // 3. POST /alunos
  if (metodo === "POST" && partes.length === 1 && partes[0] === "alunos") {
    let bodyObj;
    try {
      bodyObj = JSON.parse(rawBody);
    } catch {
      atualizarVisorSimulador(400, "400 Bad Request", false, { mensagem: "Envie um JSON válido no Body." });
      divRaioX.innerHTML = "<strong>Raio-X:</strong> Body ausente ou malformado. Sem <code>JSON.stringify(aluno)</code> e <code>Content-Type: application/json</code>, o backend não lê o objeto.";
      return;
    }
    const { ra, nome, email, curso, semestre, situacao } = bodyObj;
    if (!ra || !nome || !email || !curso || !semestre) {
      atualizarVisorSimulador(400, "400 Bad Request", false, { mensagem: "Campos obrigatórios ausentes: ra, nome, email, curso e semestre." });
      divRaioX.innerHTML = "<strong>Raio-X:</strong> Validação no servidor retornou <code>400 Bad Request</code>. Como <code>resposta.ok</code> é <code>false</code>, <code>tratarRespostaApi()</code> lança erro para o formulário exibir o alerta.";
      return;
    }
    if (alunosMemoria.some((a) => a.ra === Number(ra))) {
      atualizarVisorSimulador(400, "400 Bad Request", false, { mensagem: `Já existe um aluno cadastrado com RA ${ra}.` });
      divRaioX.innerHTML = "<strong>Raio-X:</strong> Chave primária <code>ra</code> duplicada barrada antes de inserir.";
      return;
    }
    const novo = {
      ra: Number(ra),
      nome,
      email,
      curso,
      semestre: Number(semestre),
      situacao: situacao || "Ativo"
    };
    alunosMemoria.push(novo);
    atualizarVisorSimulador(201, "201 Created", true, novo);
    divRaioX.innerHTML = "<strong>Raio-X:</strong> <code>cadastrarAlunoApi(aluno)</code> enviou <code>POST /alunos</code> com <code>Content-Type: application/json</code> e recebeu <code>201 Created</code>.";
    return;
  }

  atualizarVisorSimulador(404, "404 Endpoint Inexistente", false, { mensagem: "Rota ou método não mapeado na API." });
  divRaioX.innerHTML = `<strong>Raio-X:</strong> O Express não encontrou rota para <code>${metodo} ${urlCompleta}</code>.`;
}

function atualizarVisorSimulador(status, texto, ok, jsonObj) {
  const statusBadge = document.getElementById("simStatusBadge");
  const okBadge = document.getElementById("simOkBadge");
  const pre = document.getElementById("simResposta");

  statusBadge.textContent = `Status: ${texto}`;
  statusBadge.className = ok ? "badge badge-success" : status >= 400 && status < 404 ? "badge badge-warn" : "badge badge-danger";

  okBadge.textContent = `resposta.ok: ${ok}`;
  okBadge.className = ok ? "badge badge-success" : "badge badge-danger";

  pre.textContent = JSON.stringify(jsonObj, null, 2);
}

function copiarRespostaSimulador() {
  const texto = document.getElementById("simResposta").textContent;
  navigator.clipboard?.writeText(texto).then(() => {
    const badge = document.getElementById("simStatusBadge");
    const orig = badge.textContent;
    badge.textContent = "JSON copiado";
    setTimeout(() => { badge.textContent = orig; }, 1100);
  });
}

// ==========================================================================
// SIMULADO TEÓRICO (12 QUESTÕES)
// ==========================================================================
function filtrarQuestoesP3(filtro) {
  filtroAtualQuestoes = filtro;
  document.querySelectorAll("[data-filtro]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filtro === filtro);
  });
  renderizarQuestoesP3();
}

function renderizarQuestoesP3() {
  const container = document.getElementById("listaQuestoesP3");
  if (!container) return;
  container.innerHTML = "";

  const lista = filtroAtualQuestoes === "todas"
    ? questoesP3
    : questoesP3.filter((q) => q.categoria === filtroAtualQuestoes);

  lista.forEach((q) => {
    const acertou = acertosTeoricos.has(q.id);
    const codigoHtml = q.codigo ? `<pre class="question-code">${escapeHtml(q.codigo)}</pre>` : "";

    const opcoesHtml = q.opcoes
      .map((op, i) => `
        <label class="option-label ${acertou && i === q.correta ? "correct" : ""}" id="lbl_qP3_${q.id}_${i}">
          <input type="radio" name="qP3_${q.id}" value="${i}" ${acertou && i === q.correta ? "checked" : ""}>
          <span>${escapeHtml(op)}</span>
        </label>
      `)
      .join("");

    container.innerHTML += `
      <article class="question-card">
        <div>
          <div class="question-top">
            <span class="badge">${q.aula}</span>
            <span class="badge tabular">${q.id} / 12</span>
          </div>
          <p class="question-title">${q.id}. ${escapeHtml(q.pergunta)}</p>
          ${codigoHtml}
          <div class="options-list">${opcoesHtml}</div>
        </div>
        <div>
          <div class="question-footer">
            <button type="button" class="btn btn-primary btn-sm" onclick="verificarQuestaoP3(${q.id}, ${q.correta})">Conferir resposta</button>
            <span id="statusQ_${q.id}" class="badge ${acertou ? "badge-success" : ""}">${acertou ? "Acertou (+50 XP)" : "Pendente"}</span>
          </div>
          <div id="fbQ_${q.id}" class="feedback-msg ${acertou ? "ok" : ""}">${acertou ? "Correto: " + escapeHtml(q.explicacao) : ""}</div>
        </div>
      </article>
    `;
  });
}

function verificarQuestaoP3(id, correta) {
  const marcada = document.querySelector(`input[name="qP3_${id}"]:checked`);
  const fb = document.getElementById(`fbQ_${id}`);
  const status = document.getElementById(`statusQ_${id}`);
  const questao = questoesP3.find((q) => q.id === id);
  if (!fb || !status || !questao) return;

  if (!marcada) {
    fb.textContent = "Selecione uma alternativa antes de conferir.";
    fb.className = "feedback-msg err";
    return;
  }

  const valor = Number(marcada.value);
  document.querySelectorAll(`[id^="lbl_qP3_${id}_"]`).forEach((el) => {
    el.classList.remove("correct", "wrong");
  });

  const lbl = document.getElementById(`lbl_qP3_${id}_${valor}`);
  if (valor === correta) {
    lbl?.classList.add("correct");
    fb.textContent = "Correto: " + questao.explicacao;
    fb.className = "feedback-msg ok";
    status.textContent = "Acertou (+50 XP)";
    status.className = "badge badge-success";
    acertosTeoricos.add(id);
    salvarProgressoLocalStorage();
    atualizarPlacarP3();
  } else {
    lbl?.classList.add("wrong");
    fb.textContent = "Incorreto. Revise a explicação no resumo acima e tente novamente.";
    fb.className = "feedback-msg err";
  }
}

function escapeHtml(texto) {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// ==========================================================================
// LABORATÓRIOS PRÁTICOS DE CÓDIGO (4 NÍVEIS)
// ==========================================================================
function corrigirPraticoP3(nivel) {
  if (nivel === 1) {
    const vAsync = val("c1_async");
    const vEncode = val("c1_encode");
    const vAwait = val("c1_await");
    const vJson = val("c1_json");
    const vOk = val("c1_ok");
    const vThrow = val("c1_throw");

    const ok1 = vAsync === "async";
    const ok2 = vEncode === "encodeURIComponent";
    const ok3 = vAwait === "await";
    const ok4 = vJson === "json()" || vJson === "json";
    const ok5 = vOk === "ok";
    const ok6 = vThrow === "throw";

    marcarInput("c1_async", ok1);
    marcarInput("c1_encode", ok2);
    marcarInput("c1_await", ok3);
    marcarInput("c1_json", ok4);
    marcarInput("c1_ok", ok5);
    marcarInput("c1_throw", ok6);

    exibirFeedbackPratico(
      1,
      ok1 && ok2 && ok3 && ok4 && ok5 && ok6,
      "Nível 1 concluído! Você dominou async/await, encodeURIComponent, resposta.json() e resposta.ok.",
      "Incorreto. Confira: async, encodeURIComponent, await, json(), ok e throw."
    );
  } else if (nivel === 2) {
    const vPost = val("c2_post").toUpperCase();
    const vCtype = val("c2_ctype").toLowerCase();
    const vStr = val("c2_stringify");
    const vPut = val("c2_put").toUpperCase();
    const vDel = val("c2_delete").toUpperCase();

    const ok1 = vPost === "POST";
    const ok2 = vCtype === "application/json";
    const ok3 = vStr === "JSON.stringify";
    const ok4 = vPut === "PUT";
    const ok5 = vDel === "DELETE";

    marcarInput("c2_post", ok1);
    marcarInput("c2_ctype", ok2);
    marcarInput("c2_stringify", ok3);
    marcarInput("c2_put", ok4);
    marcarInput("c2_delete", ok5);

    exibirFeedbackPratico(
      2,
      ok1 && ok2 && ok3 && ok4 && ok5,
      "Nível 2 concluído! Verbos POST, PUT e DELETE lógico + headers e JSON.stringify corretos.",
      "Incorreto. Confira: POST, application/json, JSON.stringify, PUT e DELETE."
    );
  } else if (nivel === 3) {
    const vInner = val("c3_inner");
    const vPrev = val("c3_prevent");
    const vParams = val("c3_params");
    const vDom = val("c3_dom");
    const vCors = val("c3_cors");

    const ok1 = vInner === "innerHTML";
    const ok2 = vPrev === "preventDefault()" || vPrev === "preventDefault";
    const ok3 = vParams === "URLSearchParams";
    const ok4 = vDom === "DOMContentLoaded";
    const ok5 = vCors === "cors()" || vCors === "cors";

    marcarInput("c3_inner", ok1);
    marcarInput("c3_prevent", ok2);
    marcarInput("c3_params", ok3);
    marcarInput("c3_dom", ok4);
    marcarInput("c3_cors", ok5);

    exibirFeedbackPratico(
      3,
      ok1 && ok2 && ok3 && ok4 && ok5,
      "Nível 3 concluído! Limpeza de tabela, preventDefault(), URLSearchParams, DOMContentLoaded e cors() corretos.",
      "Incorreto. Confira: innerHTML, preventDefault(), URLSearchParams, DOMContentLoaded e cors()."
    );
  } else if (nivel === 4) {
    const vOut = val("c4_out");
    const vCommit = val("c4_commit");
    const vFin = val("c4_finally");
    const vCreds = val("c4_creds");
    const v401 = val("c4_401");
    const v403 = val("c4_403");

    const ok1 = vOut === "OUT_FORMAT_OBJECT";
    const ok2 = vCommit === "autoCommit";
    const ok3 = vFin === "finally";
    const ok4 = vCreds === "same-origin";
    const ok5 = v401 === "401";
    const ok6 = v403 === "403";

    marcarInput("c4_out", ok1);
    marcarInput("c4_commit", ok2);
    marcarInput("c4_finally", ok3);
    marcarInput("c4_creds", ok4);
    marcarInput("c4_401", ok5);
    marcarInput("c4_403", ok6);

    exibirFeedbackPratico(
      4,
      ok1 && ok2 && ok3 && ok4 && ok5 && ok6,
      "Nível 4 concluído! Integração OracleDB e Autenticação/Sessões dominada.",
      "Incorreto. Confira: OUT_FORMAT_OBJECT, autoCommit, finally, same-origin, 401 e 403."
    );
  }
}

function val(id) {
  return (document.getElementById(id)?.value || "").trim();
}

function marcarInput(id, valido) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("is-correct", "is-wrong");
  el.classList.add(valido ? "is-correct" : "is-wrong");
}

function exibirFeedbackPratico(nivel, acertou, msgSucesso, msgErro) {
  const fb = document.getElementById(`msgPratico${nivel}`);
  const badge = document.getElementById(`badgePratico${nivel}`);
  if (!fb || !badge) return;

  if (acertou) {
    fb.textContent = msgSucesso;
    fb.className = "feedback-msg ok";
    badge.textContent = "Concluído (+250 XP)";
    badge.className = "badge badge-success";
    acertosPraticos.add(nivel);
    salvarProgressoLocalStorage();
    atualizarPlacarP3();
  } else {
    fb.textContent = msgErro;
    fb.className = "feedback-msg err";
  }
}

// ==========================================================================
// PLACAR, ARREDONDAMENTO PUC E LOCALSTORAGE
// ==========================================================================
function arredondarNotaPuc(notaBruta) {
  const inteiro = Math.floor(notaBruta);
  const decimal = Number((notaBruta - inteiro).toFixed(4));
  if (decimal < 0.25) return inteiro;
  if (decimal <= 0.75) return inteiro + 0.5;
  return inteiro + 1.0;
}

function atualizarPlacarP3() {
  const qtdT = acertosTeoricos.size;
  const qtdP = acertosPraticos.size;
  const xp = qtdT * 50 + qtdP * 250;

  const notaBruta = (qtdT / 12) * 6 + (qtdP / 4) * 4;
  const notaFinal = arredondarNotaPuc(notaBruta);

  document.getElementById("contadorTeorico").textContent = `${qtdT} / 12`;
  document.getElementById("contadorPratico").textContent = `${qtdP} / 4`;
  document.getElementById("xpTotal").textContent = `${xp} XP`;
  document.getElementById("notaSimulada").textContent = notaBruta.toFixed(2);
  document.getElementById("detalheArredondamento").textContent = `Arredondamento PUC: ${notaFinal.toFixed(1)}`;

  const percentual = Math.round((xp / 1600) * 100);
  document.getElementById("barraProgressoGeral").style.width = `${percentual}%`;
  document.getElementById("porcentagemProgressoGeral").textContent = `${percentual}%`;

  const badge = document.getElementById("badgePreparo");
  if (xp >= 1600) {
    badge.textContent = "Nível 4: Pronto para gabaritar a P3";
    badge.className = "badge badge-success";
  } else if (xp >= 1000) {
    badge.textContent = "Nível 3: Dominando Fetch, Oracle e Sessões";
    badge.className = "badge";
  } else if (xp >= 450) {
    badge.textContent = "Nível 2: Avançando no CRUD com Fetch";
    badge.className = "badge badge-warn";
  } else {
    badge.textContent = "Nível 1: Iniciante na P3";
    badge.className = "badge badge-dark";
  }
}

function salvarProgressoLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_TEORICO, JSON.stringify(Array.from(acertosTeoricos)));
    localStorage.setItem(STORAGE_KEY_PRATICO, JSON.stringify(Array.from(acertosPraticos)));
  } catch (e) {
    console.warn("Não foi possível salvar progresso:", e);
  }
}

function carregarProgressoLocalStorage() {
  try {
    const rawT = localStorage.getItem(STORAGE_KEY_TEORICO);
    const rawP = localStorage.getItem(STORAGE_KEY_PRATICO);
    if (rawT) JSON.parse(rawT).forEach((id) => acertosTeoricos.add(id));
    if (rawP) {
      JSON.parse(rawP).forEach((n) => {
        acertosPraticos.add(n);
        const badge = document.getElementById(`badgePratico${n}`);
        if (badge) {
          badge.textContent = "Concluído (+250 XP)";
          badge.className = "badge badge-success";
        }
      });
    }
  } catch (e) {
    console.warn("Não foi possível carregar progresso:", e);
  }
}

function reiniciarProgressoP3() {
  if (!confirm("Deseja zerar todo o progresso salvo da P3?")) return;
  localStorage.removeItem(STORAGE_KEY_TEORICO);
  localStorage.removeItem(STORAGE_KEY_PRATICO);
  acertosTeoricos.clear();
  acertosPraticos.clear();
  alunosMemoria = JSON.parse(JSON.stringify(ALUNOS_INICIAIS));
  document.querySelectorAll(".input-code").forEach((el) => {
    el.value = "";
    el.classList.remove("is-correct", "is-wrong");
  });
  for (let i = 1; i <= 4; i++) {
    const b = document.getElementById(`badgePratico${i}`);
    const m = document.getElementById(`msgPratico${i}`);
    if (b) { b.textContent = "Pendente"; b.className = "badge"; }
    if (m) { m.textContent = ""; m.className = "feedback-msg"; }
  }
  renderizarQuestoesP3();
  carregarCenarioSimulador(1);
  atualizarPlacarP3();
}
