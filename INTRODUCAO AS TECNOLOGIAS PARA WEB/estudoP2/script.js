// ==========================================================================
// PREPARATÓRIO INTENSIVO P2 — TECNOLOGIAS WEB (PUC-CAMPINAS)
// Lógica Interativa, Simulador Express e Motor de Avaliação
// ==========================================================================

// Estado de progresso do aluno na revisão da P2
const acertosTeoricos = new Set();
const acertosPraticos = new Set();

const STORAGE_KEY_TEORICO = "itw_p2_acertos_teoricos";
const STORAGE_KEY_PRATICO = "itw_p2_acertos_praticos";

// Base de dados inicial em memória para o Simulador Thunder Client (Musicoteca)
const DADOS_INICIAIS_MUSICAS = [
  { id: 1, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "Rock", anoLancamento: 1975, duracao: 354, situacao: "Ativa" },
  { id: 2, titulo: "Billie Jean", artista: "Michael Jackson", genero: "Pop", anoLancamento: 1982, duracao: 294, situacao: "Ativa" },
  { id: 3, titulo: "Garota de Ipanema", artista: "Tom Jobim", genero: "Bossa Nova", anoLancamento: 1962, duracao: 170, situacao: "Ativa" },
  { id: 4, titulo: "Lose Yourself", artista: "Eminem", genero: "Rap", anoLancamento: 2002, duracao: 326, situacao: "Inativa" }
];

let proximoIdMusica = 5;
let musicasMemoria = JSON.parse(JSON.stringify(DADOS_INICIAIS_MUSICAS));

