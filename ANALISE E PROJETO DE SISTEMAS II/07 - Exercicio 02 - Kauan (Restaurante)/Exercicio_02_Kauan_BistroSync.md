# Exercício 2 — Sistema de Gestão de Restaurante (`BistroSync`)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`) — PUC-Campinas  
**Padrão adotado:** Metodologia do Prof. Fernando Ernesto (Aulas 01, 05/06, 07B, 07BB, 07BBB, 08, 09, 09B e 10)  

**Integrante:**
- Kauan Aurélio Lasmar Dias — RA: `25001590`

---

## 0. Problema Inédito & 3 Pilares de Inovação (`BistroSync`)

Em horários de pico (como almoço executivo e finais de semana), restaurantes enfrentam três gargalos operacionais distintos:
1. **Agonia da Fila Presencial e No-Show em Reservas:** Clientes desistem ao ver filas sem previsão confiável, enquanto mesas reservadas ficam vazias por atraso sem aviso.
2. **Espera Longa no Almoço Executivo:** Trabalhadores com apenas 45 minutos de intervalo perdem 25 minutos esperando o prato ficar pronto após sentar.
3. **Desperdício de Alimentos no Fim do Turno:** Pratos preparados para o turno que não foram vendidos acabam descartados no fechamento.

O **BistroSync** resolve esses três problemas de forma integrada:
1. **Fila Virtual Preditiva & Check-in Automático (`FilaVirtual` / `Reserva`):** O cliente entra na fila remotamente, acompanha a previsão dinâmica baseada no giro das mesas e confirma presença por código/QR Code em até 10 minutos após a chamada (caso contrário, o sistema avança a fila automaticamente).
2. **Pré-Pedido Expresso (`PrePedido`):** Clientes com reserva ou na fila podem escolher os pratos antecipadamente. Ao fazer o check-in na recepção, o pedido é liberado automaticamente para a cozinha.
3. **Módulo Desperdício Zero (`LoteExcedente` / `OfertaRelampago`):** Ao final do expediente de almoço ou jantar, o gerente converte excedentes próprios para consumo em pacotes promocionais de retirada rápida no balcão.

---

## 1. Diagrama de Casos de Uso (`Use Case Diagram`)

### Atores
- **`Cliente`**: Entra na fila virtual, faz reserva com ou sem pré-pedido, realiza check-in na mesa e resgata ofertas relâmpago de fim de turno.
- **`Recepcionista`**: Gerencia a fila presencial/virtual, valida check-in de reservas e aloca mesas disponíveis.
- **`Cozinha`**: Recebe os pré-pedidos liberados no check-in e atualiza o status de preparo dos pratos.
- **`Gerente`**: Cadastra cardápio/mesas e publica lotes excedentes como ofertas relâmpago no fim do turno.

### Casos de Uso Principais
1. **`Entrar na Fila Virtual`** *(Cliente)* — `<<include>>` **`Calcular Previsão de Espera`**
2. **`Reservar Mesa`** *(Cliente / Recepcionista)* — `<<extend>>` **`Registrar Pré-Pedido Expresso`**
3. **`Realizar Check-in na Recepção`** *(Cliente / Recepcionista)* — `<<include>>` **`Liberar Pré-Pedido para Cozinha`**
4. **`Preparar Pedido na Cozinha`** *(Cozinha)*
5. **`Publicar Oferta Relâmpago (Desperdício Zero)`** *(Gerente)*
6. **`Resgatar Oferta de Fim de Turno`** *(Cliente)*

---

## 2. Diagrama de Classes (`Class Diagram`)

Seguindo o padrão da disciplina (atributos privados `-`, métodos públicos `+`, associações com multiplicidade, herança/especialização, composição e classe `Mensagem` para retorno das operações):

### Classes Modeladas
1. **`Cliente`**
   - `-idCliente: int`, `-nome: String`, `-telefone: String`, `-pontuacaoFidelidade: int`
   - `+consultarCliente(): void`, `+atualizarPontuacao(): void`
2. **`Reserva`** *(Superclasse de atendimento agendado)*
   - `-idReserva: int`, `-dataHoraAgendada: Date`, `-qtdPessoas: int`, `-codigoCheckin: String`, `-statusReserva: String`
   - `+confirmarReserva(): void`, `+realizarCheckin(): boolean`, `+cancelarPorAtraso(): void`
3. **`FilaVirtual`**
   - `-idFila: int`, `-posicaoAtual: int`, `-tempoEstimadoMin: int`, `-statusFila: String`
   - `+entrarNaFila(): void`, `+recalcularPrevisao(): int`, `+chamarProximo(): void`
