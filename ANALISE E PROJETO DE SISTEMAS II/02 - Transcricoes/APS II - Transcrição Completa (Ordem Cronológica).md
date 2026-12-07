# Análise e Projeto de Sistemas II — Transcrição Completa (Ordem Cronológica)

**Instituição:** PUC-Campinas — Engenharia de Software (`2s/2026`)  
**Disciplina:** ANÁLISE E PROJETO DE SISTEMAS II (MAT) `0101-04-26-2s`  
**Observação:** Este documento reúne em ordem cronológica os exercícios iniciais (`Aula00`), os slides em PDF (`Aula01` e `Aula05_06`) e todos os diagramas extraídos dos projetos Astah (`.asta` das aulas `07B` a `10`).

## Índice Cronológico

- [0. Aula 00 — Exercícios de Modelagem de Sistemas (1 a 12)](#0-aula-00-exercícios-de-modelagem-de-sistemas-1-a-12)
- [1. Aula 01 — Modelagem de Sistemas Orientada a Objetos (Visão Geral)](#1-aula-01-modelagem-de-sistemas-orientada-a-objetos-visão-geral)
- [2. Aula 05 e 06 — Diagrama de Classes e Sequência](#2-aula-05-e-06-diagrama-de-classes-e-sequência)
- [3. Aula 07B — Máquina de Estado, Componentes e Implantação (Clube Social)](#3-aula-07b-máquina-de-estado-componentes-e-implantação-clube-social)
- [4. Aula 07BB — Diagrama de Componentes e Implantação (Vendas e Banco)](#4-aula-07bb-diagrama-de-componentes-e-implantação-vendas-e-banco)
- [5. Aula 07BBB — Descobrir Diagrama de Componentes e Deploy (Clube Social)](#5-aula-07bbb-descobrir-diagrama-de-componentes-e-deploy-clube-social)
- [6. Aula 08 — Diagrama de Máquina de Estado: Quitar Mensalidade](#6-aula-08-diagrama-de-máquina-de-estado-quitar-mensalidade)
- [7. Aula 09 — Descobrir Diagrama de Estados a Partir de Classes (Clube Social)](#7-aula-09-descobrir-diagrama-de-estados-a-partir-de-classes-clube-social)
- [8. Aula 09B — Descobrir Diagrama de Estado a Partir de Classes (Leilão)](#8-aula-09b-descobrir-diagrama-de-estado-a-partir-de-classes-leilão)
- [9. Aula 10 — Diagrama de Atividades](#9-aula-10-diagrama-de-atividades)

---
# 0. Aula 00 — Exercícios de Modelagem de Sistemas (1 a 12)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula00_Exercicios_1_12.doc`

---

### Exercício 1 — Locação de Fitas

Desenvolva um diagrama de Casos de Uso para um sistema de vídeo locadora equivalente ao módulo de locação de fitas de filmes de acordo com as seguintes afirmações:

- Ao realizar uma locação, o sócio deve primeiro informar seu código para que o atendente possa verificar se este se encontra cadastrado. Se o sócio não estiver cadastrado, então a locação deverá ser recusada e o sócio será informado de como proceder para se cadastrar. Caso esteja cadastrado, o atendente deve verificar se o sócio em questão já devolveu todas as locações feitas anteriormente; se não tiver feito, a locação deverá ser recusada.
- Caso o sócio tenha quitado todas as locações anteriores, então este deverá informar os números das cópias dos filmes que deseja locar. Em seguida o atendente registrará a locação e fornecerá as cópias em questão para o sócio.
- É responsabilidade do atendente realizar a manutenção dos filmes e de suas respectivas cópias, registrando os novos filmes adquiridos pela locadora, por exemplo.

---

### Exercício 2 — Controle de Cursos

Desenvolva o diagrama de casos de uso para um sistema de cursos de informática equivalente ao módulo de matrícula de acordo com os seguintes fatos:

- O aluno primeiramente solicita informações ao atendente sobre quais cursos a empresa oferece. Se o aluno se interessar por algum curso, pedirá informações a respeito de quais turmas do curso em questão se encontram em aberto, qual o horário em que as aulas serão ministradas, qual a data prevista para início das aulas e qual o mínimo de alunos necessários para que uma turma inicie o curso.
- Caso o horário de alguma turma seja compatível com os horários do aluno, este realizará a matrícula em uma turma relativa ao curso em que se interessou. Caso o aluno nunca tenha feito curso na empresa e portanto não seja cadastrado, o aluno deverá ser registrado antes de realizar a matrícula.

---

### Exercício 3 — Controle de Vôo

Desenvolva um diagrama de casos de uso para um sistema de venda de passagens aéreas pela internet, equivalente ao módulo de compra de passagens por um cliente, levando em consideração os seguintes fatos:

- O cliente deve selecionar o local de origem (cidade e aeroporto de onde partirá) do vôo e o local de destino, informando ainda se deseja uma passagem somente de ida ou passagens de ida e volta. Em seguida o cliente deve selecionar a data de partida, e, se tiver optado por ida e volta, a data de retorno.
- Após isso, o cliente deve pressionar o botão consultar para visualizar os horários e classes (econômica, executiva, etc) disponíveis do vôo desejado.
- Caso o cliente esteja de acordo com o horário e preço do vôo desejado, então ele deve pressionar o botão comprar passagens, onde selecionará as poltronas disponíveis, bem como o número de parcelas com que deseja pagar a passagem.

---

### Exercício 4 — Clínica Veterinária

Crie um diagrama e descrições de Casos de Uso para um sistema de veterinária, levando em consideração as seguintes características:

- Um cliente primeiramente se dirige à Clínica onde marca uma consulta com a secretária, fornecendo informações pessoais e do animal que deseja tratar. Se o cliente ou o animal ainda não estiverem cadastrados no sistema ou possuam algum dado que precise ser atualizado, a secretária deverá atualizar seus cadastros.
- Em cada sessão de tratamento (uma sessão equivale a uma consulta), o cliente deve informar os sintomas aparentes do animal e estes devem ser registrados. Um tratamento pode ser encerrado em apenas uma consulta, quando se tratar de algo simples, ou pode se arrastar por muitas sessões dependendo do diagnóstico do médico-veterinário.
- Durante uma sessão o veterinário pode marcar exames, a serem trazidos na sessão seguinte. O pedido de exames, bem como seus resultados, devem ser registrados no histórico de tratamento do animal.
- Após cada sessão, o histórico da consulta deve ser atualizado e gera-se uma conta a receber a ser paga pelo cliente. A manutenção das consultas é responsabilidade exclusiva do médico-veterinário que a realizou.
- É responsabilidade da secretária manter atualizados os cadastros de clientes, animais, médicos e espécies.

---

### Exercício 5 — Escritório de Advocacia

Desenvolva a modelagem de um sistema para controle de processos jurídicos, através do diagrama e descrições de casos de uso, de acordo com as seguintes afirmações:

- Um cliente (pessoa física ou jurídica que paga o advogado para defendê-la ou processar outra pessoa) procura o advogado. Se o cliente ainda não estiver cadastrado, o advogado deverá registrar seus dados pessoais.
- Em seguida, o cliente deve fornecer informações a respeito do processo que deseja que o advogado mova contra alguém ou que defenda de outra pessoa. Obviamente o processo precisa ser registrado e receberá diversas adições enquanto estiver em andamento. O cliente deve fornecer também informações sobre a parte contrária (pessoa física ou jurídica que está processando ou sendo processada pelo cliente), que deverá também ser registrada, caso ainda não esteja. Observe que uma mesma pessoa física ou jurídica pode ser tanto um cliente como uma parte contrária em períodos diferentes.
- Um processo deve tramitar em um determinado tribunal e em uma determinada vara; no entanto, um tribunal pode julgar muitos processos e uma vara pode possuir diversos processos tramitando nela. Um tribunal pode possuir diversas varas, porém um processo julgado por um determinado tribunal só pode tramitar em uma das varas pertencentes ao mesmo. O advogado pode achar necessário emitir relatórios de todos os processos em andamento em um determinado tribunal e tramitando em uma determinada vara.
- Cada processo possui no mínimo uma audiência; cada audiência relativa a um determinado processo deve conter sua data e a recomendação do tribunal. Para fins de histórico de processo, cada audiência deve ser registrada.
- Um processo pode gerar custas (despesas com xerox, viagens, etc.). Cada custa deve ser armazenada de forma a ser cobrada da parte contrária caso o processo seja ganho.
- Este sistema deve ser integrado a um sistema de contas a pagar e receber: cada custa gera uma conta a pagar. Caso o processo seja ganho, ele gerará uma ou mais contas a receber, dependendo da negociação com a parte contrária.

---

### Exercício 6 — Sistema de Vídeo Locadora

Faça o diagrama e descrições dos casos de uso e o diagrama de classes de um **Sistema de Vídeo Locadora**:

- O Atendente e o Gerente irão acessar o sistema informando o código de acesso, juntamente com sua respectiva senha.
- O Atendente e o Gerente poderão cadastrar novos sócios, além de realizar eventuais atualizações no cadastro de sócios, tais como alterar e consultar informações cadastrais dos sócios, bem como excluir um sócio do cadastro.
- Na tela de cadastro que será apresentada, as seguintes informações estarão disponíveis: **Nº Ficha do Sócio, Nome, Endereço, CEP, Bairro, Cidade, Estado, Telefone, nº RG, nº CPF e Observações**.
- O Atendente poderá controlar todas as locações que se encontram pendentes, através de uma tela que disponibilizará uma relação de todas as locações pendentes, sendo estas classificadas por ordem de Data de Saída do Filme.
- Após esta relação ser exibida na tela, o Atendente poderá visualizar as informações detalhadas referentes às locações, isto é, visualizar o histórico do filme, a data e o horário da locação, a data prevista para entrega, o valor da locação diária, os dias de atraso (caso o filme não tenha sido devolvido na data determinada) e o valor da locação acumulada (caso a data de entrega esteja excedida).
- O Atendente também poderá reservar filmes, caso o filme solicitado pelo sócio esteja alugado para outro sócio. Desta forma, no ato da entrega do filme, o sistema informará ao atendente que o filme está reservado, cabendo ao atendente solicitar o comparecimento do sócio especificado na transação de reserva, para retirada do filme.
- Haverá a possibilidade de o Atendente efetuar a reserva de um filme, mesmo se o filme não estiver alugado. Esta opção visa atender transações realizadas pelo telefone, ou seja, através de um telefonema o Sócio poderá solicitar ao Atendente a reserva de um determinado filme.
- O Atendente poderá consultar a disponibilidade para locação de um determinado filme.
- Informações detalhadas, tais como categoria, resumo do filme, autor, participantes, produtora, ano de criação, duração aproximada e últimas locações, também poderão ser visualizadas pelo Atendente.
- O Atendente terá a possibilidade de consultar a situação de um determinado sócio perante a locadora. As informações exibidas contemplarão a pontualidade do sócio no tocante à entrega de filmes, eventuais dívidas e promoções que o sócio poderá gozar.
- Por intermédio de um micro-computador disponibilizado nas dependências da locadora, destinado exclusivamente para eventuais consultas, o Sócio também poderá consultar sua situação perante a locadora, conforme descrito no item anterior.
- O Sócio deverá informar o nº de sua ficha (impressa na carteirinha de sócio), juntamente com sua respectiva senha de acesso para que possa acessar a consulta de informações de sócio.
- O Gerente será o responsável pelo cadastramento de todos os filmes adquiridos pela locadora.
- O Gerente também realizará a manutenção no cadastro de filmes, isto é, poderá incluir, excluir, alterar e consultar filmes.
- A tela de cadastro de filmes contemplará os seguintes campos: **Código do Filme, Categoria, Nome do Filme, Participantes (atores principais), Produtor do Filme, Ano de Criação, Resumo do Filme e Duração aproximada em minutos**.
- O Gerente acompanhará todas as locações realizadas na locadora. Desta forma, poderá consultar todas as locações realizadas no dia, além de acompanhar as locações pendentes realizadas em outro período.
- O Gerente poderá bloquear todas as contas de sócios que se apresentarem inadimplentes perante a locadora. Uma vez o sócio estando com sua conta bloqueada, este não poderá alugar filmes enquanto não regularizar sua situação.
- O Gerente encerrará o período após todas as transações do dia terem sido realizadas.
- O sistema emitirá um relatório com todas as locações realizadas no dia, além das devoluções de filmes. Os valores destas transações serão totalizados e será apresentado no final do relatório o Faturamento do dia.
- O Gerente poderá consultar, nas modalidades diário, semanal, mensal e anual, o faturamento da locadora. Esta consulta será disponibilizada na tela ou na impressora, contendo todas as locações e suas respectivas baixas (devoluções) do período especificado.

---

### Exercício 7 — Sistema de Automatização de HelpDesk

Faça o diagrama e descrições dos casos de uso e o diagrama de classes de um **Sistema de Automatização de HelpDesk**:

- O sistema automatiza a solicitação de serviços e o acompanhamento de tais serviços pelo pessoal de suporte técnico em uma empresa.
- O sistema é usado por solicitantes e técnicos. O sistema possibilita que solicitantes abram e monitorem chamados e que técnicos assumam a responsabilidade pelos chamados e informem o estado em que se encontram.
- O solicitante acessa a aplicação através de uma tela de identificação. Através desta tela o solicitante se identifica apresentando a sua matrícula e a sua senha.
- Após a tela de identificação, é apresentada a tela de acompanhamento. Através desta tela o solicitante pode abrir um chamado ou acompanhar chamados abertos no passado.
- Selecionada a abertura de chamado, é apresentada a tela de abertura de chamado. Através desta tela o solicitante descreve o problema. Informações sobre o chamado são armazenadas em uma lista de chamados.
- O solicitante pode saber se um chamado foi concluído ou se está pendente. As informações sobre os chamados são apresentadas em uma lista na tela de acompanhamento. Na lista estão chamados pendentes e concluídos.
- Para cada chamado são apresentadas as informações: matrícula do solicitante, matrícula do técnico responsável, estado do chamado (concluído ou pendente), data em que o chamado foi aberto e data em que o chamado foi concluído.
- A partir da tela de acompanhamento o solicitante pode selecionar um chamado. Uma vez selecionado um chamado, são apresentadas na tela de detalhe: descrição do problema e descrição das providências sendo tomadas.
- O técnico acessa a aplicação através de uma tela de acompanhamento. Nesta tela se encontra uma lista com chamados pendentes e concluídos.
- Para cada chamado são apresentadas as informações: matrícula do solicitante, matrícula do técnico responsável e estado do chamado (concluído ou pendente), data em que o chamado foi aberto e data em que o chamado foi concluído.
- A partir da tela de acompanhamento o técnico pode selecionar um chamado. Uma vez selecionado um chamado, a tela de detalhe é apresentada. A partir da tela de acompanhamento o técnico pode também remover todos os chamados concluídos da lista de chamados.
- Na janela de detalhe se encontram: descrição do problema e descrição das providências sendo tomadas. Caso o chamado não tenha sido assumido, o campo de providências é apresentado vazio. Caso o chamado tenha sido concluído, os campos não podem ser editados. Caso o chamado esteja pendente, o campo de providências pode ser editado.
- A partir da tela de detalhe, o técnico pode assumir um chamado, atualizar informações sobre um chamado já assumido ou concluir um chamado. No momento em que um chamado é assumido, a matrícula do técnico é associada ao chamado. Na tela de detalhe, o técnico pode preencher uma descrição das providências sendo tomadas. Quando um chamado é concluído, é associada a data de conclusão.

---

### Exercício 8 — Sistema de Suporte a Vendas

Faça o diagrama e descrições dos casos de uso e o diagrama de classes e dois diagramas de sequência de um **SISTEMA DE SUPORTE A VENDAS**:

O sistema de suporte a vendas tem o objetivo de fornecer informações unificadas, abrangentes e atualizadas aos vendedores, incluindo situação dos pedidos tirados, posição de crédito dos clientes, programação de apresentação produtos, eficiência de vendas, entre outras. Estará disponível em subnotebooks sendo atualizado diariamente através de conexão com o computador central da companhia.

A força de vendas está estruturada em filiais, zonas e setores. Uma filial é responsável pela cobertura de uma área geográfica, estando subdividida em zonas de venda. Cada zona de vendas é de responsabilidade de um vendedor titular e a estrutura de visitas foi estabelecida de modo que uma zona possua vários setores de vendas e cada setor possua determinado número de clientes a serem visitados em um dia. Tais setores apresentam períodos de visita múltiplos de sete dias, representando períodos semanais, quinzenais, mensais. A composição do roteiro de visitas ocorre através da combinação desses setores de forma a preencher todos os dias do mês para uma área de vendas. Por exemplo: se os setores 1 e 2 são semanais, os setores 3, 4, 5 e 6 são quinzenais e os setores 7, 8, 9 e *(no doc: "1")* 10 são mensais, o esquema de visitas seria:

| 1ª Semana ||||| 2ª Semana ||||| 3ª Semana ||||| 4ª Semana |||||
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S** | **T** | **Q** | **Q** | **S** | **S** | **T** | **Q** | **Q** | **S** | **S** | **T** | **Q** | **Q** | **S** | **S** | **T** | **Q** | **Q** | **S** |
| 1 | 2 | 3 | 4 | 7 | 1 | 2 | 5 | 6 | 8 | 1 | 2 | 3 | 4 | 9 | 1 | 2 | 5 | 6 | 10 |

*(← SETORES →)*

A partir da data e do período de visita, o sistema encarrega-se de gerar automaticamente o roteiro diário que deve ser seguido pelo vendedor para cumprir sua programação de vendas. A informação de suporte a vendas está subdividida nos seguintes blocos de informação:

#### a) Dados gerais sobre o cliente
- Nome do cliente
- Endereço do cliente
- CNPJ
- Tipo de cobrança (carteira, banco)
- Nome do banco para cobrança (se a cobrança for bancária)
- Horário de visita
- Condição de entrega (CIF, FOB, posto)
- Dia da semana para entrega
- Período da visita
- Situação do cliente (ativo, cancelado, bloqueado)
- Ramo de atividade
- Condição de pagamento (à vista, a prazo, etc.)
- Contato no cliente
- Fone do cliente

#### b) Histórico de vendas
O histórico de vendas com informações sobre as últimas vendas efetuadas:
- Código do produto
- Descrição do produto
- Preço médio praticado
- Média de vendas por produto nos últimos 6 meses
- Quatro últimos períodos de venda, exibindo estoque do cliente, venda realizada e histórico de atendimento de pedido (pedido atendido, pedido pendente, pedido cancelado, entrega parcial)

#### c) Posição financeira consolidada
Retrata a situação financeira do cliente perante a companhia, fornecendo subsídios para a tomada de decisão com relação a futuras vendas:
- Limite de crédito do cliente
- Total vencido
- Total a vencer
- Disponibilidade de crédito

#### d) Posição financeira detalhada
Informações que permitam ao vendedor discutir a posição financeira do cliente junto à empresa, esclarecendo eventuais dúvidas sobre a cobrança:
- Faturas vencidas
- Faturas a vencer
- *Obs.:* para cada fatura será detalhado: número, data de emissão, data de vencimento, valor da fatura e dias de atraso (para as faturas vencidas).

#### e) Estoque no cliente
O vendedor irá registrar o estoque atual dos produtos no cliente para que o sistema efetue cálculo de reposição ideal. O objetivo é evitar sobre/subestoques que possam trazer perdas decorrentes de não venda por falta de produto nas prateleiras ou pelo vencimento de prazos de validade:
- Produto
- Quantidade em estoque

#### f) Tomada de pedido
O vendedor irá registrar os produtos que serão pedidos com base no estudo das informações acima e nas sugestões fornecidas pelo sistema:
- Produto
- Preço unitário negociado
- Desconto negociado

---

### Exercício 9 — Sistema de Segurança Residencial

Faça o diagrama e descrições dos casos de uso e o diagrama de classes e dois diagramas de sequência de um **Sistema de Segurança Residencial**:

- O proprietário da residência ativará o sistema de alarme de segurança através de uma senha personalizada, visando impedir que outras pessoas não autorizadas ativem o sistema.
- Em alguns pontos estratégicos estará instalado um pequeno terminal eletrônico, fixado na parede da casa, a fim de que o usuário possa realizar as operações do sistema, tais como a mencionada acima.
- Na eventualidade de o proprietário perceber quaisquer ruídos suspeitos que lhe permita deduzir que existe alguém no interior da casa, este poderá ativar o Interruptor de Emergência, que depois de acionado emitirá o som de uma sirene, a fim de afugentar quaisquer pessoas estranhas que estiverem dentro da residência. Vale lembrar que esta opção visa atender o momento em que o proprietário da residência esteja nas dependências da casa, pois o interruptor de emergência estará localizado no interior da residência.
- O proprietário poderá habilitar ou desabilitar o sistema. Sendo assim, depois de habilitado, o sistema será iniciado de acordo com as configurações estabelecidas pelo proprietário.
- Se o sistema for desabilitado, todas as estratégias de segurança controladas pelo sistema dentro da residência serão desativadas.
- O proprietário poderá ativar o sistema de segurança de um modo parcial, isto é, somente em alguns pontos da residência, bem como ativar o sistema em toda a área que delimita a residência.
- Esta opção permite que o proprietário acione o recurso de acendimento de todas as luzes no interior da residência.
- O proprietário poderá configurar esta opção de forma que, mesmo estando fora da casa, possa através de um telefonema para a central ou por intermédio de um controle remoto acender as luzes.
- O proprietário poderá pressionar o interruptor de pânico para acionamento de discagem telefônica silenciosa, quando este estiver em situações de emergência, tais como assalto, tentativa de sequestro, emergência médica, etc.
- O proprietário poderá ativar o controle por câmeras, ou seja, permitir que a central tenha acesso às câmeras instaladas dentro da casa.
- A central interna ativará o sensor de movimento na residência. Desta forma, qualquer evento fora do comum dentro do imóvel, automaticamente será disparado o alarme de segurança, além de a central interna se comunicar com a central externa informando através de uma mensagem que alguma coisa estranha está acontecendo na residência.
- A central externa, responsável pelo gerenciamento do sistema, na eventualidade de se apurar alguma anormalidade na residência, acionará a opção de discagem automática, que permite discar para 4 números de telefones diferentes, a fim de se localizar o proprietário.
- A central externa poderá bloquear as linhas telefônicas que estiverem instaladas na residência, a fim de impedir que o indivíduo suspeito que estiver dentro da casa se comunique com qualquer pessoa. Vale lembrar que, uma vez acionado o bloqueio das linhas telefônicas, nem mesmo celulares que estiverem no interior da casa poderão ser usados.
- A central externa poderá, na ausência do proprietário, visualizar todo o interior e a área exterior da residência, por intermédio de câmeras localizadas em pontos estratégicos da casa. Esta operação só poderá ser realizada pela central, uma vez o proprietário, antes de sair do imóvel, ativar a opção de "Ativar controle por câmeras".
- Durante as 24 horas do dia, a central externa estará monitorando as áreas críticas da residência, isto é, locais de risco definidos pelo proprietário, mesmo quando o sistema de segurança estiver desabilitado.

---

### Exercício 10 — Controle de Clube Social

Desenvolva um diagrama de casos de uso para um sistema de controle de clube social de acordo com os seguintes requisitos:
- **a)** Para ingressar em um clube, o candidato deve *(fazer)* uma solicitação, a ser avaliada por uma comissão nomeada pelo clube.
- **b)** Em caso de aprovação, o candidato pode associar-se no clube. Opcionalmente, caso possua dependentes, poderá associá-los também, o que aumentará o valor da mensalidade paga.
- **c)** Uma vez sendo sócio do clube, deverá pagar uma mensalidade para poder frequentá-lo.
- **d)** As mensalidades são geradas pelo clube levando em consideração a categoria do sócio e o número de seus dependentes.

---

### Exercício 11 — Sistema de Leilão via Internet

Desenvolva o diagrama de casos de uso para um sistema de leilão via internet, de acordo com os seguintes requisitos:
- **a)** Existem diversos participantes em cada leilão, interessados em adquirir os itens ofertados. Os participantes devem se registrar via internet, antes do leilão iniciar.
- **b)** Durante o leilão, o leiloeiro oferta cada um dos itens que estão arrolados.
- **c)** Um participante pode realizar quantos lances quiser durante a realização do leilão, mas não é obrigado a realizar algum lance. Antes de poder fazer quaisquer ofertas, ele precisa se logar no sistema.
- **d)** Sempre que um lance suplantar o lance anterior, o leiloeiro deve anunciá-lo, declarando qual o vencedor quando os lances encerrarem.

---

### Exercício 12 — Controle de Hotelaria

Desenvolva o diagrama de casos de uso para um sistema de controle de hotelaria, sabendo que:
- **a)** Os quartos podem ser alugados no momento em que o hóspede chega ao hotel (desde que existam vagas) ou serem reservados via internet.
- **b)** Caso seja a primeira vez que aluga quartos, ou seus dados tenham mudado, o hóspede deve ser cadastrado antes de finalizar o aluguel do quarto.
- **c)** Além do aluguel do quarto, o hotel oferece diversos serviços, como restaurante, lavar e/ou passar roupas. Obviamente, qualquer serviço, se solicitado, será cobrado na fatura final.
- **d)** O hóspede pode também consumir produtos contidos no frigobar, que também são cobrados pelo hotel.
- **e)** Quando o cliente for encerrar sua estadia deve quitar a fatura; quitará não somente as diárias do quarto que alugou, mas também qualquer serviço que tenha solicitado e os itens consumidos no frigobar.