// 12 Questões Teóricas focadas exclusivamente nas Aulas 05, 06, 07 e 08 (Conteúdo de P2)
const questoesP2 = [
  // Nível 1 — Aula 05: JS no Navegador, DOM, Eventos e Validação
  {
    id: 1,
    aula: "Aula 05 — JS & DOM",
    pergunta: "Por que incluímos o atributo 'defer' na tag <script src='script.js' defer></script>?",
    opcoes: [
      "Para bloquear a renderização do CSS até que o usuário clique em um botão.",
      "Para aguardar o HTML ser totalmente interpretado antes de executar o script, garantindo que os elementos do DOM já existam.",
      "Para converter automaticamente o arquivo JavaScript em TypeScript."
    ],
    correta: 1,
    explicacao: "O atributo defer garante que o script só execute após o parsing completo da árvore DOM pelo navegador."
  },
  {
    id: 2,
    aula: "Aula 05 — Eventos & Formulários",
    pergunta: "Qual o efeito de chamar event.preventDefault() dentro do listener do evento 'submit' de um formulário?",
    opcoes: [
      "Apaga todos os valores digitados nos inputs do formulário.",
      "Bloqueia o comportamento padrão do navegador de enviar o formulário e recarregar a página, permitindo validar os dados via JS.",
      "Envia automaticamente um JSON para a porta 3000 do Express."
    ],
    correta: 1,
    explicacao: "Sem preventDefault(), o formulário HTML realiza envio tradicional via query string/recarregamento de tela, quebrando o controle do JavaScript."
  },
  {
    id: 3,
    aula: "Aula 05 — Validação em Camadas",
    pergunta: "Sobre a validação em camadas (HTML, JavaScript no navegador e Backend), qual afirmação segue a Regra de Ouro da disciplina?",
    opcoes: [
      "Nunca confie apenas na validação feita no navegador: o frontend melhora a experiência, mas o backend deve validar obrigatoriamente por segurança.",
      "Se o input tiver o atributo 'required' no HTML, o backend no Express fica dispensado de validar campos vazios.",
      "A validação deve ocorrer apenas no banco de dados Oracle."
    ],
    correta: 0,
    explicacao: "Ferramentas como Thunder Client, Insomnia ou scripts externos podem enviar requisições direto para a API contornando o navegador; por isso a validação no servidor é inegociável."
  },

  // Nível 2 — Aula 06: Node.js, NPM e TypeScript
  {
    id: 4,
    aula: "Aula 06 — Node.js & NPM",
    pergunta: "Qual é a diferença entre os objetos acessíveis pelo JavaScript no navegador e no servidor Node.js?",
    opcoes: [
      "No navegador acessa o sistema de arquivos (fs); no Node.js acessa document.getElementById.",
      "No navegador acessa DOM, eventos e elementos da página; no Node.js acessa rede, sistema de arquivos, processos e bibliotecas do servidor.",
      "Não há diferença; ambos executam exatamente os mesmos objetos."
    ],
    correta: 1,
    explicacao: "O Node.js roda fora do navegador sob o motor V8 sem os objetos da janela/DOM (window, document), disponibilizando APIs de sistema operacional e servidor (fs, http, process, etc.)."
  },
  {
    id: 5,
    aula: "Aula 06 — TypeScript",
    pergunta: "Por que instalamos o TypeScript e os pacotes @types/express com a flag '-D' (devDependencies)?",
    opcoes: [
      "Porque o TypeScript atua em tempo de desenvolvimento e compilação (convertendo TS da pasta src/ para JS na pasta lib/); em produção roda o código JS compilado.",
      "Porque a flag -D instala pacotes diretamente no navegador Chrome.",
      "Porque sem a flag -D o comando express.json() não funciona."
    ],
    correta: 0,
    explicacao: "O TypeScript e seus arquivos de definição de tipos (@types) só são úteis durante o desenvolvimento para checagem estática; o servidor em produção roda JavaScript puro compilado na pasta lib/."
  },
  {
    id: 6,
    aula: "Aula 06 — tsconfig.json & Git",
    pergunta: "No arquivo tsconfig.json da disciplina, qual o papel das opções 'rootDir: src', 'outDir: lib' e 'noEmitOnError: true'?",
    opcoes: [
      "Lê arquivos JS de lib, salva TS em src e apaga o projeto se houver erro.",
      "Define 'src' como diretório dos códigos TypeScript, 'lib' como saída dos arquivos compilados e impede a geração de JS se houver erro de compilação.",
      "Envia automaticamente as pastas node_modules e lib para o GitHub."
    ],
    correta: 1,
    explicacao: "rootDir instrui o compilador a ler de 'src', outDir direciona o JavaScript gerado para 'lib', e noEmitOnError garante que nenhum arquivo JS defeituoso seja gerado caso ocorram erros de tipagem."
  },

  // Nível 3 — Aula 07: Rotas, API REST e Express
  {
    id: 7,
    aula: "Aula 07 — Express & Middleware",
    pergunta: "Qual erro comum ocorre se esquecermos a linha app.use(express.json()) antes das rotas POST e PUT, ou se omitirmos 'return' ao enviar um erro 400/404?",
    opcoes: [
      "Sem express.json(), req.body fica undefined; sem return, a função continua executando e tenta responder duas vezes para a mesma requisição.",
      "Sem express.json(), req.params.id vira número automaticamente; sem return, o servidor reinicia.",
      "O método GET deixa de retornar arrays."
    ],
    correta: 0,
    explicacao: "express.json() é o middleware essencial para interpretar JSON no corpo; sem 'return', a função da rota continua executando linhas subsequentes e dispara o erro 'ERR_HTTP_HEADERS_SENT'."
  },
  {
    id: 8,
    aula: "Aula 07 — Params, Query e Body",
    pergunta: "Relacione corretamente as 3 formas de enviar dados em uma requisição HTTP com seu acesso no Express:",
    opcoes: [
      "Caminho da rota (/musicas/1) -> req.query | Após '?' (?genero=Rock) -> req.body | Corpo JSON -> req.params",
      "Caminho da rota (/musicas/1) -> req.params | Após '?' (?genero=Rock) -> req.query | Corpo JSON -> req.body",
      "Todas as três formas são lidas dentro de req.params."
    ],
    correta: 1,
    explicacao: "req.params captura parâmetros de rota (ex.: /:id), req.query captura a query string após a '?' (filtros) e req.body captura os dados enviados no corpo da requisição (POST/PUT)."
  },
  {
    id: 9,
    aula: "Aula 07 — Exclusão Lógica & Status HTTP",
    pergunta: "Por que a rota DELETE /musicas/:id altera o campo situacao para 'Inativa' em vez de remover o item do array, e quais status ela pode retornar?",
    opcoes: [
      "Porque o JavaScript não permite remover itens de um array; retorna sempre 201 Created.",
      "Para realizar a inativação lógica (preservando histórico e rastreabilidade); retorna 200 OK se inativar ou 404 Not Found se o ID não existir.",
      "Para limpar a memória RAM do servidor; retorna 400 Bad Request."
    ],
    correta: 1,
    explicacao: "A inativação lógica (soft delete) preserva a integridade de dados e auditoria em bancos de dados reais, alterando o status do recurso para 'Inativa'."
  },

  // Nível 4 — Aula 08: Consumo de APIs com Fetch e CORS
  {
    id: 10,
    aula: "Aula 08 — Arquitetura Frontend & Fetch",
    pergunta: "Na organização dos arquivos JS do frontend (api.js, alunos-lista.js e aluno-formulario.js), qual é a responsabilidade do arquivo api.js?",
    opcoes: [
      "Concentrar as funções que conversam com o backend via fetch (listar, buscar, cadastrar, atualizar, inativar), separando a comunicação HTTP da manipulação de tela.",
      "Estilizar as cores dos botões Bootstrap.",
      "Substituir o servidor Express."
    ],
    correta: 0,
    explicacao: "O arquivo api.js atua como a camada Service/API, isolando toda a lógica de comunicação de rede do controlador da interface (View/Controller)."
  },
  {
    id: 11,
    aula: "Aula 08 — POST/PUT com Fetch e Erros",
    pergunta: "Quais configurações são obrigatórias no segundo parâmetro do fetch() ao enviar um POST ou PUT com dados em JSON?",
    opcoes: [
      "Apenas method: 'GET'.",
      "method ('POST' ou 'PUT'), headers: { 'Content-Type': 'application/json' } e body: JSON.stringify(objeto).",
      "Apenas body: objeto (sem usar JSON.stringify)."
    ],
    correta: 1,
    explicacao: "Sem o cabeçalho 'Content-Type: application/json' e sem serializar o objeto para texto com JSON.stringify(), o backend não consegue ler os dados em req.body."
  },
  {
    id: 12,
    aula: "Aula 08 — CORS",
    pergunta: "Por que o navegador bloqueia a chamada do frontend (http://localhost:5500) para o backend (http://localhost:3000) por CORS e como resolvemos?",
    opcoes: [
      "Porque portas diferentes caracterizam origens diferentes; resolvemos instalando o pacote 'cors' no backend e adicionando app.use(cors()).",
      "Porque o HTML não tem a tag viewport; resolvemos adicionando Bootstrap.",
      "Porque falta o comando npx tsc --init no navegador."
    ],
    correta: 0,
    explicacao: "CORS é um mecanismo de segurança do navegador que bloqueia requisições entre origens distintas (protocolo, domínio ou porta diferentes). A solução é autorizar no servidor Express com app.use(cors())."
  }
];

