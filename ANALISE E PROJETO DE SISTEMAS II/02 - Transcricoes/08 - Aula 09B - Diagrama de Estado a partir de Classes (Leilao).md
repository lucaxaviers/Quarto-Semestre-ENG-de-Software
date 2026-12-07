# Aula 09B — Descobrir Diagrama de Estado a Partir do Diagrama de Classes (Leilão v2)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula09B-Descobrir Diagrama de Estado a partir do  Leilao Diagrama de Classes v2.asta` (4 diagramas)

---

## 1. Diagramas Presentes no Arquivo
1. **[Class Diagram]** `Class Diagram0`
2. **[Sequence Diagram]** `Realizar um Leilão`
3. **[StateChart Diagram]** `Diagrama de Máquina de Estados para classe Leilão`
4. **[StateChart Diagram]** `Diagrama Máquina de Estados para processo Realizar Leilão`

---

## 2. Diagrama de Classes (`Class Diagram0`)

### Classes
- **`Leilao`**
  - Atributos: `-dt_Inicio: int`, `-hr_inicio: int`, `-dt_Enc: int`, `-hr_Enc: int`, `-SituaçãoLeilão: int`
  - Métodos: `+ConLeilao(): void`, `+IniciarLeilao(): void`, `+FinalizarLeilao(): void`, `+PausarLeilão(): void`
- **`ItensLeilao`**
  - Atributos: `-DescriçãoItem: int`, `-LanceMinimo: int`
  - Métodos: `+conItem(): void`, `+arrematarItem(): void`
- **`Lance`**
  - Atributos: `-valorLance: int`
  - Métodos: `+registrarLance(): void`
- **`Participantes`**
  - Métodos: `+RealizarLogin(): void`, `+RegistrarAcesso(): void`
- *(Classes auxiliares no modelo: `Nota Fiscal`, `ItensNotaFiscal`)*

### Relacionamentos e Notas no Diagrama
- `Participantes` ── `Lance`
- `Lance` ── `ItensLeilao`
- `Leilao` ◇── `ItensLeilao` *(Nota: `Agregação` / `Fazem Parte`)*
- `Leilao` ── `ItensLeilao` *(Nota: `Associação`)*

---

## 3. Diagrama de Sequência (`Realizar um Leilão`)

### Notas Didáticas no Diagrama
- **`FrontEnd`**
- **`BackEnd - Os métodos e Classes Obrigatóriamente do Diagrama de Classes`**
- **`Não digitar, você vai escolher as classes e Métodos`**

### Fluxo de Mensagens (1 a 14)
1. `:Leiloeiro` → `:Tela do Leilão` : `Iniciar o Leilão`
2. `:Tela do Leilão` → `:Controle do Leilão` : `se vira inicia um leilão`
3. `:Controle do Leilão` → `:Leilao` : `IniciarLeilao`
4. `:Leilao` → `:ItensLeilao` : `conItem`
5. `:ItensLeilao` → `:Leilao` : *(retorno)*
6. `:Leilao` → `:Controle do Leilão` : *(retorno)*
7. `:Controle do Leilão` → `:Tela do Leilão` : `Exibe na tela Item do leilão`

*(Bloco `Loop` no diagrama para recebimento de lances):*
8. `Participante:Actor2` → `:Tela do Leilão` : `Dá lance`
9. `:Tela do Leilão` → `:Controle do Leilão` : `Se vira e avisa o Lance`
10. `:Controle do Leilão` → `:Lance` : `registrarLance`

*(Encerramento):*
11. `:Leiloeiro` → `:Tela do Leilão` : `Finaliza Leilão e Informa o Ganhador`
12. `:Tela do Leilão` → `:Controle do Leilão` : `Se virafinaliza o Leilão`
13. `:Controle do Leilão` → `:ItensLeilao` : `arrematarItem`
14. `:Controle do Leilão` → `:Leilao` : `FinalizarLeilao`

---

## 4. Diagramas de Máquina de Estados

### 4.1 `Diagrama de Máquina de Estados para classe Leilão`
1. `Initial` ──→ `Iniciando Leilão` `[do / IniciarLeilão]`
2. `Iniciando Leilão` ──[`Trar Dúvida` *(sic: Tirar Dúvida)*]──→ `Pausando o Leilão` `[do / PausarLeilão]`
3. `Pausando o Leilão` ──[`Resolvida a questão`]──→ `Iniciando Leilão` `[do / IniciarLeilão]`
4. `Iniciando Leilão` ──[`Temo finalizado` *(sic: Tempo finalizado)*]──→ `Encerrando Leílao` `[do / FinalizarLeilão]`
5. `Encerrando Leílao` ──→ `FinalState0`

### 4.2 `Diagrama Máquina de Estados para processo Realizar Leilão`
1. `Initial` ──→ `Consultando Leilões` `[do / ConLeilão]`
2. `Consultando Leilões` ──→ `Consultar Itens do leilão` `[do / ConItem]`
3. `Consultar Itens do leilão` ──→ `Dando um Lance` `[do / RegistrarLance]`
4. `Dando um Lance` ──→ `Choice0`
5. `Choice0` ──[`[se Tem Tempo]`]──→ `Dando um Lance` *(laço para novos lances)*
6. `Choice0` ──→ `Anunciando o Vencedor` `[do / ArrematarItem]`
7. `Anunciando o Vencedor` ──→ `Finalizando o Leilão` `[do / FinalizarLeilão]`
8. `Finalizando o Leilão` ──→ `FinalState1`