---

### Extra (Enunciado Incompleto no Arquivo Original) — Sistema PizzaNET

> *Observação: no arquivo original `Aula00_Exercicios_1_12.doc`, o enunciado abaixo termina abruptamente após "apresentados pela empresa:".*

Faça o diagrama de casos de uso e o diagrama de classe a partir da descrição abaixo do sistema **PizzaNET**.

Uma empresa necessita de um sistema de pizzaria on-line, por meio do qual seus clientes possam solicitar pizzas pela internet. Para modelar este sistema devemos levar em consideração os seguintes requisitos apresentados pela empresa:

---

# 1. Aula 01 — Modelagem de Sistemas Orientada a Objetos (Visão Geral)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula01_AOO.pdf` (34 slides)

---

### Slide 1 — Capa
- **Título:** Modelagem de Sistemas Orientada a Objetos
- **Subtítulo:** Aula 01 - Visão Geral

---

### Slide 2 — Análise de Requisitos
- A **análise de requisitos** é a extração, definição e validação das necessidades do cliente que devem ser supridas pelo sistema de informação.
- É baseada na comunicação entre analistas de sistemas e usuários. Essa comunicação normalmente é **problemática** *(destacado em vermelho)* devido às limitações cognitivas e diferenças de vocabulário.

---