// Inicialização da Aplicação ao carregar o DOM
document.addEventListener("DOMContentLoaded", () => {
  carregarProgressoLocalStorage();
  renderizarQuestoesTeoricasP2();
  carregarCenarioThunder(1);
  configurarAtalhosTeclado();
  atualizarPlacarP2();
});

// Configura atalhos úteis (Enter nos campos de código e Ctrl+Enter no Thunder)
function configurarAtalhosTeclado() {
  document.querySelectorAll(".input-code").forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const id = input.id;
        if (id.startsWith("c1_")) corrigirPraticoP2(1);
        else if (id.startsWith("c2_")) corrigirPraticoP2(2);
        else if (id.startsWith("c3_")) corrigirPraticoP2(3);
        else if (id.startsWith("c4_")) corrigirPraticoP2(4);
      }
    });
  });

  const textareaBody = document.getElementById("thunderBody");
  if (textareaBody) {
    textareaBody.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        executarRequisicaoSimulada();
      }
    });
  }
}

// Carrega um dos 9 testes obrigatórios no Simulador Thunder Client
function carregarCenarioThunder(numero) {
  const selectMetodo = document.getElementById("thunderMetodo");
  const inputUrl = document.getElementById("thunderUrl");
  const textareaBody = document.getElementById("thunderBody");

  const cenarios = {
    1: { metodo: "GET", url: "/musicas", body: "" },
    2: { metodo: "GET", url: "/musicas/1", body: "" },
    3: { metodo: "GET", url: "/musicas/999", body: "" },
    4: {
      metodo: "POST",
      url: "/musicas",
      body: JSON.stringify(
        { titulo: "Evidências", artista: "Chitãozinho & Xororó", genero: "Sertanejo", anoLancamento: 1990, duracao: 279 },
        null,
        2
      )
    },
    5: {
      metodo: "POST",
      url: "/musicas",
      body: JSON.stringify({ titulo: "Música sem dados completos" }, null, 2)
    },
    6: {
      metodo: "PUT",
      url: "/musicas/1",
      body: JSON.stringify(
        { titulo: "Bohemian Rhapsody", artista: "Queen", genero: "Rock Progressivo", anoLancamento: 1975, duracao: 354, situacao: "Ativa" },
        null,
        2
      )
    },
    7: { metodo: "DELETE", url: "/musicas/1", body: "" },
    8: { metodo: "GET", url: "/musicas?situacao=Ativa", body: "" },
    9: { metodo: "GET", url: "/musicas?genero=Rock", body: "" }
  };

  const c = cenarios[numero];
  if (!c) return;

  selectMetodo.value = c.metodo;
  inputUrl.value = c.url;
  textareaBody.value = c.body;
  executarRequisicaoSimulada();
}

