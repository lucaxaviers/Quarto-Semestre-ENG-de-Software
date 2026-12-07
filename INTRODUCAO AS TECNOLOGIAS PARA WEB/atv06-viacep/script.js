const btnBuscar = document.getElementById("btn-buscar");
const inputCep = document.getElementById("cep");

function exibirMensagem(texto, tipo = "") {
  const divMensagem = document.getElementById("mensagem");
  divMensagem.textContent = texto;
  divMensagem.className = "linha-completa mensagem";

  if (tipo) {
    divMensagem.classList.add(tipo);
  }
}

function limparCamposEndereco() {
  document.getElementById("logradouro").value = "";
  document.getElementById("bairro").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("uf").value = "";
}

function preencherCamposEndereco(dados) {
  document.getElementById("logradouro").value = dados.logradouro || "";
  document.getElementById("bairro").value = dados.bairro || "";
  document.getElementById("cidade").value = dados.localidade || "";
  document.getElementById("uf").value = dados.uf || "";
}

async function buscarCep() {
  const cepDigitado = inputCep.value.trim();

  if (!cepDigitado) {
    exibirMensagem("Por favor, informe um CEP para realizar a consulta.", "erro");
    return;
  }

  // Remove o hífen, caso exista, para validar os 8 dígitos numéricos
  const cepLimpo = cepDigitado.replace("-", "");

  if (!/^\d{8}$/.test(cepLimpo)) {
    exibirMensagem("CEP inválido. Informe exatamente 8 dígitos numéricos.", "erro");
    return;
  }

  const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;
  exibirMensagem("Consultando CEP...");

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Falha na resposta da API");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      limparCamposEndereco();
      exibirMensagem("CEP não encontrado.", "erro");
      return;
    }

    preencherCamposEndereco(dados);
    exibirMensagem("Endereço encontrado com sucesso.", "sucesso");
  } catch (erro) {
    exibirMensagem("Não foi possível realizar a consulta. Verifique sua conexão e tente novamente.", "erro");
  }
}

btnBuscar.addEventListener("click", buscarCep);

// Permite também consultar pressionando Enter no campo CEP sem recarregar a página
inputCep.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    buscarCep();
  }
});