### Slide 3 — Tarefas da Análise de Requisitos
1. Reconhecimento do problema
2. Avaliação e síntese
3. Modelagem
4. Especificação
5. Revisão

---

### Slide 4 — O Analista deve ter capacidade de:
1. Compreender conceitos abstratos, reorganizá-los em divisões lógicas e sintetizar soluções baseadas em cada divisão.
2. Absorver fatos pertinentes de fontes conflitantes ou confusas.
3. Comunicar-se bem nas formas escrita e verbal.

---

### Slide 5 — Análise de Requisitos: Levantamento de Requisitos
- Estudo do Sistema existente (software ou não)
- Entrevistas
- Questionários
- Estudo de Normas, Regulamentos e Legislação
- Construção de Protótipos

---

### Slide 6 — Princípios de uma boa especificação
- Precisa, sem ambiguidade *(no slide: "ambigüidade")*;
- Completa;
- Verificável;
- Consistente;
- Rastreável;
- Útil também para as fases de Operação e Manutenção.

---

### Slide 7 — Métodos para Análise de Requisitos
A engenharia de software define dois métodos para a análise de requisitos:
- **Análise estruturada** *(em vermelho)*
- **Análise Orientada a Objetos** *(em vermelho)*

---

### Slide 8 — Análise Orientada a Objetos
- Enquanto a análise estruturada tem como objetivo levantar as funcionalidades do sistema, a **análise orientada a objetos** tem como enfoque a **descoberta de objetos** nas necessidades levantadas junto aos processos de negócios.

---

### Slide 9 — Conceitos Básicos: Objeto e Classe
- **Objeto:** Representam "coisas" do mundo real. É uma ocorrência específica (instância) de uma classe.
- **Classe:** é uma descrição de um conjunto de objetos que compartilham os mesmo *(sic)* atributos, operações e relacionamentos.

---

### Slide 10 — Conceitos Básicos: Mensagem e Polimorfismo
- **Mensagem:** É um sinal enviado de um objeto a outro requisitando um serviço através da execução de uma operação.
- **Polimorfismo:** palavra originária do grego "muitas formas". Tais formas se referem aos vários comportamentos que uma mesma operação pode assumir.

---

### Slide 11 — Conceitos Básicos: Herança
- **Herança:** é a capacidade de um novo objeto tomar atributos e operações de um objeto existente.

---

### Slide 12 — Níveis de Detalhamento de Classes (Exemplo `Tarefa`)
Ilustração comparando os três níveis de modelagem:

1. **Especificação:** Caixa simples com o nome da classe (`Tarefa`).
2. **Análise:** Caixa com 3 compartimentos:
   - **Nome:** `Tarefa`
   - **Atributos:** `t_id`, `t_name`, `cond_inicio`, `tempo_duração`
   - **Métodos:** `iniciar`, `finalizar`, `suspender`, `verif_andamen`
3. **Projeto/Implementação:** Aponta para o detalhamento técnico *(observações exibidas no slide correspondente na Aula 05/06: detalhar natureza, tamanho de campo, valores válidos nos atributos; detalhar cada operação, condição, etc. nos métodos)*.

---

### Slide 13 — Análise Orientada a Objetos e UML
- Para se descobrir os objetos a partir da análise de requisitos é utilizada a **UML (Unified Modeling Language)**, que é uma linguagem que se utiliza **intensamente** de técnicas gráficas para se verificar as visões dos objetos encontrados.
- Os diagramas são desenhados para permitir a visualização de um sistema sob diferentes perspectivas.

---

### Slide 14 — Diagramas UML
Lista apresentada no slide:
- Caso de Uso;
- Classes;
- Objetos;
- Estrutura composta;
- Sequência *(no slide: "Seqüência")*;
- Colaboração;
- Estado;
- Atividades;
- Componentes;
- Implantação;
- Pacotes;
- Interação Geral;
- Tempo.

---

### Slide 15 — Definição e Autores da UML
- **Autores / Origem:**
  - Grady Booch (Método Booch)
  - James Rumbaugh *(no slide: "Rumbaugt")* (OMT)
  - Ivar Jacobson (OOSE)
  - Rational Software Corporation - USA IBM (2004)
- **Definição:** É uma linguagem **GRÁFICA** destinada a **VISUALIZAR, ESPECIFICAR, CONSTRUIR e DOCUMENTAR** os **ARTEFATOS** de um sistema **COMPLEXO** de software.
- **Artefato:** qualquer resultado (produto) de uma atividade.
- **Ilustração:** Representação gráfica de **NOTAS** (retângulo com canto superior direito dobrado).

---

### Slide 16 — Classificação dos Diagramas UML (Estruturais vs. Comportamentais)
Diagramas marcados com estrela vermelha de destaque no slide:

| Categoria | Diagramas |
| :--- | :--- |
| **Diagramas Estruturais** | • Diagrama de **Pacotes** ★<br>• Diagrama de **Classes** ★<br>• Diagrama de Objetos<br>• Diagrama de Componentes<br>• Diagrama de Estrutura<br>• Diagrama de Instalação |
| **Diagramas Comportamentais** | • Diagrama de Casos de Uso<br>• Diagrama de Atividades<br>• Diagrama de Transição de Estados |
| **Diagramas de Interação** *(subconjunto de Comportamentais)* | • Diagrama de **Sequência** ★<br>• Diagrama de Colaboração ou Comunicação<br>• Diagrama Interatividade<br>• Diagrama de Tempo |

---

### Slide 17 — Diagrama de Casos de Uso
- Os requisitos funcionais do sistema são definidos em termos de casos de usos.
- Um caso de uso descreve a interação entre o ator (que pode ser um usuário, um dispositivo ou outro sistema) e o sistema.
- Na fase de análise de requisitos, o caso de uso considera o sistema uma caixa preta e descreve as interações entre o ator e o sistema em forma de uma narrativa composta de entradas do ator e as respostas do sistema.

---

### Slide 18 — Exemplo: Diagrama de Casos de Uso (Indústria Têxtil / Tecelagem)
Diagrama ilustrado com atores, casos de uso e extensões (`<<extend>>`), com destaque por seta vermelha no caso de uso **`Programar Tear`**:

