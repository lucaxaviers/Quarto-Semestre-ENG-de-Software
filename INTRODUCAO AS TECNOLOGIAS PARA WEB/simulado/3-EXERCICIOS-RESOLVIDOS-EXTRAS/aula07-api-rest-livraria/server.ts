// ============================================================================
// EXERCÍCIO RESOLVIDO: AULA 07 — API REST "LIVRARIA" (100% PRONTO)
// Tema aleatório diferente de músicas para você comparar a lógica e sintaxe
// ============================================================================

import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 1. Modelagem TypeScript
type SituacaoLivro = "Disponivel" | "Emprestado";

interface Livro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  paginas: number;
  situacao: SituacaoLivro;
}

// 2. Banco de dados em memória simulado por um array
let livros: Livro[] = [
  { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis", genero: "Romance", paginas: 256, situacao: "Disponivel" },
  { id: 2, titulo: "O Hobbit", autor: "J.R.R. Tolkien", genero: "Fantasia", paginas: 310, situacao: "Disponivel" },
  { id: 3, titulo: "1984", autor: "George Orwell", genero: "Ficcao", paginas: 328, situacao: "Emprestado" },
  { id: 4, titulo: "Clean Code", autor: "Robert C. Martin", genero: "Tecnologia", paginas: 464, situacao: "Disponivel" }
];

let proximoId = 5;

// Rota raiz
app.get("/", (req: Request, res: Response) => {
  return res.status(200).send("API REST da Livraria Central funcionando!");
});

// ============================================================================
// ROTA 1: GET /livros (Listar todos com filtros opcionais via req.query)
// ============================================================================
app.get("/livros", (req: Request, res: Response) => {
  const { genero, situacao } = req.query;

  let resultado = livros;

  // Filtro por gênero (se enviado na URL ?genero=...)
  if (typeof genero === "string" && genero.trim() !== "") {
    resultado = resultado.filter(
      (l) => l.genero.toLowerCase() === genero.trim().toLowerCase()
    );
  }

  // Filtro por situação (se enviado na URL ?situacao=...)
  if (typeof situacao === "string" && situacao.trim() !== "") {
    resultado = resultado.filter(
      (l) => l.situacao.toLowerCase() === situacao.trim().toLowerCase()
    );
  }

  return res.status(200).json(resultado);
});

// ============================================================================
// ROTA 2: GET /livros/:id (Buscar livro por ID via req.params)
// ============================================================================
app.get("/livros/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const livroEncontrado = livros.find((l) => l.id === id);

  if (!livroEncontrado) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  return res.status(200).json(livroEncontrado);
});

// ============================================================================
// ROTA 3: POST /livros (Cadastrar novo livro via req.body)
// ============================================================================
app.post("/livros", (req: Request, res: Response) => {
  const { titulo, autor, genero, paginas } = req.body;

  // Validação dos campos obrigatórios
  if (!titulo || !autor || !genero || !paginas) {
    return res.status(400).json({
      mensagem: "Todos os campos (titulo, autor, genero, paginas) são obrigatórios."
    });
  }

  // Cria o novo livro com ID automático e situação inicial "Disponivel"
  const novoLivro: Livro = {
    id: proximoId++,
    titulo,
    autor,
    genero,
    paginas: Number(paginas),
    situacao: "Disponivel"
  };

  livros.push(novoLivro);

  return res.status(201).json(novoLivro);
});

// ============================================================================
// ROTA 4: PUT /livros/:id (Atualizar livro existente)
// ============================================================================
app.put("/livros/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado para atualização." });
  }

  const { titulo, autor, genero, paginas, situacao } = req.body;

  if (!titulo || !autor || !genero || !paginas || !situacao) {
    return res.status(400).json({ mensagem: "Todos os campos são obrigatórios para atualização." });
  }

  // Atualização das propriedades
  livro.titulo = titulo;
  livro.autor = autor;
  livro.genero = genero;
  livro.paginas = Number(paginas);
  livro.situacao = situacao;

  return res.status(200).json(livro);
});

// ============================================================================
// ROTA 5: DELETE /livros/:id (Exclusão Lógica: apenas altera a situação)
// ============================================================================
app.delete("/livros/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  // Soft Delete: não remove do array, apenas marca como "Emprestado"
  livro.situacao = "Emprestado";

  return res.status(200).json({
    mensagem: "Livro marcado como emprestado (inativação lógica realizada com sucesso).",
    livro: livro
  });
});

app.listen(PORT, () => {
  console.log(`API da Livraria rodando em http://localhost:${PORT}`);
});