// Motor que simula o servidor Express processando a requisição ao vivo
function executarRequisicaoSimulada() {
  const metodo = document.getElementById("thunderMetodo").value;
  const urlCompleta = document.getElementById("thunderUrl").value.trim();
  const rawBody = document.getElementById("thunderBody").value.trim();

  const divRaioX = document.getElementById("thunderExplicacaoInterna");

  const [caminho, queryString] = urlCompleta.split("?");
  const partesCaminho = (caminho || "").split("/").filter(Boolean);

  // 1. GET /musicas (com ou sem req.query)
  if (metodo === "GET" && partesCaminho.length === 1 && partesCaminho[0] === "musicas") {
    let resultado = [...musicasMemoria];
    const paramsQuery = new URLSearchParams(queryString || "");
    const genero = paramsQuery.get("genero");
    const situacao = paramsQuery.get("situacao");
    const artista = paramsQuery.get("artista");

    if (genero) resultado = resultado.filter((m) => m.genero.toLowerCase() === genero.toLowerCase());
    if (situacao) resultado = resultado.filter((m) => m.situacao.toLowerCase() === situacao.toLowerCase());
    if (artista) resultado = resultado.filter((m) => m.artista.toLowerCase() === artista.toLowerCase());

    atualizarVisorThunder(200, "200 OK", "bg-success", resultado);
    divRaioX.innerHTML = `
      <i class="bi bi-info-circle-fill text-info mt-1"></i>
      <div>
        <strong>Raio-X do Express:</strong> Rota <code>GET /musicas</code> processada com sucesso.
        ${queryString ? `<br>Filtrado via <code>req.query</code> (<strong>${queryString}</strong>). Retornou <strong>${resultado.length}</strong> registro(s).` : `<br>Sem filtros de query string. Retornou todas as <strong>${resultado.length}</strong> músicas cadastradas com status <code>200 OK</code>.`}
      </div>`;
    return;
  }

  // 2. Rotas com ID de recurso (/musicas/:id)
  if (partesCaminho.length === 2 && partesCaminho[0] === "musicas") {
    const id = Number(partesCaminho[1]);
    const musica = musicasMemoria.find((m) => m.id === id);

    if (metodo === "GET") {
      if (!musica) {
        atualizarVisorThunder(404, "404 Not Found", "bg-danger", { mensagem: "Música não encontrada." });
        divRaioX.innerHTML = `
          <i class="bi bi-exclamation-triangle-fill text-danger mt-1"></i>
          <div>
            <strong>Raio-X do Express:</strong> <code>Number(req.params.id)</code> avaliou <code>${partesCaminho[1]}</code>. Como <code>.find()</code> retornou <code>undefined</code>, encerrou no <code>if (!musica) return res.status(404).json(...)</code>.
          </div>`;
        return;
      }
      atualizarVisorThunder(200, "200 OK", "bg-success", musica);
      divRaioX.innerHTML = `
        <i class="bi bi-check-circle-fill text-success mt-1"></i>
        <div>
          <strong>Raio-X do Express:</strong> Parâmetro de rota lido via <code>req.params.id</code> ("${partesCaminho[1]}"), convertido com <code>Number()</code> e localizado via <code>.find()</code>. Status <code>200 OK</code>.
        </div>`;
      return;
    }

    if (metodo === "PUT") {
      if (!musica) {
        atualizarVisorThunder(404, "404 Not Found", "bg-danger", { mensagem: "Música não encontrada." });
        divRaioX.innerHTML = `
          <i class="bi bi-exclamation-triangle-fill text-danger mt-1"></i>
          <div>
            <strong>Raio-X do Express:</strong> Não foi possível atualizar. ID <code>${partesCaminho[1]}</code> não existe na base (Status <code>404 Not Found</code>).
          </div>`;
        return;
      }
      let bodyObj;
      try {
        bodyObj = JSON.parse(rawBody);
      } catch (e) {
        atualizarVisorThunder(400, "400 Bad Request", "bg-warning text-dark", { mensagem: "JSON inválido no corpo da requisição." });
        divRaioX.innerHTML = `
          <i class="bi bi-exclamation-octagon-fill text-warning mt-1"></i>
          <div>
            <strong>Raio-X do Express:</strong> O middleware <code>express.json()</code> falhou ao fazer o parse do body. Envie um JSON sintaticamente correto.
          </div>`;
        return;
      }
      const { titulo, artista, genero, anoLancamento, duracao, situacao } = bodyObj;
      if (!titulo || !artista || !genero || !anoLancamento || !duracao || !situacao) {
        atualizarVisorThunder(400, "400 Bad Request", "bg-warning text-dark", {
          mensagem: "Todos os campos são obrigatórios para atualizar a música."
        });
        divRaioX.innerHTML = `
          <i class="bi bi-exclamation-triangle-fill text-warning mt-1"></i>
          <div>
            <strong>Raio-X do Express:</strong> O registro foi localizado via <code>req.params.id</code> (${id}), mas faltaram propriedades obrigatórias no <code>req.body</code>. Respondeu <code>400 Bad Request</code>.
          </div>`;
        return;
      }

      musica.titulo = titulo;
      musica.artista = artista;
      musica.genero = genero;
      musica.anoLancamento = Number(anoLancamento);
      musica.duracao = Number(duracao);
      musica.situacao = situacao;

      atualizarVisorThunder(200, "200 OK", "bg-success", musica);
      divRaioX.innerHTML = `
        <i class="bi bi-check-circle-fill text-success mt-1"></i>
        <div>
          <strong>Raio-X do Express:</strong> <code>PUT /musicas/:id</code> bem-sucedido! Combinou <code>req.params.id</code> (${id}) para encontrar a música e os dados de <code>req.body</code> para atualizar todas as propriedades. Status <code>200 OK</code>.
        </div>`;
      return;
    }

    if (metodo === "DELETE") {
      if (!musica) {
        atualizarVisorThunder(404, "404 Not Found", "bg-danger", { mensagem: "Música não encontrada." });
        divRaioX.innerHTML = `
          <i class="bi bi-exclamation-triangle-fill text-danger mt-1"></i>
          <div>
            <strong>Raio-X do Express:</strong> ID ${id} não encontrado para inativação (Status <code>404 Not Found</code>).
          </div>`;
        return;
      }
      musica.situacao = "Inativa";
      atualizarVisorThunder(200, "200 OK", "bg-success", {
        mensagem: "Música inativada com sucesso.",
        musica
      });
      divRaioX.innerHTML = `
        <i class="bi bi-check-circle-fill text-success mt-1"></i>
        <div>
          <strong>Raio-X do Express:</strong> Exclusão Lógica (*soft delete*) executada! O objeto ID ${id} permaneceu na coleção, mas teve sua propriedade <code>situacao</code> alterada para <code>"Inativa"</code>. Status <code>200 OK</code>.
        </div>`;
      return;
    }
  }

  // 3. POST /musicas
  if (metodo === "POST" && partesCaminho.length === 1 && partesCaminho[0] === "musicas") {
    let bodyObj;
    try {
      bodyObj = JSON.parse(rawBody);
    } catch (e) {
      atualizarVisorThunder(400, "400 Bad Request", "bg-warning text-dark", { mensagem: "Envie um JSON válido no Body." });
      divRaioX.innerHTML = `
        <i class="bi bi-exclamation-triangle-fill text-warning mt-1"></i>
        <div>
          <strong>Raio-X do Express:</strong> Body malformatado. O middleware <code>express.json()</code> barrou a requisição.
        </div>`;
      return;
    }
    const { titulo, artista, genero, anoLancamento, duracao } = bodyObj;
    if (!titulo || !artista || !genero || !anoLancamento || !duracao) {
      atualizarVisorThunder(400, "400 Bad Request", "bg-warning text-dark", {
        mensagem: "Título, artista, gênero, ano de lançamento e duração são obrigatórios."
      });
      divRaioX.innerHTML = `
        <i class="bi bi-exclamation-triangle-fill text-warning mt-1"></i>
        <div>
          <strong>Raio-X do Express:</strong> Validação em <code>req.body</code> identificou campos obrigatórios ausentes. Retornou <code>400 Bad Request</code> com <code>return res.status(400)...</code>
        </div>`;
      return;
    }
    const novaMusica = {
      id: proximoIdMusica++,
      titulo,
      artista,
      genero,
      anoLancamento: Number(anoLancamento),
      duracao: Number(duracao),
      situacao: "Ativa"
    };
    musicasMemoria.push(novaMusica);
    atualizarVisorThunder(201, "201 Created", "bg-primary", novaMusica);
    divRaioX.innerHTML = `
      <i class="bi bi-check-circle-fill text-primary mt-1"></i>
      <div>
        <strong>Raio-X do Express:</strong> Cadastro realizado! Leu <code>req.body</code> via <code>express.json()</code>, gerou <code>id: ${novaMusica.id}</code> com <code>proximoId++</code>, atribuiu <code>situacao: "Ativa"</code> por padrão e retornou status <code>201 Created</code>.
      </div>`;
    return;
  }

  // 4. Rota Inexistente
  atualizarVisorThunder(404, "404 Endpoint Inexistente", "bg-secondary", { mensagem: "Rota ou método não mapeado na API." });
  divRaioX.innerHTML = `
    <i class="bi bi-question-circle-fill text-secondary mt-1"></i>
    <div>
      <strong>Raio-X do Express:</strong> A rota <code>${metodo} ${urlCompleta}</code> não corresponde a nenhum endpoint declarado.
    </div>`;
}