- **Almoxarife:**
  - `Estocar Fios`
  - `Enviar Fios para Tingimento`
  - `Receber Fios Tingidos` *(estendido via `<<extend>>` por `Verificar Quebra` e `Estocar Fio Tingido`)*
  - `Estocar Tecido Acabado`
- **Controlador de Produção:**
  - `Verificar Necessidade de Tingimento de Fio`
  - `Planejar Produção`
- **Operador:**
  - `Montar Urdume`
  - `Manter FAPT`
- **Vendedor:**
  - `Receber Pedido de Venda`
- **Chefe de Produção:**
  - `Programar Tear` *(em destaque)*
- **Tecelão:**
  - `Fabricar Tecido`
  - `Revisar Tecido`
- **Programador de Máquina de Tingimento:**
  - `Programar Máquina de Tingimento`

---

### Slide 19 — Descrição de Casos de Uso
- **Programar tear:** A partir do planejamento da produção é definido o que deverá ser produzido em cada tear. Isto é feito agrupando-se pela cor do urdume, pois esse é o item com maior dificuldade de ser alterado em um tear. A ficha de programação do tear gerada tem as seguintes informações: **número do tear, nome do artigo, data, cor, quantidade (peças) e observação**.

---

### Slide 20 — Classes Identificadas a Partir da Descrição dos Casos de Uso
Diagrama com duas classes associadas (`ProgramaçãoTear` → `Tear`):

- **`ProgramaçãoTear`**
  - Atributos: `número do tear`, `Artigo`, `data programação`, `cor`, `quantidade de peças`, `observação`
  - Métodos: `programarTear()`
- **`Tear`**
  - Atributos: `numero do tear`, `descricao`, `local`
  - Métodos: `incluirTear()`, `alterarTear()`, `excluirTear()`, `pesquisarTear()`

---

### Slide 21 — Protótipo de Tela
Captura de tela de formulário em Microsoft Access (`Microsoft Access - [programacaoTear1]`) com os campos:
- `numeroTear` *(caixa de seleção/combo)*
- `dataProgramacao` *(caixa de texto)*
- `codigoArtigo` *(caixa de seleção/combo)*
- `codigoCor` *(caixa de seleção/combo)*
- `quantidadePecas` *(caixa de texto)*
- `observacao` *(caixa de texto)*

---

### Slide 22 — Diagrama de Sequência
- O diagrama de sequência mostra um fluxo de controle temporal que representa a ordem com que os métodos de cada classe são invocados.
- Em outras palavras, ele apresenta a sequência lógica com que cada método do SI é invocado.
- O diagrama de sequência contém as classes do modelo de objetos representadas horizontalmente, uma linha vertical para cada classe representando sua fronteira e setas que indicam a invocação de cada método.

---

### Slide 23 — Exemplo: Diagrama de Sequência (`Programar Tear`)
A partir do caso de uso **"Programar Tear"** são gerados o diagrama de sequência e o protótipo de tela.

**Participantes (linhas de vida da esquerda para a direita):**
`: Chefe de Produção` | `janela` | `: PlanejamentoProdução` | `: Tear` | `: ProgramaçãoTear`

**Sequência de mensagens:**
1. `: Chefe de Produção` → `janela` : `data da produção`
2. `janela` → `: PlanejamentoProdução` : `agruparCorUrdume`
3. `: PlanejamentoProdução` → `: Tear` : `pesquisarTear( )`
4. `: PlanejamentoProdução` → `: ProgramaçãoTear` : `programarTear( )`

---

### Slide 24 — Diagrama de Colaboração
- Este diagrama tem a finalidade de confirmar os resultados apresentados pelo diagrama de sequência.

---

### Slide 25 — Exemplo: Diagrama de Colaboração (`Programar Tear`)
Mesma interação do Slide 23 representada em visão estrutural numerada:
- `: Chefe de Produção` — `1: data da produção` → `janela`
- `janela` — `2: agruparCorUrdume` → `: PlanejamentoProdução`
- `: PlanejamentoProdução` — `3: pesquisarTear( )` → `: Tear`
- `: PlanejamentoProdução` — `4: programarTear( )` → `: ProgramaçãoTear`

---

### Slide 26 — Diagrama de Componentes
- Componentes representam o empacotamento físico das classes.
- O diagrama de componentes define como será o empacotamento, definindo onde as classes serão armazenadas e exibe os relacionamentos entre os componentes de *software*.

---

### Slide 27 — Exemplo: Diagrama de Componentes
Diagrama com o componente central **`Sistema`** possuindo setas de dependência para os componentes:
- `Fio`
- `Planejamento`
- `Produção`
- `Tingimento`

---

### Slide 28 — Divisor
- **Outros Diagramas**

---

### Slide 29 — Diagrama de Estado
- Diagrama de Estado é utilizado para mostrar em classes complexas os comportamentos *(no slide: "comportamento possíveis")* possíveis de seus objetos.

---

### Slide 30 — Exemplo: Diagrama de Estado (Pedido)
Estados e transições do objeto **Pedido**:
- `(Início 1)` --[`Pedido Enviado`]--> `Registrando pedido` --[`Requisitado análise do pedido`]--> `Analisando o pedido`
- `(Início 2)` --[`Solicitada alteração do pedido`]--> `Alterando o pedido` --[`Requisitado análise do pedido`]--> `Analisando o pedido`
- `(Início 3)` --[`Solicitado cancelamento de pedido`]--> `Cancelando o Pedido` --[`Pedido é cancelado`]--> `(Estado Final 1)`
- `Analisando o pedido` --[`O pedido não pode ser atendido completamente`]--> `colocando pedido em pendência`
- `Analisando o pedido` --[`Solicitada a aprovação`]--> `Aprovando o pedido` --[`Pedido será atendido`]--> `atendendo o pedido` --[`Pedido é atendido`]--> `(Estado Final 2)`

---

### Slide 31 — Diagrama de Atividade
- É um diagrama de Estado especial e ao mesmo tempo uma variação dos fluxogramas.
- É usado para descrever processos de negócios ou outros fluxos em que o paralelismo de atividades seja importante.

---

### Slide 32 — Exemplo: Diagrama de Atividade (Processamento de Pedido)
Dividido em 3 raias (*swimlanes*): **`Cliente`**, **`Vendas`** e **`Estoque`**:
1. Em **`Cliente`**: `Solicitar Pedido` → `Fork` (barra paralela)
2. Ramo paralelo A:
   - Em **`Vendas`**: `Processar pedido`
   - Em **`Estoque`**: `Separar Materiais` → `Enviar Pedido` → `Join` (barra de sincronização)
3. Ramo paralelo B (em paralelo após `Fork` / `Join`):
   - Em **`Vendas`**: `Cobrar Pedido`
   - Em **`Cliente`**: `Receber Pedido` → `Pagar Pedido`
4. Em **`Vendas`**: `Fechar pedido` → `(Estado Final)`

---

### Slide 33 — Diagrama de Implantação
- Mostra elementos de configuração de processamento, incluindo o uso físico do sistema considerando computadores, dispositivos e suas interconexões.

---

### Slide 34 — Exemplo: Diagrama de Implantação
Topologia física com nós 3D conectados ao nó central **`Servidor`**:
- `PC` ↔ `Servidor` *(rótulo: `Entrada do pedido`)*
- `PC` ↔ `Servidor` *(rótulo: `recebimento`)*
- `Servidor` ↔ `Fax`
- `Servidor` ↔ `Impressora`

---

