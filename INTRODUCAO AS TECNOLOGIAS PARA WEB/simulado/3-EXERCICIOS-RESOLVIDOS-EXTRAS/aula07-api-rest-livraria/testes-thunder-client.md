# Testes da API da Livraria no Thunder Client (Aula 07)

### 1. Listar todos os livros (GET)
- **URL**: `GET http://localhost:3000/livros`
- **Status**: `200 OK`

### 2. Filtrar por Gênero (GET)
- **URL**: `GET http://localhost:3000/livros?genero=Romance`
- **Status**: `200 OK`

### 3. Buscar por ID (GET)
- **URL**: `GET http://localhost:3000/livros/2`
- **Status**: `200 OK`

### 4. Cadastrar Novo Livro (POST)
- **URL**: `POST http://localhost:3000/livros`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "titulo": "Percy Jackson",
  "autor": "Rick Riordan",
  "genero": "Fantasia",
  "paginas": 400
}
```
- **Status**: `201 Created`

### 5. Inativação Lógica (DELETE)
- **URL**: `DELETE http://localhost:3000/livros/1`
- **Status**: `200 OK` (livro agora tem `situacao: "Emprestado"`)
