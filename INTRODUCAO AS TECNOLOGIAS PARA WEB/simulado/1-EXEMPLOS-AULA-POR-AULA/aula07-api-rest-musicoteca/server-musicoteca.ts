// ============================================================================
// AULA 07: ROTAS E API REST — CATÁLOGO DE MÚSICAS (MUSICOTECA)
// Prof. José Guilherme Picolo — PUC-Campinas
// Resolução Completa do Simulado com as 5 Rotas Obrigatórias e Status HTTP
// ============================================================================

import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// ============================================================================
// MIDDLEWARES ESSENCIAIS (Slides 13 e 18 da Aula 08)
// ============================================================================

// 1. CORS: Autoriza que o frontend (ex: Live Server na porta 5500) acerte a API na 3000
app.use(cors());

// 2. EXPRESS.JSON (Slide 13):
// PERGUNTA DE PROVA: Sem essa linha antes das rotas, req.body chega como undefined!
app.use(express.json());


// ============================================================================
// MODELAGEM TYPESCRIPT (Slide 15)
// ============================================================================

// Type Alias de Situação (União de Literais)
type SituacaoMusica = "Ativa" | "Inativa";

// Interface Música (Contrato obrigatório exigido no enunciado do simulado)
interface Musica {
  id: number;
  titulo: string;
  artista: string;
  genero: string;
  anoLancamento: number;
  duracao: number; // Duração armazenada em segundos
  situacao: SituacaoMusica;
}