# 2. Aula 05 e 06 — Diagrama de Classes e Sequência

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula05_06_Classes_Sequencia.pdf` (43 slides)

---

### Slide 1 — Capa
- **Título:** Modelagem de Sistemas
- **Subtítulo:** Diagrama de Classes e Sequência

---

### Slide 2 — Mapa dos Diagramas UML (Revisão)
Destaques marcados com estrela vermelha: **Diagrama de Pacotes**, **Diagrama de Classes** e **Diagrama de Sequência**.

| Categoria | Diagramas |
| :--- | :--- |
| **Diagramas Estruturais** | • Diagrama de **Pacotes** ★<br>• Diagrama de **Classes** ★<br>• Diagrama de Objetos<br>• Diagrama de Componentes<br>• Diagrama de Estrutura<br>• Diagrama de Instalação |
| **Diagramas Comportamentais** | • Diagrama de Casos de Uso<br>• Diagrama de Atividades<br>• Diagrama de Transição de Estados |
| **Diagramas de Interação** | • Diagrama de **Sequência** ★<br>• Diagrama de Colaboração ou Comunicação<br>• Diagrama Interatividade<br>• Diagrama de Tempo |

---

### Slide 3 — Diagrama de Classes: Definições
- **Classe:** É formada por objetos com a mesma estrutura de dados e mesmo comportamento.
- **Instância:** Cada objeto é uma instância de sua classe. Cada instância tem seus próprios valores de atributos, compartilha os nomes dos atributos (metadados) e os métodos (operações) com os outros objetos (instâncias) da mesma classe.

---

### Slide 4 — Diagrama de Classes - cont. (Nível de Especificação)
- Caixa simples exibindo apenas o nome da classe: **`Tarefa`**.

---

### Slide 5 — Diagrama de Classes - cont. (Nível de Análise)
Evolução da classe **`Tarefa`** com seus compartimentos de **Atributos** e **Métodos**:
- **Atributos:** `t_id`, `t_name`, `cond_inicio`, `tempo_duração`
- **Métodos:** `iniciar`, `finalizar`, `suspender`, `verif_andamen`

---

### Slide 6 — Diagrama de Classes - cont. (Nível de Projeto/Implementação)
- **Atributos:** Detalhar natureza, tamanho de campo, valores válidos.
- **Métodos:** Detalhar cada operação, condição, etc.

---

### Slide 7 — Diagrama de Classes - cont. (Comparação dos 3 Níveis)
Mapeamento visual dos três níveis mostrados nos slides 4–6:
- **Especificação** → somente nome (`Tarefa`)
- **Análise** → nome + atributos + métodos
- **Projeto/Implementação** → detalhamento completo de tipos, tamanhos, restrições e lógica das operações.

---

### Slide 8 — Diagrama de Classes - cont. (Regra Prática)
- **Importante:** O detalhamento em nível de projeto/implementação só deve ser feito quando o modelo estiver consolidado.

---

### Slide 9 — Descobrindo Classes a partir dos Use Cases (`Startar Processo`)
Diagrama de Casos de Uso de contexto (Workflow):
- Atores: **`Gerente`**, **`Ator`**, **`Sist. Oper.`**
- Casos de Uso:
  - `Startar Processo` *(em destaque azul; ligado a `Gerente` e `Sist. Oper.`)*
  - `Identificar próxima tarefa` *(ligado a `Gerente`)*
  - `Habilitar ator` *(ligado a `Gerente` e `Ator`)*

**Narrativa do Caso de Uso `Startar Processo`:**
1. O **gerente** deve **iniciar o workflow** informando seu **nome** e **password**.
2. Para cada **processo** **verificar** se a **data de início** do **processo** é igual à **data** do **sistema operacional** ou se o **processo** já foi inicializado **verificando** seu **status**.
3. Para **processos** que atendem à condição acima e que ainda não foram inicializados, **inicializá-los**.
4. **Processos** que não atendem às condições acima não devem ter tratamento algum.

---

### Slide 10 — Descobrindo Classes: Passo 1 (`Startar Processo`)
A partir da sentença *"1. O gerente deve iniciar o workflow informando seu nome e password"*:
- **`Gerente`**
  - Atributos: `nome_gerente`, `password`
  - Métodos: `iniciar_workf.`

---

### Slide 11 — Descobrindo Classes: Passo 2 (`Startar Processo`)
A partir da sentença *"2. Para cada processo verificar se a data de início do processo é igual à data do sistema operacional ou se o processo já foi inicializado verificando seu status"*:
- **`Processo`**
  - Atributos: `data_início`, `status`
  - Métodos: `verificar_datas`, `verificar_status`
- **`Sistema_op`** *(classe de sistema/fronteira externa, destacada em vermelho)*
  - Atributos: `data_sistema`
- **`Gerente`** *(já descoberta)*

---

### Slide 12 — Descobrindo Classes: Passo 2' (Refinamento da Sentença)
Reescrita **2'** para explicitar a responsabilidade de `Sistema_op`:
- **2'.** Para cada **processo** obter a **data** do **sist. operacional** e verificar se a **data de início** do **processo** é igual à **data** do **sistema operacional** ou se o **processo** já foi inicializado verificando seu **status**.
- Adição em **`Sistema_op`**: método `obter_data_s`.

---

### Slide 13 — Descobrindo Classes: Passo 3 e 3' (`Startar Processo`)
- **3.** Para **processos** que atendem à condição acima e que ainda não foram inicializados, **inicializá-los**.
- **3'.** **Processos** com **data de início** igual à **data** do **sistema operacional** devem ser inicializados.
- Adição em **`Processo`**: método `iniciar_processo`.

---

### Slide 14 — Descobrindo Classes: Passo 4 e 4' (`Startar Processo`)
- **4.** **Processos** que não atendem às condições acima não devem ter tratamento algum.
- **4'.** **Processos** com **data de início** diferente da **data** do **sistema operacional** não devem ter qualquer tratamento.
*(Consolida as classes `Processo`, `Sistema_op` e `Gerente` sem necessidade de novas operações para o passo 4).*

---

### Slide 15 — Descobrindo Classes a partir dos Use Cases (`Identificar próxima tarefa`)
Caso de uso em destaque: **`Identificar próxima tarefa`** *(ligado ao ator `Gerente`)*.

**Narrativa:**
1. **Verificar** `status` de cada processo para saber as **tarefas** que podem ser iniciadas analisando as **condições de início** e descobrindo a **primeira tarefa** ou a **próxima** a ser executada.
2. Para cada **processo** verificar se existem **tarefas** em atraso analisando **condições de término**, **tempo médio de duração** e **tempo máximo de duração**.
3. **Informar** nominalmente ao **gerente** e ao **ator** responsável o **nome** das **tarefas** em atraso.
4. **Verificar** se alguma **tarefa** pode ser antecipada.

---

### Slide 16 — Classes — Exemplo (Após `Identificar próxima tarefa`)
Modelo acumulado de classes:
- **`Processo`**: atributos `data_início`, `status`; métodos `verificar_datas`, `verificar_status`, `iniciar_processo`
- **`Gerente`**: atributos `nome_gerente`, `password`; métodos `iniciar_workf.`
- **`Sistema_op`**: atributos `data_sistema`; métodos `obter_data_s`
- **`Tarefa`**:
  - Atributos: `condição_inicio`, `sequencia`, `condição_térm`, `tempo_médio`, `tempo_máx`, `tipo`, `nome`
  - Métodos: `iniciar_tarefa`, `descobrir_próx`, `verificar_atraso`, `informar_atraso`, `antecipar_tarefa`
- **`Ator`**:
  - Atributos: `nome_ator`, `habilidade`, `núm_obrig.`
  - Métodos: `analisar_hab`, `Analisar_obr.`, `escolher_ator`, `informar_ator`
- **`Grupo_atores`**:
  - Atributos: `característica`
  - Métodos: `verificar_respon`

---

### Slide 17 — Descobrindo Classes a partir dos Use Cases (`Habilitar ator`)
Caso de uso em destaque: **`Habilitar ator`** *(ligado a `Gerente` e `Ator`)*.

**Narrativa:**
1. Para **tarefas** que podem ser iniciadas, verificar qual **grupo de atores** é responsável pela **tarefa** comparando as **características** do **grupo de atores** com o **tipo** de **tarefa**.
2. Identificado o **grupo de atores**, analisar a **habilidade** que cada **ator** tem para executar a **tarefa** e as **obrigações** que cada um já possui.
3. **Escolher** o **ator** que possui a melhor **habilidade** e o menor **número de obrigações**.
4. **Informar** ao **ator** escolhido a **tarefa** que deve ser executada por ele.

---

### Slide 18 — Associação Extend — Descobrindo Classes (`Falta ator`)
Diagrama com extensões (`extends`) ligadas a **`Habilitar ator`**:
- `Falta ator` → `Habilitar ator`
- `Aguardar ator` → `Habilitar ator`
- `Remanejar tarefa` → `Habilitar ator`

**Narrativa (`Falta ator`, em destaque):**
1. Após identificar o **grupo de atores** responsável por uma **tarefa** e descobrir que não existem **atores habilitados** para sua execução, **verificar** se existe algum **ator** em outro **grupo** que possa executar a **tarefa**. Se não existir **ator** habilitado, **informar** ao **gerente** este fato.

---

### Slide 19 — Classes — Exemplo (Atualização com `Falta ator` / Extensões)
Novos atributos e métodos adicionados (destacados em azul nos slides 19, 21 e 23):
- Em **`Gerente`**: `+ verif_o_grup.`
- Em **`Tarefa`**: `+ atributo prioridade`; `+ métodos verif_prioridade, suspender_tarefa, alocar_nova_tar.`
- Em **`Ator`**: métodos consolidados `analisar_hab_obr.`, `escolher_ator`, `informar_ator`, `+ informar_gerente`, `+ aguardar_liber.`

---

### Slide 20 — Associação Extend — Descobrindo Classes (`Aguardar ator`)
**Narrativa (`Aguardar ator`, em destaque):**
1. Caso não se encontre **tarefas** com **prioridades** menor *(sic)*, **aguardar** a liberação de um **ator** para esta **tarefa**.

---

### Slide 21 — Classes — Exemplo (Consolidação após `Aguardar ator`)
Mesmo conjunto consolidado do Slide 19 (`Processo`, `Gerente`, `Tarefa`, `Ator`, `Grupo_atores`, `Sistema_op`).

---

### Slide 22 — Associação Extend — Descobrindo Classes (`Remanejar tarefa`)
**Narrativa (`Remanejar tarefa`, em destaque):**
1. Caso algum **ator** com **habilidades** para executar a **tarefa** seja encontrado, **verificar** se a **prioridade** de alguma **tarefa** que o **ator** está executando é menor que a da **tarefa** que se deseja iniciar. Se isto ocorrer, **suspender** a **tarefa** com menor **prioridade** e **alocar** a nova **tarefa**.

---

### Slide 23 — Classes — Exemplo (Consolidação após `Remanejar tarefa`)
Mesmo conjunto consolidado final das 6 classes do exemplo (`Processo`, `Gerente`, `Tarefa`, `Ator`, `Grupo_atores`, `Sistema_op`).

---

### Slide 24 — Diagrama de Classes - cont. (Visão Estrutural)
- O Diagrama de Classe dá muita ênfase para a estrutura de dados e pouca para a estrutura de procedimentos de um SI.
- Este diagrama é similar à modelagem de informação usada em projeto de banco de dados, acrescentando a esta o conceito de comportamento dependente da classe.
- Este modelo descreve os aspectos estáticos e estruturais de um SI representando a estrutura de objetos de um sistema (identidade, relacionamentos com outros objetos, atributos e métodos).

---

### Slide 25 — Relacionamentos entre Classes
Os relacionamentos entre as classes do Diagrama de Classes são representados por:
- **Associações**
- **Agregações**
- **Generalizações**

---

### Slide 26 — Diagrama de Classes — Associação e Multiplicidade
- **Associação:** Mostra o relacionamento existente entre as classes.
- A **multiplicidade** é idêntica *(no slide: "idêntico")* ao conceito de cardinalidade utilizado pela modelagem de dados e, portanto, representa o relacionamento de uma instância de uma classe com instâncias de outra classe.

**Representação:**
- `0..1` — zero ou um
- `0..x` — zero a x
- `1..x` — um a x
- `1` — um
- `*` — muitos

---

### Slide 27 — Diagrama de Classes — Associação (Regra Importante)
- **Importante:** Associações **não** representam a ordem com que os métodos são invocados.

---

### Slide 28 — Associação — Exemplo
Diagrama ligando 5 classes com multiplicidades:
- `Gerente` (`1`) —— (`0..27`) `Processo`
- `Processo` (`1`) —— (`0..1`) `Tarefa`
- `Tarefa` (`*`) —— (`1`) `Grupo Atores`
- `Grupo Atores` (`*`) —— (`*`) `Ator`

---

### Slide 29 — Agregação
- **Agregação** é uma forma de associação que mostra o relacionamento **parte-todo** ou **uma parte de**.
- Um objeto agregado (todo) é composto por componentes (partes).

---

### Slide 30 — Agregação — Exemplo
Diagrama com losango branco de agregação na classe todo **`Tarefa`**:
- `Tarefa` (`1`) ◇—— (`1`) `Preparação`
- `Tarefa` (`1`) ◇—— (`*`) `Repetitivas`
- `Tarefa` (`1`) ◇—— (`1`) `Finalização`

---

### Slide 31 — Generalização — Conceitos
- Uma classe pode ser definida de forma abrangente e depois refinada em sucessivas sub-classes mais especializadas.
- A classe que estiver sendo refinada é chamada de **super-classe** e a classe que surge após o refinamento é chamada de **sub-classe**.
- Cada sub-classe herda as propriedades de sua super-classe (atributos e métodos).
- A herança é uma das principais vantagens dos sistemas O.O., pois reduz repetições em projetos e programas.

---

### Slide 32 — Generalização - cont. (Herança e Árvore)
- O relacionamento existente entre super-classe e sub-classe é chamado de **generalização / especialização**.
- Cada instância de uma sub-classe é uma instância da super-classe.
- **Herança:** É o compartilhamento dos atributos e operações entre a super-classe e suas sub-classes.
- Uma árvore de herança é conseguida através de refinamentos sucessivos de uma *(no slide: "um")* classe.

---

### Slide 33 — Generalização — Exemplo (Estrutura)
- **Super-classe:** `Tarefa`
- **Sub-classes** (triângulo de herança apontando para `Tarefa`):
  - `Tarefas Administrativas`
  - `Tarefas Gerenciais`
  - `Tarefas Operacionais`

---

### Slide 34 — Generalização — Exemplo (Atributos e Métodos Herdados)
- **Super-classe `Tarefa`**:
  - Atributos: `nome_tar.`, `status`
  - Métodos: `iniciar_taref.`, `infor_atraso`
- **Sub-classe `Tarefas Administrativas`**:
  - Atributo próprio: `especificação`
- **Sub-classe `Tarefas Gerenciais`**:
  - Atributos próprios: `setor_resp.`, `ger_resp.`
  - Método próprio/sobrescrito: `infor_atraso`
- **Sub-classe `Tarefas Operacionais`**:
  - Atributo próprio: `grupo_resp`
  - Método próprio: `verif_prior.`

---

### Slide 35 — Agregação vs. Generalização — Exemplo (`Lâmpada`)
Comparação lado a lado:
- **Tipo de ("Ou") — Generalização:** `Lâmpada` ◁—— `Lâmpada Fluorescente` | `Lâmpada Incandescente`
- **Composto por ("E") — Agregação:** `Lâmpada` ◇—— `Base`, `Cobertura`, `Fiação`, `Interruptor`

---

### Slide 36 — Diagrama de Classes — Exemplo Completo (`Workflow`)
Modelo unificado juntando Associações, Generalização e Agregação:
- `Gerente` (`1`) —— (`*`) `Processo`
- `Processo` (`1`) —— (`*`) `Tarefa`
- `Tarefa` (`*`) —— (`1`) `Grupo_atores`
- `Grupo_atores` (`*`) —— (`*`) `Ator`
- **Generalização de `Tarefa`:** `Tarefas Administrativas`, `Tarefas Gerenciais`, `Tarefas Operacionais`
- **Agregação de `Tarefa` (`1`):** `Tarefa Inicial` (`1`), `Tarefa Repetitivas` (`*`), `Tarefa Final` (`1`)

---

### Slide 37 — Diagrama de Classes — Receita (7 Passos)
1. Identificar as classes a partir dos Use Cases
2. Verificar a possibilidade de decompor classes em sub-classes
3. Verificar se alguma classe pode ser subdividida em partes
4. Verificar as classes que são totalmente independentes
5. Representar primeiramente as associações
6. Representar as agregações
7. Incorporar as subclasses

---

### Slide 38 — Modelando com UML (Transição para Sequência)
- Diagrama Use Case
- Diagrama de Classes
- **Diagrama de Sequência** *(destacado em vermelho)*

---

### Slide 39 — Diagrama de Sequência: Definição
- O diagrama de sequência mostra um fluxo de controle temporal que representa a ordem com que os métodos de cada classe são invocados.
- Em outras palavras, ele apresenta a sequência lógica com que cada método do SI é invocado.
- O diagrama de sequência contém as classes do modelo de objetos representadas horizontalmente, uma linha vertical para cada classe representando sua fronteira e setas que indicam a invocação de cada método.

---

### Slide 40 — Diagrama de Sequência — Exemplo (Linhas de Vida)
Participantes dispostos horizontalmente:
`Gerente` | `Sist_op` | `Processo` | `Tarefa` | `Grupo Atores` | `Ator`

---

### Slide 41 — Diagrama de Sequência — Exemplo (Passo 1: `Startar Processo`)
Baseado no passo 1 (*"O gerente deve iniciar o workflow informando seu nome e password"*):
- `Gerente` → `Gerente` *(auto-chamada)*: `inic. work`

---

### Slide 42 — Diagrama de Sequência — Exemplo (Passo 2: `Startar Processo`)
Baseado no passo 2 (*"Para cada processo verificar se a data de início do processo é igual à data do sistema operacional ou se o processo já foi inicializado verificando seu status"*):
1. `Gerente` → `Gerente` : `inic. work`
2. `Gerente` → `Sist_op` : `obter_dat_s`
3. `Gerente` → `Processo` : `verif. datas`
4. `Processo` → `Processo` : `verif. status`

---

### Slide 43 — Diagrama de Sequência — Exemplo Completo
Sequência completa integrando os casos de uso `Startar Processo`, `Identificar próxima tarefa` e `Habilitar ator`:

1. `Gerente` → `Gerente` : `inic. work`
2. `Gerente` → `Sist_op` : `obter_dat_s`
3. `Gerente` → `Processo` : `verif. datas`
4. `Processo` → `Processo` : `verif. status`
5. `Processo` → `Processo` : `iniciar processo`
6. `Processo` → `Tarefa` : `iniciar tarefa`
7. `Processo` → `Tarefa` : `descobrir próxima`
8. `Processo` → `Tarefa` : `verificar atraso`
9. `Tarefa` → `Tarefa` : `informar atraso`
10. `Processo` → `Tarefa` : `antecipar tarefa`
11. `Tarefa` → `Grupo Atores` : `verif.responsab.`
12. `Grupo Atores` → `Ator` : `analis..hab. obrig`
13. `Grupo Atores` → `Ator` : `informar gerente`
14. `Grupo Atores` → `Ator` : `escolher ator`
15. `Grupo Atores` → `Ator` : `informar ator`

---

# 3. Aula 07B — Máquina de Estado, Componentes e Implantação (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07B-DiagramadeMaquinadeEstadoComponentesImplantação - Resposta.asta` (8 diagramas)