function atualizarVisorThunder(codigo, textoStatus, classeCor, objetoJson) {
  const badgeStatus = document.getElementById("thunderStatusBadge");
  const preResposta = document.getElementById("thunderResposta");
  badgeStatus.className = `badge font-monospace ${classeCor}`;
  badgeStatus.innerText = `Status: ${textoStatus}`;
  preResposta.textContent = JSON.stringify(objetoJson, null, 2);
}

function copiarRespostaThunder() {
  const texto = document.getElementById("thunderResposta").textContent;
  navigator.clipboard.writeText(texto).then(() => {
    const badge = document.getElementById("thunderStatusBadge");
    const original = badge.innerText;
    badge.innerText = "JSON Copiado";
    setTimeout(() => { badge.innerText = original; }, 1200);
  });
}

// Renderiza as 12 questões teóricas da P2 com layout melhorado
function renderizarQuestoesTeoricasP2() {
  const container = document.getElementById("listaQuestoesP2");
  if (!container) return;
  container.innerHTML = "";

  questoesP2.forEach((q, idx) => {
    const acertou = acertosTeoricos.has(q.id);

    const opcoesHtml = q.opcoes
      .map(
        (op, i) => `
      <label class="opcao-wrapper d-flex align-items-center gap-2 ${acertou && i === q.correta ? 'correct' : ''}" id="lbl_qP2_${q.id}_${i}" for="qP2_${q.id}_${i}">
        <input class="form-check-input mt-0" type="radio" name="qP2_${q.id}" id="qP2_${q.id}_${i}" value="${i}" ${acertou && i === q.correta ? 'checked' : ''}>
        <span class="small">${op}</span>
      </label>`
      )
      .join("");

    container.innerHTML += `
      <div class="col-12 col-md-6">
        <div class="card border-0 shadow-sm h-100 questao-card">
          <div class="card-body d-flex flex-column justify-content-between p-3 p-sm-4">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-primary text-light border border-primary-subtle">${q.aula}</span>
                <span class="badge bg-secondary text-light font-monospace small">Questão ${idx + 1} / 12</span>
              </div>
              <h6 class="fw-bold text-light mt-2 mb-3">${idx + 1}. ${q.pergunta}</h6>
              <div class="options-group">${opcoesHtml}</div>
            </div>
            <div class="mt-3 pt-2 border-top border-secondary border-opacity-25">
              <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
                <button class="btn btn-sm btn-primary px-3 fw-medium py-1" onclick="verificarQuestaoP2(${q.id}, ${q.correta})">
                  Conferir Resposta
                </button>
                <span class="badge ${acertou ? 'bg-success' : 'bg-secondary text-light'} font-monospace" id="statusQ_${q.id}">
                  ${acertou ? 'Acertou (+50 XP)' : 'Pendente'}
                </span>
              </div>
              <div id="fbQ_${q.id}" class="mt-2 small ${acertou ? 'text-success' : 'd-none'}">
                ${acertou ? 'Correto: ' + q.explicacao : ''}
              </div>
            </div>
          </div>
        </div>
      </div>`;
  });
}

