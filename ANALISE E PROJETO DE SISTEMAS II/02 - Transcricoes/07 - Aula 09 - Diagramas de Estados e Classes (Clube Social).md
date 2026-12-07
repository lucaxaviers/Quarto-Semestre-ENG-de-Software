# Aula 09 — Descobrir Diagrama de Estados a Partir do Diagrama de Classes (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula09-Descobrir Diagrama de Estados diagrama de Classes Clube Social.asta` (9 diagramas)

---

## 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[Sequence Diagram]** `Gerar e Quitar Mensalidade`
4. **[Sequence Diagram]** `Apresentar Pedido de Aceitação`
5. **[StateChart Diagram]** `Analisando o Candidato`
6. **[StateChart Diagram]** `Cadastrando Candidato`
7. **[StateChart Diagram]** `Quitar Mensalidade - Máquina de Estado`
8. **[StateChart Diagram]** `Maquina de Estado para a classe  Sócio`
9. **[Activity Diagram]** `Diagrama de Atividade para pagamento de Mensalidade` *(diagrama iniciado em branco no arquivo)*

---

## 2. Diagrama de Casos de Uso e Diagrama de Classes (`UseCase Diagram0` e `Class Diagram0`)
- **Casos de Uso:** `Sócio` ↔ `Pagar Mensallidade` | `Candidado.` ↔ `Apresentar Pedido de Aceitação`.
- **Evolução nas Classes em relação à Aula 08:**
  - **`Socio`** ganha o atributo `-SituaçãoSócio: int` e os métodos de ciclo de vida `+BloquearSócio(): void`, `+LiberarSocio(): void`, `+CancelarSocio(): void` *(além de `+ConsultarSocio()`, `+Associar()`, `+AssociarDependentes()`)* para sustentar sua Máquina de Estados.
  - **`Mensalidade`** passa a contar com `+ConsultarMensalidadeemAberto(): void` e `+ConsultarBoleto(): void` *(além de `+QuitarMensalidade()`, `+CalcularJuros()`, `+GerarMensalidade()`)*.
  - **`Candidado`**: `-Nome`, `-Rg`, `-CPF`, `-Endereço`, `-Fone`, `-FoneComercial` | `+ConsultarCandidato()`, `+RealizarInscricao()`, `+ValidarCPF()`, `+ValidarCampos Obrigatorios()`.
  - **`Comissao`**, **`Categoria`**, **`Dependentes`**, **`Mensagem`**.
  - **Relacionamentos:** `Socio` ──▷ `Candidado` | `Candidado` ── `Comissao` | `Categoria` ── `Socio` | `Socio` ◆── `Mensalidade` | `Socio` ◆── `Dependentes`.

---

## 3. Diagramas de Sequência

### 3.1 `Gerar e Quitar Mensalidade`
1. `:Sócio` → `Protótipo XY-22` : `Digitar Matricula` → `Botão Gerar Mensalidade`
2. `Protótipo XY-22` → `Controle` : `Cria Boleto` → `:Socio: ConsultarSocio` → `:Mensalidade: GerarMensalidade` → `:Mensagem: ObterMSG` *(e retornos até `Protótipo XY-22`)*
3. `:Sócio` → `Protótipo XY-22` : `Botão Pagar Mensalidade`
4. `Protótipo XY-22` → `Controle` : `Se vira e paga Mensalidade` → `:Mensalidade: QuitarMensalidade` → `:Mensalidade: CalcularJuros` → `:Mensagem: ObterMSG` *(e retornos até `Protótipo XY-22`)*

### 3.2 `Apresentar Pedido de Aceitação` *(Texto no diagrama: `Voc^é a pessoa mais feliz do mundo`)*
1. `:Candidado.` → `:Prototipo XYZ-44` : `Digitar Seus dados` → `Solicitação`
2. `:Prototipo XYZ-44` → `:Control2` : `Se vira e ve se ele vira socio` → `:Comissao: ConsultarResultado` → `:Socio: Associar` → `:Socio: AssociarDependentes` → `:Mensagem: ObterMSG` *(e retornos até `:Prototipo XYZ-44`)*

---

## 4. Diagramas de Máquina de Estados

### 4.1 `Analisando o Candidato`
- `Initial` → `Consultando Candidato` `[do / ConsultarCandidato]` → `Analisando o Candidato` `[do / DefinirResultado]` → `Choice0`
  - [`Não Foi aceito`] → `FinalState0`
  - [`Aceito`] → `Associando o Candidato` `[do / Associar ]` → `Choice1`
    - [`Não Tem dependentes`] → `FinalState0`
    - *(senão)* → `Associando Dependentes` `[do / AssociarDependentes]` → `FinalState0`

### 4.2 `Cadastrando Candidato`
- `Initial` → `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios]` → `Registrando Candidato` `[do / RealizarInscrição]` → `FinalState1`

### 4.3 `Quitar Mensalidade - Máquina de Estado` *(Texto no diagrama: `Número do Cartão de Sócio`)*
1. `Initial` ──→ `Consultando Sócio` `[do / ConsultarSocio]`
2. `Consultando Sócio` ──[`Consultar Mensalidade`]──→ `Consultando Mensalidades` `[do / ConsultarMensalidadeemAberto]`
3. `Consultando Mensalidades` ──→ `Choice0`
4. `Choice0` ──[`[Se estiver em atraso]`]──→ `Calculando Juros` `[do / CalcularJuros]` ──[`Mensalidade a ser paga`]──→ `Mostrando a Mensalidade` `[do / ConsultarBoleto]`
5. `Choice0` ──[`[Se não estiver em atraso]`]──→ `Mostrando a Mensalidade` `[do / ConsultarBoleto]`
6. `Mostrando a Mensalidade` ──[`Mensalidade a pagar`]──→ `QuitandoMensalidade` `[do / QuitarMensalidade]`
7. `QuitandoMensalidade` ──[`Mensalidade quitada`]──→ `Emitindo Recibo`
8. `Emitindo Recibo` ──→ `FinalState0`

### 4.4 `Maquina de Estado para a classe  Sócio` *(Ciclo de Vida da Classe `Socio`)*
1. `Initial` ──→ `Associando o sócio` `[do / Associar]`
2. `Associando o sócio` ──[`Não Pagou mensalidade`]──→ `Bloqueando Socio` `[do / BloquearSocio]`
3. `Associando o sócio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
4. `Bloqueando Socio` ──[`Pagou mensalidades atrasadas`]──→ `Liberando Sócio` `[do / LiberarSocio]`
5. `Bloqueando Socio` ──[`Negociação`]──→ `Tornando Pendente o Sócio`
6. `Bloqueando Socio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
7. `Tornando Pendente o Sócio` ──[`Pagou o negociado`]──→ `Liberando Sócio` `[do / LiberarSocio]`
8. `Liberando Sócio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
9. `Cancelando o Socio` ──[`Trigger`]──→ `FinalState1`