---

### 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[Sequence Diagram]** `Quitar MensalidadeVICTOR`
4. **[Sequence Diagram]** `Quitar MensalidadeNICOLE`
5. **[StateChart Diagram]** `Diagrama de Estado - Analisando Candidato`
6. **[Component Diagram]** `Diagrama de Componente - Geração`
7. **[Component Diagram]** `Diagrama de Componentes - Conexão`
8. **[Deployment Diagram]** `Deployment Diagram0`

---

### 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`
- `Funiconario` (actor) ↔ `Gerar Mensalidades`

---

### 3. Diagrama de Classes (`Class Diagram0`)

#### Classes de Negócio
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

#### Relacionamentos
- **Herança:** `Socio` ──▷ `Candidado`
- **Associações:**
  - `Candidado` ── `Comissao`
  - `Categoria` ── `Socio`
  - `Socio` ◆── `Mensalidade` *(composição)*
  - `Socio` ◆── `Dependentes` *(composição)*

---

### 4. Diagramas de Sequência

#### 4.1 `Quitar MensalidadeVICTOR` *(Nota no diagrama: `CLASSES DE NEGÓCIOS`)*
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

#### 4.2 `Quitar MensalidadeNICOLE` *(Nota no diagrama: `CLASSES DE NEGÓCIOS`)*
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

### 5. Diagrama de Máquina de Estados (`Diagrama de Estado - Analisando Candidato`)

#### Estados
- `Initial` *(estado inicial)*
- `Consultando Candidato` `[do / ConsultaSocio()]`
- `Analisando Candidato` `[do / DefinirResultado]`
- `Choice0` *(decisão)*
- `Associando Candidato` `[do / Associar ; AssociarDependente]`
- `FinalState0` *(estado final)*

#### Transições
1. `Initial` ──→ `Consultando Candidato`
2. `Consultando Candidato` ──→ `Analisando Candidato`
3. `Analisando Candidato` ──→ `Choice0`
4. `Choice0` ──[`Não aprovado`]──→ `FinalState0`
5. `Choice0` ──[`Aprovado`]──→ `Associando Candidato`
6. `Associando Candidato` ──→ `FinalState0`

---

### 6. Diagramas de Componentes (`Geração` e `Conexão`)

#### 6.1 `Diagrama de Componente - Geração` (Empacotamento das Classes)
- **`InicioNoClube`** ← classes residentes: `Candidado`, `Comissao` *(associação entre elas)*
- **`Módulo Casdastros Básicos`** *(sic)* ← classes residentes: `Categoria`, `Socio` *(associação entre elas)*
- **`Módulo Mensalidade`** ← classe residente: `Mensalidade` *(composição com `Socio`)*

#### 6.2 `Diagrama de Componentes - Conexão` (Interfaces `<<use>>` e `<<realize>>`)
- `Pagina Clube` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `Módulo Mensalidade`
- `Módulo Mensalidade` ──`<<use>>`──→ `Interface3` ←──`<<realize>>`── `BANCO de DADOS`
- `Módulo Cadastros Básicos` ──`<<use>>`──→ `Interface4` ←──`<<realize>>`── `BANCO de DADOS`
- *(Componente adicional no modelo: `Interface Caixa ELETRÔNICO`)*

---

### 7. Diagrama de Implantação (`Deployment Diagram0`)

#### Nós e Componentes Implantados
| Nó (`Node`) | Componentes Implantados |
| :--- | :--- |
| **`Hardware Cliente`** | `Pagina Clube` |
| **`Firewall`** | `Firewall` |
| **`Servidor Web`** | *(nenhum componente atribuído)* |
| **`Servidor de Aplicação`** | `Módulo Cadastros Básicos`, `Módulo Casdastros Básicos`, `Módulo Mensalidade` |
| **`Firewall 2`** | *(nenhum componente atribuído)* |
| **`Servidor Banco de Dados`** | `BANCO de DADOS` |
| **`Hardware do Cliente`** | *(nó extra no modelo)* |

#### Topologia de Comunicação (Conexões)
`Hardware Cliente` ↔ `Firewall` ↔ `Servidor Web` ↔ `Servidor de Aplicação` ↔ `Firewall 2` ↔ `Servidor Banco de Dados`

---

# 4. Aula 07BB — Diagrama de Componentes e Implantação (Vendas e Banco)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07BB-Diagrama de Componentes_resposta.asta` (7 diagramas)

---

### 1. Diagramas Presentes no Arquivo
O arquivo contém dois conjuntos de exercícios completos (Sistema de Vendas/NF e Sistema Bancário/Autoatendimento):
1. **[Class Diagram]** `Class Diagram0` *(Vendas)*
2. **[Component Diagram]** `Component Diagram0 - Criação` *(Vendas)*
3. **[Component Diagram]** `Component Diagram1 - Conexão` *(Vendas)*
4. **[Class Diagram]** `Class Diagrama de Classe Banco` *(Banco)*
5. **[Component Diagram]** `Component Diagram Banco - Criação` *(Banco)*
6. **[Component Diagram]** `Component Diagram Banco - Conexão` *(Banco)*
7. **[Deployment Diagram]** `Deployment Diagram0 Banco` *(Banco)*

---

### 2. Sistema 1 — Vendas e Nota Fiscal

#### 2.1 Diagrama de Classes (`Class Diagram0`)
Classes modeladas: `Cliente`, `CEP`, `Tipo Cliente`, `NF`, `CFO`, `Itens de Nf`, `Produto`.

**Relacionamentos:**
- `Cliente` ── `CEP`
- `Tipo Cliente` ── `Cliente`
- `Cliente` ── `NF`
- `NF` ── `CFO`
- `NF` ◆── `Itens de Nf` *(composição)*
- `Produto` ── `Itens de Nf`

#### 2.2 `Component Diagram0 - Criação` (Agrupamento de Classes em Componentes)
- **`Gerenciador de Clientes`** ← dependências das classes: `CEP`, `Tipo Cliente`, `Cliente`
- **`Gerenciador de Vendas`** ← dependências das classes: `CFO`, `NF`, `Itens de Nf`, `Produto`

