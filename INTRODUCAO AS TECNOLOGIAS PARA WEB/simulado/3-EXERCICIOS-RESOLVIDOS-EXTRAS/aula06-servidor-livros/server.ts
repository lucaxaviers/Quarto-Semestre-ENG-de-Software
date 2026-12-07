// ============================================================================
// EXERCÍCIO RESOLVIDO: AULA 06 — PRIMEIRO SERVIDOR EXPRESS (LIVRARIA)
// ============================================================================

import express, { Request, Response } from "express";

const app = express();
const PORT = 3000;

// Middleware para interpretar requisições com corpo em JSON
app.use(express.json());

// Rota raiz de boas-vindas da Livraria
app.get("/", (req: Request, res: Response) => {
  return res.status(200).send("Bem-vindo à API da Livraria Central!");
});

// Rota adicional de status do sistema
app.get("/status", (req: Request, res: Response) => {
  return res.status(200).json({
    sistema: "Livraria API",
    status: "online",
    timestamp: new Date().toISOString()
  });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor da Livraria rodando em http://localhost:${PORT}`);
});
