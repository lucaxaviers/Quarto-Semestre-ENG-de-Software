# Aula 07BBB — Descobrir Diagrama de Componentes e Deploy (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07BBB-Descobrir diagrama de Componentes-Deploy -Clube Social.asta` (9 diagramas)

---

## 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[Sequence Diagram]** `Gerar e Quitar Mensalidade`
4. **[Sequence Diagram]** `Apresentar Pedido de Aceitação`
5. **[StateChart Diagram]** `Analisando o Candidato`
6. **[StateChart Diagram]** `Cadastrando Candidato`
7. **[Component Diagram]** `Component Diagram0 Criação`
8. **[Component Diagram]** `Component Diagram1 Conexao`
9. **[Deployment Diagram]** `Deployment Diagram0`

---

## 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`

---

## 3. Diagrama de Classes (`Class Diagram0`)
- **`Candidado`** *(superclasse de `Socio`)*:
  - Atributos: `-Nome: int`, `-Rg: int`, `-CPF: int`, `-Endereço: int`, `-Fone: int`, `-FoneComercial: int`
  - Métodos: `+ConsultarCandidato(): void`, `+RealizarInscricao(): void`, `+ValidarCPF(): void`, `+ValidarCampos Obrigatorios(): void`
- **`Socio`** *(herda de `Candidado`)*:
  - Atributos: `-Matricula: int`, `-NomeSocio: int`
  - Métodos: `+ConsultarSocio(): void`, `+Associar(): void`, `+AssociarDependentes(): void`
- **`Comissao`**:
  - Atributos: `-Data: int`, `-Resultado: int`
  - Métodos: `+ConsultarResultado(): void`, `+DefinirResultado(): void`
- **`Categoria`**: `-Descrição: int`
- **`Dependentes`**
- **`Mensalidade`**:
  - Atributos: `-DataMensalidade: int`, `-ValorMensalidade: int`, `-DataPagamento: int`, `-Juros: int`, `-ValorPago: int`, `-Quitado: int`
  - Métodos: `+quitarMensalidade(): void`, `+CalcularJuros(): void`, `+GerarMensalidade(): void`
- **`Mensagem`**: `-IdMSG: int`, `-DescricaoMSG: int` | `+ObterMSG(): void`

**Relacionamentos:** `Socio` ──▷ `Candidado` | `Candidado` ── `Comissao` | `Categoria` ── `Socio` | `Socio` ◆── `Mensalidade` | `Socio` ◆── `Dependentes`.

---

## 4. Diagramas de Sequência

### 4.1 `Gerar e Quitar Mensalidade`
1. `:Sócio` → `Protótipo XY-22` : `Digitar Matricula`
2. `:Sócio` → `Protótipo XY-22` : `Botão Gerar Mensalidade`
3. `Protótipo XY-22` → `Controle` : `Cria Boleto`
4. `Controle` → `:Socio` : `ConsultarSocio`
5. `:Socio` → `:Mensalidade` : `GerarMensalidade`
6. `:Mensalidade` → `:Mensagem` : `ObterMSG`
7. `:Mensagem` → `:Mensalidade` → `:Socio` → `Controle` → `Protótipo XY-22` *(retornos)*
8. `:Sócio` → `Protótipo XY-22` : `Botão Pagar Mensalidade`
9. `Protótipo XY-22` → `Controle` : `Se vira e paga Mensalidade`
10. `Controle` → `:Mensalidade` : `quitarMensalidade`
11. `:Mensalidade` → `:Mensalidade` : `CalcularJuros`
12. `:Mensalidade` → `:Mensagem` : `ObterMSG`
13. `:Mensagem` → `:Mensalidade` → `Controle` → `Protótipo XY-22` *(retornos)*

### 4.2 `Apresentar Pedido de Aceitação` *(Texto no diagrama: `Voc^é a pessoa mais feliz do mundo`)*
1. `:Candidado.` → `:Prototipo XYZ-44` : `Digitar Seus dados`
2. `:Candidado.` → `:Prototipo XYZ-44` : `Solicitação`
3. `:Prototipo XYZ-44` → `:Control2` : `Se vira e ve se ele vira socio`
4. `:Control2` → `:Comissao` : `ConsultarResultado`
5. `:Comissao` → `:Socio` : `Associar`
6. `:Socio` → `:Socio` : `AssociarDependentes`
7. `:Socio` → `:Mensagem` : `ObterMSG`
8. `:Mensagem` → `:Socio` → `:Comissao` → `:Control2` → `:Prototipo XYZ-44` *(retornos)*

---

## 5. Diagramas de Máquina de Estados

### 5.1 `Analisando o Candidato`
- `Initial` ──→ `Consultando Candidato` `[do / ConsultarCandidato]`
- `Consultando Candidato` ──→ `Analisando o Candidato` `[do / DefinirResultado]`
- `Analisando o Candidato` ──→ `Choice0`
- `Choice0` ──[`Não Foi aceito`]──→ `FinalState0`
- `Choice0` ──[`Aceito`]──→ `Associando o Candidato` `[do / Associar ]`
- `Associando o Candidato` ──→ `Choice1`
- `Choice1` ──[`Não Tem dependentes`]──→ `FinalState0`
- `Choice1` ──→ `Associando Dependentes` `[do / AssociarDependentes]` ──→ `FinalState0`

### 5.2 `Cadastrando Candidato`
- `Initial` ──→ `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios]`
- `Validando dados do Candidato` ──→ `Registrando Candidato` `[do / RealizarInscrição]` ──→ `FinalState1`

---

## 6. Diagramas de Componentes (`Criação` e `Conexão`)

### 6.1 `Component Diagram0 Criação`
*Textos de observação arquitetural no diagrama:* **`Baixo acoplamento e alta coesão`** e **`não foi a melhor solução`**.
- **`Gerenciador de Candidato`** ← `Candidado`, `Comissao`
- **`Gerenciador de Mensalidade`** ← `Mensalidade`
- **`Gerenciador de Cadastros Básicos`** ← `Socio`, `Dependentes`, `Categoria`

### 6.2 `Component Diagram1 Conexao`
- `Pagina do CLube` ──`<<use>>`──→ `Interface0` ←──`<<realize>>`── `Gerenciador de Mensalidade`
- `Gerenciador de Mensalidade` ──`<<use>>`──→ `Interface1` ←──`<<realize>>`── `SGBD`
- `Gerenciador de Cadastros Básicos` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `SGBD`

---

## 7. Diagrama de Implantação (`Deployment Diagram0`)

| Nó (`Node`) | Componentes Implantados |
| :--- | :--- |
| **`Hardware do Sócio`** | `Pagina do CLube` |
| **`Firewall`** | `Firewall` |
| **`Servidor WEB`** | *(sem componentes atribuídos)* |
| **`Galileu:Servidor Aplicação`** | `Gerenciador de Cadastros Básicos`, `Gerenciador de Mensalidade`, `Gerenciador de Candidato` |
| **`Firewall 2`** | `Firewall` |
| **`Zeus:Servidor SGBD`** | `SGBD` |

**Topologia (`TCP/IP` em todos os enlaces):**  
`Hardware do Sócio` ↔ `Firewall` ↔ `Servidor WEB` ↔ `Galileu:Servidor Aplicação` ↔ `Firewall 2` ↔ `Zeus:Servidor SGBD`
