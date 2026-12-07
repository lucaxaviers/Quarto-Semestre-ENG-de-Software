// ============================================================================
// SIMULADO PRÁTICO: AULA 07 — API REST "MUSICOTECA" (5 ENDPOINTS + ARRAY)
// ============================================================================
// Instruções para rodar:
// 1. Abra o terminal nesta pasta (aula07-treino-api-rest-musicoteca)
// 2. npm install
// 3. npm start  (ou: npx ts-node server-treino.ts)
// ============================================================================

import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// Configurações de Middlewares essenciais
app.use(cors());
app.use(express.json());

// ============================================================================
// PASSO 1: MODELAGEM TYPESCRIPT
// ============================================================================
// 1. Crie o type 'SituacaoMusica' que aceita apenas "Ativa" | "Inativa"
// 2. Crie a interface 'Musica' com:
//    - id: number
//    - titulo: string
//    - artista: string
//    - genero: string
//    - anoLancamento: number
//    - duracao: number
//    - situacao: SituacaoMusica

type SituacaoMusica = "Ativa" | "Inativa";

interface Musica {
  id: number;
  titulo: string;
  artista: string;
  genero: string;
  anoLancamento: number;
  duracao: number;
  situacao: SituacaoMusica;
}

// ============================================================================
// PASSO 2: BANCO DE DADOS EM MEMÓRIA (ARRAY)
// ============================================================================
let musicas: Musica[] = [
  { id: 1, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "Rock", anoLancamento: 1975, duracao: 354, situacao: "Ativa" },
  { id: 2, titulo: "Billie Jean", artista: "Michael Jackson", genero: "Pop", anoLancamento: 1982, duracao: 294, situacao: "Ativa" },
  { id: 3, titulo: "Garota de Ipanema", artista: "Tom Jobim", genero: "Bossa Nova", anoLancamento: 1962, duracao: 170, situacao: "Ativa" },
  { id: 4, titulo: "Lose Yourself", artista: "Eminem", genero: "Rap", anoLancamento: 2002, duracao: 326, situacao: "Inativa" }
];

let proximoId = 5;

// ============================================================================
// ROTA 1: GET /musicas (Listar todas ou filtrar por query parameters)
// ============================================================================
app.get("/musicas", (req: Request, res: Response) => {
  // 1. Obtenha genero e situacao de req.query (como string)
  const genero = req.query.genero as string | undefined;
  const situacao = req.query.situacao as string | undefined;

  // 2. Crie uma variável que começa com a lista completa (ex: let resultado = musicas)
  let resultado = musicas;

  // 3. Se 'genero' foi informado, filtre o resultado comparando com genero da música
  if(genero){
    resultado = resultado.filter(musica => musica.genero === genero);
  }

  // 4. Se 'situacao' foi informada, filtre o resultado comparando com situacao da música
  if(situacao){
    resultado = resultado.filter(musica => musica.situacao === situacao);
  }
  // 5. Retorne status 200 com o JSON do resultado
  return res.status(200).json(resultado);

});

// ============================================================================
// ROTA 2: GET /musicas/:id (Buscar uma música específica pelo ID)
// ============================================================================
app.get("/musicas/:id", (req: Request, res: Response) => {
  // 1. Converta o id recebido em req.params.id para número usando Number()
  const id = Number(req.params.id);

  // 2. Procure a música no array 'musicas' usando o método .find()
  const musica = musicas.find((m => m.id === id));

  // 3. Se não encontrar a música, retorne status 404 com JSON: { mensagem: "Música não encontrada." }
  if(!musica){
    return res.status(404).json({
      mensagem: "Musica não encontrada"
    })
  }

  // 4. Se encontrar, retorne status 200 com o JSON da música
  return res.status(200).json(musica)
});
   
// ============================================================================
// ROTA 3: POST /musicas (Cadastrar nova música)
// ============================================================================
app.post("/musicas", (req: Request, res: Response) => {
  // 1. Extraia titulo, artista, genero, anoLancamento, duracao de req.body
  const titulo = req.body.titulo;
  const artista = req.body.artista;
  const genero = req.body.genero;
  const anoLancamento = req.body.anoLancamento;
  const duracao = req.body.duracao;

  // 2. Valide se todos os 5 campos obrigatórios foram preenchidos
  //    (se algum faltar, retorne status 400 com JSON: { mensagem: "Todos os campos são obrigatórios." })
  if(!titulo || !artista || !genero || !anoLancamento || !duracao){
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatorios",
    })
  }

  // 3. Crie o novo objeto Musica com:
  //    - id: proximoId++
  //    - os dados recebidos no body
  //    - situacao: "Ativa"
  const novaMusica: Musica = {
    id: proximoId++,
    titulo,
    artista,
    genero,
    anoLancamento,
    duracao,
    situacao: "Ativa"
  };

  // 4. Adicione ao array 'musicas' com .push()
  musicas.push(novaMusica);

  // 5. Retorne status 201 com o JSON da música criada
  return res.status(201).json(novaMusica);

});

// ============================================================================
// ROTA 4: PUT /musicas/:id (Atualizar música existente)
// ============================================================================
app.put("/musicas/:id", (req: Request, res: Response) => {
  // 1. Converta o req.params.id para número
  const id = Number(req.params.id);

  // 2. Procure a música no array 'musicas' com .find()
  const musica = musicas.find((m => m.id === id));

  // 3. Se não encontrar, retorne status 404 com JSON: { mensagem: "Música não encontrada." }
  if(!musica){
    return res.status(404).json({
      mensagem: "Musica não encontrada"
    })
  }

  // 4. Extraia os dados do req.body e valide se todos os campos foram informados
  const titulo = req.body.titulo;
  const artista = req.body.artista;
  const genero = req.body.genero;
  const anoLancamento = req.body.anoLancamento;
  const duracao = req.body.duracao;

  if(!titulo || !artista || !genero || !anoLancamento || !duracao){
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatorios",
    })
  }

  // 5. Atualize as propriedades da música encontrada
musica.titulo = titulo;
musica.artista = artista;
musica.genero = genero;
musica.anoLancamento = anoLancamento;
musica.duracao = duracao;

  // 6. Retorne status 200 com o JSON da música atualizada
  return res.status(200).json(musica);
});

// ============================================================================
// ROTA 5: DELETE /musicas/:id (Exclusão Lógica / Soft Delete)
// ============================================================================
app.delete("/musicas/:id", (req: Request, res: Response) => {
  // 1. Converta o req.params.id para número
  const id = Number(req.params.id);

  // 2. Procure a música no array com .find()
  const musica = musicas.find((m => m.id === id))

  // 3. Se não encontrar, retorne status 404 com JSON: { mensagem: "Música não encontrada." }
  if(!musica){
    return res.status(404).json({
      mensagem: "Musica não encontrada"
    })
  }

  // 4. ATENÇÃO: NÃO use .splice() nem remova do array!
  //    Apenas altere: musica.situacao = "Inativa"
  musica.situacao = "Inativa"
  
  // 5. Retorne status 200 com JSON: { mensagem: "Música inativada com sucesso.", musica }
  res.status(200).json({
    mensagem: "Musica inativada com sucesso",
    musica
  })
});

// ============================================================================
// INICIALIZAÇÃO DO SERVIDOR
// ============================================================================
app.listen(PORT, () => {
  console.log(`API Musicoteca rodando em http://localhost:${PORT}`);
});
