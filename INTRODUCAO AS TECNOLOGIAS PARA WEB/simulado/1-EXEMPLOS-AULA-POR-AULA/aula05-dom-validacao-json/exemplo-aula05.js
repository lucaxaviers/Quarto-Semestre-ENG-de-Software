// ============================================================================
// AULA 05: JAVASCRIPT, DOM E VALIDAÇÕES DE FORMULÁRIOS
// Prof. José Guilherme Picolo — PUC-Campinas
// Fluxo exato dos slides: HTML -> Evento -> DOM -> Validação -> Objeto -> JSON
// ============================================================================

// 1. SELEÇÃO DE ELEMENTOS DO DOM (Slide 12)
// querySelector("#id") ou getElementById("id")
const formDemanda = document.querySelector("#formDemanda");
const campoTitulo = document.querySelector("#tituloDemanda");
const campoDescricao = document.querySelector("#descricaoDemanda");
const campoPrioridade = document.querySelector("#prioridadeDemanda");

// Contêineres de erro e de saída
const erroTitulo = document.getElementById("erroTituloDemanda");
const erroDescricao = document.getElementById("erroDescricaoDemanda");
const saidaDemanda = document.getElementById("saidaDemanda");

// 2. OUVINTE DE EVENTO 'submit' NO FORMULÁRIO (Slide 19)
formDemanda.addEventListener("submit", function (event) {
  // 3. preventDefault(): Bloqueia o recarregamento tradicional da página (Slide 20)
  event.preventDefault();

  // 4. RESET VISUAL: Limpa mensagens e bordas vermelhas anteriores (Slide 24)
  erroTitulo.innerText = "";
  erroDescricao.innerText = "";
  campoTitulo.classList.remove("is-invalid");
  campoDescricao.classList.remove("is-invalid");

  // 5. CAPTURA DOS VALORES COM .value E .trim() (Slide 21)
  // .trim() remove espaços vazios antes e depois ("   " vira "")
  const titulo = campoTitulo.value.trim();
  const descricao = campoDescricao.value.trim();
  const prioridade = campoPrioridade.value;

  // 6. ESTRATÉGIA DE VALIDAÇÃO: MOSTRAR TODOS OS ERROS DE UMA VEZ COM FLAG (Slide 25)
  let formularioValido = true;

  // Regra 1: Título não pode ser vazio
  if (titulo === "") {
    erroTitulo.innerText = "O título é obrigatório.";
    campoTitulo.classList.add("is-invalid"); // Adiciona borda vermelha
    formularioValido = false;               // Sinaliza erro sem interromper
  }

  // Regra 2: Descrição deve ter ao menos 10 caracteres (if independente, sem else if)
  if (descricao.length < 10) {
    erroDescricao.innerText = "Informe ao menos 10 caracteres.";
    campoDescricao.classList.add("is-invalid");
    formularioValido = false;
  }

  // Se algum campo falhou, a flag é false e interrompemos aqui com return (Slide 22 e 25)
  if (!formularioValido) {
    return;
  }

  // 7. OBJETOS JAVASCRIPT: Agrupa os dados relacionados em um objeto (Slide 26)
  const demanda = {
    titulo: titulo,
    descricao: descricao,
    prioridade: prioridade,
    tipo: "Demanda Web"
  };

  // 8. JSON: Converte o objeto JS para texto JSON formatado (Slide 27)
  // JSON.stringify(objeto, replacer/filtro, espacosDeIndentacao)
  const json = JSON.stringify(demanda, null, 2);

  // Exibe o JSON na tela dentro da tag <pre>
  saidaDemanda.innerText = json;
  console.log("JSON pronto para envio ao backend:", json);
});