function verificarQuestaoP2(id, correta) {
  const marcada = document.querySelector(`input[name="qP2_${id}"]:checked`);
  const fb = document.getElementById(`fbQ_${id}`);
  const statusBadge = document.getElementById(`statusQ_${id}`);
  const questao = questoesP2.find((q) => q.id === id);

  fb.classList.remove("d-none", "text-success", "text-danger");

  if (!marcada) {
    fb.innerText = "Selecione uma alternativa antes de conferir.";
    fb.classList.add("text-danger");
    return;
  }

  const valor = Number(marcada.value);

  // Limpa classes anteriores dos labels da questão
  document.querySelectorAll(`[id^="lbl_qP2_${id}_"]`).forEach((el) => {
    el.classList.remove("correct", "wrong");
  });

  const lblSelecionado = document.getElementById(`lbl_qP2_${id}_${valor}`);

  if (valor === correta) {
    fb.innerText = "Correto: " + questao.explicacao;
    fb.classList.add("text-success");
    lblSelecionado?.classList.add("correct");
    statusBadge.innerText = "Acertou (+50 XP)";
    statusBadge.className = "badge bg-success font-monospace";
    acertosTeoricos.add(id);
    salvarProgressoLocalStorage();
    atualizarPlacarP2();
  } else {
    fb.innerText = "Incorreto. Releia o resumo correspondente da aula e tente novamente.";
    fb.classList.add("text-danger");
    lblSelecionado?.classList.add("wrong");
  }
}

