# Guia de Testes no Thunder Client / Insomnia (Aula 07)

Use estes testes para validar as 5 rotas implementadas no `server-treino.ts`.

---

### Teste 1: Listar todas as músicas (GET)
- **Método**: `GET`
- **URL**: `http://localhost:3000/musicas`
- **Status Esperado**: `200 OK`

---

### Teste 2: Filtrar músicas por situação (GET com Query Param)
- **Método**: `GET`
- **URL**: `http://localhost:3000/musicas?situacao=Ativa`
- **Status Esperado**: `200 OK` (apenas as ativas)

---

### Teste 3: Buscar música existente por ID (GET)
- **Método**: `GET`
- **URL**: `http://localhost:3000/musicas/1`
- **Status Esperado**: `200 OK`

---

### Teste 4: Buscar ID inexistente (Erro 404)
- **Método**: `GET`
- **URL**: `http://localhost:3000/musicas/999`
- **Status Esperado**: `404 Not Found`

---

### Teste 5: Cadastrar nova música válida (POST)
- **Método**: `POST`
- **URL**: `http://localhost:3000/musicas`
- **Headers**: `Content-Type: application/json`
- **Body (JSON)**:
```json
{
  "titulo": "Imagine",
  "artista": "John Lennon",
  "genero": "Rock",
  "anoLancamento": 1971,
  "duracao": 183
}
```
- **Status Esperado**: `201 Created`

---

### Teste 6: Cadastrar com campos faltando (Erro 400)
- **Método**: `POST`
- **URL**: `http://localhost:3000/musicas`
- **Headers**: `Content-Type: application/json`
- **Body (JSON)**:
```json
{
  "titulo": "Música Sem Artista"
}
```
- **Status Esperado**: `400 Bad Request`

---

### Teste 7: Atualizar música existente (PUT)
- **Método**: `PUT`
- **URL**: `http://localhost:3000/musicas/1`
- **Headers**: `Content-Type: application/json`
- **Body (JSON)**:
```json
{
  "titulo": "Bohemian Rhapsody (Remastered)",
  "artista": "Queen",
  "genero": "Rock Clássico",
  "anoLancamento": 1975,
  "duracao": 355,
  "situacao": "Ativa"
}
```
- **Status Esperado**: `200 OK`

---

### Teste 8: Inativação Lógica (DELETE)
- **Método**: `DELETE`
- **URL**: `http://localhost:3000/musicas/1`
- **Status Esperado**: `200 OK` (A música permanece no banco, apenas com `situacao: "Inativa"`)
