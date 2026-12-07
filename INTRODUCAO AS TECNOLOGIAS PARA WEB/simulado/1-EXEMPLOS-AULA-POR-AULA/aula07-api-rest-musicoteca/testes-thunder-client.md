# Roteiro dos 9 Testes no Thunder Client / Insomnia / Postman
**API Musicoteca — Tecnologias Web (Prof. José Guilherme Picolo)**

Certifique-se de que o backend está rodando no terminal com `npm start` ou `npx ts-node server-musicoteca.ts`.

---

### Teste 1: Listar todas as músicas
* **Método:** `GET`
* **URL:** `http://localhost:3000/musicas`
* **Status Esperado:** `200 OK`
* **Resposta Esperada:** Array com as 4 músicas iniciais em JSON.

---

### Teste 2: Buscar música existente pelo ID
* **Método:** `GET`
* **URL:** `http://localhost:3000/musicas/1`
* **Status Esperado:** `200 OK`
* **Resposta Esperada:** Objeto da música "Bohemian Rhapsody".

---

### Teste 3: Buscar música inexistente pelo ID (Tratamento 404)
* **Método:** `GET`
* **URL:** `http://localhost:3000/musicas/999`
* **Status Esperado:** `404 Not Found`
* **Resposta Esperada:**
```json
{
  "mensagem": "Música não encontrada."
}
```

---

### Teste 4: Cadastrar música válida
* **Método:** `POST`
* **URL:** `http://localhost:3000/musicas`
* **Header:** `Content-Type: application/json`
* **Body (JSON):**
```json
{
  "titulo": "Evidências",
  "artista": "Chitãozinho & Xororó",
  "genero": "Sertanejo",
  "anoLancamento": 1990,
  "duracao": 279
}
```
* **Status Esperado:** `201 Created`
* **Resposta:** Objeto com `id: 5` gerado e `situacao: "Ativa"`.

---

### Teste 5: Cadastrar música inválida (Tratamento 400)
* **Método:** `POST`
* **URL:** `http://localhost:3000/musicas`
* **Header:** `Content-Type: application/json`
* **Body (JSON):**
```json
{
  "titulo": "Música sem dados completos"
}
```
* **Status Esperado:** `400 Bad Request`
* **Resposta:**
```json
{
  "mensagem": "Título, artista, gênero, ano de lançamento e duração são obrigatórios."
}
```

---

### Teste 6: Atualizar música existente
* **Método:** `PUT`
* **URL:** `http://localhost:3000/musicas/1`
* **Header:** `Content-Type: application/json`
* **Body (JSON):**
```json
{
  "titulo": "Bohemian Rhapsody",
  "artista": "Queen",
  "genero": "Rock Progressivo",
  "anoLancamento": 1975,
  "duracao": 354,
  "situacao": "Ativa"
}
```
* **Status Esperado:** `200 OK`
* **Resposta:** Objeto da música 1 com gênero atualizado para "Rock Progressivo".

---

### Teste 7: Inativar música (Exclusão Lógica)
* **Método:** `DELETE`
* **URL:** `http://localhost:3000/musicas/1`
* **Status Esperado:** `200 OK`
* **Resposta Esperada:**
```json
{
  "mensagem": "Música inativada com sucesso.",
  "musica": {
    "id": 1,
    "titulo": "Bohemian Rhapsody",
    "artista": "Queen",
    "genero": "Rock Progressivo",
    "anoLancamento": 1975,
    "duracao": 354,
    "situacao": "Inativa"
  }
}
```

---

### Teste 8: Filtrar músicas ativas (Query parameter)
* **Método:** `GET`
* **URL:** `http://localhost:3000/musicas?situacao=Ativa`
* **Status Esperado:** `200 OK`
* **Resposta:** Apenas músicas com `"situacao": "Ativa"`.

---

### Teste 9: Filtrar músicas por gênero (Query parameter)
* **Método:** `GET`
* **URL:** `http://localhost:3000/musicas?genero=Rock`
* **Status Esperado:** `200 OK`
* **Resposta:** Apenas músicas cujo gênero seja "Rock" ou "Rock Progressivo".
