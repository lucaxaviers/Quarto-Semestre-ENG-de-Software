# Aula 07B — Máquina de Estado, Componentes e Implantação (Clube Social — Resposta)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07B-DiagramadeMaquinadeEstadoComponentesImplantação - Resposta.asta` (8 diagramas)

---

## 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[Sequence Diagram]** `Quitar MensalidadeVICTOR`
4. **[Sequence Diagram]** `Quitar MensalidadeNICOLE`
5. **[StateChart Diagram]** `Diagrama de Estado - Analisando Candidato`
6. **[Component Diagram]** `Diagrama de Componente - Geração`
7. **[Component Diagram]** `Diagrama de Componentes - Conexão`
8. **[Deployment Diagram]** `Deployment Diagram0`

---

## 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`
- `Funiconario` (actor) ↔ `Gerar Mensalidades`

---

## 3. Diagrama de Classes (`Class Diagram0`)

### Classes de Negócio
- **`Candidado`** *(superclasse de `Socio`)*
  - Atributos: `-Nome: int`, `-Rg: int`, `-CPF: int`, `-Endereço: int`, `-Fone: int`, `-FoneComercial: int`
  - Métodos: `+ConsultarCandidato(): void`, `+RealizarInscricao(): void`
- **`Socio`** *(herda de `Candidado`: `Socio --|> Candidado`)*
  - Atributos: `-Matricula: int`, `-NomeSocio: int`
  - Métodos: `+ConsultarSocio(): void`, `+Associar(): void`, `+AssociarDependentes(): void`
- **`Comissao`**
  - Atributos: `-Data: int`, `-Resultado: int`
  - Métodos: `+ConsultarResultado(): void`, `+DefinirResultado(): void`
- **`Categoria`**
  - Atributos: `-Descrição: int`
- **`Dependentes`** *(sem atributos/métodos declarados)*
- **`Mensalidade`**
  - Atributos: `-DataMensalidade: int`, `-ValorMensalidade: int`, `-DataPagamento: int`, `-Juros: int`, `-ValorPago: int`, `-Quitado: int`
  - Métodos: `+quitarMensalidade(): void`, `+CalcularJuros(): void`, `+GerarMensalidade(): void`, `+SelecionarMensalidade(): void`, `+SelecionarMensalidadeemAberto(): void`
- **`Mensagem`**
  - Atributos: `-IdMSG: int`, `-DescricaoMSG: int`
  - Métodos: `+ObterMSG(): void`

### Relacionamentos
- **Herança:** `Socio` ──▷ `Candidado`
- **Associações:**
  - `Candidado` ── `Comissao`
  - `Categoria` ── `Socio`
  - `Socio` ◆── `Mensalidade` *(composição)*
  - `Socio` ◆── `Dependentes` *(composição)*

---

## 4. Diagramas de Sequência

### 4.1 `Quitar MensalidadeVICTOR` *(Nota no diagrama: `CLASSES DE NEGÓCIOS`)*
1. `:Sócio` → `Prototipo XYZ:Boundary3` : `Digitar Mês e Ano`
2. `:Sócio` → `Prototipo XYZ:Boundary3` : `Botão Pagar`
3. `Prototipo XYZ:Boundary3` → `Controle:Control0` : `Pagar Boleto`
4. `:Mensalidade` → `:Mensalidade` : `CalcularJuros`
5. `Controle:Control0` → `:Mensalidade` : `SelecionarMensalidade`
6. `:Mensalidade` → `:Mensalidade` : `quitarMensalidade`
7. `:Mensalidade` → `:Mensagem` : `ObterMSG`
8. `:Mensagem` → `:Mensalidade` : *(retorno)*
9. `:Mensalidade` → `Controle:Control0` : *(retorno)*
10. `Controle:Control0` → `Prototipo XYZ:Boundary3` : `ExibirMensagem`

