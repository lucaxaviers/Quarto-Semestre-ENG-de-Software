# Aula 08 — Diagrama de Máquina de Estado: Quitar Mensalidade (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula08-Diagrama de Maquina de Estado - Quitar Mensalidade.asta` (5 diagramas)

---

## 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[StateChart Diagram]** `Analisando o Candidato`
4. **[StateChart Diagram]** `Cadastrando Candidato`
5. **[StateChart Diagram]** `Quitando Mensalidade`

---

## 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`

---

## 3. Diagrama de Classes (`Class Diagram0`)
- **`Candidado`** *(superclasse de `Socio`)*:
  - Atributos: `-Nome: int`, `-Rg: int`, `-CPF: int`, `-Endereço: int`, `-Fone: int`, `-FoneComercial: int`
  - Métodos: `+ConsultarCandidato(): void`, `+RealizarInscricao(): void`, `+ValidarCPF(): void`, `+ValidarCampos Obrigatorios(): void`, `+Verificarsituacao(): void`
- **`Socio`** *(herda de `Candidado`)*:
  - Atributos: `-Matricula: int`, `-NomeSocio: int`
  - Métodos: `+ConsultarSocio(): void`, `+Associar(): void`, `+AssociarDependentes(): void`
- **`Comissao`**: `-Data: int`, `-Resultado: int` | `+ConsultarResultado(): void`, `+DefinirResultado(): void`
- **`Categoria`**: `-Descrição: int`
- **`Dependentes`**
- **`Mensalidade`**:
  - Atributos: `-DataMensalidade: int`, `-ValorMensalidade: int`, `-DataPagamento: int`, `-Juros: int`, `-ValorPago: int`, `-Quitado: int`
  - Métodos: `+QuitarMensalidade(): void`, `+CalcularJuros(): void`, `+GerarMensalidade(): void`, `+ConsultarMensalidade(): void`, `+EmitirRecibo(): void`
- **`Mensagem`**: `-IdMSG: int`, `-DescricaoMSG: int` | `+ObterMSG(): void`

**Relacionamentos:** `Socio` ──▷ `Candidado` | `Candidado` ── `Comissao` | `Categoria` ── `Socio` | `Socio` ◆── `Mensalidade` | `Socio` ◆── `Dependentes`.

---

## 4. Diagramas de Máquina de Estados

### 4.1 `Analisando o Candidato`
1. `Initial` ──→ `Consultando Candidato` `[do / ConsultarCandidato]`
2. `Consultando Candidato` ──→ `Analisando o Candidato` `[do / DefinirResultado]`
3. `Analisando o Candidato` ──→ `Choice0`
4. `Choice0` ──[`Não Foi aceito`]──→ `FinalState0`
5. `Choice0` ──[`Aceito`]──→ `Associando o Candidato` `[do / Associar ]`
6. `Associando o Candidato` ──→ `Choice1`
7. `Choice1` ──[`Não Tem dependentes`]──→ `FinalState0`
8. `Choice1` ──→ `Associando Dependentes` `[do / AssociarDependentes]` ──→ `FinalState0`

### 4.2 `Cadastrando Candidato`
1. `Initial` ──→ `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios ; exit / verificarsituacao]`
2. `Validando dados do Candidato` ──→ `Registrando Candidato` `[do / RealizarInscrição]`
3. `Registrando Candidato` ──→ `FinalState1`

### 4.3 `Quitando Mensalidade` *(foco da Aula 08)*
1. `Initial` ──→ `Gerando Mensalidade` `[do / GerarMensalidade]`
2. `Gerando Mensalidade` ──[`Trigger`]──→ `Consultado MensalidadeAbertas` `[do / Consultarmensalidade]`
3. `Consultado MensalidadeAbertas` ──[`Trigger`]──→ `Pagando Mensalidade` `[do / Quitarmensalidade]`
4. `Pagando Mensalidade` ──[`Trigger`]──→ `Emitindo Recibo de Mensalidades Pagas` `[do / EmitirRecibo]`
5. `Emitindo Recibo de Mensalidades Pagas` ──→ `FinalState0`
