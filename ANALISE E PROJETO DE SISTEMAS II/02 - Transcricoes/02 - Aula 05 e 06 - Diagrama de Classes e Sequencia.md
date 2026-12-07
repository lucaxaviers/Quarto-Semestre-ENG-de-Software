# Aula 05 e 06 — Modelagem de Sistemas: Diagrama de Classes e Sequência

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula05_06_Classes_Sequencia.pdf` (43 slides)

---

## Slide 1 — Capa
- **Título:** Modelagem de Sistemas
- **Subtítulo:** Diagrama de Classes e Sequência

---

## Slide 2 — Mapa dos Diagramas UML (Revisão)
Destaques marcados com estrela vermelha: **Diagrama de Pacotes**, **Diagrama de Classes** e **Diagrama de Sequência**.

| Categoria | Diagramas |
| :--- | :--- |
| **Diagramas Estruturais** | • Diagrama de **Pacotes** ★<br>• Diagrama de **Classes** ★<br>• Diagrama de Objetos<br>• Diagrama de Componentes<br>• Diagrama de Estrutura<br>• Diagrama de Instalação |
| **Diagramas Comportamentais** | • Diagrama de Casos de Uso<br>• Diagrama de Atividades<br>• Diagrama de Transição de Estados |
| **Diagramas de Interação** | • Diagrama de **Sequência** ★<br>• Diagrama de Colaboração ou Comunicação<br>• Diagrama Interatividade<br>• Diagrama de Tempo |

---

## Slide 3 — Diagrama de Classes: Definições
- **Classe:** É formada por objetos com a mesma estrutura de dados e mesmo comportamento.
- **Instância:** Cada objeto é uma instância de sua classe. Cada instância tem seus próprios valores de atributos, compartilha os nomes dos atributos (metadados) e os métodos (operações) com os outros objetos (instâncias) da mesma classe.

---

## Slide 4 — Diagrama de Classes - cont. (Nível de Especificação)
- Caixa simples exibindo apenas o nome da classe: **`Tarefa`**.

---

## Slide 5 — Diagrama de Classes - cont. (Nível de Análise)
Evolução da classe **`Tarefa`** com seus compartimentos de **Atributos** e **Métodos**:
- **Atributos:** `t_id`, `t_name`, `cond_inicio`, `tempo_duração`
- **Métodos:** `iniciar`, `finalizar`, `suspender`, `verif_andamen`

---

## Slide 6 — Diagrama de Classes - cont. (Nível de Projeto/Implementação)
- **Atributos:** Detalhar natureza, tamanho de campo, valores válidos.
- **Métodos:** Detalhar cada operação, condição, etc.

---

## Slide 7 — Diagrama de Classes - cont. (Comparação dos 3 Níveis)
Mapeamento visual dos três níveis mostrados nos slides 4–6:
- **Especificação** → somente nome (`Tarefa`)
- **Análise** → nome + atributos + métodos
- **Projeto/Implementação** → detalhamento completo de tipos, tamanhos, restrições e lógica das operações.

---

## Slide 8 — Diagrama de Classes - cont. (Regra Prática)
- **Importante:** O detalhamento em nível de projeto/implementação só deve ser feito quando o modelo estiver consolidado.

---

## Slide 9 — Descobrindo Classes a partir dos Use Cases (`Startar Processo`)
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

## Slide 10 — Descobrindo Classes: Passo 1 (`Startar Processo`)
A partir da sentença *"1. O gerente deve iniciar o workflow informando seu nome e password"*:
- **`Gerente`**
  - Atributos: `nome_gerente`, `password`
  - Métodos: `iniciar_workf.`

---

## Slide 11 — Descobrindo Classes: Passo 2 (`Startar Processo`)
A partir da sentença *"2. Para cada processo verificar se a data de início do processo é igual à data do sistema operacional ou se o processo já foi inicializado verificando seu status"*:
- **`Processo`**
  - Atributos: `data_início`, `status`
  - Métodos: `verificar_datas`, `verificar_status`
- **`Sistema_op`** *(classe de sistema/fronteira externa, destacada em vermelho)*
  - Atributos: `data_sistema`
- **`Gerente`** *(já descoberta)*

---

## Slide 12 — Descobrindo Classes: Passo 2' (Refinamento da Sentença)
Reescrita **2'** para explicitar a responsabilidade de `Sistema_op`:
- **2'.** Para cada **processo** obter a **data** do **sist. operacional** e verificar se a **data de início** do **processo** é igual à **data** do **sistema operacional** ou se o **processo** já foi inicializado verificando seu **status**.
- Adição em **`Sistema_op`**: método `obter_data_s`.

---

## Slide 13 — Descobrindo Classes: Passo 3 e 3' (`Startar Processo`)
- **3.** Para **processos** que atendem à condição acima e que ainda não foram inicializados, **inicializá-los**.
- **3'.** **Processos** com **data de início** igual à **data** do **sistema operacional** devem ser inicializados.
- Adição em **`Processo`**: método `iniciar_processo`.

---

## Slide 14 — Descobrindo Classes: Passo 4 e 4' (`Startar Processo`)
- **4.** **Processos** que não atendem às condições acima não devem ter tratamento algum.
- **4'.** **Processos** com **data de início** diferente da **data** do **sistema operacional** não devem ter qualquer tratamento.
*(Consolida as classes `Processo`, `Sistema_op` e `Gerente` sem necessidade de novas operações para o passo 4).*

---

## Slide 15 — Descobrindo Classes a partir dos Use Cases (`Identificar próxima tarefa`)
Caso de uso em destaque: **`Identificar próxima tarefa`** *(ligado ao ator `Gerente`)*.

**Narrativa:**
1. **Verificar** `status` de cada processo para saber as **tarefas** que podem ser iniciadas analisando as **condições de início** e descobrindo a **primeira tarefa** ou a **próxima** a ser executada.
2. Para cada **processo** verificar se existem **tarefas** em atraso analisando **condições de término**, **tempo médio de duração** e **tempo máximo de duração**.
3. **Informar** nominalmente ao **gerente** e ao **ator** responsável o **nome** das **tarefas** em atraso.
4. **Verificar** se alguma **tarefa** pode ser antecipada.

---

## Slide 16 — Classes — Exemplo (Após `Identificar próxima tarefa`)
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

## Slide 17 — Descobrindo Classes a partir dos Use Cases (`Habilitar ator`)
Caso de uso em destaque: **`Habilitar ator`** *(ligado a `Gerente` e `Ator`)*.

**Narrativa:**
1. Para **tarefas** que podem ser iniciadas, verificar qual **grupo de atores** é responsável pela **tarefa** comparando as **características** do **grupo de atores** com o **tipo** de **tarefa**.
2. Identificado o **grupo de atores**, analisar a **habilidade** que cada **ator** tem para executar a **tarefa** e as **obrigações** que cada um já possui.
3. **Escolher** o **ator** que possui a melhor **habilidade** e o menor **número de obrigações**.
4. **Informar** ao **ator** escolhido a **tarefa** que deve ser executada por ele.

---

## Slide 18 — Associação Extend — Descobrindo Classes (`Falta ator`)
Diagrama com extensões (`extends`) ligadas a **`Habilitar ator`**:
- `Falta ator` → `Habilitar ator`
- `Aguardar ator` → `Habilitar ator`
- `Remanejar tarefa` → `Habilitar ator`

**Narrativa (`Falta ator`, em destaque):**
1. Após identificar o **grupo de atores** responsável por uma **tarefa** e descobrir que não existem **atores habilitados** para sua execução, **verificar** se existe algum **ator** em outro **grupo** que possa executar a **tarefa**. Se não existir **ator** habilitado, **informar** ao **gerente** este fato.

---

## Slide 19 — Classes — Exemplo (Atualização com `Falta ator` / Extensões)
Novos atributos e métodos adicionados (destacados em azul nos slides 19, 21 e 23):
- Em **`Gerente`**: `+ verif_o_grup.`
- Em **`Tarefa`**: `+ atributo prioridade`; `+ métodos verif_prioridade, suspender_tarefa, alocar_nova_tar.`
- Em **`Ator`**: métodos consolidados `analisar_hab_obr.`, `escolher_ator`, `informar_ator`, `+ informar_gerente`, `+ aguardar_liber.`

---

## Slide 20 — Associação Extend — Descobrindo Classes (`Aguardar ator`)
**Narrativa (`Aguardar ator`, em destaque):**
1. Caso não se encontre **tarefas** com **prioridades** menor *(sic)*, **aguardar** a liberação de um **ator** para esta **tarefa**.

---

## Slide 21 — Classes — Exemplo (Consolidação após `Aguardar ator`)
Mesmo conjunto consolidado do Slide 19 (`Processo`, `Gerente`, `Tarefa`, `Ator`, `Grupo_atores`, `Sistema_op`).

---

## Slide 22 — Associação Extend — Descobrindo Classes (`Remanejar tarefa`)
**Narrativa (`Remanejar tarefa`, em destaque):**
1. Caso algum **ator** com **habilidades** para executar a **tarefa** seja encontrado, **verificar** se a **prioridade** de alguma **tarefa** que o **ator** está executando é menor que a da **tarefa** que se deseja iniciar. Se isto ocorrer, **suspender** a **tarefa** com menor **prioridade** e **alocar** a nova **tarefa**.

---

## Slide 23 — Classes — Exemplo (Consolidação após `Remanejar tarefa`)
Mesmo conjunto consolidado final das 6 classes do exemplo (`Processo`, `Gerente`, `Tarefa`, `Ator`, `Grupo_atores`, `Sistema_op`).

---

## Slide 24 — Diagrama de Classes - cont. (Visão Estrutural)
- O Diagrama de Classe dá muita ênfase para a estrutura de dados e pouca para a estrutura de procedimentos de um SI.
- Este diagrama é similar à modelagem de informação usada em projeto de banco de dados, acrescentando a esta o conceito de comportamento dependente da classe.
- Este modelo descreve os aspectos estáticos e estruturais de um SI representando a estrutura de objetos de um sistema (identidade, relacionamentos com outros objetos, atributos e métodos).

---

## Slide 25 — Relacionamentos entre Classes
Os relacionamentos entre as classes do Diagrama de Classes são representados por:
- **Associações**
- **Agregações**
- **Generalizações**

---

## Slide 26 — Diagrama de Classes — Associação e Multiplicidade
- **Associação:** Mostra o relacionamento existente entre as classes.
- A **multiplicidade** é idêntica *(no slide: "idêntico")* ao conceito de cardinalidade utilizado pela modelagem de dados e, portanto, representa o relacionamento de uma instância de uma classe com instâncias de outra classe.

**Representação:**
- `0..1` — zero ou um
- `0..x` — zero a x
- `1..x` — um a x
- `1` — um
- `*` — muitos

---

## Slide 27 — Diagrama de Classes — Associação (Regra Importante)
- **Importante:** Associações **não** representam a ordem com que os métodos são invocados.

---

## Slide 28 — Associação — Exemplo
Diagrama ligando 5 classes com multiplicidades:
- `Gerente` (`1`) —— (`0..27`) `Processo`
- `Processo` (`1`) —— (`0..1`) `Tarefa`
- `Tarefa` (`*`) —— (`1`) `Grupo Atores`
- `Grupo Atores` (`*`) —— (`*`) `Ator`

---

## Slide 29 — Agregação
- **Agregação** é uma forma de associação que mostra o relacionamento **parte-todo** ou **uma parte de**.
- Um objeto agregado (todo) é composto por componentes (partes).

---

## Slide 30 — Agregação — Exemplo
Diagrama com losango branco de agregação na classe todo **`Tarefa`**:
- `Tarefa` (`1`) ◇—— (`1`) `Preparação`
- `Tarefa` (`1`) ◇—— (`*`) `Repetitivas`
- `Tarefa` (`1`) ◇—— (`1`) `Finalização`

---

## Slide 31 — Generalização — Conceitos
- Uma classe pode ser definida de forma abrangente e depois refinada em sucessivas sub-classes mais especializadas.
- A classe que estiver sendo refinada é chamada de **super-classe** e a classe que surge após o refinamento é chamada de **sub-classe**.
- Cada sub-classe herda as propriedades de sua super-classe (atributos e métodos).
- A herança é uma das principais vantagens dos sistemas O.O., pois reduz repetições em projetos e programas.

---

## Slide 32 — Generalização - cont. (Herança e Árvore)
- O relacionamento existente entre super-classe e sub-classe é chamado de **generalização / especialização**.
- Cada instância de uma sub-classe é uma instância da super-classe.
- **Herança:** É o compartilhamento dos atributos e operações entre a super-classe e suas sub-classes.
- Uma árvore de herança é conseguida através de refinamentos sucessivos de uma *(no slide: "um")* classe.

---

## Slide 33 — Generalização — Exemplo (Estrutura)
- **Super-classe:** `Tarefa`
- **Sub-classes** (triângulo de herança apontando para `Tarefa`):
  - `Tarefas Administrativas`
  - `Tarefas Gerenciais`
  - `Tarefas Operacionais`

---

## Slide 34 — Generalização — Exemplo (Atributos e Métodos Herdados)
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

## Slide 35 — Agregação vs. Generalização — Exemplo (`Lâmpada`)
Comparação lado a lado:
- **Tipo de ("Ou") — Generalização:** `Lâmpada` ◁—— `Lâmpada Fluorescente` | `Lâmpada Incandescente`
- **Composto por ("E") — Agregação:** `Lâmpada` ◇—— `Base`, `Cobertura`, `Fiação`, `Interruptor`

---

## Slide 36 — Diagrama de Classes — Exemplo Completo (`Workflow`)
Modelo unificado juntando Associações, Generalização e Agregação:
- `Gerente` (`1`) —— (`*`) `Processo`
- `Processo` (`1`) —— (`*`) `Tarefa`
- `Tarefa` (`*`) —— (`1`) `Grupo_atores`
- `Grupo_atores` (`*`) —— (`*`) `Ator`
- **Generalização de `Tarefa`:** `Tarefas Administrativas`, `Tarefas Gerenciais`, `Tarefas Operacionais`
- **Agregação de `Tarefa` (`1`):** `Tarefa Inicial` (`1`), `Tarefa Repetitivas` (`*`), `Tarefa Final` (`1`)

---

## Slide 37 — Diagrama de Classes — Receita (7 Passos)
1. Identificar as classes a partir dos Use Cases
2. Verificar a possibilidade de decompor classes em sub-classes
3. Verificar se alguma classe pode ser subdividida em partes
4. Verificar as classes que são totalmente independentes
5. Representar primeiramente as associações
6. Representar as agregações
7. Incorporar as subclasses

---

## Slide 38 — Modelando com UML (Transição para Sequência)
- Diagrama Use Case
- Diagrama de Classes
- **Diagrama de Sequência** *(destacado em vermelho)*

---

## Slide 39 — Diagrama de Sequência: Definição
- O diagrama de sequência mostra um fluxo de controle temporal que representa a ordem com que os métodos de cada classe são invocados.
- Em outras palavras, ele apresenta a sequência lógica com que cada método do SI é invocado.
- O diagrama de sequência contém as classes do modelo de objetos representadas horizontalmente, uma linha vertical para cada classe representando sua fronteira e setas que indicam a invocação de cada método.

---

## Slide 40 — Diagrama de Sequência — Exemplo (Linhas de Vida)
Participantes dispostos horizontalmente:
`Gerente` | `Sist_op` | `Processo` | `Tarefa` | `Grupo Atores` | `Ator`

---

## Slide 41 — Diagrama de Sequência — Exemplo (Passo 1: `Startar Processo`)
Baseado no passo 1 (*"O gerente deve iniciar o workflow informando seu nome e password"*):
- `Gerente` → `Gerente` *(auto-chamada)*: `inic. work`

---

## Slide 42 — Diagrama de Sequência — Exemplo (Passo 2: `Startar Processo`)
Baseado no passo 2 (*"Para cada processo verificar se a data de início do processo é igual à data do sistema operacional ou se o processo já foi inicializado verificando seu status"*):
1. `Gerente` → `Gerente` : `inic. work`
2. `Gerente` → `Sist_op` : `obter_dat_s`
3. `Gerente` → `Processo` : `verif. datas`
4. `Processo` → `Processo` : `verif. status`

---

## Slide 43 — Diagrama de Sequência — Exemplo Completo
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