### 4.2 `Quitar MensalidadeNICOLE` *(Nota no diagrama: `CLASSES DE NEGÓCIOS`)*
1. `:Sócio` → `Prototipo XYZ:Boundary3` : `Consultar Mensalidades`
2. `Prototipo XYZ:Boundary3` → `Controle:Control0` : `Verifica mensalidades`
3. `Controle:Control0` → `:Mensalidade` : `SelecionarMensalidadeemAberto`
4. `:Mensalidade` → `:Mensalidade` : `CalcularJuros`
5. `:Mensalidade` → `Controle:Control0` : *(retorno)*
6. `Controle:Control0` → `Prototipo XYZ:Boundary3` : `Exibir Mensalidades`
7. `:Sócio` → `Prototipo XYZ:Boundary3` : `Pagar Selecionar Mensalides`
8. `Prototipo XYZ:Boundary3` → `Controle:Control0` : `Pagar Boleto`
9. `Controle:Control0` → `:Mensalidade` : `quitarMensalidade`
10. `:Mensalidade` → `:Mensagem` : `ObterMSG`
11. `:Mensagem` → `:Mensalidade` : *(retorno)*
12. `:Mensalidade` → `Controle:Control0` : *(retorno)*
13. `Controle:Control0` → `Prototipo XYZ:Boundary3` : `ExibirMensagem`

---

## 5. Diagrama de Máquina de Estados (`Diagrama de Estado - Analisando Candidato`)

### Estados
- `Initial` *(estado inicial)*
- `Consultando Candidato` `[do / ConsultaSocio()]`
- `Analisando Candidato` `[do / DefinirResultado]`
- `Choice0` *(decisão)*
- `Associando Candidato` `[do / Associar ; AssociarDependente]`
- `FinalState0` *(estado final)*

### Transições
1. `Initial` ──→ `Consultando Candidato`
2. `Consultando Candidato` ──→ `Analisando Candidato`
3. `Analisando Candidato` ──→ `Choice0`
4. `Choice0` ──[`Não aprovado`]──→ `FinalState0`
5. `Choice0` ──[`Aprovado`]──→ `Associando Candidato`
6. `Associando Candidato` ──→ `FinalState0`

---

## 6. Diagramas de Componentes (`Geração` e `Conexão`)

### 6.1 `Diagrama de Componente - Geração` (Empacotamento das Classes)
- **`InicioNoClube`** ← classes residentes: `Candidado`, `Comissao` *(associação entre elas)*
- **`Módulo Casdastros Básicos`** *(sic)* ← classes residentes: `Categoria`, `Socio` *(associação entre elas)*
- **`Módulo Mensalidade`** ← classe residente: `Mensalidade` *(composição com `Socio`)*

### 6.2 `Diagrama de Componentes - Conexão` (Interfaces `<<use>>` e `<<realize>>`)
- `Pagina Clube` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `Módulo Mensalidade`
- `Módulo Mensalidade` ──`<<use>>`──→ `Interface3` ←──`<<realize>>`── `BANCO de DADOS`
- `Módulo Cadastros Básicos` ──`<<use>>`──→ `Interface4` ←──`<<realize>>`── `BANCO de DADOS`
- *(Componente adicional no modelo: `Interface Caixa ELETRÔNICO`)*

---

## 7. Diagrama de Implantação (`Deployment Diagram0`)

### Nós e Componentes Implantados
| Nó (`Node`) | Componentes Implantados |
| :--- | :--- |
| **`Hardware Cliente`** | `Pagina Clube` |
| **`Firewall`** | `Firewall` |
| **`Servidor Web`** | *(nenhum componente atribuído)* |
| **`Servidor de Aplicação`** | `Módulo Cadastros Básicos`, `Módulo Casdastros Básicos`, `Módulo Mensalidade` |
| **`Firewall 2`** | *(nenhum componente atribuído)* |
| **`Servidor Banco de Dados`** | `BANCO de DADOS` |
| **`Hardware do Cliente`** | *(nó extra no modelo)* |

### Topologia de Comunicação (Conexões)
`Hardware Cliente` ↔ `Firewall` ↔ `Servidor Web` ↔ `Servidor de Aplicação` ↔ `Firewall 2` ↔ `Servidor Banco de Dados`
