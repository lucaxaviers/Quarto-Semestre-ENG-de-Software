// ============================================================================
// AULA 06: BACKEND COM NODE.JS, TYPESCRIPT E EXPRESS
// Prof. José Guilherme Picolo — PUC-Campinas
// Primeiro Servidor Básico (Slides 05 a 24)
// ============================================================================

// 1. IMPORTAÇÃO TIPADA (Slide 17):
// O Express é escrito em JS puro; os tipos vêm do pacote @types/express
import express, { Request, Response } from "express";

// 2. INICIALIZAÇÃO DA APLICAÇÃO EXPRESS (Slide 11)
const app = express();
const PORT = 3000;

// 3. ROTA RAIZ BÁSICA: GET / (Slide 05)
// req: representa a requisição recebida (dados de quem chamou)
// res: representa a resposta que o servidor vai devolver
app.get("/", (req: Request, res: Response) => {
  // res.send(): devolve uma resposta em texto simples
  return res.status(200).send("Servidor Express com TypeScript funcionando perfeitamente!");
});

// 4. INICIALIZAÇÃO DO SERVIDOR (Slide 05 e 24)
// Faz o processo escutar requisições HTTP na porta 3000
app.listen(PORT, () => {
  console.log(`[Aula 06] Servidor rodando na porta ${PORT}`);
  console.log(`Para testar, acesse no navegador: http://localhost:${PORT}`);
});