// Avalia os 4 laboratórios práticos de código da P2
function corrigirPraticoP2(nivel) {
  if (nivel === 1) {
    const ev = (document.getElementById("c1_evento")?.value || "").trim();
    const prev = (document.getElementById("c1_prevent")?.value || "").trim();
    const tr = (document.getElementById("c1_trim")?.value || "").trim();
    const add = (document.getElementById("c1_add")?.value || "").trim();
    const js = (document.getElementById("c1_json")?.value || "").trim();

    const okEv = ev === "submit";
    const okPrev = prev === "preventDefault()" || prev === "preventDefault";
    const okTr = tr === "trim()" || tr === "trim";
    const okAdd = add === "add";
    const okJs = js === "JSON.stringify";

    marcarInput("c1_evento", okEv);
    marcarInput("c1_prevent", okPrev);
    marcarInput("c1_trim", okTr);
    marcarInput("c1_add", okAdd);
    marcarInput("c1_json", okJs);

    const ok = okEv && okPrev && okTr && okAdd && okJs;
    exibirFeedbackPratico(
      1,
      ok,
      "Nível 1 (Aula 05) dominado! Manipulação de submit, preventDefault(), trim(), classList.add() e JSON.stringify correta.",
      "Incorreto. Confira os termos exatos da Aula 05: submit, preventDefault(), trim(), add e JSON.stringify."
    );
  } else if (nivel === 2) {
    const root = (document.getElementById("c2_root")?.value || "").trim();
    const out = (document.getElementById("c2_out")?.value || "").trim();
    const any = (document.getElementById("c2_any")?.value || "").trim();
    const req = (document.getElementById("c2_req")?.value || "").trim();
    const res = (document.getElementById("c2_res")?.value || "").trim();

    const okRoot = root === "rootDir";
    const okOut = out === "outDir";
    const okAny = any === "noImplicitAny";
    const okReq = req === "Request" || req === "express.Request";
    const okRes = res === "Response" || res === "express.Response";

    marcarInput("c2_root", okRoot);
    marcarInput("c2_out", okOut);
    marcarInput("c2_any", okAny);
    marcarInput("c2_req", okReq);
    marcarInput("c2_res", okRes);

    const ok = okRoot && okOut && okAny && okReq && okRes;
    exibirFeedbackPratico(
      2,
      ok,
      "Nível 2 (Aula 06) concluído! Configurações do tsconfig.json e tipagem Request/Response do Express corretas.",
      "Incorreto. Revise a Aula 06: rootDir, outDir, noImplicitAny, Request e Response."
    );
  } else if (nivel === 3) {
    const json = (document.getElementById("c3_json")?.value || "").trim();
    const query = (document.getElementById("c3_query")?.value || "").trim();
    const num = (document.getElementById("c3_num")?.value || "").trim();
    const params = (document.getElementById("c3_params")?.value || "").trim();
    const s404 = (document.getElementById("c3_404")?.value || "").trim();
    const body = (document.getElementById("c3_body")?.value || "").trim();
    const s400 = (document.getElementById("c3_400")?.value || "").trim();
    const ativa = (document.getElementById("c3_ativa")?.value || "").trim();
    const s201 = (document.getElementById("c3_201")?.value || "").trim();
    const inativa = (document.getElementById("c3_inativa")?.value || "").trim();

    const okJson = json === "json()" || json === "json";
    const okQuery = query === "query";
    const okNum = num === "Number";
    const okParams = params === "params";
    const ok404 = s404 === "404";
    const okBody = body === "body";
    const ok400 = s400 === "400";
    const okAtiva = ativa.toLowerCase() === "ativa";
    const ok201 = s201 === "201";
    const okInativa = inativa.toLowerCase() === "inativa";

    marcarInput("c3_json", okJson);
    marcarInput("c3_query", okQuery);
    marcarInput("c3_num", okNum);
    marcarInput("c3_params", okParams);
    marcarInput("c3_404", ok404);
    marcarInput("c3_body", okBody);
    marcarInput("c3_400", ok400);
    marcarInput("c3_ativa", okAtiva);
    marcarInput("c3_201", ok201);
    marcarInput("c3_inativa", okInativa);

    const ok = okJson && okQuery && okNum && okParams && ok404 && okBody && ok400 && okAtiva && ok201 && okInativa;

    exibirFeedbackPratico(
      3,
      ok,
      "Nível 3 (Aula 07) concluído com sucesso! API Express estruturada de acordo com o padrão oficial.",
      "Incorreto. Verifique os termos da Aula 07: json(), query, Number, params, 404, body, 400, Ativa, 201 e Inativa."
    );
  } else if (nivel === 4) {
    const aw = (document.getElementById("c4_await")?.value || "").trim().toLowerCase();
    const post = (document.getElementById("c4_post")?.value || "").trim().toUpperCase();
    const type = (document.getElementById("c4_type")?.value || "").trim().toLowerCase();
    const js = (document.getElementById("c4_json")?.value || "").trim();
    const okProp = (document.getElementById("c4_ok")?.value || "").trim();
    const inner = (document.getElementById("c4_inner")?.value || "").trim();

    const okAw = aw === "await";
    const okPost = post === "POST";
    const okType = type === "application/json";
    const okJs = js === "json()" || js === "json";
    const okPropCheck = okProp === "ok";
    const okInner = inner === "innerHTML";

    marcarInput("c4_await", okAw);
    marcarInput("c4_post", okPost);
    marcarInput("c4_type", okType);
    marcarInput("c4_json", okJs);
    marcarInput("c4_ok", okPropCheck);
    marcarInput("c4_inner", okInner);

    const ok = okAw && okPost && okType && okJs && okPropCheck && okInner;

    exibirFeedbackPratico(
      4,
      ok,
      "Nível 4 (Aula 08) concluído! Trilha prática para a P2 concluída.",
      "Incorreto. Verifique os termos da Aula 08: await, POST, application/json, json(), ok e innerHTML."
    );
  }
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

  fb.classList.remove("d-none", "text-success", "text-danger");

  if (acertou) {
    fb.innerText = msgSucesso;
    fb.classList.add("text-success");
    badge.innerText = "Concluído (+250 XP)";
    badge.classList.remove("bg-secondary", "bg-danger");
    badge.classList.add("bg-success");
    acertosPraticos.add(nivel);
    salvarProgressoLocalStorage();
    atualizarPlacarP2();
  } else {
    fb.innerText = msgErro;
    fb.classList.add("text-danger");
  }
}

// Calcula a nota seguindo a regra oficial de arredondamento da disciplina (Slide 13 da Apresentação PUC)
function arredondarNotaPuc(notaBruta) {
  const inteiro = Math.floor(notaBruta);
  const decimal = Number((notaBruta - inteiro).toFixed(4));
  if (decimal < 0.25) return inteiro;
  if (decimal <= 0.75) return inteiro + 0.5;
  return inteiro + 1.0;
}

