// ============================================================================
// SIMULADO PRÁTICO: AULA 06 — PRIMEIRO SERVIDOR EXPRESS COM TYPESCRIPT
// ============================================================================
// Comandos para rodar este servidor:
// 1. Abra o terminal nesta pasta (aula06-treino-servidor-express)
// 2. npm install
// 3. npm start  (ou: npx ts-node server-treino.ts)
// ============================================================================

// 1. Importe o express e os tipos Request e Response de "express"
import express, { Request, Response } from "express";

// 2. Crie a instância do aplicativo express chamando express()
const app = express();

// 3. Defina a constante PORT para a porta 3000
const PORT = 3000;

// 4. Configure o middleware express.json() para permitir ler JSON no corpo das requisições
app.use(express.json());

// 5. Crie uma rota GET na raiz ("/") com tipagem (req: Request, res: Response)
//    Retorne status 200 com a mensagem de texto: "Servidor Express da Aula 06 funcionando!"
app.get("/", (req: Request, res: Response) => {
  // 1. Prepara o status 200
  res.status(200);
  
  // 2. Envia a mensagem de texto e finaliza a resposta
  res.send("Servidor Express da Aula 06 funcionando!");
});

// 6. Inicie o servidor escutando na porta PORT e exibindo console.log informativo
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