#### 2.3 `Component Diagram1 - Conexão` (Interfaces entre Componentes)
- `Pagina de Venda` ──`<<use>>`──→ `Interface0` ←──`<<realize>>`── `Gerenciador de Clientes`
- `Gerenciador de Clientes` ──`<<use>>`──→ `Interface1` ←──`<<realize>>`── `SGBD`
- `SGBD` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `Gerenciador de Vendas`

---

### 3. Sistema 2 — Banco e Autoatendimento

#### 3.1 Diagrama de Classes (`Class Diagrama de Classe Banco`)
Classes modeladas:
- `Pessoa Fisica`
- `Pessoa Juridica`
- `Conta Comum`
- `Conta Especial`
- `Conta Poupança`
- `Movimentação`

#### 3.2 `Component Diagram Banco - Criação`
- **`Gerenciador de Conta`** ← dependências das classes: `Pessoa Fisica`, `Pessoa Juridica`, `Conta Comum`, `Conta Especial`, `Conta Poupança`, `Movimentação`

#### 3.3 `Component Diagram Banco - Conexão`
- `Interface Caixa Eletrônico` ──`<<use>>`──→ `Interface3` ←──`<<realize>>`── `Firewall`
- `Firewall` ──`<<use>>`──→ `Interface4` ←──`<<realize>>`── `Gerenciador de Autoatendimento`
- `Gerenciador de Autoatendimento` ──`<<use>>`──→ `Interface5` ←──`<<realize>>`── `SGBD`
- `Gerenciador de Conta` ──`<<use>>`──→ `Interface6` ←──`<<realize>>`── `SGBD`

#### 3.4 Diagrama de Implantação (`Deployment Diagram0 Banco`)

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

---

# 5. Aula 07BBB — Descobrir Diagrama de Componentes e Deploy (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula07BBB-Descobrir diagrama de Componentes-Deploy -Clube Social.asta` (9 diagramas)

---

### 1. Diagramas Presentes no Arquivo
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

### 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`

---

### 3. Diagrama de Classes (`Class Diagram0`)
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

### 4. Diagramas de Sequência

#### 4.1 `Gerar e Quitar Mensalidade`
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

#### 4.2 `Apresentar Pedido de Aceitação` *(Texto no diagrama: `Voc^é a pessoa mais feliz do mundo`)*
1. `:Candidado.` → `:Prototipo XYZ-44` : `Digitar Seus dados`
2. `:Candidado.` → `:Prototipo XYZ-44` : `Solicitação`
3. `:Prototipo XYZ-44` → `:Control2` : `Se vira e ve se ele vira socio`
4. `:Control2` → `:Comissao` : `ConsultarResultado`
5. `:Comissao` → `:Socio` : `Associar`
6. `:Socio` → `:Socio` : `AssociarDependentes`
7. `:Socio` → `:Mensagem` : `ObterMSG`
8. `:Mensagem` → `:Socio` → `:Comissao` → `:Control2` → `:Prototipo XYZ-44` *(retornos)*

---

### 5. Diagramas de Máquina de Estados

#### 5.1 `Analisando o Candidato`
- `Initial` ──→ `Consultando Candidato` `[do / ConsultarCandidato]`
- `Consultando Candidato` ──→ `Analisando o Candidato` `[do / DefinirResultado]`
- `Analisando o Candidato` ──→ `Choice0`
- `Choice0` ──[`Não Foi aceito`]──→ `FinalState0`
- `Choice0` ──[`Aceito`]──→ `Associando o Candidato` `[do / Associar ]`
- `Associando o Candidato` ──→ `Choice1`
- `Choice1` ──[`Não Tem dependentes`]──→ `FinalState0`
- `Choice1` ──→ `Associando Dependentes` `[do / AssociarDependentes]` ──→ `FinalState0`

#### 5.2 `Cadastrando Candidato`
- `Initial` ──→ `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios]`
- `Validando dados do Candidato` ──→ `Registrando Candidato` `[do / RealizarInscrição]` ──→ `FinalState1`

---

### 6. Diagramas de Componentes (`Criação` e `Conexão`)

#### 6.1 `Component Diagram0 Criação`
*Textos de observação arquitetural no diagrama:* **`Baixo acoplamento e alta coesão`** e **`não foi a melhor solução`**.
- **`Gerenciador de Candidato`** ← `Candidado`, `Comissao`
- **`Gerenciador de Mensalidade`** ← `Mensalidade`
- **`Gerenciador de Cadastros Básicos`** ← `Socio`, `Dependentes`, `Categoria`

#### 6.2 `Component Diagram1 Conexao`
- `Pagina do CLube` ──`<<use>>`──→ `Interface0` ←──`<<realize>>`── `Gerenciador de Mensalidade`
- `Gerenciador de Mensalidade` ──`<<use>>`──→ `Interface1` ←──`<<realize>>`── `SGBD`
- `Gerenciador de Cadastros Básicos` ──`<<use>>`──→ `Interface2` ←──`<<realize>>`── `SGBD`

---

### 7. Diagrama de Implantação (`Deployment Diagram0`)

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

---

# 6. Aula 08 — Diagrama de Máquina de Estado: Quitar Mensalidade

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula08-Diagrama de Maquina de Estado - Quitar Mensalidade.asta` (5 diagramas)

---

### 1. Diagramas Presentes no Arquivo
1. **[UseCase Diagram]** `UseCase Diagram0`
2. **[Class Diagram]** `Class Diagram0`
3. **[StateChart Diagram]** `Analisando o Candidato`
4. **[StateChart Diagram]** `Cadastrando Candidato`
5. **[StateChart Diagram]** `Quitando Mensalidade`

---

### 2. Diagrama de Casos de Uso (`UseCase Diagram0`)
- `Sócio` (actor) ↔ `Pagar Mensallidade`
- `Candidado.` (actor) ↔ `Apresentar Pedido de Aceitação`

---

### 3. Diagrama de Classes (`Class Diagram0`)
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

### 4. Diagramas de Máquina de Estados

#### 4.1 `Analisando o Candidato`
1. `Initial` ──→ `Consultando Candidato` `[do / ConsultarCandidato]`
2. `Consultando Candidato` ──→ `Analisando o Candidato` `[do / DefinirResultado]`
3. `Analisando o Candidato` ──→ `Choice0`
4. `Choice0` ──[`Não Foi aceito`]──→ `FinalState0`
5. `Choice0` ──[`Aceito`]──→ `Associando o Candidato` `[do / Associar ]`
6. `Associando o Candidato` ──→ `Choice1`
7. `Choice1` ──[`Não Tem dependentes`]──→ `FinalState0`
8. `Choice1` ──→ `Associando Dependentes` `[do / AssociarDependentes]` ──→ `FinalState0`

#### 4.2 `Cadastrando Candidato`
1. `Initial` ──→ `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios ; exit / verificarsituacao]`
2. `Validando dados do Candidato` ──→ `Registrando Candidato` `[do / RealizarInscrição]`
3. `Registrando Candidato` ──→ `FinalState1`

#### 4.3 `Quitando Mensalidade` *(foco da Aula 08)*
1. `Initial` ──→ `Gerando Mensalidade` `[do / GerarMensalidade]`
2. `Gerando Mensalidade` ──[`Trigger`]──→ `Consultado MensalidadeAbertas` `[do / Consultarmensalidade]`
3. `Consultado MensalidadeAbertas` ──[`Trigger`]──→ `Pagando Mensalidade` `[do / Quitarmensalidade]`
4. `Pagando Mensalidade` ──[`Trigger`]──→ `Emitindo Recibo de Mensalidades Pagas` `[do / EmitirRecibo]`
5. `Emitindo Recibo de Mensalidades Pagas` ──→ `FinalState0`

---

# 7. Aula 09 — Descobrir Diagrama de Estados a Partir de Classes (Clube Social)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula09-Descobrir Diagrama de Estados diagrama de Classes Clube Social.asta` (9 diagramas)

---

### 1. Diagramas Presentes no Arquivo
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

### 2. Diagrama de Casos de Uso e Diagrama de Classes (`UseCase Diagram0` e `Class Diagram0`)
- **Casos de Uso:** `Sócio` ↔ `Pagar Mensallidade` | `Candidado.` ↔ `Apresentar Pedido de Aceitação`.
- **Evolução nas Classes em relação à Aula 08:**
  - **`Socio`** ganha o atributo `-SituaçãoSócio: int` e os métodos de ciclo de vida `+BloquearSócio(): void`, `+LiberarSocio(): void`, `+CancelarSocio(): void` *(além de `+ConsultarSocio()`, `+Associar()`, `+AssociarDependentes()`)* para sustentar sua Máquina de Estados.
  - **`Mensalidade`** passa a contar com `+ConsultarMensalidadeemAberto(): void` e `+ConsultarBoleto(): void` *(além de `+QuitarMensalidade()`, `+CalcularJuros()`, `+GerarMensalidade()`)*.
  - **`Candidado`**: `-Nome`, `-Rg`, `-CPF`, `-Endereço`, `-Fone`, `-FoneComercial` | `+ConsultarCandidato()`, `+RealizarInscricao()`, `+ValidarCPF()`, `+ValidarCampos Obrigatorios()`.
  - **`Comissao`**, **`Categoria`**, **`Dependentes`**, **`Mensagem`**.
  - **Relacionamentos:** `Socio` ──▷ `Candidado` | `Candidado` ── `Comissao` | `Categoria` ── `Socio` | `Socio` ◆── `Mensalidade` | `Socio` ◆── `Dependentes`.

---

### 3. Diagramas de Sequência

#### 3.1 `Gerar e Quitar Mensalidade`
1. `:Sócio` → `Protótipo XY-22` : `Digitar Matricula` → `Botão Gerar Mensalidade`
2. `Protótipo XY-22` → `Controle` : `Cria Boleto` → `:Socio: ConsultarSocio` → `:Mensalidade: GerarMensalidade` → `:Mensagem: ObterMSG` *(e retornos até `Protótipo XY-22`)*
3. `:Sócio` → `Protótipo XY-22` : `Botão Pagar Mensalidade`
4. `Protótipo XY-22` → `Controle` : `Se vira e paga Mensalidade` → `:Mensalidade: QuitarMensalidade` → `:Mensalidade: CalcularJuros` → `:Mensagem: ObterMSG` *(e retornos até `Protótipo XY-22`)*

#### 3.2 `Apresentar Pedido de Aceitação` *(Texto no diagrama: `Voc^é a pessoa mais feliz do mundo`)*
1. `:Candidado.` → `:Prototipo XYZ-44` : `Digitar Seus dados` → `Solicitação`
2. `:Prototipo XYZ-44` → `:Control2` : `Se vira e ve se ele vira socio` → `:Comissao: ConsultarResultado` → `:Socio: Associar` → `:Socio: AssociarDependentes` → `:Mensagem: ObterMSG` *(e retornos até `:Prototipo XYZ-44`)*

---

### 4. Diagramas de Máquina de Estados

#### 4.1 `Analisando o Candidato`
- `Initial` → `Consultando Candidato` `[do / ConsultarCandidato]` → `Analisando o Candidato` `[do / DefinirResultado]` → `Choice0`
  - [`Não Foi aceito`] → `FinalState0`
  - [`Aceito`] → `Associando o Candidato` `[do / Associar ]` → `Choice1`
    - [`Não Tem dependentes`] → `FinalState0`
    - *(senão)* → `Associando Dependentes` `[do / AssociarDependentes]` → `FinalState0`

