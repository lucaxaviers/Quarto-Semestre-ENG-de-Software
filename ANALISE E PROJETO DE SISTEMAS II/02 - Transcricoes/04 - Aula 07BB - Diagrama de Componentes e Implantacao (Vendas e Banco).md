# Aula 07BB — Diagrama de Componentes e Implantação (Vendas e Banco — Resposta)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07BB-Diagrama de Componentes_resposta.asta` (7 diagramas)

---

## 1. Diagramas Presentes no Arquivo
O arquivo contém dois conjuntos de exercícios completos (Sistema de Vendas/NF e Sistema Bancário/Autoatendimento):
1. **[Class Diagram]** `Class Diagram0` *(Vendas)*
2. **[Component Diagram]** `Component Diagram0 - Criação` *(Vendas)*
3. **[Component Diagram]** `Component Diagram1 - Conexão` *(Vendas)*
4. **[Class Diagram]** `Class Diagrama de Classe Banco` *(Banco)*
5. **[Component Diagram]** `Component Diagram Banco - Criação` *(Banco)*
6. **[Component Diagram]** `Component Diagram Banco - Conexão` *(Banco)*
7. **[Deployment Diagram]** `Deployment Diagram0 Banco` *(Banco)*

---

## 2. Sistema 1 — Vendas e Nota Fiscal

### 2.1 Diagrama de Classes (`Class Diagram0`)
Classes modeladas: `Cliente`, `CEP`, `Tipo Cliente`, `NF`, `CFO`, `Itens de Nf`, `Produto`.

**Relacionamentos:**
- `Cliente` ── `CEP`
- `Tipo Cliente` ── `Cliente`
- `Cliente` ── `NF`
- `NF` ── `CFO`
- `NF` ◆── `Itens de Nf` *(composição)*
- `Produto` ── `Itens de Nf`

### 2.2 `Component Diagram0 - Criação` (Agrupamento de Classes em Componentes)
- **`Gerenciador de Clientes`** ← dependências das classes: `CEP`, `Tipo Cliente`, `Cliente`
- **`Gerenciador de Vendas`** ← dependências das classes: `CFO`, `NF`, `Itens de Nf`, `Produto`

### 2.3 `Component Diagram1 - Conexão` (Interfaces entre Componentes)
- `Pagina de Venda` ──`<<use>>`──→ `Interface0` ←──`<<realize>>`── `Gerenciador de Clientes`
- `Gerenciador de Clientes` ──`<<use>>`──→ `Interface1` ←──`<<realize>>`── `SGBD`
- `SGBD` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `Gerenciador de Vendas`

---

## 3. Sistema 2 — Banco e Autoatendimento

### 3.1 Diagrama de Classes (`Class Diagrama de Classe Banco`)
Classes modeladas:
- `Pessoa Fisica`
- `Pessoa Juridica`
- `Conta Comum`
- `Conta Especial`
- `Conta Poupança`
- `Movimentação`

### 3.2 `Component Diagram Banco - Criação`
- **`Gerenciador de Conta`** ← dependências das classes: `Pessoa Fisica`, `Pessoa Juridica`, `Conta Comum`, `Conta Especial`, `Conta Poupança`, `Movimentação`

### 3.3 `Component Diagram Banco - Conexão`
- `Interface Caixa Eletrônico` ──`<<use>>`──→ `Interface3` ←──`<<realize>>`── `Firewall`
- `Firewall` ──`<<use>>`──→ `Interface4` ←──`<<realize>>`── `Gerenciador de Autoatendimento`
- `Gerenciador de Autoatendimento` ──`<<use>>`──→ `Interface5` ←──`<<realize>>`── `SGBD`
- `Gerenciador de Conta` ──`<<use>>`──→ `Interface6` ←──`<<realize>>`── `SGBD`

### 3.4 Diagrama de Implantação (`Deployment Diagram0 Banco`)

| Nó (`Node`) | Componentes Implantados |
| :--- | :--- |
| **`Caixa Eletrônico`** | `Interface Caixa Eletrônico` |
| **`Jupiter: Servidor Firewall`** | `Firewall` |
| **`Vênus:Servidor de Comunicação`** | *(nó intermediário de comunicação)* |
| **`Titanic: Servidor de Aplicação`** | `Gerenciador de Autoatendimento` |
| **`Aquiles:Servidor de Aplicação 2`** | `Gerenciador de Conta` |
| **`Àquila:Servidor de BD`** | `SGBD` |

**Conexões de Rede (todos os enlaces rotulados como `TCP/IP`):**
- `Caixa Eletrônico` ↔ `Jupiter: Servidor Firewall` (`TCP/IP`)
- `Jupiter: Servidor Firewall` ↔ `Vênus:Servidor de Comunicação` (`TCP/IP`)
- `Vênus:Servidor de Comunicação` ↔ `Titanic: Servidor de Aplicação` (`TCP/IP`)
- `Titanic: Servidor de Aplicação` ↔ `Àquila:Servidor de BD` (`TCP/IP`)
- `Aquiles:Servidor de Aplicação 2` ↔ `Àquila:Servidor de BD` (`TCP/IP`)
