const express = require('express');
const app = express();

app.use(express.json());

let musicas = [
  {
    id: 1,
    titulo: "Bohemian Rhapsody",
    artista: "Queen",
    genero: "Rock",
    anoLancamento: 1975,
    duracao: 354,
    situacao: "Ativa"
  },
  {
    id: 2,
    titulo: "Billie Jean",
    artista: "Michael Jackson",
    genero: "Pop",
    anoLancamento: 1982,
    duracao: 294,
    situacao: "Ativa"
  },
  {
    id: 3,
    titulo: "Garota de Ipanema",
    artista: "Tom Jobim",
    genero: "Bossa Nova",
    anoLancamento: 1962,
    duracao: 170,
    situacao: "Ativa"
  },
  {
    id: 4,
    titulo: "Lose Yourself",
    artista: "Eminem",
    genero: "Rap",
    anoLancamento: 2002,
    duracao: 326,
    situacao: "Inativa"
  }
];

let proximoid = 5;

// 1 - Listar músicas (com suporte a filtros por query parameters)
app.get('/musicas', (req, res) => {
  const generoProcurado = req.query.genero;
  const situacaoProcurada = req.query.situacao;

  let resultado = musicas;

  if (generoProcurado) {
    resultado = resultado.filter(
      (m) => m.genero === generoProcurado
    );
  }

  if (situacaoProcurada) {
    resultado = resultado.filter(
      (m) => m.situacao === situacaoProcurada
    );
  }

  res.status(200).json(resultado);
});

// 2 - Buscar música por ID
app.get('/musicas/:id', (req, res) => {
  const id = Number(req.params.id);
  const musica = musicas.find((m) => m.id === id);

  if (!musica) {
    return res.status(404).json({
      mensagem: "Música não encontrada."
    });
  }

  res.status(200).json(musica);
});

// 3 - Cadastrar nova música
app.post('/musicas', (req, res) => {
  const titulo = req.body.titulo;
  const artista = req.body.artista;
  const genero = req.body.genero;
  const anoLancamento = req.body.anoLancamento;
  const duracao = req.body.duracao;

  if (!titulo || !artista || !genero || !anoLancamento || !duracao) {
    return res.status(400).json({
      mensagem: "Título, artista, gênero, ano de lançamento e duração são obrigatórios."
    });
  }

  const novaMusica = {
    id: proximoid++,
    titulo: titulo,
    artista: artista,
    genero: genero,
    anoLancamento: Number(anoLancamento),
    duracao: Number(duracao),
    situacao: "Ativa"
  };

  musicas.push(novaMusica);
  res.status(201).json(novaMusica);
});

// 4 - Atualizar música
app.put('/musicas/:id', (req, res) => {
  const idProcurado = Number(req.params.id);
  const musica = musicas.find((m) => m.id === idProcurado);

  if (!musica) {
    return res.status(404).json({
      mensagem: "Música não encontrada."
    });
  }

  const titulo = req.body.titulo;
  const artista = req.body.artista;
  const genero = req.body.genero;
  const anoLancamento = req.body.anoLancamento;
  const duracao = req.body.duracao;
  const situacao = req.body.situacao;

  if (!titulo || !artista || !genero || !anoLancamento || !duracao || !situacao) {
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatórios."
    });
  }

  musica.titulo = titulo;
  musica.artista = artista;
  musica.genero = genero;
  musica.anoLancamento = Number(anoLancamento);
  musica.duracao = Number(duracao);
  musica.situacao = situacao;

  res.status(200).json(musica);
});

// 5 - Inativar música
app.delete('/musicas/:id', (req, res) => {
  const idProcurado = Number(req.params.id);
  const musica = musicas.find((m) => m.id === idProcurado);

  if (!musica) {
    return res.status(404).json({
      mensagem: "Música não encontrada."
    });
  }

  musica.situacao = "Inativa";

  res.status(200).json({
    mensagem: "Música inativada com sucesso.",
    musica: musica
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});