#### 4.2 `Cadastrando Candidato`
- `Initial` → `Validando dados do Candidato` `[do / ValidarCPF / ValidarCampos Obrigatorios]` → `Registrando Candidato` `[do / RealizarInscrição]` → `FinalState1`

#### 4.3 `Quitar Mensalidade - Máquina de Estado` *(Texto no diagrama: `Número do Cartão de Sócio`)*
1. `Initial` ──→ `Consultando Sócio` `[do / ConsultarSocio]`
2. `Consultando Sócio` ──[`Consultar Mensalidade`]──→ `Consultando Mensalidades` `[do / ConsultarMensalidadeemAberto]`
3. `Consultando Mensalidades` ──→ `Choice0`
4. `Choice0` ──[`[Se estiver em atraso]`]──→ `Calculando Juros` `[do / CalcularJuros]` ──[`Mensalidade a ser paga`]──→ `Mostrando a Mensalidade` `[do / ConsultarBoleto]`
5. `Choice0` ──[`[Se não estiver em atraso]`]──→ `Mostrando a Mensalidade` `[do / ConsultarBoleto]`
6. `Mostrando a Mensalidade` ──[`Mensalidade a pagar`]──→ `QuitandoMensalidade` `[do / QuitarMensalidade]`
7. `QuitandoMensalidade` ──[`Mensalidade quitada`]──→ `Emitindo Recibo`
8. `Emitindo Recibo` ──→ `FinalState0`

#### 4.4 `Maquina de Estado para a classe  Sócio` *(Ciclo de Vida da Classe `Socio`)*
1. `Initial` ──→ `Associando o sócio` `[do / Associar]`
2. `Associando o sócio` ──[`Não Pagou mensalidade`]──→ `Bloqueando Socio` `[do / BloquearSocio]`
3. `Associando o sócio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
4. `Bloqueando Socio` ──[`Pagou mensalidades atrasadas`]──→ `Liberando Sócio` `[do / LiberarSocio]`
5. `Bloqueando Socio` ──[`Negociação`]──→ `Tornando Pendente o Sócio`
6. `Bloqueando Socio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
7. `Tornando Pendente o Sócio` ──[`Pagou o negociado`]──→ `Liberando Sócio` `[do / LiberarSocio]`
8. `Liberando Sócio` ──→ `Cancelando o Socio` `[do / CancelarSocio]`
9. `Cancelando o Socio` ──[`Trigger`]──→ `FinalState1`

---

# 8. Aula 09B — Descobrir Diagrama de Estado a Partir de Classes (Leilão)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula09B-Descobrir Diagrama de Estado a partir do  Leilao Diagrama de Classes v2.asta` (4 diagramas)

---

### 1. Diagramas Presentes no Arquivo
1. **[Class Diagram]** `Class Diagram0`
2. **[Sequence Diagram]** `Realizar um Leilão`
3. **[StateChart Diagram]** `Diagrama de Máquina de Estados para classe Leilão`
4. **[StateChart Diagram]** `Diagrama Máquina de Estados para processo Realizar Leilão`

---

### 2. Diagrama de Classes (`Class Diagram0`)

#### Classes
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

#### Relacionamentos e Notas no Diagrama
- `Participantes` ── `Lance`
- `Lance` ── `ItensLeilao`
- `Leilao` ◇── `ItensLeilao` *(Nota: `Agregação` / `Fazem Parte`)*
- `Leilao` ── `ItensLeilao` *(Nota: `Associação`)*

---

### 3. Diagrama de Sequência (`Realizar um Leilão`)

#### Notas Didáticas no Diagrama
- **`FrontEnd`**
- **`BackEnd - Os métodos e Classes Obrigatóriamente do Diagrama de Classes`**
- **`Não digitar, você vai escolher as classes e Métodos`**

#### Fluxo de Mensagens (1 a 14)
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

### 4. Diagramas de Máquina de Estados

#### 4.1 `Diagrama de Máquina de Estados para classe Leilão`
1. `Initial` ──→ `Iniciando Leilão` `[do / IniciarLeilão]`
2. `Iniciando Leilão` ──[`Trar Dúvida` *(sic: Tirar Dúvida)*]──→ `Pausando o Leilão` `[do / PausarLeilão]`
3. `Pausando o Leilão` ──[`Resolvida a questão`]──→ `Iniciando Leilão` `[do / IniciarLeilão]`
4. `Iniciando Leilão` ──[`Temo finalizado` *(sic: Tempo finalizado)*]──→ `Encerrando Leílao` `[do / FinalizarLeilão]`
5. `Encerrando Leílao` ──→ `FinalState0`

#### 4.2 `Diagrama Máquina de Estados para processo Realizar Leilão`
1. `Initial` ──→ `Consultando Leilões` `[do / ConLeilão]`
2. `Consultando Leilões` ──→ `Consultar Itens do leilão` `[do / ConItem]`
3. `Consultar Itens do leilão` ──→ `Dando um Lance` `[do / RegistrarLance]`
4. `Dando um Lance` ──→ `Choice0`
5. `Choice0` ──[`[se Tem Tempo]`]──→ `Dando um Lance` *(laço para novos lances)*
6. `Choice0` ──→ `Anunciando o Vencedor` `[do / ArrematarItem]`
7. `Anunciando o Vencedor` ──→ `Finalizando o Leilão` `[do / FinalizarLeilão]`
8. `Finalizando o Leilão` ──→ `FinalState1`

---

# 9. Aula 10 — Diagrama de Atividades

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula10 -DiagramadeAtividade.asta` (13 diagramas: 12 diagramas de atividade distribuídos em dois pacotes/exemplos + 1 diagrama de classe auxiliar com a classe `Fatura`)

---

### 1. Conjunto 1 — Exemplos de Atividades (Subatividade, Objeto, Paralelismo, Decisão e Raias)

#### 1.1 `Activity Diagram0` — Subatividade (`Decodificação`)
- `Initial` → `Receber arquivo Criptografado` → `:Executa Rotina de decodificação` *(SubactivityState)* → `Receber arquivo decodificado` → `Final`

#### 1.2 `:Executa Rotina de decodificação` — Detalhamento da Subatividade
- `Initial` → `Action2` → `Action3` → `Action4` → `Final`

#### 1.3 `Activity Diagram1` — Fluxo com Objeto (`Impressora`)
- `Initial` → `Prepara texto para impressão` → `Verfica se a impressora está preparada` → `[ObjectFlowState: Impressora]` → `Impressora Preparada` → `Envia o texto para impressão` → `Final`
*(Há também transição direta `Verfica se a impressora está preparada` → `Impressora Preparada`).*

#### 1.4 `Activity Diagram2` — Fork e Join (`Ligar o Carro`)
1. `Initial` → `Ligar o Carro` → **`Fork`**
2. Em paralelo:
   - Ramo A: `Soltando Embreagem`
   - Ramo B: `Aperdandado o acelerando` *(sic)*
3. **`Join`** → `O Carro vai andar` → `Final`

#### 1.5 `Activity Diagram3` — Decision / Merge e Guardas (`Consulta de Saldo Bancário`)
Guardas presentes no diagrama: `[Conta Inválida]`, `[Conta Válida]`, `[Senha Inválida]`, `[Senha Válida]`.
1. `Initial` → `Receber numero da Conta` → `Consultar Conta` → **`Decision0`**
   - `[Conta Inválida]` → `ActivityFinal7`
   - `[Conta Válida]` → `Solicitar Senha` → `Receber Senha` → `Validar Senha` → **`Decision1`**
     - `[Senha Inválida]` → `ActivityFinal5`
     - `[Senha Válida]` → `Consulta o Saldo` → `Apresentar o Saldo` → `ActivityFinal6`

#### 1.6 `Activity Diagram4` — Raias / Swimlanes (`Pedido e Fatura`)
**Raias (`Dimension1`):**
- **`Setor de Vendas`:** `Initial` → `Recebe um Pedido` → `Atender o Pedido` → **`Fork`** → `Enviar Pedido` → **`Join`** → `Fechar Pedido` → `Final`
- **`Contabilidade`:** *(do `Fork`)* → `Enviar Fatura` → `[ObjectFlow: Fatura]` → *(após pagamento)* `Receber o pagamento` → *(vai para o `Join`)*
- **`Cliente`:** *(recebe `[ObjectFlow: Fatura]`)* → `Realizar Pagamento` → *(retorna para `Receber o pagamento` em `Contabilidade`)*

---

### 2. Conjunto 2 — Segunda Versão / Exercícios de Aula (6 Diagramas de Atividade)

#### 2.1 `Activity Diagram0` — Fluxo com Objeto (`cliente`)
- `Initial` → `digite seu nome` → `Validar o Nome` → `[ObjectFlow: cliente]` → `Imprimir os dados` → `Final`

#### 2.2 `Activity Diagram1` — Subatividade (`Decodificação`)
- `Initial` → `Receber arquivo cripitografado` → `executa a rotina de decodificação` *(SubactivityState)* → `Receber arquivo decodificado` → `Final`

#### 2.3 `Activity Diagram2` — Fluxo com Objeto (`Impressora`)
- `Initial` → `Preparar texto para impressão` → `Verifica se a impressa está ligada` → `[ObjectFlow: Impressora]` → `Impressora preparada` → `Enviar o texto para impressão` → `Final`

#### 2.4 `Activity Diagram3` — Fork e Join (`Ligar o Carro`)
- `Initial` → `Ligar o carro` → **`Fork`** → (`Soltando a embreagem` ‖ `Apertando o acelerador`) → **`Join`** → `O Carro vai andar` → `Final`

#### 2.5 `Activity Diagram4` — Decision / Merge e Guardas (`Extrato Bancário`)
Guardas presentes no diagrama: `[Conta Inválida]`, `[Conta Válida]`, `[Senha Inválida]`, `[Senha Válida]`.
1. `Initial` → `Receber o numero da conta` → `Consulta conta` → **`Decision0`**
   - `[Conta Inválida]` → `ActivityFinal5`
   - `[Conta Válida]` → `Solicitar senha` → `Validar a senha` → **`Decision1`**
     - `[Senha Inválida]` → `ActivityFinal6`
     - `[Senha Válida]` → `Emitir extrato` → `ActivityFinal4`

#### 2.6 `Activity Diagram5` — Raias / Swimlanes com Evento Temporal (`Setor Vendas`, `Financeiro`, `Cliente`, `T.I.`)
**Raias (`Dimension0`):**
- **`Setor Vendas`:** `Initial` → `Receber Pedido` → **`Fork`** → `Prepar o Pedido` → **`Join`** → `Entregar o Pedido` → `Final`
- **`Financeiro`:** *(do `Fork`)* → `Emitir a Fatura` → `[ObjectFlow: Fatura]`
- **`Cliente`:** *(recebe `[ObjectFlow: Fatura]`)* → `Pagar Fatura` → *(vai para o `Join`)*
- **`T.I.`:** `time` *(disparo temporal)* → `Fazer o Backup`
