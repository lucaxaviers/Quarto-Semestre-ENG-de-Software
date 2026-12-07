// ============================================================================
// SIMULADO PRÁTICO: AULA 05 — VALIDAÇÃO DE FORMULÁRIO E JSON (PARA VOCÊ FAZER)
// ============================================================================

// 1. Selecione os elementos do formulário e das mensagens de erro
const formMusica = document.querySelector("#formMusica");
const campoTituloMusica = document.querySelector("#tituloMusica");
const campoArtistaMusica = document.querySelector("#artistaMusica");
const campoDuracaoMusica = document.querySelector("#duracaoMusica");

const erroTituloMusica = document.getElementById("erroTituloMusica");
const erroArtistaMusica = document.getElementById("erroArtistaMusica");
const erroDuracaoMusica = document.getElementById("erroDuracaoMusica");
const saidaExercicio1 = document.getElementById("saidaExercicio1");

// 2. Registre o evento de submit no formulário
formMusica.addEventListener("submit", function (event) {
  // PASSO 1: Evite o comportamento padrão do navegador com event.preventDefault()
  event.preventDefault();
  // PASSO 2: Limpe os textos de erro anteriores (.innerText = "") e
  //          remova a classe "is-invalid" dos campos (.classList.remove("is-invalid"))
  erroTituloMusica.innerText = "";
  erroArtistaMusica.innerText = "";
  erroDuracaoMusica.innerText = "";

  campoTituloMusica.classList.remove("is-invalid");
  campoArtistaMusica.classList.remove("is-invalid");
  campoDuracaoMusica.classList.remove("is-invalid");

  // PASSO 3: Capture os valores digitados:
  //          - titulo: campoTituloMusica.value.trim()
  //          - artista: campoArtistaMusica.value.trim()
  //          - duracao: Number(campoDuracaoMusica.value)
  const titulo = campoTituloMusica.value.trim();
  const artista = campoArtistaMusica.value.trim();
  const duracao = campoDuracaoMusica.value.trim();

  // PASSO 4: Crie uma variável de controle (flag) iniciando como true:
  //          let flag = true;
  let flag = true;

  // PASSO 5: Valide o título (não pode ser vazio ""):
  //          Se for vazio: preencha erroTituloMusica, adicione "is-invalid" e mude flag para false
  if(titulo === ""){
    erroTituloMusica.innerText = "Título não pode ser vazio";
    campoTituloMusica.classList.add("is-invalid");
    flag = false;
  }

  // PASSO 6: Valide o artista (não pode ser vazio ""):
  //          Se for vazio: preencha erroArtistaMusica, adicione "is-invalid" e mude flag para false
  if(artista === ""){
    erroArtistaMusica.innerText = "Artista/Banda não pode ser vazio";
    campoArtistaMusica.classList.add("is-invalid");
    flag = false;
  }

  // PASSO 7: Valide a duração (não pode ser NaN nem menor/igual a 0):
  //          Se for inválida: preencha erroDuracaoMusica, adicione "is-invalid" e mude flag para false
  if(duracao <= 0){
    erroDuracaoMusica.innerText = "Duração não pode ser menor ou igual a 0";
    campoDuracaoMusica.classList.add("is-invalid");
  }

  if(!duracao){
    erroDuracaoMusica.innerText = "Duração não pode ser vazio";
    campoDuracaoMusica.classList.add("is-invalid");    
  }

  // PASSO 8: Se a flag for false, pare a execução imediatamente com return
  if(flag === false){
    return;
  }

  // PASSO 9: Se passou por todas as regras, agrupe os dados em um objeto:
  //          const novaMusica = { titulo, artista, duracao };
  const novaMusica = {
    titulo: titulo,
    artista: artista,
    duracao: duracao
  }

  // PASSO 10: Converta para JSON com JSON.stringify(novaMusica, null, 2)
  //           e mostre dentro de saidaExercicio1.innerText
  const jsonMusica = JSON.stringify(novaMusica, null, 3);
  saidaExercicio1.innerText = jsonMusica;

});