function atualizarPlacarP2() {
  const qtdT = acertosTeoricos.size;
  const qtdP = acertosPraticos.size;
  const xp = qtdT * 50 + qtdP * 250;

  // Nota bruta de 0 a 10 (60% questões teóricas + 40% práticos)
  const notaBruta = (qtdT / 12) * 6 + (qtdP / 4) * 4;
  const notaFinal = arredondarNotaPuc(notaBruta);

  const elContadorTeorico = document.getElementById("contadorTeorico");
  const elContadorPratico = document.getElementById("contadorPratico");
  const elXpTotal = document.getElementById("xpTotal");
  const elNotaSimulada = document.getElementById("notaSimulada");
  const elDetalheArredondamento = document.getElementById("detalheArredondamento");
  const elBadgePreparo = document.getElementById("badgePreparo");

  if (elContadorTeorico) elContadorTeorico.innerText = `${qtdT} / 12`;
  if (elContadorPratico) elContadorPratico.innerText = `${qtdP} / 4`;
  if (elXpTotal) elXpTotal.innerText = `${xp} XP`;
  if (elNotaSimulada) elNotaSimulada.innerText = notaBruta.toFixed(2);
  if (elDetalheArredondamento) elDetalheArredondamento.innerText = `Arredondamento: ${notaFinal.toFixed(1)}`;

  // Atualiza barra de progresso geral no Hero
  const percentualTotal = Math.round((xp / 1600) * 100);
  const barraGeral = document.getElementById("barraProgressoGeral");
  const labelPercentual = document.getElementById("porcentagemProgressoGeral");
  if (barraGeral) barraGeral.style.width = `${percentualTotal}%`;
  if (labelPercentual) labelPercentual.innerText = `${percentualTotal}%`;

  if (elBadgePreparo) {
    if (xp >= 1600) {
      elBadgePreparo.innerText = "Nível 4: Mestre da P2 (Gabaritou!)";
      elBadgePreparo.className = "badge bg-success fs-6 p-2 w-100 text-truncate shadow-sm";
    } else if (xp >= 1000) {
      elBadgePreparo.innerText = "Nível 3: Dominando Express & Fetch";
      elBadgePreparo.className = "badge bg-info text-dark fs-6 p-2 w-100 text-truncate shadow-sm";
    } else if (xp >= 450) {
      elBadgePreparo.innerText = "Nível 2: Avançando em TS & APIs";
      elBadgePreparo.className = "badge bg-warning text-dark fs-6 p-2 w-100 text-truncate shadow-sm";
    } else {
      elBadgePreparo.innerText = "Nível 1: Iniciante na P2";
      elBadgePreparo.className = "badge bg-primary fs-6 p-2 w-100 text-truncate shadow-sm";
    }
  }
}

// Persistência com localStorage
function salvarProgressoLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_TEORICO, JSON.stringify(Array.from(acertosTeoricos)));
    localStorage.setItem(STORAGE_KEY_PRATICO, JSON.stringify(Array.from(acertosPraticos)));
  } catch (e) {
    console.warn("Não foi possível salvar no localStorage:", e);
  }
}

function carregarProgressoLocalStorage() {
  try {
    const rawT = localStorage.getItem(STORAGE_KEY_TEORICO);
    const rawP = localStorage.getItem(STORAGE_KEY_PRATICO);
    if (rawT) {
      const arrT = JSON.parse(rawT);
      arrT.forEach((id) => acertosTeoricos.add(id));
    }
    if (rawP) {
      const arrP = JSON.parse(rawP);
      arrP.forEach((n) => {
        acertosPraticos.add(n);
        const b = document.getElementById(`badgePratico${n}`);
        if (b) {
          b.innerText = "Concluído (+250 XP)";
          b.className = "badge bg-success";
        }
      });
    }
  } catch (e) {
    console.warn("Não foi possível carregar do localStorage:", e);
  }
}

function reiniciarProgressoP2() {
  if (confirm("Deseja realmente reiniciar todo o progresso dos exercícios da P2?")) {
    acertosTeoricos.clear();
    acertosPraticos.clear();
    localStorage.removeItem(STORAGE_KEY_TEORICO);
    localStorage.removeItem(STORAGE_KEY_PRATICO);

    // Reseta base do Thunder Client
    musicasMemoria = JSON.parse(JSON.stringify(DADOS_INICIAIS_MUSICAS));
    proximoIdMusica = 5;

    // Reseta inputs de código
    document.querySelectorAll(".input-code").forEach((input) => {
      input.value = "";
      input.classList.remove("is-correct", "is-wrong");
    });

    // Reseta badges e feedbacks práticos
    for (let i = 1; i <= 4; i++) {
      const b = document.getElementById(`badgePratico${i}`);
      const fb = document.getElementById(`msgPratico${i}`);
      if (b) {
        b.innerText = "Pendente";
        b.className = "badge bg-secondary";
      }
      if (fb) fb.classList.add("d-none");
    }

    renderizarQuestoesTeoricasP2();
    carregarCenarioThunder(1);
    atualizarPlacarP2();
  }
}