// Dados iniciais em memória simulando o banco de dados (Exigido pelo enunciado)
let musicas: Musica[] = [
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

// Contador para gerar IDs automaticamente nas próximas inserções
let proximoId = 5;


// ============================================================================
// ROTAS OBRIGATÓRIAS DA API REST (Slides 17 a 24)
// ============================================================================

// ----------------------------------------------------------------------------
// ROTA 1: GET /musicas (Listar todas as músicas ou filtrar com req.query) (Slide 17 e 24)
// Testes:
//   GET http://localhost:3000/musicas
//   GET http://localhost:3000/musicas?situacao=Ativa
//   GET http://localhost:3000/musicas?genero=Rock
// ----------------------------------------------------------------------------
app.get("/musicas", (req: Request, res: Response) => {
  // 1. Extrai filtros opcionais de req.query (após o '?' na URL)
  const situacao = req.query.situacao as string | undefined;
  const genero = req.query.genero as string | undefined;

  let resultado = musicas;

  // 2. Se foi informada a situação, filtra
  if (situacao) {
    resultado = resultado.filter((item) => item.situacao === situacao);
  }

  // 3. Se foi informado o gênero, filtra (sem diferenciar maiúsculas/minúsculas)
  if (genero) {
    resultado = resultado.filter((item) => item.genero.toLowerCase() === genero.toLowerCase());
  }

  // Retorna status 200 OK com o JSON da lista
  return res.status(200).json(resultado);
});


// ----------------------------------------------------------------------------
// ROTA 2: GET /musicas/:id (Buscar música específica pelo ID usando req.params) (Slide 18)
// Testes:
//   GET http://localhost:3000/musicas/1 (Retorna 200)
//   GET http://localhost:3000/musicas/999 (Retorna 404)
// ----------------------------------------------------------------------------
app.get("/musicas/:id", (req: Request, res: Response) => {
  // ATENÇÃO DE PROVA: req.params.id chega como string! Converta sempre com Number():
  const id = Number(req.params.id);

  // Procura no array usando .find()
  const musica = musicas.find((item) => item.id === id);

  // Se não encontrar, retorna status 404 Not Found e JSON de aviso
  // O 'return' é OBRIGATÓRIO para interromper e não responder duas vezes (Slide 26)
  if (!musica) {
    return res.status(404).json({ mensagem: "Música não encontrada." });
  }

  // Se encontrou, retorna status 200 OK com o objeto da música
  return res.status(200).json(musica);
});


// ----------------------------------------------------------------------------
// ROTA 3: POST /musicas (Cadastrar nova música usando req.body) (Slide 19)
// Testes:
//   POST http://localhost:3000/musicas com body completo (Retorna 201)
//   POST http://localhost:3000/musicas com body incompleto (Retorna 400)
// ----------------------------------------------------------------------------
app.post("/musicas", (req: Request, res: Response) => {
  // Desestrutura os dados enviados no corpo da requisição
  const { titulo, artista, genero, anoLancamento, duracao } = req.body;

  // Validação no Backend (Slide 25): Nunca confie cegamente no cliente!
  if (!titulo || !artista || !genero || !anoLancamento || !duracao) {
    return res.status(400).json({
      mensagem: "Título, artista, gênero, ano de lançamento e duração são obrigatórios."
    });
  }

  // Monta o novo objeto respeitando a interface
  const novaMusica: Musica = {
    id: proximoId++, // Atribui e incrementa o ID automaticamente
    titulo: String(titulo).trim(),
    artista: String(artista).trim(),
    genero: String(genero).trim(),
    anoLancamento: Number(anoLancamento),
    duracao: Number(duracao),
    situacao: "Ativa" // REGRA: toda nova música inicia automaticamente como "Ativa"
  };

  musicas.push(novaMusica);

  // Retorna status 201 Created com a música recém-criada
  return res.status(201).json(novaMusica);
});


// ----------------------------------------------------------------------------
// ROTA 4: PUT /musicas/:id (Atualizar música existente usando req.params + req.body) (Slide 22)
// ----------------------------------------------------------------------------
app.put("/musicas/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const musica = musicas.find((item) => item.id === id);

  // 1. Se a música não existir, retorna 404
  if (!musica) {
    return res.status(404).json({ mensagem: "Música não encontrada." });
  }

  // 2. Extrai os dados do body
  const { titulo, artista, genero, anoLancamento, duracao, situacao } = req.body;

  // 3. Valida se algum campo obrigatório está faltando
  if (!titulo || !artista || !genero || !anoLancamento || !duracao || !situacao) {
    return res.status(400).json({ mensagem: "Todos os campos são obrigatórios." });
  }

  // 4. Atualiza as propriedades no objeto em memória
  musica.titulo = String(titulo).trim();
  musica.artista = String(artista).trim();
  musica.genero = String(genero).trim();
  musica.anoLancamento = Number(anoLancamento);
  musica.duracao = Number(duracao);
  musica.situacao = situacao;

  // 5. Retorna status 200 OK com o objeto atualizado
  return res.status(200).json(musica);
});


// ----------------------------------------------------------------------------
// ROTA 5: DELETE /musicas/:id (Inativação Lógica - NÃO remover do array!) (Slide 23)
// ----------------------------------------------------------------------------
app.delete("/musicas/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const musica = musicas.find((item) => item.id === id);

  // 1. Se não encontrou a música, retorna 404
  if (!musica) {
    return res.status(404).json({ mensagem: "Música não encontrada." });
  }

  // 2. EXCLUSÃO LÓGICA (Soft Delete):
  // Não usamos .splice() nem .filter() para apagar fisicamente.
  // Apenas mudamos a propriedade 'situacao' para "Inativa" (Slide 23)
  musica.situacao = "Inativa";

  // 3. Retorna status 200 OK com mensagem de confirmação e a música alterada
  return res.status(200).json({
    mensagem: "Música inativada com sucesso.",
    musica: musica
  });
});


// ============================================================================
// INICIALIZAÇÃO DO SERVIDOR NA PORTA 3000
// ============================================================================
app.listen(PORT, () => {
  console.log(`[Aula 07] API Musicoteca rodando em: http://localhost:${PORT}`);
  console.log("Pronta para receber requisições do Thunder Client, Insomnia ou Fetch!");
});
