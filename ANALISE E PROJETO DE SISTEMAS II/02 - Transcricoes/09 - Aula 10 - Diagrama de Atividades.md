# Aula 10 — Diagrama de Atividades

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula10 -DiagramadeAtividade.asta` (13 diagramas: 12 diagramas de atividade distribuídos em dois pacotes/exemplos + 1 diagrama de classe auxiliar com a classe `Fatura`)

---

## 1. Conjunto 1 — Exemplos de Atividades (Subatividade, Objeto, Paralelismo, Decisão e Raias)

### 1.1 `Activity Diagram0` — Subatividade (`Decodificação`)
- `Initial` → `Receber arquivo Criptografado` → `:Executa Rotina de decodificação` *(SubactivityState)* → `Receber arquivo decodificado` → `Final`

### 1.2 `:Executa Rotina de decodificação` — Detalhamento da Subatividade
- `Initial` → `Action2` → `Action3` → `Action4` → `Final`

### 1.3 `Activity Diagram1` — Fluxo com Objeto (`Impressora`)
- `Initial` → `Prepara texto para impressão` → `Verfica se a impressora está preparada` → `[ObjectFlowState: Impressora]` → `Impressora Preparada` → `Envia o texto para impressão` → `Final`
*(Há também transição direta `Verfica se a impressora está preparada` → `Impressora Preparada`).*

### 1.4 `Activity Diagram2` — Fork e Join (`Ligar o Carro`)
1. `Initial` → `Ligar o Carro` → **`Fork`**
2. Em paralelo:
   - Ramo A: `Soltando Embreagem`
   - Ramo B: `Aperdandado o acelerando` *(sic)*
3. **`Join`** → `O Carro vai andar` → `Final`

### 1.5 `Activity Diagram3` — Decision / Merge e Guardas (`Consulta de Saldo Bancário`)
Guardas presentes no diagrama: `[Conta Inválida]`, `[Conta Válida]`, `[Senha Inválida]`, `[Senha Válida]`.
1. `Initial` → `Receber numero da Conta` → `Consultar Conta` → **`Decision0`**
   - `[Conta Inválida]` → `ActivityFinal7`
   - `[Conta Válida]` → `Solicitar Senha` → `Receber Senha` → `Validar Senha` → **`Decision1`**
     - `[Senha Inválida]` → `ActivityFinal5`
     - `[Senha Válida]` → `Consulta o Saldo` → `Apresentar o Saldo` → `ActivityFinal6`

### 1.6 `Activity Diagram4` — Raias / Swimlanes (`Pedido e Fatura`)
**Raias (`Dimension1`):**
- **`Setor de Vendas`:** `Initial` → `Recebe um Pedido` → `Atender o Pedido` → **`Fork`** → `Enviar Pedido` → **`Join`** → `Fechar Pedido` → `Final`
- **`Contabilidade`:** *(do `Fork`)* → `Enviar Fatura` → `[ObjectFlow: Fatura]` → *(após pagamento)* `Receber o pagamento` → *(vai para o `Join`)*
- **`Cliente`:** *(recebe `[ObjectFlow: Fatura]`)* → `Realizar Pagamento` → *(retorna para `Receber o pagamento` em `Contabilidade`)*

---

## 2. Conjunto 2 — Segunda Versão / Exercícios de Aula (6 Diagramas de Atividade)

### 2.1 `Activity Diagram0` — Fluxo com Objeto (`cliente`)
- `Initial` → `digite seu nome` → `Validar o Nome` → `[ObjectFlow: cliente]` → `Imprimir os dados` → `Final`

### 2.2 `Activity Diagram1` — Subatividade (`Decodificação`)
- `Initial` → `Receber arquivo cripitografado` → `executa a rotina de decodificação` *(SubactivityState)* → `Receber arquivo decodificado` → `Final`

### 2.3 `Activity Diagram2` — Fluxo com Objeto (`Impressora`)
- `Initial` → `Preparar texto para impressão` → `Verifica se a impressa está ligada` → `[ObjectFlow: Impressora]` → `Impressora preparada` → `Enviar o texto para impressão` → `Final`

### 2.4 `Activity Diagram3` — Fork e Join (`Ligar o Carro`)
- `Initial` → `Ligar o carro` → **`Fork`** → (`Soltando a embreagem` ‖ `Apertando o acelerador`) → **`Join`** → `O Carro vai andar` → `Final`

### 2.5 `Activity Diagram4` — Decision / Merge e Guardas (`Extrato Bancário`)
Guardas presentes no diagrama: `[Conta Inválida]`, `[Conta Válida]`, `[Senha Inválida]`, `[Senha Válida]`.
1. `Initial` → `Receber o numero da conta` → `Consulta conta` → **`Decision0`**
   - `[Conta Inválida]` → `ActivityFinal5`
   - `[Conta Válida]` → `Solicitar senha` → `Validar a senha` → **`Decision1`**
     - `[Senha Inválida]` → `ActivityFinal6`
     - `[Senha Válida]` → `Emitir extrato` → `ActivityFinal4`

### 2.6 `Activity Diagram5` — Raias / Swimlanes com Evento Temporal (`Setor Vendas`, `Financeiro`, `Cliente`, `T.I.`)
**Raias (`Dimension0`):**
- **`Setor Vendas`:** `Initial` → `Receber Pedido` → **`Fork`** → `Prepar o Pedido` → **`Join`** → `Entregar o Pedido` → `Final`
- **`Financeiro`:** *(do `Fork`)* → `Emitir a Fatura` → `[ObjectFlow: Fatura]`
- **`Cliente`:** *(recebe `[ObjectFlow: Fatura]`)* → `Pagar Fatura` → *(vai para o `Join`)*
- **`T.I.`:** `time` *(disparo temporal)* → `Fazer o Backup`