4. **`Mesa`**
   - `-numeroMesa: int`, `-setor: String`, `-capacidade: int`, `-ocupada: boolean`
   - `+alocarMesa(): void`, `+liberarMesa(): void`
5. **`PrePedido`** *(Composição com `ItemPrePedido`)*
   - `-idPrePedido: int`, `-valorTotal: double`, `-liberadoParaCozinha: boolean`, `-statusPreparo: String`
   - `+calcularTotal(): double`, `+liberarParaCozinha(): void`, `+marcarPronto(): void`
6. **`ItemPrePedido`**
   - `-quantidade: int`, `-observacao: String`, `-subtotal: double`
   - `+calcularSubtotal(): double`
7. **`PratoCardapio`**
   - `-idPrato: int`, `-nomePrato: String`, `-preco: double`, `-tempoPreparoMin: int`, `-disponivel: boolean`
   - `+consultarPrato(): void`, `+alterarDisponibilidade(): void`
8. **`LoteExcedente`** *(Módulo Desperdício Zero)*
   - `-idLote: int`, `-descricaoPacote: String`, `-quantidadeDisponivel: int`, `-precoOriginal: double`, `-precoOferta: double`, `-horarioLimiteRetirada: Date`
   - `+publicarOferta(): void`, `+reservarUnidade(): boolean`, `+encerrarLote(): void`
9. **`RetiradaOferta`**
   - `-idRetirada: int`, `-codigoRetirada: String`, `-valorPago: double`, `-retirado: boolean`
   - `+confirmarPagamento(): boolean`, `+validarRetiradaBalcao(): void`
10. **`Mensagem`** *(padrão da disciplina)*
    - `-idMSG: int`, `-descricaoMSG: String`
    - `+obterMSG(): String`

---

## 3. Diagrama de Atividades (`Activity Diagram`)

Fluxo completo do **Atendimento com Reserva/Fila Virtual e Pré-Pedido Expresso**, usando `Initial Node`, `Decision/Merge`, `Fork/Join` (ações paralelas: alocar mesa na recepção + disparar pré-pedido na cozinha), `Swimlanes` (Cliente, Sistema BistroSync, Recepção/Cozinha) e `Activity Final`.

---

## 4. Diagrama de Máquina de Estados (`State Machine Diagram`)

Ciclo de vida da classe **`Reserva`**:
- `Solicitada` → `Confirmada` → *(Check-in no prazo)* → `EmAtendimento` → `Finalizada`
- De `Confirmada` → *(Timeout de 10 min sem check-in)* → `Expirada` → Estado Final
- De `Solicitada` ou `Confirmada` → *(Cancelamento pelo cliente)* → `Cancelada` → Estado Final

---

## 5. Diagramas de Componentes (`Component Diagrams`)

### 5.1) Diagrama de Componentes — Criação (Visão de Organização/Pacotes)
Agrupamento lógico em pacotes/componentes do sistema `BistroSync`:
- `UI_ClienteApp` (App Web/Mobile de Fila, Pré-Pedido e Ofertas)
- `UI_PainelRecepcaoCozinha` (Painel de Recepção e Tela da Cozinha)
- `CMP_GestaoFilaReserva` (Motor de Fila Preditiva, Check-in e Alocação de Mesas)
- `CMP_PrePedidoCozinha` (Orquestrador de Pré-Pedidos e Status de Preparo)
- `CMP_DesperdicioZero` (Gestão de Lotes Excedentes e Ofertas Relâmpago)
- `CMP_RepositorioDados` (Persistência SQL / Cache de Fila)

### 5.2) Diagrama de Componentes — Conexão (Interfaces Fornecidas e Requeridas)
Conexões explícitas com notação **Lollipop (interface fornecida)** e **Socket (interface requerida)** entre os componentes (`IReservaService`, `IFilaPreditiva`, `IPrePedidoService`, `IOfertaExcedente`, `INotificacaoGateway`, `IRepositorioBistro`).

---

## 6. Diagrama de Implantação / Deploy (`Deployment Diagram`)

Topologia física e nós de execução (`<<device>>`, `<<executionEnvironment>>`, `<<artifact>>`):
- **Dispositivo do Cliente** (`Smartphone / Browser`) rodando `BistroSync_WebApp.js`
- **Estação da Recepção e Cozinha** (`Totem / Tablet`) rodando `PainelOperacional.apk`
- **Servidor de Aplicação Cloud** (`Docker / Node.js API`) hospedando `BistroSync_API.jar` e os serviços de Fila, Pré-Pedido e Desperdício Zero
- **Servidor de Banco de Dados** (`PostgreSQL + Redis`) hospedando `bistrosync_db.sql` e cache de fila em tempo real
- **Gateway Externo** (`API Pagamento & Push`) conectado via HTTPS/REST
