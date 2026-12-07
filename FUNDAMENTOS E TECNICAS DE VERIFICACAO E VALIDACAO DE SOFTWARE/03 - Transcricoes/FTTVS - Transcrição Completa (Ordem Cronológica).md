# Fundamentos e Técnicas de Verificação e Validação de Software — Transcrição Completa (Ordem Cronológica)

**Instituição:** PUC-Campinas — Curso 21813 (Engenharia de Software)  
**Disciplina:** 12544 — Fundamentos e Técnicas de Verificação e Validação de Software  
**Professor:** Prof. Ivan Granja  
**Observação:** Este documento reúne em ordem cronológica o Plano de Ensino, todas as aulas (01 a 15, incluindo comparativo das versões e registro de cópia idêntica entre `07 CX-Preta GrCausaEfeitoThreadsCenários.pdf` e `08 GrCausaEfeitoThreadsCenários.pdf`) e o capítulo complementar de Inspeções de Software.

## Índice Cronológico

- [0. Plano de Ensino da Disciplina (12544 — FTTVS)](#0-plano-de-ensino-da-disciplina-12544-fttvs)
- [1. Aula 01 — Introdução a SQM e Verificação e Validação (V&V)](#1-aula-01-introdução-a-sqm-e-verificação-e-validação-vv)
- [2. Aula 02 — Conceitos de Falhas, Defeitos, Erros e Bugs / Custo de Correção](#2-aula-02-conceitos-de-falhas-defeitos-erros-e-bugs-custo-de-correção)
- [3. Aula 03 — Conceitos e Fundamentos de Teste de Software](#3-aula-03-conceitos-e-fundamentos-de-teste-de-software)
- [4. Aula 05 — Técnicas de Teste Caixa-Preta (Visão Geral, BVA e Tabelas de Decisão)](#4-aula-05-técnicas-de-teste-caixa-preta-visão-geral-bva-e-tabelas-de-decisão)
- [5. Aula 05a — Caixa-Preta: Particionamento de Equivalência e Análise de Valores de Fronteira (BVA)](#5-aula-05a-caixa-preta-particionamento-de-equivalência-e-análise-de-valores-de-fronteira-bva)
- [6. Aula 06 — Técnicas de Teste Caixa-Branca (Teste Estrutural e Fluxo de Dados)](#6-aula-06-técnicas-de-teste-caixa-branca-teste-estrutural-e-fluxo-de-dados)
- [7. Aula 07 — Automação de Testes](#7-aula-07-automação-de-testes)
- [8. Aula 07/08 — Grafos Causa-Efeito, Thread Testing e Cenários (Roteiros)](#8-aula-0708-grafos-causa-efeito-thread-testing-e-cenários-roteiros)
- [9. Aula 09 — Testes End-to-End (Especificações de Casos de Uso e User Stories)](#9-aula-09-testes-end-to-end-especificações-de-casos-de-uso-e-user-stories)
- [10. Aula 10 — Técnicas de Teste para Software Orientado a Objetos](#10-aula-10-técnicas-de-teste-para-software-orientado-a-objetos)
- [11. Aula 11 — Controle vs. Garantia da Qualidade (SQA, SQC e Atividades Estáticas)](#11-aula-11-controle-vs-garantia-da-qualidade-sqa-sqc-e-atividades-estáticas)
- [12. Aula 12 — Introdução e Valor das Técnicas Estáticas da Qualidade de Software](#12-aula-12-introdução-e-valor-das-técnicas-estáticas-da-qualidade-de-software)
- [13. Aula 13 — Principais Técnicas Estáticas da Qualidade de Software](#13-aula-13-principais-técnicas-estáticas-da-qualidade-de-software)
- [14. Aula 14 — Reporte de Falhas e Monitoramento de Defeitos](#14-aula-14-reporte-de-falhas-e-monitoramento-de-defeitos)
- [15. Aula 15 — Métricas de Teste de Software](#15-aula-15-métricas-de-teste-de-software)
- [16. Material Complementar — Capítulo 14: Software Inspection (Jeff Tian)](#16-material-complementar-capítulo-14-software-inspection-jeff-tian)

---


# 0. Plano de Ensino da Disciplina (12544 — FTTVS)

## Plano de Ensino da Disciplina — 12544: Fundamentos e Técnicas de Verificação e Validação de Software

> **Fonte:** `PlanoEnsinoDisciplina_FTTVS_Ivan.pdf` (4 páginas)  
> **Instituição:** Pontifícia Universidade Católica de Campinas (PUC-Campinas)  
> **Documento:** Plano de Ensino da Disciplina — 2026/2  
> **Curso:** 21813 - Engenharia de Software  
> **Disciplina:** 12544 - Fundamentos e Técnicas de Verificação e Validação de Software  

---

### Página 1

**PONTÍFICIA UNIVERSIDADE CATÓLICA DE CAMPINAS**  
**PLANO DE ENSINO DA DISCIPLINA - 2026/2**

- **Curso:** 21813 - ENGENHARIA DE SOFTWARE
- **Disciplina:** 12544 - FUNDAMENTOS E TÉCNICAS DE VERIFICAÇÃO E VALIDAÇÃO DE SOFTWARE

#### 1. EMENTA

Introduz os conceitos de controle e de garantia da qualidade de software, conceituando falhas, defeitos, erros, verificação e validação. Estuda processos e métodos de revisão, inspeção e teste de software, aplicando suas principais técnicas e boas práticas, distinguindo a propriedade da testabilidade. Desenvolve testes automatizados.

#### 2. Macro e Micro Competências do Curso para o Componente Curricular

1. Profissional – (Eixo Transversal **Computação, Matemática e Produção - SBC**). Resolver problemas que tenham solução algorítmica, entendendo os limites da computação, fundamentos de várias infraestruturas de softwares, softwares como sistemas, e as metodologias de engenharia de sistemas. Conhecer algumas dimensões quantitativas de problemas e otimizar processos e produtos considerando aspectos econômicos e de qualidade.
2. Profissional – (Eixo Transversal **Empreendedorismo e Inovação - SBC**). Empreender de forma inovadora, seja dentro de organizações ou criando novas empresas.
3. Profissional– (Eixo Transversal **Gerenciamento de Projetos - SBC**). Entender, aplicar, criar e melhorar processos e métodos envolvidos no desenvolvimento de software (requisitos, projeto, construção, teste, configuração, qualidade, etc.) em suas várias dimensões e restrições, de modo a gerenciar (planejar, coordenar, medir, monitorar, controlar e relatar) projetos de software que entreguem produtos de software eficazes e eficientes;
4. Profissional – (Eixo Transversal **Requisitos, Análise e Design de Software, Construção e Teste de Software - SBC**). Realizar a elicitação, análise, especificação e validação de requisitos de software, bem como sua gestão durante o ciclo de vida do software. Definir o projeto (design) arquitetônico e detalhado de um software, visando sua construção (criar, reusar e/ou integrar) e avaliação (testar), usando tecnologias e ambientes e ferramentas de desenvolvimento de software.
5. Profissional – (Eixo Transversal **Qualidade de Software - SBC**). Produzir software de alta qualidade que estejam em conformidade com seus requisitos e satisfaça as necessidades do usuário, envolvendo modelos e técnicas de qualidade de produto e de processo de software.
6. Humano-Afetiva e Profissional - Solucionar problemas simples, complexos ou críticos, aplicando em equipes os métodos de trabalho que proporcionem o desenvolvimento das relações interpessoais, a colaboração e a franca comunicação
7. Humano-Afetiva - Adaptar-se às demandas de cada contexto com criatividade e resiliência para resolução de desafios complexos, superando situações de dificuldade, barreiras, impasses e estagnação

#### 3. OBJETOS DO CONHECIMENTO

**OBJETIVOS (CHA – Competências Derivadas, Habilidades e Atitudes – extraídas da tabela do Módulo)**

- Aplicar técnicas de análise, avaliação e revisão de modelos de software
- Aplicar técnicas e procedimentos de desenvolvimento, verificação e validação de software
- Aplicar teorias, modelos e técnicas para projetar, desenvolver, implementar e documentar soluções de software.
- Detectar falhas de software, em particular as que compõe de sistemas críticos
- Entender os fundamentos das infraestruturas de softwares
- Identificar, analisar os problemas e necessidades dos clientes de software, para desta forma modelar representar e avaliar as características do negócio e dos domínios de aplicação, em diversos contextos.
- Aplicar ferramentas, métodos e processos da Engenharia de software
- Aplicar métodos para modelar, representar e ensaiar soluções
- Aplicar raciocínio lógico e abstrato

*Rodapé:* `03/08/2026 13:19:30` | `Pagina 1 de 4`

---

### Página 2

**PONTÍFICIA UNIVERSIDADE CATÓLICA DE CAMPINAS**  
**PLANO DE ENSINO DA DISCIPLINA - 2026/2**

- **Curso:** 21813 - ENGENHARIA DE SOFTWARE
- **Disciplina:** 12544 - FUNDAMENTOS E TÉCNICAS DE VERIFICAÇÃO E VALIDAÇÃO DE SOFTWARE

*(Continuação dos OBJETIVOS — CHA):*

- Caracterizar elementos e modelos de design do software, em diversos contextos
- Selecionar e aplicar tecnologias e ferramentas para desenvolvimento de software
- Construir o software sobre sua infraestrutura
- Codificar, avaliar e corrigir programas, aplicando os conceitos fundamentais para a construção de um programa computacional.
- Aplicar as formas de comunicação exigidas pela profissão

**OBJETOS DO CONHECIMENTO (Conteúdos Programáticos)**

1. **Verificação e Validação de Software**
   - Conceitos de Verificação e Validação (V&V) e suas aplicações nos processos de desenvolivimento de software
   - Conceitos de Falha, Defeito, Erro e Erro humano
   - Atividades dinâmicas vs. estáticas e foco de cada uma na detecão de falhas e defeitos
   - O papel de V&V na qualidade de software

2. **Os Fundamentos de Teste de software (atividades dinâmicas da qualidade de software)**
   - Definição e Objetivos do teste de Software
   - Os Requisitos de Teste e sua relação com os requisitos especificados
   - Caso de Teste, Dados de Teste (massa de dados), Oráculo, suites e script de teste
   - Os tipos (níveis) de Teste: unitário, de integração, de aceitação (homologação) e de sistema
   - Teste de regressão, teste de progressão e suas aplicações em métodos iterativos
   - Dados brutos, métricas e indicadores providos pelas atividades de teste

3. **Principais Técnicas de teste de software: caixa-preta e caixa-branca. Automação de testes.**
   - As abordagens para o teste: estrutural (caixa branca), funcional (caixa preta) e baseadas em mutação
   - Principais Técnicas caixa preta (funcionais) para de Teste de Software:
     - Particionamento de Equivalência
     - Análise de Valores de Fronteira (BVA)
     - Tabelas de Decisão
     - Testes End-to-End:
       - Baseado em informações de casos de uso e de user strories
       - Thread Testing
       - Teste de Cenários
   - Principais Técnicas caixa branca (funcionais) para de Teste de Software
     - Teste de nós, arcos e caminhos
     - Teste de caminhos baseado no fluxo de dados
   - Junit para automação de teste Unitários
   - Exercícios Práticos de aplicação de Técnicas de Teste de software e Automação de Teste Unitários.

4. **Os Fundamentos das atividades estáticas da qualidade de software**
   - O modelo “V” de teste na perspectiva das atividades estáticas e antecipação da descoberta de defeitos no software
   - As vantagens e desvantagens das atividades estáticas
   - Aprofundamentos da aplicação das propriedades de modelos e artefatos de software: correção, completitude, consistência.

5. **Outras atividades estáticas e dinâmicas para Verificação e Validação de software.**
   - Revisão dos Conceitos e justificativas das Revisões e Inspeções de Software
   - Revisão das Principais técnicas:
     - Leitura e desk checking
     - Inspeções e Revisões Técnicas formais
     - Revisões pelos pares
     - Walktrhourgs

*Rodapé:* `03/08/2026 13:19:30` | `Pagina 2 de 4`

---

### Página 3

**PONTÍFICIA UNIVERSIDADE CATÓLICA DE CAMPINAS**  
**PLANO DE ENSINO DA DISCIPLINA - 2026/2**

- **Curso:** 21813 - ENGENHARIA DE SOFTWARE
- **Disciplina:** 12544 - FUNDAMENTOS E TÉCNICAS DE VERIFICAÇÃO E VALIDAÇÃO DE SOFTWARE

*(Continuação do item 5 dos Conteúdos Programáticos):*

   - Pair programming como prática de qualidade de software

6. **Taxonomia e reporte de falhas e Classificação de Defeitos**
   - Taxonomias de defeitos, por tipo e severidade. Outras medições e dados brutos providos pelas atividades de teste.
   - Métricas derivadas de dados de teste: yield, gap de defeitos, densidade de defeitos em outras.

7. **Exercícios Práticos de aplicação de Técnicas de Teste de software**

#### 4. METODOLOGIA

Aulas dialogadas e expositivas, ou invertidas, para desenvolvimento de conceitos e aspectos teóricos.

Aprendizagem baseada em projetos - problemas propostos em atividades Somativas, para consolidação das habilidades práticas, conteúdos e conceitos.

#### 5. AVALIAÇÃO DO PROCESSO DE APRENDIZAGEM

##### 5.1 Critérios de Avaliação:

$$\text{Média} = 20\% \text{ da Média Ponderada pelos pesos de cada atividade para nota aplicada} + 70\% \text{ PC} + 10\% \text{ Projeto Integrador}$$

*(Onde: $\text{PC} = \text{Médias de Testes/Provas individuais}$)*

> **"O Professor poderá verificar ou arguir, por escrito, oralmente ou como componente de banca, qualquer resultado produzido por qualquer aluno nos instrumentos de avaliação previstos no plano de ensino, individualmente ou em times/equipes”.**

##### 5.2 Instrumentos de Avaliação:

- Provas/Teste Individuais
- Atividades Somativas (para nota) e Formativas (sem composição de mepdia), teóricas e/ou práticas: exercícios, teste, estudos de caso, etc., podendo haver pesos distintos conforme a complexidade da proposta.
- acompanhamento dos testes no contexto solicitado no projeto integrador.

##### 5.3 Estratégias de Recuperação:

A recuperação das atividades somativas será realizada através de comentários, correção e discussão sobre os erros mais cometidos e sobre as possíveis soluções, em sala de aula. Um exercício adicional será aplicado ao final do semestre, se necessário segundo os resultados da classe, para substituição da menor nota dentre as obtidas nas atividades somativas do semestre.

*Rodapé:* `03/08/2026 13:19:30` | `Pagina 3 de 4`

---

### Página 4

**PONTÍFICIA UNIVERSIDADE CATÓLICA DE CAMPINAS**  
**PLANO DE ENSINO DA DISCIPLINA - 2026/2**

- **Curso:** 21813 - ENGENHARIA DE SOFTWARE
- **Disciplina:** 12544 - FUNDAMENTOS E TÉCNICAS DE VERIFICAÇÃO E VALIDAÇÃO DE SOFTWARE

*(Continuação do item 5.3 Estratégias de Recuperação):*

A nota de prova/teste individual poderá ser substituída por outra obtida em prova/teste substitutiva, aplicada logo após os comentários e revisão da nota.

#### 6. BIBLIOGRAFIA BÁSICA

- DELAMARO, Márcio Eduardo; MALDONADO, José Carlos; JINO, Mario (Org). **Introdução ao teste de software**. 2. ed. Rio de Janeiro, RJ: Elsevier, 2016. xii, 430 p. (Série Sociedade brasileira de computação). ISBN 9788535283525 (broch.).
- VINCENZI, Auri Marcelo Rizzo et al. **Automatização de teste de software com ferramentas de software livre**. Rio de Janeiro: Elsevier, 2018. xiv, 241p. (SBC - Sociedade Brasileira de Computação). ISBN 97885352687288 (broch.).
- PRESSMAN, Roger S. **Engenharia de software: uma abordagem profissional**. Porto Alegre, RS: AMGH, 2016. 940 p. ISBN 9788580555332 (broch.).

#### 7. BIBLIOGRAFIA COMPLEMENTAR

- BEIZER, Boris. **Black-box testing: techniques for functional testing of software and systems**. New York: John Wiley & Sons, 1995. 293 p. ISBN 0471120944.
- BASTOS, Aderson et al. **Base de conhecimento em teste de software**. 3. ed. São Paulo, SP: Martins Fontes, 2012. 263 p. ISBN 9788580630534 (broch.).
- TIAN, Jeff. **Software quality engineering : Testing, quality assurance, and quantifiable improvement**. Hoboken, N. J.: Wiley, c2005. 1 online resource (xxvi, 412 ISBN 0471722324 (electronic bk.) Disponível em: `<http://ieeexplore.ieee.org/servlet/opac?bknumber=5988897>`. Acesso em:18 agosto 2020.
- BOURQUE, Pierre; FAIRLEY, R. E. (Ed.). **Guide to the software engineering body of knowledge: version 3.0 SWEBOK**. Piscataway: IEEE Computer Society, 2014. 1v. (não paginado) ISBN 9780769551661 (broch.).
- EVERETT, Gerald D.,; MCLEOD, Raymond. **Software testing : testing across the entire software development life cycle**. [Piscataway, NJ]: IEEE Press; Hoboken, N.J.: Wiley-Interscience, c2007. 1 online resource (xv, 261 p

#### 8. INFRAESTRUTURA E INSTALAÇÕES

- Sala de aula equipada, preferencialmente sala de aula flexível.
- Uso eventual de LABI.
- Ambiente CANVAS

*Rodapé:* `03/08/2026 13:19:30` | `Pagina 4 de 4`


---


# 1. Aula 01 — Introdução a SQM e Verificação e Validação (V&V)

## 1 – Introdução ao Teste de Software: Verificação e Validação

> **Fonte:** `01. Introdução SQM e V&V_.pdf` (9 páginas PDF, 18 slides)  
> **Instituição:** PUC-Campinas  
> **Docente:** Profs. Ivan Granja  

---

### Slide 1

**PUC CAMPINAS**  
*Pontifícia Universidade Católica*

**1 – Introdução ao Teste de Software**  
**Verificação e Validação**

*Profs. Ivan Granja*

**Descrição da ilustração (canto superior direito):**  
Conjunto de 4 peças de quebra-cabeça representando elementos do processo de qualidade e teste de software:
1. Peça superior esquerda com textos impressos sobre documentação de testes (como *Test Plan*, *Test Case*, *Accept*, etc.).
2. Peça superior direita mostrando uma profissional ao computador, uma joaninha vermelha (representando um *bug*) e balões/etiquetas com fases de teste (*System test*, *Integration test*, *System testing*, *Validation testing*, *Integration testing*, *Unit testing*).
3. Peça inferior esquerda com ilustração de bonecos/profissionais examinando uma engrenagem com pontos de interrogação.
4. Peça inferior direita com uma pilha de camadas/círculos representando as etapas do desenvolvimento: *Requirements*, *Design*, *Code*, *Testing*.

---

### Slide 2

**Qualidade de Software** *(Slide 2)*

- Qualidade, no sentido amplo, é conceito vasto, controverso e propenso à diferentes visões, cf. o observador enxerga este “fenômeno/conceito”.

- A qualidade de software em geral refere-se:
  - Às características desejáveis do produto (a construir/construído)
  - A medida em que um produto em particular possui tais características desejáveis
  - As técnicas, métodos, processos e ferramentas usadas para atingir tais características

---

### Slide 3

**Qualidade de Software** *(Slide 3)*

- O engenheiro de software deve entender conceitos, características e o valor da qualidade
  - Em sentido contrário, também entender o custo da não qualidade

- Também entender como aplicar tudo isso nos processos de desenvolvimento e manutenção de software.

- Ademais, entender como fazer a gestão e gerenciar todos os aspectos da qualidade de software (**SQM – Software Quality Management**)

---

### Slide 4

**SQM - Um Framework “guarda-chuva”** *(Slide 4)*

**Descrição do diagrama:**  
Diagrama em formato de triângulo invertido (amarelo) representando o framework **SQM** (título centralizado no topo do triângulo):
- **Rótulos nos três lados/vértices externos do triângulo:**
  - Canto superior esquerdo: **Normas e Padrões**
  - Canto superior direito: **Métodos e Procedimentos**
  - Vértice inferior: **Convenções e Especificações**
- **Conteúdo interno do triângulo (6 círculos verdes dispostos de cima para baixo):**
  - Linha superior (3 círculos): **Teste**, **SQA**, **SQC**
  - Linha intermediária (2 círculos): **SQP**, **PCD/SPI**
  - Linha inferior (1 círculo): **GCVS e CI/CD**

---

### Slide 5

**Software Quality Assurance - SQA** *(Slide 5)*

- Para começar: Garantia de Qualidade de Software (SQA) **não é sinônimo** de teste de software, mas teste é engrenagem fundamental de SQA/SQM.
- SQA é o conjunto de atividades que definem e avaliam a adequação dos processos de software para prover evidências que estabeleçam confiança de que os processos são apropriados e produzem produtos de software de qualidade adequada e aderente aos fins pretendidos. [SweBok 3ªEd 2014]
- SQA é fundamental em diversas funções organizacionais, inclusive no desenv. de software
- **Processo de Software** = ferramentas + métodos + técnicas + pessoas

---

### Slide 6

**Software Quality Control - SQC** *(Slide 6)*

- Controle de Qualidade de Software (SQC) é o conjunto de atividades que examinam artefatos específicos do projeto (documentos e executáveis) para determinar se estão em conformidade com os padrões estabelecidos no processo/métodos (incluindo requisitos, restrições, contratos e planos). [SweBok 3ª Ed 2014]

- Avaliam artefatos intermediários ou finais.
  - **Finais** são **dinâmicos**, ou seja, executáveis
  - **Intermediários** são **estáticos**: planos, modelos, especificações, diagramas, programas ou algortimos “em papel” etc..

---

### Slide 7

**Conceito Fundamental para SQA e SQC: Análise Estática vs. Dinâmica** *(Slide 7)*

- **Existem duas categorias de atividades na engenharia de software associadas à qualidade: As estáticas e as dinâmicas**

- **Atividades de Análise Estática:** *(chave à direita: "Durante todo o processo")*
  - Não envolve execução da aplicação/produto
    - Inspeções, Revisões, *walkthrougs*, *peer-reviews*
  - Pode (e deve) ser aplicada durante todo o processo
  - Foco: *Quality Assurance* e *Quality Control* (QA e QC)
  - Objetivo: detectar **defeitos**

- **Atividades de Análise Dinâmica:** *(chave à direita: "Durante os “n” ciclos de execução de testes e evidência das falhas")*
  - Envolve a execução (mesmo parcial) da aplicação
    - Teste e Simulação
  - Exige um *release* ou um no mínimo um executável
  - Foco: *Quality Control* (QC) e QA em menor escala
  - Objetivo: Expor **Falhas**

---

### Slide 8

**Modelo em V – Ideal para o Teste de Software** *(Slide 8)*

**Descrição do diagrama (Modelo em V):**  
Diagrama em formato de letra **V** conectando as fases de especificação/construção (lado esquerdo, descendente) às fases de teste (lado direito, ascendente):

1. **Lado esquerdo (descendente) — Seta verde descendente: "Preparação do Teste":**
   - **Definição e Análise: *Modelos Lógicos*** (agrupa por chave os dois níveis superiores):
     - **Requisitos Não Funcionais e Restrições**
     - **Requisitos Funcionais** *(Obtidos c/ o Usuário)*
   - **Projeto: *Modelos Físicos***:
     - **Arquitetura da Aplicação**
2. **Vértice inferior:**
   - **Implementação: *Código*** (à esquerda do vértice) $\leftrightarrow$ **Teste de Unidade** (à direita do vértice)
3. **Lado direito (ascendente) — Seta verde ascendente: "Execução do Teste":**
   - **Teste de Integração** (correspondente à *Arquitetura da Aplicação*)
   - **Teste de Aceitação** *(homologação funcional)* (correspondente aos *Requisitos Funcionais*)
   - **Teste de Sistema** *(homologação da aplicação / produto)* (correspondente aos *Requisitos Não Funcionais e Restrições*)
4. **Ligações horizontais (setas pontilhadas da esquerda para a direita):**
   - Entre *Requisitos Não Funcionais e Restrições* e *Teste de Sistema*: **Planos de Teste**
   - Entre *Requisitos Funcionais* e *Teste de Aceitação*: **Planos de Teste**
   - Entre *Arquitetura da Aplicação* e *Teste de Integração*: **Planos**

---

### Slide 9

**Modelo em V – Ideal para o Teste de Software** *(Slide 9)*

**Descrição do diagrama:**  
Mesmo diagrama do Modelo em V apresentado no Slide 8 (`Definição e Análise: Modelos Lógicos` / `Requisitos Não Funcionais e Restrições` / `Requisitos Funcionais (Obtidos c/ o Usuário)` / `Projeto: Modelos Físicos` / `Arquitetura da Aplicação` / `Implementação: Código` / `Teste de Unidade` / `Teste de Integração` / `Teste de Aceitação (homologação funcional)` / `Teste de Sistema (homologação da aplicação / produto)` / setas `Planos de Teste`, `Planos` / setas verdes `Preparação do Teste` e `Execução do Teste`), com o acréscimo de um destaque em forma de elipse cinza sobre os dois níveis superiores do braço direito (**Teste de Sistema** e **Teste de Aceitação**) contendo o texto em destaque:

- **TESTE END-TO-END**
- **E-2-E**
- **De PONTA A PONTA**

---

### Slide 10

**Teste de Software - Definição** *(Slide 10)*

- Teste de Software é o processo de executar um programa com o **objetivo de encontrar erros** e portanto, indicar a **presença de defeitos**; ou, falhando nesse objetivo, **aumentar a confiança** de que o programa está correto.
  - Examina-se o comportamento de um produto (software) através de sua execução com um conjunto de dados de amostras pertencentes ao domínio de entrada desse produto

- Teste obriga a existência de um produto (artefato) final, ou seja programa em execução (“dinâmico”)

---

### Slide 11

**A Pirâmide do Teste** *(Slide 11)*

**Descrição do diagrama:**  
Pirâmide azul dividida horizontalmente em três camadas, acompanhada de indicadores visuais nas laterais e nas extremidades superior e inferior:

- **Barra superior (associada a um ícone de tartaruga no canto superior esquerdo):**
  - **Mais Demorado** | **Automação Mais Trabalhosa** | **Maior Custo por Teste $$$**
- **Barra inferior (associada a um ícone de Papa-Léguas no canto inferior esquerdo):**
  - **Mais Rápido** | **Mais Fácil Automação** | **Menor Custo por Teste $**
- **Setas verticais duplas** nas laterais esquerda e direita indicando a variação entre a base e o topo.
- **Camadas da pirâmide (de cima para baixo):**
  1. **Topo:** `End-to-End` — $(10^N \text{ of 1m Web Tests})$
  2. **Meio:** `Integration` — $(10^{N+1} \text{ of 1s Service Tests})$
  3. **Base:** `Unit` — $(10^{N+2} \text{ of 1ms of Code Tests})$
- **Divisão por abordagem (linha tracejada vermelha entre *Integration* e *Unit*):**
  - Acima da linha tracejada (*End-to-End* e *Integration*): **Black Box**
  - Abaixo da linha tracejada (*Unit*): **White Box**

**Fonte:** `https://dev.to/gpiress/como-seguir-a-piramide-de-testes-a94`

---

### Slide 12

**A Pirâmide do Teste** *(Slide 12)*

**Descrição da composição visual:**  
O slide apresenta três miniaturas da Pirâmide do Teste (com as mesmas camadas *End-to-End*, *Integration*, *Unit* e divisão *Black Box* / *White Box* do Slide 11), destacando uma camada em amarelo em cada uma e detalhando suas características:

1. **Camada destacada: `End-to-End` (pirâmide no canto superior direito):**
   - Conduzido na interface visível (UI/UX) pelos que conhecem requisitos e processos que o SW trata e implementa
   - Automação complexa, muitos testes ainda são manuais
   - Verificação meticulosa de resultados
   - Caixa Preta

2. **Camada destacada: `Integration` (pirâmide ao centro à esquerda):**
   - Nível Arquitetural – Foco na Integrações
   - Automação menos Simples
   - Verificação mais exigente Resultados
   - Caixa Preta (em essência) c/ apoio caixa-branca

3. **Camada destacada: `Unit` (pirâmide no canto inferior direito):**
   - Conduzido pelo Desenvolvedor
   - Automação Simples
   - Verificação de Rápida de Resultados
   - Caixa Preta nas complexidades, mas caixa Branca (em essência)

---

### Slide 13

**Conceitos Fundamentais: V&V – Verificação e Validação** *(Slide 13)*

- Verificação e Validação referem-se a conjuntos distintos de atividades da Engenharia de Software

- Freqüentemente os termos são “confundidos” ou usados como sinônimos

---

### Slide 14

**Conceitos Fundamentais — V&V** *(Slide 14)*

#### **Verificação**

- Processo de avaliar um sistema ou componente para determinar se o que foi produzido em uma determinada etapa satisfaz as condições impostas (especificações) de tal fase

*Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

---

### Slide 15

**Conceitos Fundamentais — V&V** *(Slide 15)*

#### **Verificação**

- Processo para assegurar correção, completitude (completeza) e consistência do produto implementado, em cada fase e entre fases consecutivas do ciclo de desenvolvimento de software.

*Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

---

### Slide 16

**Conceitos Fundamentais — V&V** *(Slide 16)*

#### **Validação**

- Processo de avaliação de um sistema ou componente durante (ou no final) de uma fase da Engenharia de Software, de modo a determinar de o software satisfaz aos requisitos.

*Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

---

### Slide 17

**Conceitos Fundamentais — V&V** *(Slide 17)*

#### **Validação**

- Atividades que tem como objetivo assegurar que o software foi construído em conformidade com os requisitos desejados pelo usuário.

*Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

---

### Slide 18

**Resumo Conceitual – Foco de V&V** *(Slide 18)*

- **Verificação:** Estamos construindo o software da maneira correta?

- **Validação:** Estamos construindo o software correto (aquele que é desejado pelo usuário)?


---


# 2. Aula 02 — Conceitos de Falhas, Defeitos, Erros e Bugs / Custo de Correção

## 2 – Conceitos de Falhas, Erro e Defeitos / Custo da Correção de Defeitos

> **Fonte:** `02. Falhas Defeitos Erros e Bugs.pdf` (6 páginas PDF, 11 slides)  
> **Instituição:** PUC-Campinas  
> **Disciplina:** Verificação e validação de Software  
> **Docente:** Profs. Ivan Granja  

---

### Slide 1

**PUC CAMPINAS**  
*Pontifícia Universidade Católica*

**2 – Conceitos de Falhas, Erro e Defeitos**  
**Custo da Correção de Defeitos**

*Profs. Ivan Granja*  
*Verificação e validação de Software*

**Descrição da ilustração (canto superior direito):**  
Conjunto de 4 peças de quebra-cabeça representando atividades de teste e qualidade de software (mesma ilustração de capa da Aula 01: documentação de testes, joaninha/*bug* com tipos de teste, profissionais examinando engrenagem e camadas *Requirements / Design / Code / Testing*).

---

### Slide 2

**Ajuste de conceitos** *(Slide 2)*

- Os termos erro e defeito são sobrecarregados na qualidade de software, sendo empregados erradamente como sinônimos.

- Sem contar os inúmeros “apelidos” deste mesmo conceito genérico: deu pau, *bug*, tá bugado, tá zoado.

- Por isso, deve-se começar revendo esta conceituação, diferenciando os significados reais e corretos de cada termo.

---

### Slide 3

**Conceitos Fundamentais** *(Slide 3)*

- **Erro (*computational error*):** Diferença entre o valor obtido (computado, medido, observado) e o valor esperado (especificado ou que se supõe seja o correto)
- **Erro Humano ou Engano (*mistake*):** Atividade humana executada equivocadamente e que resultará incorretamente. (em última instância, resultará em falhas no software)
- **Defeito (*fault*):** Imperfeição ou deficiência em um artefato, levando-o a não atingir expectativas e/ou requisitos. É a representação, em algum artefato do software, do erro humano cometido

*Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

---

### Slide 4

**Conceitos Fundamentais** *(Slide 4)*

- **Falha (*failure*):** Resultado produzido fora da faixa de limite aceitáveis, perceptível pelo usuários, obtido da execução de um sistema (ou parte, componente)
  *Fonte: IEEE Std 729, Standard Glossary of Software Engineering Terminology*

- Um (ou mais) defeito(s) contido(s) no código fonte compilado, sozinho ou em uma sequencia, quando computado(s) com valores específicos de entrada de dados, ocasiona(m) falha(s) no software. É a definição formal de ***bug***.
  - Pode estar relacionado a um passo, processo e/ou dados incorretamente acondicionados no programa ou outras estruturas do software.

---

### Slide 5

**Resumo** *(Slide 5)*

**Descrição do diagrama/fluxo conceitual:**  
Sequência causal que relaciona os conceitos fundamentais (com os termos-chave destacados em vermelho):

1. **Erro Humano** produz o **Defeito**
2. que gera uma diferença entre o $\left\{ \begin{array}{c} \text{Esperado} \\ \updownarrow \\ \text{Obtido} \end{array} \right.$ *(representado por uma chave e uma seta vertical bidirecional entre "Esperado" e "Obtido")*
3. denominado de **Erro** cuja manifestação
4. perceptível é chamada de **Falha** *(palavra "Falha" destacada dentro da lente de uma lupa)*

---

### Slide 6

**Relação entre Falhas e Defeitos (bugs)** *(Slide 6)*

- A relação entre **falha** e **defeitos (*bugs*)** pode ser `1:1`, `1:N` ou `N:1`

Ex:
```c
print (a / x);
```
$\rightarrow$ pode gerar falha (ou não)

- Uma falha pode ser provocada por diferentes bugs ou por diferentes sequencias especificas de linhas de código

---

### Slide 7

**Relação entre Falhas e Defeitos (bugs)** *(Slide 7)*

Analise o código a seguir, verificando que ele pode nem sequer provocar uma falha.  
Mas a manifestação da falha se deve a qual *bug*?

```c
i=0; x=1000;
While (x > 10 || i < 10)
{   x=random(10..20);//gera numero de 10 a 20
    print (a / (x=x-10));
    i++; }
```

- Defeitos (bugs) podem não produzir falhas, sem os dados de entrada que levem a isso, ou por mascaramento (um defeito esconde/oculta outro)

---

### Slide 8

**Conceito Fundamental para SQA e SQC: Análise Estática vs. Dinâmica** *(Slide 8)*

- **Existem duas categorias de atividades na engenharia de software associadas à qualidade: As estáticas e as dinâmicas**

- **Atividades de Análise Estática:** *(chave à direita: "Durante todo o processo")*
  - Não envolve execução da aplicação/produto
    - Inspeções, Revisões, *walkthrougs*, *peer-reviews*
  - Pode (e deve) ser aplicada durante todo o processo
  - Foco: *Quality Assurance* e *Quality Control* (QA e QC)
  - Objetivo: detectar **defeitos**

- **Atividades de Análise Dinâmica:** *(chave à direita: "Durante os “n” ciclos de execução de testes e evidência das falhas")*
  - Envolve a execução (mesmo parcial) da aplicação
    - Teste e Simulação
  - Exige um *release* ou um no mínimo um executável
  - Foco: *Quality Control* (QC) e QA em menor escala
  - Objetivo: Expor **Falhas**

---

### Slide 9

**Custo de Correção de Erros em Software** *(Slide 9)*

**Descrição do gráfico (Curva de Boehm):**  
Gráfico em escala logarítmica relacionando a fase do ciclo de vida em que o erro é detectado/corrigido com o custo relativo de correção:

- **Eixo vertical (`Relative cost to fix error`):** escala logarítmica com marcações em `1`, `2`, `5`, `10`, `20`, `50`, `100`, `200`, `500`, `1000`.
- **Eixo horizontal (fases do desenvolvimento):** `Requirements`, `Design`, `Code`, `Development test`, `Acceptance test`, `Operation`.
- **Séries plotadas:**
  - **Larger software projects** (parte superior do gráfico):
    - Triângulos ($\triangle$): `IBM-SSD`
    - Quadrados ($\square$): `GTE`
    - Círculo preenchido ($\bullet$) com barras verticais indicando o intervalo `80%` a `20%`: `Median (TRW survey)`
    - Círculos abertos ($\circ$) ligados por linha: `SAFEGUARD`
  - **Smaller software projects** (parte inferior direita):
    - Elipses alongadas verticais ($\bigcirc$): `[Boehm, 1980]`
- **Tendência observada:** A curva cresce exponencialmente (linearmente em escala logarítmica) desde `Requirements` (custo relativo próximo de $1$ a $5$) passando por `Design` ($\approx 3$–$7$), `Code` ($\approx 10$), `Development test` ($\approx 15$–$30$), `Acceptance test` ($\approx 20$–$80$), até `Operation` ($\approx 40$–$1000$).

**Fonte:** `B.B.Bohem, in Software Engineering Economics i(fig. 4.2, pag.. 40)`

---

### Slide 10

**Modelo V – Vamos Relembrar........** *(Slide 10)*

**Descrição do diagrama:**  
Mesmo diagrama do Modelo em V (Slide 8 da Aula 01), com o acréscimo de dois ícones em formato de estrela/explosão nas bases esquerda e direita:

- **Lado esquerdo (descendente):**
  - `Definição e Análise: Modelos Lógicos` (`Requisitos Não Funcionais e Restrições`; `Requisitos Funcionais (Obtidos c/ o Usuário)`)
  - `Projeto: Modelos Físicos` (`Arquitetura da Aplicação`)
  - Seta descendente verde associada ao ícone azul **Atividades Estáticas**
- **Vértice inferior:**
  - `Implementação: Código` $\leftrightarrow$ `Teste de Unidade`
- **Lado direito (ascendente):**
  - `Teste de Integração`
  - `Teste de Aceitação (homologação funcional)`
  - `Teste de Sistema (homologação da aplicação / produto)`
  - Seta ascendente verde associada ao ícone verde-limão **Atividades Dinâmicas**
- **Ligações horizontais pontilhadas:** `Planos de Teste`, `Planos de Teste`, `Planos`.

---

### Slide 11

**Modelo V – Vamos Relembrar........** *(Slide 11)*

**Descrição visual:**  
O diagrama do Modelo em V do Slide 10 aparece ao fundo coberto por uma caixa vermelha semitransparente em primeiro plano, destacando a mensagem central:

**Controle de Qualidade em todo o processo**
- **Atividades Estáticas (revisões)**
- **e Atividades Dinâmicas (teste)**

**Quanto mais cedo um erro for descoberto, menor será o custo de consertar o defeito introduzido**

**Minimizar o tempo entre a inserção do defeito e a percepção de sua existência**


---


# 3. Aula 03 — Conceitos e Fundamentos de Teste de Software

## 03 – Conceitos e Fundamentos de Teste de Software

> **Fonte:** `03. Conceitos e Fundamentos de Teste de Software.pdf` (13 páginas PDF, 25 slides)  
> **Instituição:** PUC-Campinas  
> **Disciplina:** Verificação e validação de Software  
> **Docente:** Profs. Ivan Granja  

---

### Slide 1

**PUC CAMPINAS**  
*Pontifícia Universidade Católica*

**03 – Conceitos e Fundamentos de Teste de Software**

*Profs. Ivan Granja*  
*Disciplina: Verificação e validação de Software*

**Descrição da ilustração (canto superior direito):**  
Conjunto de 4 peças de quebra-cabeça representando atividades de teste e qualidade de software (documentação de testes, joaninha/*bug* com tipos de teste, profissionais examinando engrenagem e camadas *Requirements / Design / Code / Testing*).

---

### Slide 2

**Teste de Software - Definição** *(Slide 2)*

- Teste de Software é o processo de executar um programa com o **objetivo de encontrar erros** e portanto, indicar a **presença de defeitos**; ou, falhando nesse objetivo, **aumentar a confiança** de que o programa está correto.
  - Examina-se o comportamento de um produto (software) através de sua execução com um conjunto de dados de amostras pertencentes ao domínio de entrada desse produto

- Teste obriga a existência de um produto (artefato) final, ou seja programa em execução (“dinâmico”)

---

### Slide 3

**A Pirâmide do Teste** *(Slide 3)*

**Descrição do diagrama:**  
Pirâmide azul dividida horizontalmente em três camadas, acompanhada de indicadores visuais nas laterais e nas extremidades superior e inferior:

- **Barra superior (ícone de tartaruga à esquerda):**
  - **Mais Demorado** | **Automação Mais Trabalhosa** | **Maior Custo por Teste $$$**
- **Barra inferior (ícone de Papa-Léguas à esquerda):**
  - **Mais Rápido** | **Mais Fácil Automação** | **Menor Custo por Teste $**
- **Setas verticais duplas** nas laterais esquerda e direita indicando a variação entre os extremos.
- **Camadas da pirâmide (de cima para baixo):**
  1. **Topo:** `End-to-End` — $(10^N \text{ of 1m Web Tests})$
  2. **Meio:** `Integration` — $(10^{N+1} \text{ of 1s Service Tests})$
  3. **Base:** `Unit` — $(10^{N+2} \text{ of 1ms of Code Tests})$
- **Divisão por abordagem (linha tracejada vermelha entre *Integration* e *Unit*):**
  - Acima da linha: **Black Box** (*End-to-End* e *Integration*)
  - Abaixo da linha: **White Box** (*Unit*)

**Fonte:** `https://dev.to/gpiress/como-seguir-a-piramide-de-testes-a94`

---

### Slide 4

**A Pirâmide do Teste** *(Slide 4)*

**Descrição da composição visual:**  
Três miniaturas da Pirâmide do Teste destacando uma camada em amarelo por vez e listando suas características:

1. **`End-to-End` (pirâmide superior direita):**
   - Conduzido na interface visível (UI/UX) pelos que conhecem requisitos e processos que o SW trata e implementa
   - Automação complexa, muitos testes ainda são manuais
   - Verificação meticulosa de resultados
   - Caixa Preta

2. **`Integration` (pirâmide intermediária esquerda):**
   - Nível Arquitetural – Foco na Integrações
   - Automação menos Simples
   - Verificação mais exigente Resultados
   - Caixa Preta (em essência) c/ apoio caixa-branca

3. **`Unit` (pirâmide inferior direita):**
   - Conduzido pelo Desenvolvedor
   - Automação Simples
   - Verificação de Rápida de Resultados
   - Caixa Preta nas complexidades, mas caixa Branca (em essência)

---

### Slide 5

**Teste de Software – Sempre é bom recordar** *(Slide 5)*

- Teste de Software é o processo de executar um programa com o **objetivo de encontrar erros** e portanto, indicar a **presença de defeitos**; ou, falhando nesse objetivo, **aumentar a confiança** de que o programa está correto.
  - Examina-se o comportamento de um produto (software) através de sua execução com um conjunto de dados de amostras pertencentes ao domínio de entrada desse produto

- Teste obriga a existência de um produto (artefato) final, ou seja programa em execução (“dinâmico”)

---

### Slide 6

**Relembrando: O modelo V no teste de Software** *(Slide 6)*

**Enunciado destacado no topo:**  
**Execução do Teste** é uma **atividade Dinâmica**, que começa com a **preparação do teste**, durante as **atividades de ES que produzem resultados estáticos.**

**Descrição do diagrama (Modelo em V):**
- **Lado esquerdo (descendente):**
  - `Definição e Análise: Modelos Lógicos` (`Requisitos Não Funcionais e Restrições`; `Requisitos Funcionais (Obtidos c/ o Usuário)`)
  - `Projeto: Modelos Físicos` (`Arquitetura da Aplicação`)
  - Ícone em estrela azul: **Atividades de QC c/ produtos Estáticos**
  - Seta verde descendente: **Preparação do Teste *(gera planos de teste)***
- **Vértice inferior:**
  - `Implementação: Código` $\leftrightarrow$ `Teste de Unidade`
- **Lado direito (ascendente):**
  - `Teste de Integração`
  - `Teste de Aceitação (homologação funcional)`
  - `Teste de Sistema (homologação da aplicação / produto)`
  - Ícone em estrela verde-limão: **Atividades de QC produtos Dinâmicos**
  - Seta verde ascendente: **Execução do Teste *(usa os planos de teste)***
- **Ligações horizontais pontilhadas:** `Planos de Teste`, `Planos de Teste`, `Planos`.

---

### Slide 7

**Objetivos do Teste** *(Slide 7)*

- Executar o software com intenção de expor as falhas

- Teste bem sucedido é aquele que expõe falhas ainda não descobertas

- Teste **não serve para mostrar a ausência de defeitos**, mas sim **que eles estão presentes.**

---

### Slide 8

**Algumas Boas Práticas de teste de software** *(Slide 8)*

- **Planejar** o teste, adaptando-o ao contexto do projeto
- Elaborar casos e massas de teste e para entradas inválidas e inesperadas e supostamente impossíveis
  - Não projetar testes já partindo do princípio de que defeitos não serão revelados
- Atribuir atividades de planejamento, orçamento e definição de tempos/cronogramas a quem vive e conhece as dificuldades e realidade do teste
- Definir os resultados esperados
  - **Filosofando:** “Se não existirem expectativas, não existirão surpresas”
- **Gestão** do Teste (Riscos, Report e Correção de Falhas, coleta e uso de indicadores, etc.)

---

### Slide 9

**O que, quando e como testar?** *(Slide 9)*

**Descrição do diagrama:**  
Diagrama com três eixos ortogonais partindo de uma origem comum, respondendo às três perguntas fundamentais do teste:

1. **Eixo vertical (`O que testar`):**  
   *Conteúdo do Plano de Teste, Relacionados aos Requisitos/Elementos de Teste:*
   - Funcionalidades
   - Processo de Negócio
   - Desempenho
   - Carga e Volume
   - Segurança
   - Componentes
   - WEB Services
   - Classes
   - Programas

2. **Eixo horizontal à direita (`Como testar`):**  
   *Técnicas:*
   - Funcional (Cx. Preta) *(escrito `Cx. Preta` sem fechar parêntese no slide)*
   - Estrutural (Cx. Branca)

3. **Eixo diagonal inferior esquerdo (`Quando testar`):**  
   *Níveis:*
   - Em caixa roxa destacada com o rótulo **Progressão**:
     - Unidade
     - Integração
     - Sistema
     - Aceitação
   - Abaixo da caixa roxa:
     - Regressão

---

### Slide 10

**Os Requisitos/Objetos/Elementos de Teste** *(Slide 10)*

Resposta de: **O QUE TESTAR?**

**Requisitos/Objetos/Elementos de Teste:**

- Algo abstrato, mas que possa ser verificado, cujos detalhes podem ser obtidos nos documentos de requisitos (casos de uso, histórias, etc..), no design, arquitetura e/ou estrutural do software, ou mesmo do código. Às vezes, com as pessoas.....

- Infelizmente, podem não estar claramente explícitos pra a equipe ou nos documentos/modelos do projeto (mas deveriam....)
  - **indicador de baixa testabilidade!!**

---

### Slide 11

**Mais sobre os Requisitos/Objetos/Elementos de Teste** *(Slide 11)*

- **Elemento “estrutural” que é Requisito de Teste:**
  - Programa, Classe, WebService, Serviço/chamada REST, Componente, Integração entre itens estruturais.

- **Elemento “comportamental” que é Requisito de Teste:**
  - Regra de Negócio, Funcionalidade, história, especificação, cenário, serviço, processo, tempo de resposta, carga, etc.

- Variam conforme o **estágio (nível)** do teste:
  - **Unidade** = Módulo, Função, Classe, Programa
  - **Integração** = Elementos estruturais que se comunicam, ou possuem algum acoplamento
  - **Aceitação** = Funcionalidades, Cenários, Processos
  - **Sistema** = Usabilidade, Segurança, performance, estabilidade, carga.

---

### Slide 12

**Estágios (Níveis) de Teste** *(Slide 12)*

- Resposta de: **QUANDO TESTAR?**

- **Teste de Unidade**
  - Avaliação se cada unidade funciona de acordo com o que foi especificado
- **Teste de Integração**
  - Avaliação da arquitetura do software e seu funcionamento das unidades juntas e da interfaces entre elas

*(Os dois tópicos abaixo estão agrupados em um bloco cinza com o rótulo **TESTE END-TO-END** no canto superior direito do bloco):*

- **Teste de Aceitação** *(TESTE END-TO-END)*
  - Avaliação das satisfação dos requisitos do cliente, ou seja do que o software deve fazer e como funcionar.
  - A verificação é contra a especificação/necessidades do SW
  - A validação é na presença do cliente, conhecida na indústria como homologação
- **Teste de Sistema**
  - Por à prova (verificar) demais elementos/requisitos não funcionais da aplicação, em ambiente próximo ao de produção

---

### Slide 13

**Abordagens Técnicas para o Teste** *(Slide 13)*

Resposta de: **COMO TESTAR?**

**Técnicas de Teste estão em 3 categorias:**

- **Funcional (Caixa-Preta ou Black box):**
  - Método, através do qual, o testador deriva casos de teste baseado nas Especificações dos Requisitos

- **Estrutural (Caixa-Branca ou White box):**
  - Método, através do qual, o testador deriva casos de teste a partir da estrutura interna do software.

- **Baseada Mutação ou em Erros:**
  - Método através do qual , após a introdução de modificações num programa P, suposto correto, cria-se mutantes, que se executados resultarem em erro, pode-se dizer que P está correto

---

### Slide 14

*(Slide de transição)*

**Mais conceitos importantíssimos sobre TESTE DE SOFTWARE**

---

### Slide 15

**Mínima Conceitual - Teste de Software** *(Slide 15)*

**Descrição do diagrama (Modelo Entidade-Relacionamento conceitual):**  
Diagrama mostrando as entidades e suas associações com cardinalidades:

- **Produtos do Projeto** ($N$) $\longleftrightarrow$ `<Orientam a definição de>` $\longleftrightarrow$ ($N$) **Elementos / Requisitos de Teste**
- **Suite de Teste** ($N$) $\longleftrightarrow$ `<Organizam estrategicamente>` $\longleftrightarrow$ ($N$) **Casos de teste**
- **Casos de teste** ($N$) $\longleftrightarrow$ `<endereçam>` $\longleftrightarrow$ ($N$) **Elementos / Requisitos de Teste**
- **Casos de teste** ($1$) $\longleftrightarrow$ `<Detalham como>` $\longleftrightarrow$ ($1$) **Script de teste**
- **Massa de Dados** ($1..N$) $\longleftrightarrow$ `<Provêm dados>` $\longrightarrow$ liga-se ao relacionamento entre **Casos de teste** e `<Detalham como>` / **Script de teste**

---

### Slide 16

**Caso de Teste** *(Slide 16)*

- Conjunto de **entradas** e de **saídas** esperadas desenvolvido para verificar ou validar um objeto particular de uma aplicação (requisito de teste)

- Uma entidade identificável e associada a algum “comportamento” do software (requisito de teste). Possui um **conjunto de entradas** e uma lista de **saídas esperadas**

---

### Slide 17

**Caso de Teste** *(Slide 17)*

**Descrição dos diagramas do slide:**

1. **Diagrama superior (estrutura tabular do Caso de Teste):**
   - Um círculo preto **Requisito do Teste** aponta (seta amarela) para uma linha estruturada dividida em três blocos:
     - **Identificação do Caso de Teste** (branco)
     - **Entradas e seus Tipos** (`a`, `b`, `c`) (verde)
     - **Saída Esperada** (cinza)

2. **Diagrama inferior (fluxo conceitual do Caso de Teste):**
   - Pilha de cartões verdes (**Conjunto de valores de entrada**) aponta para o retângulo central **Caso de Teste**, que contém:
     - `Identificação`
     - `“template” associado a um comportamento (requisito de teste)`
     - `Tipificação das E/S, segundo o requisito de teste`
   - Do retângulo **Caso de Teste**, uma seta aponta para uma pilha de cartões cinzas (**valores de saídas esperadas**).

---

### Slide 18

**Massas de Dados** *(Slide 18)*

- Dados de Entrada são base p/ massas de Dados
  - Cada “linha” da massa deve indicar os dados de entrada + o(s) dado(s) de saída esperado(s)
- Geração da massa de dados é tão (ou mais) decisiva para exposição de falhas que os próprios casos de teste.
  - As massas de dados provocam mais (ou mesmo nível) de variações que os próprios casos de teste
- Massas de Dados devem ser sensíveis ao contexto
  - Um mesmo caso de teste, reaproveitado em duas suítes (ou para propósitos) distintas exigirá massa de dados para cada contexto.

---

### Slide 19

**Caso de Teste e Massa de Massa de Dados** *(Slide 19)*

**Descrição da estrutura tabular superior (Caso de Teste + Massa de Dados):**  
Um círculo preto **Requisito do Teste** aponta (seta amarela) para o cabeçalho do Caso de Teste, logo abaixo do qual está a tabela **Massa De Dados**:

| Massa De Dados | Identificação do Caso de Teste | Entrada `a` | Entrada `b` | Entrada `c` | Saída Esperada |
| :--- | :---: | :---: | :---: | :---: | :---: |
| | `1` | `dado 1` | `dado 2` | `dado 3` | `X` |
| | `2` | `....` | `.....` | `....` | `Y` |
| | `...` | `....` | `....` | `....` | `Z` |
| | `N` | `.....` | `....` | `.....` | `K` |

**Quadro à esquerda — Condições de teste:**  
**Condições de teste** são recursos e/ou situações (técnicas ou não) que precisam ser satisfeitas para começar ou encerrar o teste:
- Pessoas-chave
- Ambiente
- deploy
- código pronto
- hardware
- B. de dados

**Diagrama inferior (fluxo conceitual ampliado):**  
Pilha de cartões verdes (**Conjunto de valores de entrada**) $\rightarrow$ retângulo **Caso de Teste** (`Identificação`; `“template” associado a um comportamento (requisito de teste)`; `Tipificação das E/S, segundo o requisito de teste`; **condições de teste**; **massa de dados**) $\rightarrow$ pilha de cartões cinzas (**valores de saídas esperadas**).

---

### Slide 20

**Resumido, sobre os casos de teste e massa de dados** *(Slide 20)*

- Identificação e histórico de execução
- Rastreabilidade para o (e do) requisito/objeto/elemento
- Conjunto de Entradas + Saídas Esperadas (em geral dados)
- As E/S variam de acordo com o **tipo de requisito/objeto/elemento** ao qual o caso está associado:
  - **Tipos de Entrada** = Dados, eventos, pré-condições, etc.
  - **Tipos de Saída** = Valores Calculados, mensagens, Dados incluídos no banco de dados, carga de nova tela/formulário, pós-condições, etc.
- Condições do Teste (Pré e/ou Pós): Recursos necessários para executar ou verificar o resultados
- São preparados em conformidade com as técnicas de projeto de casos teste apropriadas
- Serve de base para diversas atividades do teste, como verificação dos resultados obtidos, análise de cobertura, etc.

---

### Slide 21

**Suite de Teste de Software** *(Slide 21)*

- Agrupamento de Casos de Teste, incluindo as condições que serão necessárias para sua execução, organizados por critérios específicos que forem definidos no planejamento do teste
  - Valores Válidos (teste positivo)
  - Valores Inválidos (teste negativo)
  - Cenários Principais das Histórias
  - Segurança, *timeout*, tempo de resposta, etc...
- Conjunto de Suites de teste formam um mapa de suites
- A primeira versão do Mapa de suites deve ser definido no planejamento e pode (ou deve) ser refinado no percurso do projeto

---

### Slide 22

**Scripts de Teste** *(Slide 22)*

- Tradução de um caso de teste em uma sequência de passos, prontas para o teste:
- Rastreabilidade (de e para) o caso de teste

- **Script Manual:** Guia passo a passo para o testador (como o script de uma cena de filme)

- **Script Automatizado:** um programa escrito em uma linguagem/padrão de *script* ou de automação de teste que permitirá sua execução automática, sem intervenção humana

---

### Slide 23

**Oráculo** *(Slide 23)*

(s.m) 1.(...) 2.(...) 3. Palavra, sentença ou decisão inspirada, infalível, ou que tem grande autoridade. 4. Pessoa cuja palavra ou conselho tem muito peso ou inspira absoluta confiança.

- Oráculo aponta, **adiantadamente**, a saída esperada (de cada instância de um caso de Teste)
- Filosofando: “Se não houver expectativas não haverá frustrações ”

---

### Slide 24

**Que é o Oráculo no Teste?** *(Slide 24)*

**Descrição do diagrama:**  
Diagrama comparando as entradas e saídas de duas caixas centrais: **Test Oracle** (acima) e **System Under Test** (abaixo):

- **Entradas à esquerda (enviadas simultaneamente para *Test Oracle* via setas vermelhas e para *System Under Test* via setas pretas/verdes):**
  - `Test Inputs`
  - `Precondition Data`
  - `Precondition Program State`
  - `Environmental Inputs`
- **Saídas à direita:**
  - Do **Test Oracle** (setas vermelhas, em vermelho):
    - `Test Results`
    - `Postcondition Data`
    - `Postcondition Program State`
    - `Environmental Results`
  - Do **System Under Test** (setas pretas, em preto):
    - `Test Results`
    - `Postcondition Data`
    - `Postcondition Program State`
    - `Environmental Results`

---

### Slide 25

**O Oráculo na Atividade de Teste** *(Slide 25)*

**Descrição do diagrama:**  
Fluxograma da atividade de teste envolvendo o oráculo:

1. Retângulo `P` $\xrightarrow{\text{input}}$ círculo `test strategy`
2. De `test strategy` saem dois fluxos de `subset of input`:
   - Fluxo superior: $\xrightarrow{\text{subset of input}}$ retângulo `oracle` $\xrightarrow{\text{expected output}}$ círculo `compare`
   - Fluxo inferior: $\xrightarrow{\text{subset of input}}$ retângulo `P` $\xrightarrow{\text{real output}}$ círculo `compare`
3. Do círculo `compare` sai o resultado final $\rightarrow$ `test results`.

**Fonte:** `H. Van Vilet, in Software Engineering - principles and Practice (fig 13.3, pag. 320)`


---


# 4. Aula 05 — Técnicas de Teste Caixa-Preta (Visão Geral, BVA e Tabelas de Decisão)

## 05 – Técnicas de Teste de Software: Particionamento de Equivalência, BVA e Tabelas de Decisão

- **Instituição:** PUC-Campinas (Pontifícia Universidade Católica)
- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e Validação de Software
- **Total de páginas:** 18 (36 slides, 2 slides por página)

---

### Página 1

#### Slide 1

**PUC CAMPINAS** — *Pontifícia Universidade Católica*

> **[Descrição visual]:** Capa da aula contendo o logotipo da PUC-Campinas à esquerda e, à direita, uma colagem em formato de peças de quebra-cabeça sobre testes de software (com rótulos em inglês como *Acceptance*, *Integration test*, *System testing*, *Validation testing*, *Testing*, *Code*, *Design*, *Requirements*, além de ilustrações de uma joaninha/bug, uma testadora ao computador e um personagem diante de monitores).

## 05 – Técnicas de Teste de Software
### Particionamento de Equivalência, BVA e Tabelas de Decisão

*Profs. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

#### Slide 2

**PUC CAMPINAS**

## Particionamento de Equivalências

---

### Página 2

#### Slide 3 — Particionamento de Equivalências

- **Princípios da Técnica**
  - Para cada dados de entrada, testar um valor representativo de uma classe (ou partição) de equivalência, pois o comportamento é equivalente a outros valor da mesma classe de dados.
    - Traduzindo: Não repetir dados de teste equivalentes
  - Uma Classe é, para cada entrada do objeto de teste, uma partição do domínio (valores válidos)
    - Mesmo princípio vale para fora do domínio (valores inválidos)
- **Exemplo: Variável Média (aqui na Universidade)**
  - **Domínio:** $x \ge 0$ e $x \le 10$ (valores válidos $[0..10]$)
    - Pode ser dividido em duas classes (partições válidas)
    - $[0..5) \rightarrow$ Nota de reprovação; $[5..10] \rightarrow$ nota de aprovação
  - Há duas classes fora do domínio (partições inválidas)
    - $x > 10 \rightarrow$ nota superior ao limite e $x < 0 \rightarrow$ nota inferior a $0$

---

#### Slide 4 — Particionamento de Equivalências

- **Mecanização da Técnica**
  - Dividir o domínio de entrada do objeto do teste em classes de dados (Classes/partições de Equivalência)
  - Gerar os dados de teste a partir das classes de equivalência e de um critério de seleção claro
  - Dividir também o Domínio de Saída em classes/partições de equivalência e gerar uma tabela que relaciona as classes de entrada com as de saída

- **Principal aplicação da técnica**
  - Geração de Diversidade de Massa de Dados

---

### Página 3

#### Slide 5 — Particionamento de Equivalências

- **Etapas da Técnica:**
  1. Identificar classes/partições de equivalência de entrada
     - De cada variável de entrada do requisito/objeto de teste
  2. Refinar as classes/partições de Entrada em menores
     - Segundo informações coletadas nos requisitos
  3. Identificar as classes/partições de Saída
     - Para cada saída geradas pelo requisito/objeto de teste
  4. Refinar as Classes/partições de Saída
     - Segundo as regras de processamento das entradas em saídas
  5. Relacionar as Classes de Entrada e de Saída
     - Quais são as combinações de classe/partições das várias entradas que geram quais classes/partições de saída
  6. Definir os dados de teste
     - Valores efetivos de entradas da massa

---

#### Slide 6 — Particionamento de Equivalências

- **Etapa1: Identificar as Classes/partições de Equivalência**
  - Identificar, através da especificação do objeto do teste, as classes de equivalência
  - Caracterizar pelo menos 2 grupos de valores de entrada:
    - Válidas: Valores Esperados pelo programa
    - Inválidas: Entradas Inválidas ou inesperadas

**Etapa 2: Refinar Classes/partições de Entrada**
- Se os requisitos indicarem que dados de uma classe obtida na etapa 1 são tratados de forma diferente pelo programa, divida esta classe em menores.
  - Especificação é fundamental para tomada desta decisão
- Particionar Classes cujos atributos são considerados elementos chave para o requisito/objeto do teste

---

### Página 4

#### Slide 7 — Particionamento de Equivalências

**Etapa 1: (Continuação)**

- Classes Geradas por Tipo da Entrada

| Tipo da Entrada | Válida | Inválida |
| :--- | :---: | :---: |
| **Intervalo** | 1 | 1 ou 2 |
| ***Valor (ponto)*** | 1 | 1 |
| ***Lógica*** | 1 | 1 |
| ***Conjunto*** | 1 | 1 |

---

#### Slide 8 — Particionamento de Equivalências

**Etapa 3: Identificar Classes/partições de Saída**
- Mapear todas as possíveis classes de saídas geradas pelo requisito/objeto/elemento sob teste

**Etapa 4: Refinar as Classes/partições de Saída**
- Verificar subdivisão das classes de saída em menores
  - Ex: Códigos de erro e mensagens podem ser desmembrados.

**Etapa 5: Relacionar Classes/partições de Entrada e de Saída**
- Criar um mapeamento entre as classes de entrada e as classes de saída esperadas, que pode ser feito por:
  - Tabela de Relacionamento
  - Tabela de Decisão (veremos adiante)
  - Plano Cartesiano
- Mapeamento será útil para adotar critério de seleção de dados de entrada (massa de teste)

---

### Página 5

#### Slide 9 — Particionamento de Equivalências

**Etapa 6: Instanciar os Dados de Teste**
- Atribuir valor de **entrada** para cada classe/partição de equivalência de entrada (válidas e inválidas)
- Apontar a **saída** esperada (Oráculo)
- Verificar as diversas combinações de entradas que implicam em diferentes saídas, para estabelecer um critério de geração de dados de teste
  - Muita combinações, muitos dados e “excesso” de testes
  - Poucas combinações, pouca variação
- Elaborar a massa de testes de acordo com o critério estabelecido

---

#### Slide 10 — Exemplo – pagamento de Abono

Regra Negócio – pagamento de Abono

Os funcionários com salários acima de R$ 2000,00 não terão direito ao abono; Dentre os funcionário que receberam o último abono, terão direito ao novo abono de R$ 200,00 apenas os que ganham salário de até R$ 1200,00 e tem menos de 10 anos de casa. Dentre os que não receberam o último abono, pagar-se-á abono de R$ 350,00 para os que tem menos de 10 anos de casa e que recebem menos de R$ 1200,00 e de R$ 200,00 para os que tem mais de 10 de casa e recebem entre R$ 1200,00 e R$ 2.000,00. Não se paga menos que o salário mínimo definido em lei.

---

### Página 6

#### Slide 11 — Exemplo – pagamento de Abono

Colhendo entradas e resolvendo ambiguidades

> **[Descrição visual]:** O mesmo texto da regra de negócio com marcações visuais (caixas e cores) destacando variáveis de entrada e condições:
> - **Em caixas:** `salários`, `último abono`, `anos de casa` (azul), `salário mínimo`.
> - **Em vermelho (faixas salariais):** `acima de R$ 2000,00`, `ganham salário de até R$ 1200,00`, `recebem menos de R$ 1200,00`, `que recebem entre R$ 1200,00 e R$ 2.000,00`.
> - **Em azul (tempo de casa):** `menos de 10`, `tem menos de 10 anos de casa`, `tem mais de 10 de casa`.

Os funcionários com [salários] **acima de R$ 2000,00** não terão direito ao abono; Dentre os funcionário que receberam o [último abono], terão direito ao novo abono de R$ 200,00 apenas os que **ganham salário de até R$ 1200,00** e **tem menos de 10** [anos de casa]. Dentre os que não receberam o último abono, pagar-se-á abono de R$ 350,00 para os que **tem menos de 10 anos de casa** e que **recebem menos de R$ 1200,00** e de R$ 200,00 para os que **tem mais de 10 de casa** e **que recebem entre R$ 1200,00 e R$ 2.000,00**. Não se paga menos que o [salário mínimo] definido em lei.

---

#### Slide 12 — Exemplo – Aplicando as etapas 1 e 2

#### Entradas

| Variáveis e Dados Relevantes | Tipo | Valor Parâmetro | Classes/Partições Válidas: V1 | Classes/Partições Válidas: V2 | Classes/Partições Válidas: V3 | Classes/Partições Inválidas: I1 |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| Salário | Real | - | `{salário>=mínimo e <1200}` | `{salário>=1200 e <=2000}` | `{salário >2000}` | `{salário < mínimo}` |
| Abono Anterior | Caracter | - | `S` | `N` | - | `{ abono <> [S,N] }` |
| Anos de casa | Inteiro | - | `{anos<10 e >=0}` | `{anos >=10}` | - | `{anos<0}` |
| Salário Mínimo | Real | 954,00 | - | - | - | - |

---

### Página 7

#### Slide 13 — Exemplo – Aplicando as etapas 3 e 4

#### Saídas

- Partições de Saída Possíveis:
  - S1: Não tem direito ao abono
  - S2: abono de R$ 200,00
  - S3: abono de R$ 350,00
  - S4: Mensagem de Erro: Valor de Entrada Inválida

- Refinamentos? Sim, é possível.., mas vale a pena?
  - S4.1 – Erro na entrada Salário
  - S4.2 – Erro na entrada Abono Anterior?
  - S4.3 – Erro na entrada Anos de casa

---

#### Slide 14 — Antes da Etapa 5 ...... Refletindo sobre combinações de partições

- Há combinações de partições (classe) de diferentes entrada que combinadas influenciem em saídas possíveis??

- Se a resposta for sim

- Então, combinar classe estas partições
  - **Vide a Técnica de Tabelas de Equivalências**

---

### Página 8

#### Slide 15 — Etapa 5: Simplificando Combinações p/ derivar os Casos e Dados de Teste

Observe que não há variações dos dados de entrada, mascaramentos/ocultação, eventos específicos, etc...

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| 1 | Válida 3 | **-o- (Válida)** | **-o-(Válida)** | S1 |
| 2 | Valida | Válida | Válida | S1 ou S2 ou S3 |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro 4.1 |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro 4.2 |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro 4.3 |

**Logo, apenas um caso de teste é suficiente**

---

#### Slide 16 — Etapa 6: Gerando Dados de Teste p/ o caso de Teste

**Logo, apenas um caso de teste (abaixo) foi suficiente**

| Campo | Descrição |
| :--- | :--- |
| **#Caso de Teste 01** | **Propósito:** Testar função de cálculo do Abono Salarial |
| **Pré-condições:** | • Desenvolver driver para ler os dados e chamar a função<br>• Função compilada e acessível a partir do driver |
| **Lista de Entradas:** | **Entrada 1:** Salário \| **Entrada 2:** Abono Anterior? \| **Entrada 3:** Anos de casa |
| **Saída Aguardada:** | Nenhum abono, Valor de abono calculado (de acordo com as entradas) ou indicação do erro correspondente ao dado de entrada inválida |
| **Pós-condições:** | • Verificar cada saída aguardada que for capturada (fazer a asserção dos resultados) |

---

### Página 9

#### Slide 17 — Etapa 6: Gerando Dados de Teste – As variações

Observe a Combinação Destacada em Azul

> **[Descrição visual]:** Tabela idêntica à do Slide 15 (simplificada na coluna Saída Esperada como "Mensagem Erro"), com a linha `# CT = 1` destacada com preenchimento azul-esverdeado claro e borda verde.

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| **1** *(destacada)* | **Válida 3** | **-o-** | **-o-** | **S1** |
| 2 | Valida | Válida | Válida | S1 ou S2 ou S3 |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro |

---

#### Slide 18 — Etapa 6: Gerando Dados de Teste

> **[Descrição visual]:** Tabela do Caso de Teste #1 com a única linha de dados destacada em azul-esverdeado claro e borda verde.

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |

Bastou um conjunto de dados de teste para verificar a combinação

Mais variação de dados de teste para a mesma situação acima serão úteis????

E combinações com variações das três partições de dados de entrada que refletimos uns slides antes??

---

### Página 10

#### Slide 19 — Etapa 6: Gerando Dados de Teste

Observe agora a Combinação Destacada em Verde

> **[Descrição visual]:** Mesma tabela do Slide 17, agora com a linha `# CT = 2` destacada em verde claro e borda verde.

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| 1 | Válida 3 | **-o-** | **-o-** | S1 |
| **2** *(destacada)* | **Valida** | **Válida** | **Válida** | **S1 ou S2 ou S3** |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro |

---

#### Slide 20 — Etapa 6: Gerando mais Dados de Teste

> **[Descrição visual]:** Tabela do Caso de Teste #1 expandida para 6 linhas de dados: a 1ª linha (`2.001 | S | 11 | S1: R$ 0,00`) permanece destacada em azul-esverdeado e as 5 linhas seguintes estão destacadas em verde claro.

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |
| 1.800 | S | 11 | S1: R$ 0,00 |
| 5.000 | S | 09 | S1: R$ 0,00 |
| 1.100 | S | 01 | S2: R$ 200,00 |
| 1.150 | N | 06 | S3: R$ 350,00 |
| 1.800 | S | 11 | S1: R$ 0,00 |

Na verde, foi necessário combinar partições

---

### Página 11

#### Slide 21 — Etapa 6: Gerando mais Dados de Teste

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |
| 1.800 | S | 11 | S1: R$ 0,00 |
| 5.000 | S | 09 | S1: R$ 0,00 |
| 1.100 | S | 01 | S2: R$ 200,00 |
| 1.150 | N | 06 | S3: R$ 350,00 |
| 1.800 | S | 11 | S1: R$ 0,00 |

A massa acima comporá uma suíte de **testes positivos**

Você reaproveitaria o mesmo caso de teste (como outros dados de teste) para uma suíte de **testes negativos**? Por que?

---

#### Slide 22 — Exemplo – Combinações de partições

> **[Descrição visual]:** Matriz completa relacionando as saídas (S1, S2, S3, S4) às partições de entrada de Salário (`V1, V2, V3, I1`), Abono Anterior (`V1, V2, I1`) e Anos de Casa (`V1, V2, I1`). A 1ª linha de S1 tem destaque azul-esverdeado claro; as linhas 2 a 9 (restante de S1, S2 e S3) têm destaque verde; e as 3 linhas de S4 têm destaque cinza. O símbolo `-o-` indica "indiferente / qualquer partição válida (ou qualquer valor)".

| Saída | Salário: V1 | Salário: V2 | Salário: V3 | Salário: I1 | Abono Ant.: V1 | Abono Ant.: V2 | Abono Ant.: I1 | Anos Casa: V1 | Anos Casa: V2 | Anos Casa: I1 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S1: Não tem direito ao abono** | | | **X** | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | |
| **S1: Não tem direito ao abono** | | X | | | X | | | X | | |
| **S1: Não tem direito ao abono** | | X | | | X | | | | X | |
| **S1: Não tem direito ao abono** | X | | | | X | | | | X | |
| **S1: Não tem direito ao abono** | X | | | | | X | | X | | |
| **S1: Não tem direito ao abono** | | X | | | | X | | | X | |
| **S2: abono de R$ 200,00** | X | | | | X | | | X | | |
| **S2: abono de R$ 200,00** | | X | | | | X | | | X | |
| **S3: abono de R$ 350,00** | X | | | | | X | | X | | |
| **S4: Mensagem de Erro: Entrada Inválida** | | | | X | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | |
| **S4: Mensagem de Erro: Entrada Inválida** | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | | | | X | | | |
| **S4: Mensagem de Erro: Entrada Inválida** | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | | | X |

> *[Nota de transcrição: Na tabela original do slide, a 5ª linha de S1 marca `(V1, V2, V1)` — idêntica à de S3 — e a 6ª linha de S1 marca `(V2, V2, V2)` — idêntica à 2ª linha de S2; transcrito fielmente conforme exibido na imagem.]*

---

### Página 12

#### Slide 23

**PUC CAMPINAS**

## Análise de valores de Fronteira (BVA)

---

#### Slide 24 — Análise de Valores de Fronteira - BVA

- **Princípios da Técnica**
  - Um Grande número de erros tendem a ocorrer nas fronteiras dos domínios de entrada (região que define limites entre as partições de dados)

- **Mecanização da Técnica**
  - Dado algum domínio ou subdomínio (ex: classe ou partição de equivalência) de entrada de algum objeto/requisito de teste, verificar além dos pontos internos, os limites de suas fronteiras.
  - Escolher dados de teste também a partir de um critério de seleção

**BVA: Boundary Value Analysis**

---

### Página 13

#### Slide 25 — Análise de Valores de Fronteira - BVA

- **Exemplo**
  - Suponha um valor de entrada, do tipo inteiro, que para se válido, deve estar entre 1 e 10

> **[Descrição visual do diagrama]:** Reta numérica com barra horizontal dividida em três segmentos: vermelho à esquerda (valor inválido `0`), azul no centro (intervalo válido `1` a `10`, delimitado por traços pretos verticais nas fronteiras `1` e `10`) e vermelho à direita (valor inválido `11`).
> - Acima da barra aparecem os números: `0` (vermelho), `1` (rosa/magenta), `2 .......... 9` (preto), `10` (rosa/magenta), `11` (vermelho).
> - Setas curvas vermelhas partindo do limite inferior `1` apontam para `0` (rotulada **Limite - a**) e para `2` (rotulada **Limite + a**).
> - Setas curvas vermelhas equivalentes partindo do limite superior `10` apontam para `9` e para `11` (rotulada **idem**).

---

#### Slide 26 — Análise de Valores de Fronteira - BVA

- **BVA em domínios de cada principal tipo de dados**
  - **Ponto:** Não é objeto de BVA
  - **Conjunto de Valores:** Testar todos que possível
  - **Lógico:** Testar com ambos
  - **Faixa de Valores:** Escolher um dos critérios de seleção de dados de teste

---

### Página 14

#### Slide 27 — Visualização do Domínio de Entrada: Duas entradas combinadas – X1 e X2

> **[Descrição visual do gráfico]:** Plano cartesiano com eixo horizontal `x1` (marcando `a` e `d`) e eixo vertical `x2` (marcando `e` e `g`). Linhas pontilhadas verticais passam por `a` e `d` e horizontais por `e` e `g`. A região válida $[a, d] \times [e, g]$ é representada por um retângulo verde preenchido.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d` *(isto é, $a \le x_1 \le d$)*

`e >= x2 <= g` *(isto é, $e \le x_2 \le g$)*

---

#### Slide 28 — Critérios de Seleção de Dados de Entrada

**Limites e Próximo aos limites internos (limite - $\alpha$)**

> **[Descrição visual do gráfico]:** Mesmo retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$, com **9 pontos** pretos marcados:
> - **1 ponto** no centro do retângulo;
> - **2 pontos** no ponto médio da borda esquerda (um sobre a fronteira $x_1 = a$ e outro imediatamente à direita, interno, em $a + \alpha$);
> - **2 pontos** no ponto médio da borda direita (um sobre $x_1 = d$ e outro imediatamente à esquerda, interno);
> - **2 pontos** no ponto médio da borda superior (um sobre $x_2 = g$ e outro imediatamente abaixo, interno);
> - **2 pontos** no ponto médio da borda inferior (um sobre $x_2 = e$ e outro imediatamente acima, interno).

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(9 pontos)**

---

### Página 15

#### Slide 29 — Critérios de Seleção de Dados de Entrada

**Limites e Próximo aos limites interno e externo (limite - $\alpha$ e limite + $\alpha$)**

> **[Descrição visual do gráfico]:** Mesmo retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$, com **13 pontos** pretos marcados:
> - **1 ponto** no centro do retângulo;
> - **3 pontos** no ponto médio de cada uma das 4 bordas (1 exatamente sobre a fronteira, 1 imediatamente interno e 1 imediatamente externo à região verde). Total: $1 + 4 \times 3 = 13$ pontos.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(13 pontos)**

---

#### Slide 30 — Critérios de Seleção de Dados de Entrada

**Limites, Próximo aos limites internos e das intersecções (limite - $\alpha$)**

> **[Descrição visual do gráfico]:** Mesmo retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$, com **25 pontos** pretos marcados:
> - **1 ponto** no centro do retângulo;
> - **2 pontos** no ponto médio de cada uma das 4 bordas (sobre o limite e imediatamente interno: $4 \times 2 = 8$ pontos);
> - **4 pontos** em cada um dos 4 vértices/intersecções (formando um bloco $2 \times 2$ composto pelo vértice e pelos 3 pontos adjacentes imediatamente internos ao retângulo: $4 \times 4 = 16$ pontos). Total: $1 + 8 + 16 = 25$ pontos.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(25 pontos)**

---

### Página 16

#### Slide 31 — Critérios de Seleção de Dados de Entrada

**Limites, Próximo aos limites internos e externos e das intersecções (limite - $\alpha$ e limite + $\alpha$)**

> **[Descrição visual do gráfico]:** Mesmo retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$, com **49 pontos** pretos marcados:
> - **1 ponto** no centro do retângulo;
> - **3 pontos** no ponto médio de cada uma das 4 bordas (interno, limite e externo: $4 \times 3 = 12$ pontos);
> - **9 pontos** ao redor de cada um dos 4 vértices/intersecções (formando uma grade $3 \times 3$ centrada no vértice, combinando interno, limite e externo em $x_1$ e $x_2$: $4 \times 9 = 36$ pontos). Total: $1 + 12 + 36 = 49$ pontos.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(49 pontos)**

---

#### Slide 32

**PUC CAMPINAS**

## Tabelas de Decisão

---

### Página 17

#### Slide 33 — Tabelas de Decisão *(numeração no slide: 33)*

- **Princípios da Técnica**
  - Tabelas de Decisão são ferramentas para representar e analisar relações lógicas que geram um número grande de combinações
  - Combinações de Partições de diferentes entradas do mesmo objeto/requisito de teste
  - Tabelas de decisão são fontes para geração de dados de teste
- **Mecanização da Técnica**
  - Gerar Tabela de Decisão, aplicando as combinações
  - Derivar os Dados de Teste
  - Grafos causa-efeito também podem ser úteis

---

#### Slide 34 — Tabelas de Decisão *(numeração no slide: 34)*

**Classificação de triângulos, sendo a,b,c entradas**

| Condições / Ações | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **C1:** $a < b + c$ | F | T | T | T | T | T | T | T | T | T | T |
| **C2:** $b < a + c$ | - | F | T | T | T | T | T | T | T | T | T |
| **C3:** $c < a + b$ | - | - | F | T | T | T | T | T | T | T | T |
| **C4:** $a = b$ | - | - | - | T | T | T | T | F | F | F | F |
| **C5:** $a = c$ | - | - | - | T | T | F | F | T | T | F | F |
| **C6:** $b = c$ | - | - | - | T | F | T | F | T | F | T | F |
| **A1:** Não é um triângulo | X | X | X | | | | | | | | |
| **A2:** Escaleno | | | | | | | | | | | X |
| **A3:** Isósceles | | | | | | | X | | X | X | |
| **A4:** Eqüilátero | | | | X | | | | | | | |
| **A5:** Erro | | | | | X | X | | X | | | |

---

### Página 18

#### Slide 35 — Tabelas de Decisão *(numeração no slide: 35)*

- Não são restritas a entradas do tipo lógico (ou booleanas)

- Pode-se relacionar as entradas com classes/partições de equivalência (vide a técnica)

---

#### Slide 36 — Tabelas de Decisão – Combinações de patições *(numeração no slide: 36)*

**Distribuição de Abono Salarial**

| Condições / Ações | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **C1: salário em:** | i1 | - | - | v3 | v1 | v1 | v1 | v1 | v2 | v2 | v2 | v2 |
| **C2: Recebeu bônus anterior?** | - | i1 | - | - | v1 | v1 | v2 | v2 | v1 | v1 | v2 | v2 |
| **C3: anos de serviço em:** | - | - | i1 | - | v1 | v2 | v1 | v2 | v1 | v2 | v1 | v2 |
| **A1: Não tem direito abono** | | | | X | | X | | X | X | X | | X |
| **A2: Abono R$ 200,00** | | | | | X | | | | | | X | |
| **A3: Abono R$ 350,00** | | | | | | | X | | | | | |
| **A4: Erro** | X | X | X | | | | | | | | | |

- **Salário:** `i1 = {salário<Mínimo}` | `v1 = {salário>=Mínimo e <1200}` | `v2 = {salário>=1200 e <=2000}` | `v3 ={salário>2000}`
- **Bônus Anterior:** `v1 ={S}`; `v2={N}`; `iI1 = ∀ bônus anterior ∉ {s,n}`
- **Anos Serviço:** `i1 = {anos<0}` | `v1 = {anos<10 e >=0}` | `v2 = {anos >=10}`


---


# 5. Aula 05a — Caixa-Preta: Particionamento de Equivalência e Análise de Valores de Fronteira (BVA)

## 05a – Técnicas de Teste de Software: Particionamento de Equivalência e BVA

- **Instituição:** PUC-Campinas (Pontifícia Universidade Católica)
- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e Validação de Software
- **Total de slides/páginas:** 40

---

### Slide 1

**PUC CAMPINAS** — *Pontifícia Universidade Católica*

> **[Descrição visual]:** Capa da apresentação com logotipo da PUC-Campinas à esquerda e colagem de peças de quebra-cabeça de teste de software à direita (contendo termos como *Acceptance*, *Integration test*, *System testing*, *Validation testing*, *Testing*, *Code*, *Design*, *Requirements*, joaninha/bug, testadora e monitores).

## 05a) – Técnicas de Teste de Software
### Particionamento de Equivalência e BVA

*Profs. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

### Slide 2

**PUC CAMPINAS**

## Particionamento de Equivalências

---

### Slide 3 — Particionamento de Equivalências

- **Princípios da Técnica**
  - Um valor representativo de uma classe de equivalência gera comportamento equivalente a outro valor da mesma classe.
    - Traduzindo: Não repetir dados de teste equivalentes
  - Uma Classe é, para cada entrada do objeto de teste, um (sub)conjunto do domínio (valores válidos)
    - Mesmo princípio vale para fora do domínio (valores inválidos)
- **Exemplo: Variável Média (aqui na Universidade)**
  - **Domínio:** $x \ge 0$ e $x \le 10$ (valores válidos $[0..10]$)
    - Pode ser dividido em duas classes
    - $[0..5) \rightarrow$ Nota de reprovação; $[5..10] \rightarrow$ nota de aprovação
  - Há ainda duas classes fora do domínio (valor inválido)
    - $x > 10 \rightarrow$ nota superior ao limite e $x < 0 \rightarrow$ nota inferior a $0$

---

### Slide 4 — Particionamento de Equivalências

- **Mecanização da Técnica**
  - Dividir o domínio de entrada do objeto do teste em classes de dados (Classes de Equivalência)
  - Gerar os dados de teste a partir das classes de equivalência e de um critério de seleção claro
  - Dividir também o Domínio de Saída em classes de equivalência e gerar uma tabela que relaciona as classes de entrada com as de saída

- **Principal aplicação da técnica**
  - Geração de Diversidade de Massa de Dados

---

### Slide 5 — Particionamento de Equivalências

- **Etapas da Técnica:**
  1. Identificar as classes de equivalência de Entrada
     - De cada variável de entrada do requisito/objeto de teste
  2. Refinar as classes de Entrada
     - Segundo informações coletadas nos requisitos
  3. Identificar as classes de Saída
     - Para cada saída geradas pelo requisito/objeto de teste
  4. Refinar as Classes de Saída
     - Segundo as regras de processamento das entradas em saídas
  5. Relacionar as Classes de Entrada e de Saída
     - Que grupos de classes de entrada geram quais classes de saída
  6. Definir os dados de teste (valores efetivos de entradas da massa)

---

### Slide 6 — Particionamento de Equivalências

- **Etapa1: Identificar as Classes de Equivalência**
  - Identificar, através da especificação do objeto do teste, as classes de equivalência
  - Caracterizar pelo menos 2 grupos de valores de entrada:
    - Válidas: Valores Esperados pelo programa
    - Inválidas: Entradas Inválidas ou inesperadas

**Etapa 2: Refinamento das Classes de Entrada**
- Se os requisitos indicarem que dados de uma classe obtida na etapa 1 são tratados de forma diferente pelo programa, divida esta classe em menores.
  - Especificação é fundamental para tomada desta decisão
- Particionar Classes cujos atributos são considerados elementos chave para o requisito/objeto do teste

---

### Slide 7 — Particionamento de Equivalências

**Etapa 1: (Continuação)**

- Classes Geradas por Tipo da Entrada

| Tipo da Entrada | Válida | Inválida |
| :--- | :---: | :---: |
| **Intervalo** | 1 | 1 ou 2 |
| ***Valor (ponto)*** | 1 | 1 |
| ***Lógica*** | 1 | 1 |
| ***Conjunto*** | 1 | 1 |

---

### Slide 8 — Particionamento de Equivalências

**Etapa 3: Identificar Classes de Saída**
- Mapear todas as possíveis classes de saídas geradas pelo requisito/objeto/elemento sob teste

**Etapa 4: Refinar as Classes de Saída**
- Verificar subdivisão das classes de saída em menores
  - Ex: Códigos de erro e mensagens podem ser desmembrados.

**Etapa 5: Relacionar Classes de Entrada e de Saída**
- Criar um mapeamento entre as classes de entrada e as classes de saída esperadas
- Mapeamento pode ser feito por:
  - Tabela de Relacionamento
  - Tabela de Decisão (veremos adiante)
  - Plano Cartesiano
- Mapeamento será útil para adotar critério de seleção de dados de entrada (massa de teste)

---

### Slide 9 — Particionamento de Equivalências

**Etapa 6: Instanciar os Dados de Teste**
- Atribuir valor de **entrada** para cada classe de equivalência de entrada (válidas e inválidas)
- Apontar a **saída** esperada (Oráculo)
- Verificar as diversas combinações de entradas que implicam em diferentes saídas, para estabelecer um critério de geração de dados de teste
  - Muita combinações, muitos dados e “excesso” de testes
  - Poucas combinações, pouca variação
- Elaborar a massa de testes de acordo com o critério estabelecido

---

### Slide 10 — Visualização do Domínio de Entrada (2 variáveis)

> **[Descrição visual do gráfico]:** Plano cartesiano com eixo horizontal `x1` (marcando `a, b, c, d`) e eixo vertical `x2` (marcando `e, f, g`). Linhas pontilhadas dividem o retângulo verde $[a, d] \times [e, g]$ em uma grade $3 \times 2$ (6 sub-regiões/combinações de classes válidas: 3 intervalos em $x_1$ e 2 intervalos em $x_2$).

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d` *(isto é, $a \le x_1 \le d$)*
`[a,b),[b,c),[c,d]`

`e >= x2 <= g` *(isto é, $e \le x_2 \le g$)*
`[e,f), [f,g]`

---

### Slide 11 — Critérios de Seleção - Exemplos

**Pelo menos um ponto de cada classe de equivalência válida**

> **[Descrição visual do gráfico]:** Mesma grade $3 \times 2$ verde no plano $(x_1, x_2)$ com **3 pontos** pretos selecionados:
> - 1 ponto em $[a, b) \times [e, f)$;
> - 1 ponto em $[b, c) \times [f, g]$;
> - 1 ponto em $[c, d] \times [e, f)$.
> Assim, todos os 3 intervalos válidos de $x_1$ e ambos os intervalos válidos de $x_2$ estão cobertos ao menos uma vez.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`
`[a,b),[b,c),[c,d]`

`e >= x2 <= g`
`[e,f), [f,g]`

---

### Slide 12 — Critérios de Seleção - Exemplos

**Todas as combinações das classes de equivalência válidas**

> **[Descrição visual do gráfico]:** Mesma grade $3 \times 2$ verde no plano $(x_1, x_2)$ com **6 pontos** pretos: 1 ponto no interior de cada uma das 6 sub-regiões válidas ($3 \times 2 = 6$).

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`
`[a,b),[b,c),[c,d]`

`e >= x2 <= g`
`[e,f), [f,g]`

---

### Slide 13 — Critérios de Seleção - Exemplos

**Pelo menos um ponto de cada classe de equivalência**

> **[Descrição visual do gráfico]:** Mesmo plano $(x_1, x_2)$ com o retângulo verde dividido em $3 \times 2$ e **6 pontos** pretos:
> - 3 pontos nas classes válidas (mesmos do Slide 11: $[a, b) \times [e, f)$, $[b, c) \times [f, g]$ e $[c, d] \times [e, f)$);
> - 1 ponto na região inválida à esquerda ($x_1 < a$, com $x_2 \in [e, f)$);
> - 1 ponto na região inválida acima ($x_2 > g$, com $x_1 \in [c, d]$);
> - 1 ponto na região inválida inferior direita ($x_1 > d$ e $x_2 < e$), cobrindo simultaneamente as classes inválidas $x_1 > d$ e $x_2 < e$.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`
`[a,b),[b,c),[c,d]`

`e >= x2 <= g`
`[e,f), [f,g]`

---

### Slide 14 — Critérios de Seleção - Exemplos

**Todas as combinações das classes de equivalência válidas e pelo menos um valor de cada classe inválida**

> **[Descrição visual do gráfico]:** Mesmo plano $(x_1, x_2)$ com **9 pontos** pretos:
> - 6 pontos cobrindo todas as 6 sub-regiões válidas dentro do retângulo verde ($3 \times 2$);
> - 3 pontos fora do retângulo verde para cobrir as classes inválidas:
>   - 1 ponto em $(x_1 < a, x_2 < e)$;
>   - 1 ponto em $(x_1 \in [c, d], x_2 > g)$;
>   - 1 ponto em $(x_1 > d, x_2 < e)$.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`
`[a,b),[b,c),[c,d]`

`e >= x2 <= g`
`[e,f), [f,g]`

---

### Slide 15 — Critérios de Seleção - Exemplos

**Todas as combinações possíveis para todas as classes de equivalência**

> **[Descrição visual do gráfico]:** Grade completa de $5 \times 4 = 20$ regiões (5 intervalos em $x_1$: $(-\infty, a), [a, b), [b, c), [c, d], (d, +\infty)$ e 4 intervalos em $x_2$: $(-\infty, e), [e, f), [f, g], (g, +\infty)$), com **20 pontos** pretos: exatamente 1 ponto em cada uma das 6 sub-regiões válidas e 1 ponto em cada uma das 14 sub-regiões inválidas ao redor.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`
`[a,b),[b,c),[c,d]`

`e >= x2 <= g`
`[e,f), [f,g]`

---

### Slide 16 — Exemplo – pagamento de Abono

Regra Negócio – pagamento de Abono

Os funcionários com salários acima de R$ 2000,00 não terão direito ao abono; Dentre os funcionário que receberam o último abono, terão direito ao novo abono de R$ 200,00 apenas os que ganham salário de até R$ 1200,00 e tem menos de 10 anos de casa. Dentre os que não receberam o último abono, pagar-se-á abono de R$ 350,00 para os que tem menos de 10 anos de casa e que recebem menos de R$ 1200,00 e de R$ 200,00 para os que tem mais de 10 de casa e recebem entre R$ 1200,00 e R$ 2.000,00. Não se paga menos que o salário mínimo definido em lei.

---

### Slide 17 — Exemplo – pagamento de Abono

Colhendo entradas e resolvendo ambiguidades

> **[Descrição visual]:** Texto da regra de negócio com marcações em caixas e cores:
> - **Em caixas:** `salários`, `último abono`, `anos de casa` (azul), `salário mínimo`.
> - **Em vermelho (faixas salariais):** `acima de R$ 2000,00`, `ganham salário de até R$ 1200,00`, `recebem menos de R$ 1200,00`, `que recebem entre R$ 1200,00 e R$ 2.000,00`.
> - **Em azul (tempo de casa):** `menos de 10`, `tem menos de 10 anos de casa`, `tem mais de 10 de casa`.

Os funcionários com [salários] **acima de R$ 2000,00** não terão direito ao abono; Dentre os funcionário que receberam o [último abono], terão direito ao novo abono de R$ 200,00 apenas os que **ganham salário de até R$ 1200,00** e **tem menos de 10** [anos de casa]. Dentre os que não receberam o último abono, pagar-se-á abono de R$ 350,00 para os que **tem menos de 10 anos de casa** e que **recebem menos de R$ 1200,00** e de R$ 200,00 para os que **tem mais de 10 de casa** e **que recebem entre R$ 1200,00 e R$ 2.000,00**. Não se paga menos que o [salário mínimo] definido em lei.

---

### Slide 18 — Exemplo – Aplicando as etapas 1 e 2

#### Classe de Entrada

| Variáveis e Dados Relevantes | Tipo | Valor Parâmetro | Classes Válidas: V1 | Classes Válidas: V2 | Classes Válidas: V3 | Classes Inválidas: I1 |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| Salário | Real | - | `{salário>=mínimo e <1200}` | `{salário>=1200 e <=2000}` | `{salário >2000}` | `{salário < mínimo}` |
| Abono Anterior | Caracter | - | `S` | `N` | - | `{ abono <> [S,N] }` |
| Anos de casa | Inteiro | - | `{anos<10 e >=0}` | `{anos >=10}` | - | `{anos<0}` |
| Salário Mínimo | Real | 954,00 | - | - | - | - |

---

### Slide 19 — Exemplo – Aplicando as etapas 3 e 4

#### Classe de Saída

- **Saída Possíveis:**
  - S1: Não tem direito ao abono
  - S2: abono de R$ 200,00
  - S3: abono de R$ 350,00
  - S4: Mensagem de Erro: Valor de Entrada Inválida

- **Refinamentos? Sim, é possível.., mas vale a pena?**
  - S4.1 – Erro na entrada Salário
  - S4.2 – Erro na entrada Abono Anterior?
  - S4.3 – Erro na entrada Anos de casa

---

### Slide 20 — Exemplo – Aplicando a Etapa 5

> **[Descrição visual]:** Matriz completa relacionando as saídas (S1, S2, S3, S4) às partições de entrada. A 1ª linha de S1 tem destaque azul-esverdeado claro; as linhas de S4 têm destaque cinza. O símbolo `-o-` indica valor indiferente dentro das classes abrangidas.

| Saída | Salário: V1 | Salário: V2 | Salário: V3 | Salário: I1 | Abono Ant.: V1 | Abono Ant.: V2 | Abono Ant.: I1 | Anos Casa: V1 | Anos Casa: V2 | Anos Casa: I1 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S1: Não tem direito ao abono** | | | **X** | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | |
| **S1: Não tem direito ao abono** | | X | | | X | | | X | | |
| **S1: Não tem direito ao abono** | | X | | | X | | | | X | |
| **S1: Não tem direito ao abono** | X | | | | X | | | | X | |
| **S1: Não tem direito ao abono** | X | | | | | X | | X | | |
| **S1: Não tem direito ao abono** | | X | | | | X | | | X | |
| **S2: abono de R$ 200,00** | X | | | | X | | | X | | |
| **S2: abono de R$ 200,00** | | X | | | | X | | | X | |
| **S3: abono de R$ 350,00** | X | | | | | X | | X | | |
| **S4: Mensagem de Erro: Entrada Inválida** | | | | X | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | |
| **S4: Mensagem de Erro: Entrada Inválida** | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | | | | X | | | |
| **S4: Mensagem de Erro: Entrada Inválida** | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | **-o-** *(V1–V3)* | | **-o-** *(V1–V2)* | **-o-** *(V1–V2)* | | | | X |

> *[Nota de transcrição: Assim como no material 05, a 5ª linha de S1 traz `(V1, V2, V1)` e a 6ª linha de S1 traz `(V2, V2, V2)`, reproduzidas exatamente como no slide original.]*

---

### Slide 21 — Etapa 5: Simplificando Combinações p/ derivar os Casos e Dados de Teste

Observe que não há variações dos dados de entrada, mascaramentos/ocultação, eventos específicos, etc...

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| 1 | Válida 3 | **-o- (Válida)** | **-o-(Válida)** | S1 |
| 2 | Valida | Válida | Válida | S1 ou S2 ou S3 |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro 4.1 |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro 4.2 |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro 4.3 |

**Logo, apenas um caso de teste é suficiente**

---

### Slide 22 — Etapa 6: Gerando Dados de Teste

| Campo | Descrição |
| :--- | :--- |
| **#Caso de Teste 01** | **Propósito:** Testar função de cálculo do Abono Salarial |
| **Pré-condições:** | • Desenvolver driver para ler os dados e chamar a função<br>• Função compilada e acessível a partir do driver |
| **Lista de Entradas:** | **Entrada 1:** Salário \| **Entrada 2:** Abono Anterior? \| **Entrada 3:** Anos de casa |
| **Saída Aguardada:** | Nenhum abono, Valor de abono calculado (de acordo com as entradas) ou indicação do erro correspondente ao dado de entrada inválida |
| **Pós-condições:** | • Verificar cada saída aguardada que for capturada (fazer a asserção dos resultados) |

---

### Slide 23 — Etapa 6: Gerando Dados de Teste

Observe a Combinação Destacada em Azul

> **[Descrição visual]:** Tabela com a linha `# CT = 1` destacada em azul-esverdeado claro e borda verde.

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| **1** *(destacada)* | **Válida 3** | **-o-** | **-o-** | **S1** |
| 2 | Valida | Válida | Válida | S1 ou S2 ou S3 |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro |

---

### Slide 24 — Etapa 6: Gerando Dados de Teste

> **[Descrição visual]:** Tabela do Caso de Teste #1 com linha destacada em azul-esverdeado claro e borda verde.

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |

Bastou um conjunto de dados de teste para verificar a combinação

Mais variação de dados de teste para a mesma situação acima serão úteis????

E combinações com variações das três classes de dados de entrada??

---

### Slide 25 — Etapa 6: Gerando Dados de Teste

Observe agora a Combinação Destacada em Verde

> **[Descrição visual]:** Tabela com a linha `# CT = 2` destacada em verde claro e borda verde.

| # CT | Entrada 1 (Salário) | Entrada 2 / 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :---: | :---: |
| 1 | Válida 3 | **-o-** | **-o-** | S1 |
| **2** *(destacada)* | **Valida** | **Válida** | **Válida** | **S1 ou S2 ou S3** |
| 3 | Inválida | **-o-** | **-o-** | Mensagem Erro |
| 4 | **-o-** | Inválida | **-o-** | Mensagem Erro |
| 5 | **-o-** | **-o-** | Inválida | Mensagem Erro |

---

### Slide 26 — Etapa 6: Gerando mais Dados de Teste

> **[Descrição visual]:** Tabela do Caso de Teste #1 com a 1ª linha destacada em azul-esverdeado claro e as 5 linhas seguintes destacadas em verde claro.

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |
| 1.800 | S | 11 | S1: R$ 0,00 |
| 5.000 | S | 09 | S1: R$ 0,00 |
| 1.100 | S | 01 | S2: R$ 200,00 |
| 1.150 | N | 06 | S3: R$ 350,00 |
| 1.800 | S | 11 | S1: R$ 0,00 |

**A massa de dados acima satisfaz o critério de seleção de dados:** todas as classes de equivalência válidas, combinado com todas as possíveis saídas válida.

---

### Slide 27 — Etapa 6: Gerando mais Dados de Teste

**Caso de Teste #1**

| Entrada 1 (Salário) | Entrada 2 (Abon Anter?) | Entrada 3 (anos casa) | Saída Esperada |
| :---: | :---: | :---: | :--- |
| **2.001** | **S** | **11** | **S1: R$ 0,00** |
| 1.800 | S | 11 | S1: R$ 0,00 |
| 5.000 | S | 09 | S1: R$ 0,00 |
| 1.100 | S | 01 | S2: R$ 200,00 |
| 1.150 | N | 06 | S3: R$ 350,00 |
| 1.800 | S | 11 | S1: R$ 0,00 |

Esse caso de teste com a massa acima comporão uma suíte de **testes positivos**

Você reaproveitaria o mesmo caso de teste (como outros dados de teste) para uma suíte de **testes negativos**? Por que?

---

### Slide 28 — Diretrizes de Uso

- Apropriada quando há baixa complexidade da interface (entradas) e complexidade alta no processamento no objeto do teste
- Muito mais útil para definição de dados de teste do que para casos de teste
- Definição do Critério de Seleção tem impacto direto no esforço requerido para o teste (quantidade de entradas selecionadas)

---

### Slide 29 — Aplicabilidade das Técnicas vs. Nível de teste

> **[Descrição visual]:** Tabela de aplicabilidade com a célula `(Part. Eq., Aceitação)` circulada em azul claro e conectada por uma seta a um balão em forma de explosão azul claro contendo o texto de ressalva.

| Técnica | Unidade | Integração | Aceitação | Sistema |
| :--- | :---: | :---: | :---: | :---: |
| **Part. Eq.** | Sim | Não | **Sim** *(circulado)* | Não |

- **Observação destacada (para Aceitação):**
  > Porém, a Complexidade das entradas do Objeto/Requisito do Teste tende a ser alta

---

### Slide 30

**PUC CAMPINAS**

## Análise de valores de Fronteira (BVA)

---

### Slide 31 — Análise de Valores de Fronteira - BVA

- **Princípios da Técnica**
  - Um Grande número de erros tendem a ocorrer nas fronteiras dos domínios de entrada (região que define limites)

- **Mecanização da Técnica**
  - Dado algum domínio ou subdomínio (ex: classe de equivalência) de entrada de algum objeto/requisito de teste, verificar além dos pontos internos, os limites de suas fronteiras.
  - Escolher dados de teste também a partir de um critério de seleção

**BVA: Boundary Value Analysis**

---

### Slide 32 — Análise de Valores de Fronteira - BVA

- **Exemplo**
  - Suponha um valor de entrada, do tipo inteiro, que para se válido, deve estar entre 1 e 10

> **[Descrição visual do diagrama]:** Barra horizontal com extremidades vermelhas (`0` à esquerda e `11` à direita) e região central azul (`1` a `10`, com marcas pretas verticais nos limites `1` e `10`). Acima da barra: `0` (vermelho), `1` (rosa/magenta), `2 .................... 9` (preto), `10` (rosa/magenta), `11` (vermelho).
> - Setas curvas vermelhas partindo de `1` apontam para `0` (**Limite - a**) e para `2` (**Limite + a**).
> - Setas curvas vermelhas partindo de `10` apontam para `9` e para `11` (**idem**).

---

### Slide 33 — Análise de Valores de Fronteira - BVA

- **BVA em domínios de cada principal tipo de dados**
  - **Ponto:** Não é objeto de BVA
  - **Conjunto de Valores:** Testar todos que possível
  - **Lógico:** Testar com ambos
  - **Faixa de Valores:** Escolher um dos critérios de seleção de dados de teste

---

### Slide 34 — Visualização do Domínio de Entrada

> **[Descrição visual do gráfico]:** Plano cartesiano com eixo horizontal `x1` (marcando `a` e `d`) e eixo vertical `x2` (marcando `e` e `g`). Linhas pontilhadas delimitam o retângulo verde preenchido correspondente a $[a, d] \times [e, g]$.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

---

### Slide 35 — Critérios de Seleção de Dados de Entrada

**Limites e Próximo aos limites internos (limite - $\alpha$)**

> **[Descrição visual do gráfico]:** Retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$ com **9 pontos** pretos: 1 ponto central + 2 pontos no ponto médio de cada uma das 4 bordas (sobre o limite e imediatamente interno).

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(9 pontos)**

---

### Slide 36 — Critérios de Seleção de Dados de Entrada

**Limites e Próximo aos limites interno e externo (limite - $\alpha$ e limite + $\alpha$)**

> **[Descrição visual do gráfico]:** Retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$ com **13 pontos** pretos: 1 ponto central + 3 pontos no ponto médio de cada uma das 4 bordas (interno, sobre o limite e externo).

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(13 pontos)**

---

### Slide 37 — Critérios de Seleção de Dados de Entrada

**Limites, Próximo aos limites internos e das intersecções (limite - $\alpha$)**

> **[Descrição visual do gráfico]:** Retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$ com **25 pontos** pretos: 1 ponto central + 2 pontos no ponto médio de cada borda ($4 \times 2 = 8$) + 4 pontos em cada um dos 4 vértices/intersecções (vértice e 3 vizinhos internos: $4 \times 4 = 16$). Total: 25 pontos.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(25 pontos)**

---

### Slide 38 — Critérios de Seleção de Dados de Entrada

**Limites, Próximo aos limites internos e externos e das intersecções (limite - $\alpha$ e limite + $\alpha$)**

> **[Descrição visual do gráfico]:** Retângulo verde $[a, d] \times [e, g]$ no plano $(x_1, x_2)$ com **49 pontos** pretos: 1 ponto central + 3 pontos no ponto médio de cada borda ($4 \times 3 = 12$) + grade $3 \times 3$ de 9 pontos ao redor de cada um dos 4 vértices/intersecções ($4 \times 9 = 36$). Total: 49 pontos.

**Supondo:**
X1 e x2 entradas

`a >= x1 <= d`

`e >= x2 <= g`

**(49 pontos)**

---

### Slide 39 — Diretrizes de Uso

- Fácil Aplicação, pois a seleção de dados é bastante simples
- É usada de forma associada à técnica de particionamento de equivalência pois é pouco eficiente isoladamente
- Nas fronteiras entre dois domínios haverá redundância de teste. Ex:
  - limite + $\alpha$ de uma classe pode ser redundante com o limite ou então com limite - $\alpha$ da classe seguinte.

---

### Slide 40 — Aplicabilidade das Técnicas vs. Nível de teste

| Técnica | Unidade | Integração | Aceitação | Sistema |
| :--- | :---: | :---: | :---: | :---: |
| **Part. Eq.** | Sim | Não | Sim | Não |
| **BVA** | Sim | Não | Sim | Sim |


---


# 6. Aula 06 — Técnicas de Teste Caixa-Branca (Teste Estrutural e Fluxo de Dados)

## 06 – Técnicas de Teste Caixa-Branca (Teste Estrutural)

- **Instituição:** PUC-Campinas (Pontifícia Universidade Católica)
- **Professor:** Prof. Ivan Granja
- **Disciplina:** Verificação e Validação de Software
- **Total de páginas:** 16 (32 slides, 2 slides por página)

---

### Página 1

#### Slide 1

**PUC CAMPINAS** — *Pontifícia Universidade Católica*

> **[Descrição visual]:** Capa da aula contendo o logotipo da PUC-Campinas à esquerda e colagem em peças de quebra-cabeça de teste de software à direita (*Acceptance*, *Integration test*, *System testing*, *Validation testing*, *Testing*, *Code*, *Design*, *Requirements*, joaninha/bug, testadora e monitores).

## 06) – Técnicas de Teste Caixa-Branca (Teste Estrutural)

*Prof. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

#### Slide 2 — Teste Estrutural (Teste Caixa-Branca)

- Técnica complementar ao teste funcional
- Baseia-se na estrutura interna do software e de sua implementação

- Caracterizar que um determinado conjunto de componente elementares (comandos, ramos condicionais, caminhos) foram exercitados (cobertos) por um conjunto de casos de teste

---

### Página 2

#### Slide 3 — Teste Estrutural (Teste Caixa-Branca)

- Útil para os seguinte tipos de defeitos:
  - Expressões lógicas e asserções incorretas
  - Tipográficos (trocar `>` por um `>=`)
  - Seleção Incorreta de Caminhos
  - Em casos especiais, raros ou que são pouco executados
  - Em situações de mascaramento de defeitos

---

#### Slide 4 — Teste Estrutural (Teste Caixa-Branca)

- Exige instrumentação do programa fonte
  - Fazer com que o programa deixe rastros de sua execução (em um arquivo texto, por exemplo)
  - Técnica Rudimentar: Para cada comando, inserir outro que indica ou não sua execução
  - Técnica Mais Utilizada: Grafo de Programa ou Grafo de Fluxo de Controle (GFC)
    - Exige transformar um Programa em um GFC

- Os casos de teste são então submetidos ao programa modificado (instrumentado) e re compilados
  - Quando submetidos aos casos de teste o programa instrumentado deixa o rastro do caminho executado

---

### Página 3

#### Slide 5 — Técnicas de Teste Estrutural – O Grafo de Fluxo de Controle (GFC)

- É um Grafo Dirigido (dígrafo), com um único nó de entrada e um único nó de saída.
- Gerado da decomposição de um programa em blocos de comandos, ligando-os através de arcos.
- Elementos estruturais do GFC:
  - **Nós:** Blocos de Comandos
  - **Arcos:** Transferência de fluxo entre blocos
  - **Caminho:** Sequência de nós $n_1, n_2, n_3, \dots, n_m$, desde que haja um arco ligando $n_i$ a $n_{i+1}$.
  - **Regiões:** Áreas do Grafo delimitadas por arcos e nós

---

#### Slide 6 — Técnicas de Teste Estrutural Notação Básica do GFC

> **[Descrição visual dos diagramas]:** Cinco pequenos grafos representando as estruturas básicas de controle:
> 1. **Seqüência:** Seta de entrada $\rightarrow$ nó 1 $\rightarrow$ nó 2.
> 2. **Se:** Seta de entrada $\rightarrow$ nó de decisão (topo) $\rightarrow$ bifurcação em dois arcos (nó esquerdo e nó direito) $\rightarrow$ convergência em um nó de junção (abaixo).
> 3. **Enquanto:** Seta de entrada $\rightarrow$ nó de decisão (esquerda) $\rightarrow$ nó do corpo (centro), com arco de retorno por baixo do nó do corpo para o nó de decisão, e arco superior do nó de decisão diretamente para o nó de saída (direita).
> 4. **Até que:** Seta de entrada $\rightarrow$ nó do corpo (esquerda) $\rightarrow$ nó de decisão (centro), com arco de retorno por baixo do nó de decisão para o nó do corpo, e arco do nó de decisão para o nó de saída (direita).
> 5. **Caso:** Seta de entrada $\rightarrow$ nó de seleção (topo) $\rightarrow$ três arcos paralelos para três nós distintos (esquerda, centro, direita) $\rightarrow$ convergência dos três arcos em um único nó de junção (abaixo).

---

### Página 4

#### Slide 7 — Técnicas de Teste Estrutural Notação Básica do GFC: If-Then-Else

```text
comando-anterior {1}
if (condição) {1}
  bloco 1 {2}
else
  bloco 2; {3}
end-if {4}
```

> **[Descrição visual do GFC]:**
> - Nós: `1`, `2`, `3`, `4`.
> - Arcos:
>   - `1 -> 2` (rotulado `v`)
>   - `1 -> 3` (rotulado `f`)
>   - `2 -> 4`
>   - `3 -> 4`

---

#### Slide 8 — Técnicas de Teste Estrutural Notação Básica do GFC: While

```text
comando-anterior {1}
while (condição) {2}
  bloco {3}
end-while {4}
```

> **[Descrição visual do GFC]:**
> - Nós: `1`, `2`, `3`, `4`.
> - Arcos:
>   - `1 -> 2`
>   - `2 -> 3` (rotulado `v`)
>   - `3 -> 2` (arco curvo à esquerda retornando do nó `3` para o nó `2`)
>   - `2 -> 4` (arco à direita rotulado `f`, contornando `3` até `4`)

---

### Página 5

#### Slide 9 — Técnicas de Teste Estrutural Notação Básica do GFC: Do.....While

```text
comando-anterior {1}
do
  bloco {2}
while (condição) {3}
próximo-comando {4}
```

> **[Descrição visual do GFC]:**
> - Nós: `1`, `2`, `3`, `4`.
> - Arcos:
>   - `1 -> 2`
>   - `2 -> 3`
>   - `3 -> 2` (arco curvo à direita rotulado `v`, retornando de `3` para `2`)
>   - `3 -> 4` (arco à esquerda rotulado `f`, descendo de `3` para `4`)

---

#### Slide 10 — Outro Exemplo de GFC

> **[Descrição visual]:** Pseudocódigo à esquerda com blocos demarcados por caixas e retângulos arredondados em vermelho e numerados de `1` a `13`, acompanhado do GFC correspondente à direita.

```text
Procedimento média(valor[])
{1} i=1;
    soma=0;
    total.entrada=0;
    total.válidas=0
    Faça-Enquanto ({2} valor[i]≠-999 E {3} total.entrada<100)
{4}   incremente total.entrada de 1;
      Se ({5} valor[i]≥min E {6} valor[i]≤max)
        Então
{7}       incremente total.válidas de 1;
          soma = soma + valor[i]
{8}     Fim-Se
        incremente i de 1
{9} Fim-Enquanto
{10} Se total.válidas>0
{11}   Então média = soma/total.válidas;
{12}   Senão média = -999;
{13} Fim-Se
Fim média
```

> **[Descrição visual do GFC (à direita)]:**
> - Nós numerados de `1` a `13`:
>   - `1 -> 2`
>   - `2 -> 3` (condição `valor[i]≠-999` verdadeira) e `2 -> 10` (arco longo à esquerda saindo do laço por curto-circuito)
>   - `3 -> 4` (condição `total.entrada<100` verdadeira) e `3 -> 10` (arco à esquerda saindo do laço)
>   - `4 -> 5`
>   - `5 -> 6` (primeira parte do `E` verdadeira) e `5 -> 8` (arco curvo à esquerda fazendo curto-circuito direto para `8`)
>   - `6 -> 7` (desce à direita para o `Então`) e `6 -> 8` (desce à esquerda pulando o `Então`)
>   - `7 -> 8`
>   - `8 -> 9`
>   - `9 -> 2` (arco grande à direita retornando ao início da condição do laço `Faça-Enquanto`)
>   - `10 -> 12` (à esquerda) e `10 -> 11` (à direita)
>   - `12 -> 13` e `11 -> 13`

---

### Página 6

#### Slide 11 — Técnicas de Teste Estrutural - Fluxograma

> **[Descrição visual do fluxograma]:** Fluxograma estruturado com nós numerados:
> - Círculo de entrada (sem número) $\rightarrow$ losango de decisão `1`.
> - De `1`:
>   - Ramo para baixo $\rightarrow$ retângulo `2` $\rightarrow$ losango `3`;
>   - Ramo externo à direita $\rightarrow$ desce até o círculo de saída `11` (canto inferior esquerdo).
> - De `3`:
>   - Ramo à direita $\rightarrow$ retângulo `4` $\rightarrow$ retângulo `5` $\rightarrow$ junção `10`;
>   - Ramo à esquerda $\rightarrow$ losango `6`.
> - De `6`:
>   - Ramo à esquerda $\rightarrow$ retângulo `7` $\rightarrow$ junção `9`;
>   - Ramo à direita $\rightarrow$ retângulo `8` $\rightarrow$ junção `9`.
> - De `9` $\rightarrow$ junção `10`.
> - De `10` $\rightarrow$ linha longa contornando pela esquerda para cima, retornando antes do losango `1` (laço).

---

#### Slide 12 — Técnicas de Teste Estrutural – Grafo Equivalente ao Fluxograma

> **[Descrição visual do GFC]:** Grafo equivalente ao fluxograma do Slide 11, com os seguintes nós, arcos e regiões rotuladas:
> - **Nós (`Node`):** `1`, `2,3` (agrupamento sequencial), `4,5` (agrupamento sequencial), `6`, `7`, `8`, `9`, `10`, `11`.
> - **Arcos (`Edge`):**
>   - `1 -> 2,3` e `1 -> 11` (arco longo pelo lado direito)
>   - `2,3 -> 4,5` e `2,3 -> 6`
>   - `4,5 -> 10`
>   - `6 -> 7` e `6 -> 8`
>   - `7 -> 9` e `8 -> 9`
>   - `9 -> 10`
>   - `10 -> 1` (arco longo pelo lado esquerdo, apontado pelo rótulo `Edge`)
> - **Regiões (`Region`):**
>   - `R1`: região delimitada pelo laço externo à direita (`1 -> 2,3 -> 4,5 -> 10 -> 1`, com rótulo `R1` próximo ao arco direito)
>   - `R2`: região interna entre `2,3 -> 6 -> 8 -> 9 -> 10` e `2,3 -> 4,5 -> 10`
>   - `R3`: região interna entre `6 -> 7 -> 9` e `6 -> 8 -> 9`
>   - `R4`: região externa ao grafo (apontada pelo rótulo `Region`)

---

### Página 7

#### Slide 13 — Técnicas de Teste Estrutural Exemplo de GFC

| Nó | Comandos |
| :---: | :--- |
| `1` | `int mdc(int a, int b)` |
| `1` | `{ int r,aux;;` |
| `1` | `if (a < b) // inverte a e b` |
| `2` | `{ aux = a;` |
| `2` | `a = b;` |
| `2` | `b = aux; }` |
| `3` | `r = a % b;` |
| `4` | `while (r!=0)` |
| `5` | `{ a = b;` |
| `5` | `b = r;` |
| `5` | `r = a % b; }` |
| `6` | `return b;` |
| `6` | `}` |

```c
int mdc(int a, int b)
{ int r,aux;;
if (a < b) // inverte a e b
{ aux = a;
a = b;
b = aux; }
r = a % b;
while (r!=0)
{ a = b;
b = r;
r = a % b; }
return b;
}
```

> **[Descrição visual do GFC (à direita)]:**
> - Nós: `1`, `2`, `3`, `4`, `5`, `6`.
> - Arcos:
>   - `1 -> 2` (rotulado `v`)
>   - `1 -> 3` (rotulado `f`)
>   - `2 -> 3`
>   - `3 -> 4`
>   - `4 -> 5` (rotulado `v`)
>   - `5 -> 4` (arco curvo à direita retornando de `5` para `4`)
>   - `4 -> 6` (rotulado `f`)

---

#### Slide 14 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- Consideram apenas as informações do fluxo de controle do programa

Exemplos:
- Todos os Nós
- Todos os Arcos
- Todos os Caminhos (Teste Exaustivo)
- Todos os Caminhos Independentes

---

### Página 8

#### Slide 15 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- **Todos-Nós**
  - Exige que os casos de teste exercitem todos os nós pelo menos uma vez
  - Se todos os Nós forem Executados, todos os comandos terão sido exercitados pelo menos uma vez:

- **Exemplo:** *(Colunas indicadas acima dos campos: `Entrada` | `Caminho Completo Executado` | `Saída Esperada`)*
  - Caso de teste `[ (4,30) , (1,2,3,4,5,4,6) , 2 ]`
  - Saída Gerada: `2` (Resultado OK)
  - Apenas 1 caso de Teste Satisfez o Critério

---

#### Slide 16 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- **Todos-Arcos**
  - Exige que os casos de teste exercitem todos os arcos pelo menos uma vez
  - Se todos os Arcos forem Executados, todos os nós terão sido executados pelo menos uma vez
  - Critério Todos-Arcos inclui o Critério Todos-Nós
  - **Conclusão:** O critério Todos-Arcos é mais forte que Todos-Nós

---

### Página 9

#### Slide 17 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- **Exemplo de Todos-Arcos**
- Arcos Requeridos para satisfazer o critério:
  - `(1,2); (1,3); (2,3); (3,4); (4,5); (5,4); (4,6)`
- **Casos de Teste** *(Colunas indicadas: `Entrada` | `Caminho Completo Executado` | `Saída Esperada`)*
  - **#1** `[ (4,30) , (1,2,3,4,5,4,6) , 2 ]`
    - Saída Gerada: `2` (Resultado: OK)
    - 85% de cobertura, pois não cobre o arco `(2,3)` *(Nota: no exemplo executado, `(1,2)` e `(2,3)` foram cobertos? Na verdade o slide diz textualmente: "85% de cobertura, pois não cobre o arco (2,3)" — referindo-se ao arco `(1,3)` que faltou; transcrito fielmente como no slide)*
  - **#2** `[ (10,3) , (1,3,4,5,4,6) , 1 ]`
    - Saída Gerada: `1` (Resultado: OK)
    - Cobre o arco restante, atingindo 100% cobertura

---

#### Slide 18 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- **Critério Todos-Caminhos-Independentes**
  - Baseado na Análise de Complexidade Ciclomática do Código, de McCabe
  - Garante que todos os comandos (nós do GFC) e todos os ramos (arcos do GFC) serão cobertos
  - Caminho Independente é qualquer caminho do programa que introduza pelo menos um novo conjunto de instruções de processamento ou uma nova condição
  - Caminhos Independentes forma um conjunto básico que pode ser usado para derivar casos de teste mais detalhados

---

### Página 10

#### Slide 19 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

**Exemplo de Caminhos Independentes:**
- Grafo Derivado do Fluxograma *(exibe ao lado o mesmo grafo do Slide 12 com nós `1`, `2,3`, `4,5`, `6`, `7`, `8`, `9`, `10`, `11`, regiões `R1`–`R4`, e rótulos `Edge`, `Node`, `Region`)*
  1. `1-11`
  2. `1-2-3-4-5-10-1-11`
  3. `1-2-3-6-8-9-10-1-11`
  4. `1-2-3-6-7-9-10-1-11`
- Todos incluem, pelo menos, 1 novo arco
- O Caminho `1-2-3-4-5-10-1-2-3-6-8-9-10-1-11` não é independente (é uma simples combinação dos caminhos 2 e 3)

---

#### Slide 20 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

> **[Descrição visual]:** À direita é exibido o mesmo GFC da função `mdc` (nós `1` a `6`, arcos `1->2` (`v`), `1->3` (`f`), `2->3`, `3->4`, `4->5` (`v`), `5->4`, `4->6` (`f`)).

- **Caminhos Independentes:**
  - `a) 1,2,3,4,6`
  - `b) 1,3,4,6`
  - `b) 1,2,3,4,5,4,6` *(observação: itens 2 e 3 rotulados ambos como `b)` no slide)*
- **Conjunto Básico não é único**
- **Outro Conjunto possível:**
  - `a) 1,2,3,4,6`
  - `b) 1,3,4,5,4,6`
- Aplicação do conjunto Máximo aumenta a confiabilidade do conjunto de casos de teste

---

### Página 11

#### Slide 21 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- **Métrica da Complexidade Ciclomática**
  - $V(G) = \text{Arcos} - \text{Nós} + 2$, ou
  - $V(G) = \text{Nós Predicativos} + 1$, ou
  - $V(G) = \text{Número de Regiões do Grafo}$

- $V(G)$ representa maior cardinalidade do conjunto Básico
- Métrica de Dificuldade Quantitativa do Teste Estrutural de Unidades (ex. Módulos)
- Estudos de McCabe indicam que $V(G) \le 10$ é um limite de capacidade de gestão da complexidade

---

#### Slide 22 — Técnicas de Teste Estrutural Critérios Estruturais Clássicos

- Avaliar os nós de predicado (condicionais)
- Projetar casos de teste que, dado um conjunto de entrada, sensibilize todo o caminho que deseja-se exercitar.
- Não esquecer de calcular a saída esperada
  - Teste estrutural não é simplesmente para cobrir 100% elementos do grafo de um programa
  - Bom caso de teste é aquele que expõe uma nova falha
- Use Caminhos Básicos para detalhar o teste

---

### Página 12

#### Slide 23 — Técnicas de Teste Estrutural Análise de Eficácia

- Revelam cerca de 5% dos defeitos
  - 35%: Teste de Caminhos
  - 65%: Teste de caminhos combinados com teste de laços (teste de caminhos estendidos à ciclo)

- Há Problema da Abordagem Estrutural Pura
  - Cobre, no melhor caso, algumas sequências de condições do programa (caminhos do GFC)
  - Teste de caminhos não consideram aspectos ligados ao processamento do programa, ou seja como os dados são definidos, usados e modificados conforme fluem no processamento do programa

---

#### Slide 24 — Técnicas de Teste Estrutural: Estrutural Puro x Exaustivo

> **[Descrição visual]:** Tabela/diagrama comparativo mostrando um degrau/abismo entre a coluna da esquerda (**Teste Estrutural**) e a da direita (**Teste Exaustivo**), com o texto **“GAP” / ABISMO** no centro.

| Teste Estrutural | “GAP” / ABISMO | Teste Exaustivo |
| :--- | :---: | :--- |
| Todos Nós ou Arcos<br>Todos Camin-Indep.<br>Crit. estendido a ciclo | | Todos Caminhos |

**Como diminuir o GAP??**
- Testar o comportamento dos dados através do fluxo de controle (caminhos) do programa, afim de revelar anomalias
- Utilizar Critério de Teste estrutural baseados em Análise de Fluxo de Dados

---

### Página 13

#### Slide 25 — Técnicas de Teste Estrutural: Critérios Baseados em Fluxo Dados

- Analisa como os objetos de dados (variáveis, constantes, objetos instanciáveis, etc.) do programa são tratados através dos vários caminhos do GFC
- Critérios de teste estruturais baseados em Fluxo de Dados fornecem medidas de cobertura que servem como guia para:
  - Efetividade do teste
  - Adequação (quando parar)

---

#### Slide 26 — Técnicas de Teste Estrutural: Critérios Baseados em Fluxo Dados

- **Terminologia (Estados dos objeto de dados)**
  - **Definição:** ocorre quando um valor é armazenado em uma posição da memória
  - **Exemplos**
    - `a = 1;` *(definição da variável `a`)*
    - `b = b + 1;` *(definição da variável `b`)*
    - `read (x);` *(definição da variável `x`)*

---

### Página 14

#### Slide 27 — Técnicas de Teste Estrutural: Critérios Baseados em Fluxo Dados

- **Terminologia (Estados dos objeto de dados)**
  - **Uso:** ocorre quando um objeto de dados é referenciado em um programa. Dois tipos:
    - **P-Uso** (uso Predicativo): em condições (`if`, `while`)
    - **C-Uso** (uso Computacional) $\Rightarrow$ atribuições, saídas, expressões aritméticas, etc.
  - **Exemplos:**
    - `a = g;` *(c-uso da variável `g` e definição de `a`)*
    - `b = b + 1;` *(c-uso e definição de `b`)*
    - `if (a>b) ....` *(p-uso das variáveis `a` e `b`)*
    - `write (x);` *(uso da variável `x`)*

---

#### Slide 28 — Técnicas de Teste Estrutural: Critérios Baseados em Fluxo Dados

- Requerem que sejam testadas as interações que envolvam definições de variáveis e subsequentes referências (usos) a essas variáveis no grafo.
  - **Nó inicial** – onde há definição de uma variável
  - **Nó final** – onde ocorre o uso da mesma variável

- As Interações entre o nó inicial e o nó final são os Elementos Requeridos pelo teste estrutural orientado pelo fluxo de dados, em categorias:
  - **Caminhos** – Sequencia estrita e direta do nó inicial ao nó final de uma variável do programa (nó a nó do Grafo e sem quebra da sequência)
  - **Associações** – Qualquer caminho possível entre um nó inicial e um nó final de uma variável do programa (Grafo)

---

### Página 15

#### Slide 29 — Técnicas de Teste Estrutural Exemplo de GFC

**Associação (1, 4, p/ var `<r>`) - Nó 1 definição de `r`; Nó 4 uso de `r`**

| Nó | Comandos |
| :---: | :--- |
| `1` | `int mdc(int a, int b)` |
| `1` | `{ int r=0,aux;;` |
| `1` | `if (a < b) // inverte a e b` |
| `2` | `{ aux = a;` |
| `2` | `a = b;` |
| `2` | `b = aux; }` |
| `3` | `r = a % b;` |
| `4` | `while (r!=0)` |
| `5` | `{ a = b;` |
| `5` | `b = r;` |
| `5` | `r = a % b; }` |
| `6` | `return b;` |
| `6` | `}` |

> **[Descrição visual do GFC (à direita)]:** Mesmo GFC da função `mdc` (nós `1` a `6`, arcos `1->2` (`v`), `1->3` (`f`), `2->3`, `3->4`, `4->5` (`v`), `5->4`, `4->6` (`f`)), com os nós **`1`** e **`4`** destacados com preenchimento verde-azulado claro.

---

#### Slide 30 — Técnicas de Teste Estrutural Exemplo de GFC

**Associação (1, 4, p/ var `<r>`) - Nó 1 definição de `r`; Nó 4 uso de `r`**

*(Mesmo código da função `mdc` com `int r=0,aux;;` e mesmo GFC com os nós **`1`** e **`4`** destacados em verde-azulado claro.)*

**Duas possibilidades:**
- `1 – 2 – 3 - 4`
- `1 – 3 - 4`

---

### Página 16

#### Slide 31 — Técnicas de Teste Estrutural Exemplo de GFC

**Alguns Caminhos Def-Uso `<r>`   `4-5; 3-4-5; 5-4-5;`**

*(Mesmo código da função `mdc` com `int r=0,aux;;` e mesmo GFC com os nós **`3`**, **`4`** e **`5`** destacados em verde-azulado claro.)*


---


# 7. Aula 07 — Automação de Testes

## 07 – Automação de Testes

- **Instituição:** PUC-Campinas (Pontifícia Universidade Católica)
- **Professor:** Prof. Ivan Granja
- **Disciplina:** Verificação e Validação de Software
- **Total de páginas:** 12 (24 slides, 2 slides por página)

---

### Página 1

#### Slide 1 *(numeração no slide: 1)*

**PUC CAMPINAS** — *Pontifícia Universidade Católica*

> **[Descrição visual]:** Capa da aula contendo o logotipo da PUC-Campinas à esquerda e colagem de peças de quebra-cabeça sobre testes de software à direita (*Acceptance*, *Integration test*, *System testing*, *Validation testing*, *Testing*, *Code*, *Design*, *Requirements*, joaninha/bug, testadora e monitores).

## 07) – Automação de Testes

*Prof. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

#### Slide 2 — Automação de Testes *(numeração no slide: 2)*

- Inovação e contribuição das mais significativas da engenharia de software, depois do advento dos métodos ágeis, **é o teste automatizado**.
- Amplamente utilizado em empresas de desenvolvimento de software, baseia-se na ideia de que os testes devem ser executáveis.

> **[Descrição visual do diagrama]:**
> - No topo, rótulo **Files of executable tests** acima de quatro caixas retangulares alinhadas horizontalmente, todas com setas apontando para baixo em direção a **Test runner** (no centro).
> - À esquerda, **Code being tested** ligado por seta bidirecional a **Test runner**.
> - À direita, **Testing framework** ligado por seta bidirecional a **Test runner**.
> - Abaixo, seta partindo de **Test runner** apontando para **Test report**.

---

### Página 2

#### Slide 3 — Automação de Testes *(numeração no slide: 3)*

- Um teste executável inclui os dados de entrada requeridos pelo unidade/objeto que em teste, o resultado esperado e uma verificação do que a unidade retorna contra o resultado esperado. Você executa o teste e ele é aprovado se a unidade retornar o resultado esperado.

- Normalmente, é possível desenvolver centenas ou milhares de testes executáveis (a maioria unitário) para um produto de software, pois o custo de desenvolivmento não é muito alto na base da pirâmide do teste.

---

#### Slide 4 — Lembra da 1ª Aula? A Pirâmide do Teste *(numeração no slide: 4)*

> **[Descrição visual do diagrama — The test pyramid]:**
> - Seta vertical à esquerda apontando para baixo com o rótulo: **Increased automation / Reduced costs**.
> - Triângulo (pirâmide) dividido em três camadas horizontais, do topo para a base:
>   1. **System tests** (topo)
>   2. **Feature tests** (meio)
>   3. **Unit tests** (base)
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

O custo da automação de teste aumenta conforme nos afastamos da base da pirâmide
- Teste Unitários
- Testes de Integração (entre APIs e serviços externos)
- Teste de *features* (‘pedaços’ ou grandes funcionalidades)
- Teste E-2-E e Teste do Sistema

---

### Página 3

#### Slide 5 — Lembra da 1ª Aula? A Pirâmide do Teste *(numeração no slide: 5)*

> **[Descrição visual do diagrama — The test pyramid]:**
> - Mesma pirâmide do Slide 4 (`System tests`, `Feature tests`, `Unit tests` e seta `Increased automation / Reduced costs`), acrescida de duas caixas verdes à direita com setas apontando para a pirâmide:
>   - **Teste END-TO-END** $\rightarrow$ aponta para a fronteira entre **System tests** e **Feature tests**.
>   - **Teste de Integração** $\rightarrow$ aponta para a fronteira entre **Feature tests** e **Unit tests**.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

O custo da automação de teste aumenta conforme nos afastamos da base da pirâmide
- Teste Unitários
- Testes de Integração (entre APIs e serviços externos)
- Teste de *features* (‘pedaços’ ou grandes funcionalidades)
- Teste E-2-E e Teste do Sistema

---

#### Slide 6 — Lembra da 1ª Aula? A Pirâmide do Teste *(numeração no slide: 6)*

> **[Descrição visual do diagrama — The test pyramid]:**
> - Mesma pirâmide do Slide 4 (`System tests`, `Feature tests`, `Unit tests`), com nota explicativa posicionada à direita:
>   > **Mike Cohn**, primeiro a propor a pirâmide de testes sugere que 70% dos testes automatizados devem ser testes unitários, 20% testes de funcionalidades/features/serviços e 10% testes de sistema (através da interface do usuário)
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

O custo da automação de teste aumenta conforme nos afastamos da base da pirâmide
- Teste Unitários
- Testes de Integração (entre APIs e serviços externos)
- Teste de *features* (‘pedaços’ ou grandes funcionalidades)
- Teste E-2-E e Teste do Sistema

---

### Página 4

#### Slide 7 — Frameworks de Automação de Testes *(numeração no slide: 7)*

- Testes automatizados são implementados como uma subclasse da classe `TestCase` para teste o objeto de teste alvo.
- Os frameworks de teste incluem uma maneira de executar o objeto (**TestRunner**) e então verificar e reportar os resultados dos testes (**assert methods**).

> **[Descrição visual do diagrama]:** Mesmo diagrama do Slide 2 (`Files of executable tests` $\rightarrow$ `Test runner`, ligado a `Code being tested` e `Testing framework`, gerando `Test report`).
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

#### Slide 8 — Frameworks de Automação de Testes *(numeração no slide: 8)*

- testes automatizados são implementado como uma subclasse da classe `TestCase` para teste o objeto de teste alvo.
- Os frameworks de teste incluem uma maneira de executar o objeto (**TestRunner**) e então verificar e reportar os resultados dos testes (**assert methods**).

> **[Descrição visual]:** Mesmo diagrama do Slide 7, com setas pretas ligando o texto ao diagrama (`testes automatizados...` $\rightarrow$ *Files of executable tests*; `TestRunner` $\rightarrow$ *Test runner*; `assert methods` $\rightarrow$ *Test report*) e uma anotação destacada em vermelho no canto inferior direito:
>
> **Para entender e depois generalizar entendimento do que é a automação de teste, começaremos pelos testes mais simples, que são os Teste Unitários (teste do DEV)**
>
> Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Página 5

#### Slide 9 — Que estrutura um framework propicia para construir um teste automatizado? *(numeração no slide: 9)*

- Os frameworks de teste fornecem uma classe base e pronta, em geral chamada `"TestCase"` ou similar, que é usada pelo **framework** de teste.
- Para criar um teste automatizado, o *tester* define sua própria classe de teste como uma subclasse (herança) desta classe `TestCase` do framework e escreve testes (*scripts*) como métodos desta sua classe.
- Os frameworks de teste incluem uma maneira de executar estes testes (**TestRunner**) e então verificar e reportar os resultados dos testes (**assert methods**).

---

#### Slide 10 — Exemplo de estrutura de um Teste Unitário automatizado *(numeração no slide: 10)*

- **Lembre:** antes de automatizar, prepare o teste....
  - Aplicação das técnicas, para definição da massa de dados, variações de casos de teste e da saída esperada (Oráculo)
  - Sem usar técnicas, o teste será aleatório, o que exigirá muitas combinações para ser eficaz. Nesta condições o custo do Oráculo tende a ser **CARÍSSIMO!!!!!**
- Estrutura-se o **código de um teste automatizado** (é um ‘script’, lembrar sempre...) **com três partes:**
  1. **Preparar (*Arrange*):** configurar o sistema e as condições no *script* p/ executar o teste, envolvendo:
     - Definir os parâmetros e condições de teste (instanciação de objetos, definição de constantes e variáveis, etc..)
     - Se necessário, preparar objetos simulados que emulam (*mocking*) a funcionalidade de um código que ainda não foi desenvolvido (ou não é objeto principal do teste de agora).

---

### Página 6

#### Slide 11 — Exemplo de estrutura de um Teste Unitário automatizado *(numeração no slide: 11)*

2. **Executar (*Action*):** Chamar a unidade (objeto de teste) que está sendo testada com os parâmetros (dados) de teste
   - Aciona-se o método que será testado – ou função, ou serviço, etc... –, passando-lhe os dados definidos na preparação do teste e recolhendo e armazenando a saída real produzida.
3. **Verificar (*Assert*):** Checagem sobre o que deveria acontecer (**saída esperada**) contra aquilo que a unidade (objeto de teste) que está sendo testada produziu (**saída real**) depois de executada.
   - Usa-se algum **Assert Method**, que define se o resultado do teste: **PASS** ou **FAIL**

---

#### Slide 12 — Exemplo de Teste Unitário Automatizado *(numeração no slide: 12)*

O código exemplo mostra um teste automatizado simples (em Python) para uma função que faz cálculos de planejamento financeiro

A função (em Python) **`interest_calculator (p, r, n)`** calcula os juros devidos com base no valor e no prazo do empréstimo.

> **[Descrição visual]:** Caixa com rótulo **Classe TestCase herdada do framework** e seta apontando para `(unittest.TestCase)` na linha `class TestInterestCalculator (unittest.TestCase):`.

```python
# TestInterestCalculator inherits attributes and methods from the class
# TestCase in the testing framework unittest

class TestInterestCalculator (unittest.TestCase):

    # Define a set of unit tests where each test tests one thing only
    # Tests should start with test_ and the name should explain
    # what is being tested

    def test_zeroprincipal (self):

        #Arrange - set up the test parameters
        p = 0
        r = 3
        n = 31
        result_should_be = 0

        #Action - Call the method to be tested
        interest = interest_calculator (p, r, n)

        #Assert - test what should be true
        self.assertEqual (result_should_be, interest)
```

Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Página 7

#### Slide 13 — Exemplo de Teste Unitário Automatizado *(numeração no slide: 13)*

O código exemplo mostra um teste automatizado simples (em Python) para uma função que faz cálculos de planejamento financeiro

A função (em Python) **`interest_calculator (p, r, n)`** calcula os juros devidos com base no valor e no prazo do empréstimo.

> **[Descrição visual]:** Mesmo código do Slide 12, com uma caixa verde envolvendo todo o método `def test_zeroprincipal (self): ...` até `self.assertEqual (result_should_be, interest)`, apontada pela caixa de texto: **Código do Caso de Teste (uma automação do teste) / Em geral, prepara-se mais de uma**.

Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

#### Slide 14 — Exemplo de Teste Unitário Automatizado *(numeração no slide: 14)*

O código exemplo mostra um teste automatizado simples (em Python) para uma função que faz cálculos de planejamento financeiro

A função (em Python) **`interest_calculator (p, r, n)`** calcula os juros devidos com base no valor e no prazo do empréstimo.

> **[Descrição visual]:** Mesmo código do Slide 12, com o método dentro da borda verde e uma caixa azul destacando a seção `#Arrange - set up the test parameters` (`p = 0`, `r = 3`, `n = 31`, `result_should_be = 0`), apontada pelo rótulo **Arrange (Preparar)**.

Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Página 8

#### Slide 15 — Exemplo de Teste Unitário Automatizado *(numeração no slide: 15)*

O código exemplo mostra um teste automatizado simples (em Python) para uma função que faz cálculos de planejamento financeiro

A função (em Python) **`interest_calculator (p, r, n)`** calcula os juros devidos com base no valor e no prazo do empréstimo.

> **[Descrição visual]:** Mesmo código do Slide 12, com uma caixa azul destacando a seção `#Action - Call the method to be tested` (`interest = interest_calculator (p, r, n)`), apontada pelo rótulo **Action (Executar)**.

Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

#### Slide 16 — Exemplo de Teste Unitário Automatizado *(numeração no slide: 16)*

O código exemplo mostra um teste automatizado simples (em Python) para uma função que faz cálculos de planejamento financeiro

A função (em Python) **`interest_calculator (p, r, n)`** calcula os juros devidos com base no valor e no prazo do empréstimo.

> **[Descrição visual]:** Mesmo código do Slide 12, com uma caixa azul destacando a seção `#Assert - test what should be true` (`self.assertEqual (result_should_be, interest)`), apontada pelo rótulo **Assert (verificar)**.

Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Página 9

#### Slide 17 — Lembra da 1ª Aula? A Pirâmide do Teste: Teste de Integração e de features *(numeração no slide: 17)*

- A implementação de funcionalidades ou *features* em software envolve a integração de unidades funcionais (pacotes, classes, componentes, serviços.)
  - E como estas interagem....

> **[Descrição visual do diagrama — The test pyramid]:** Mesma pirâmide dos slides anteriores (`System tests`, `Feature tests`, `Unit tests` e seta `Increased automation / Reduced costs`), com seta apontando para a camada `Feature tests`.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Bons testes unitários, dão maior confiança de que as unidades funcionais e os componentes que a implementam se comportarão, individualmente, conforme o esperado.
- Unidades, partes e componentes podem até funcionar bem separadamente; mas, também podem interagir entre si de forma inesperada quando postas juntas; portanto, ainda será **necessário fazer testes de integração e testes de *features* e o end-to-end** (grandes funcionalidades, processos, etc.)
  - Estes Teste ‘provocam’ a integração das unidades acionadas, mas estas são melhor verificadas dois a dois (pares)

---

#### Slide 18 — Lembra da 1ª Aula? A Pirâmide do Teste: Teste de Integração e de features *(numeração no slide: 18)*

- Usuários acessam funcionalidades por meio da interface gráfica do (GUI) do produto.
- No entanto, o teste baseado em GUI é caro para automatizar e gerenciar;
  - **Há estratégia alternativa** para fazer o teste da *feature*.

> **[Descrição visual do diagrama — The test pyramid]:** Mesma pirâmide (`System tests`, `Feature tests`, `Unit tests`), com seta apontando para `Feature tests`.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Isso envolve projetar o software para partes implementadas serem acessadas por meio de API, e não apenas pela GUI.
  - **Decacoplar o FrontEnd (GUI) do BackEnd (APIs/serviços)**
- Parte dos testes de funcionalidade/integração podem avaliar as funcionalidades diretamente por meio das API (20%- Conh)
- Outra parte por meio da interação direta do usuário por meio da interafce como o sistema (10% - segundo Conh)

---

### Página 10

#### Slide 19 — Testando com ou sem interação com a GUI: Teste de Integração e de features *(numeração no slide: 19)*

- A Figura ao lado mostra como se comporta o teste de *features*/integração diretamente por meio da API, sem interação direta do usuário por meio da interface do sistema (GUI), seja browser ou mobile APP.

> **[Descrição visual do diagrama — Feature testing through an API]:**
> - No topo, bloco azul **Browser or mobile app interface** com três setas bidirecionais ligando-o ao bloco **API** (amarelo).
> - À esquerda, bloco **Feature tests** (amarelo) com seta apontando diretamente para **API**.
> - Abaixo de **API**, quatro setas descem para **Feature 1**, **Feature 2**, **Feature 3** e **Feature 4**.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Por exemplo, uma série de chamadas de API pode ser usada para ‘emular’ a mesma sequência que ocorre na tela da *feature* do sistema. Ex: para compartilhar um documento com outro usuário, especificando seu e-mail:
  1. Coletar o endereço de e-mail do outro usuário
  2. Coletar as informações de identificação do documento
  3. Verificar se as permissões de acesso permitem o compartilhamento
  4. Verificar se o e-mail especificado é válido e pertence a um usuário registrado.
  5. Adicionar o documento ao espaço de trabalho compartilhado

---

#### Slide 20 — Testes End-to-End (grandes funções) pela GUI: Também para testes de sistema *(numeração no slide: 20)*

- Esta outra Figura mostra o teste usando a **GUI** do browser ou o app mobile, por interação direta com a interface do sistema.
- Não é simples implementar testes automatizados End-to-End e de funcionalidades pela **GUI**:
  - Ferramentas caras

> **[Descrição visual do diagrama — Interaction recording and playback]:**
> - No topo, **Browser or mobile app interface** (oval/retângulo azul).
> - À esquerda, duas setas descem da interface para **User action recording** $\rightarrow$ seta para **Interaction session record** $\rightarrow$ seta para **User action playback** $\rightarrow$ duas setas sobem de volta para **Browser or mobile app interface**.
> - Abaixo da interface, setas descem para **System API**, que por sua vez aponta para **System being tested**.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Várias verificações de resultado ***(asserts)*** são necessárias – memorize esta a palavra)
- Assim, exige checar se cada umas das etapas do teste foram executadas conforme o esperado.
- Alguma automação de testes de funcionalidades pode ser possível usando uma estrutura parecida com testes unitários
  - Na maioria das vezes é necessário usar uma ferramenta (ou *framework*) especializada para este tipo de testes.

---

### Página 11

#### Slide 21 — Testes End-to-End (grandes funções) pela GUI: Também para testes de sistema *(numeração no slide: 21)*

- Testes de sistema e End-to-End também servem para verificar os dois tipos de requisitos:
  - **RFs** (Grandes Funções do sistema e suas Regras de Negócio) – checando se a saída está correta e o comportamento da tela também....
  - **RNFs** (Não-Funcionais), como *timeout*, performance, segurança...

> **[Descrição visual do diagrama — Interaction recording and playback]:** Mesmo diagrama do Slide 20 (`Browser or mobile app interface`, `User action recording`, `Interaction session record`, `User action playback`, `System API`, `System being tested`).
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- O testador de sistema deve definir um caso de teste para cada comportamento importante suportado pela tela (seja de um ou vários passos), por seleção de itens em menus, de telas, inserção de informações pelo teclado, *clicks* em botões, etc.
  - Identificar pontos onde uma verificação intemediária (*assert*) do resultado até aquele ponto do processo será necessária.
  - Definir as saídas esperadas (Oráculo)

---

#### Slide 22 — Testes End-to-End (grandes funções) pela GUI: Também para testes de sistema *(numeração no slide: 22)*

- Testes de Sistema e End-to-End envolvem testar como se fosse o usuário, identificar como este usa a **GUI** que está sendo testada - os cenários comportamentais. E então executá-los como testes:
  - Manuais – Roteiros em “excel”
  - Automatizados – por meio de ferramenta ou *framework*

> **[Descrição visual do diagrama — Interaction recording and playback]:** Mesmo diagrama do Slide 20.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Deve-se buscar comportamentos (sequencias/interações na tela) e entre diversas telas que possam causar problemas, ou sejam, que levem a falhas do sistema e a outras anomalias.
- **End-to-End** é mais do que testar uma funcionalidade grande (que engloba várias *features*). Pode ser também:
  - Um processo de negócio (prestação de contas), um ciclo de vida do negócio (abrir, operar e fechar uma conta de banco).

---

### Página 12

#### Slide 23 — Testes End-to-End (grandes funções) pela GUI: Também para testes de sistema *(numeração no slide: 23)*

- As ferramentas de gravação de interação guardam movimentos e cliques, seleções de menu, entradas de teclado e as registram.
- Salvam a sessão de interação e podem reproduzi-la depois (*playback*), enviando comandos para o aplicativo e replicando-os na interface do usuário (GUI).

> **[Descrição visual do diagrama — Interaction recording and playback]:** Mesmo diagrama do Slide 20.
> - Fonte: SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

- Essas ferramentas também oferecem suporte ao testador programar ‘scripts’ de automação, para que possa escrever e executar estes cenários expressos como automação de teste.
- Ex: Isso é particularmente útil para testes de usabilidade, de múltiplos browsers ou SOs, pois ajuda a verificar se o seu software funciona da mesma maneira em diferentes navegadores ou Sistemas operacionais *mobile*.

---

#### Slide 24 — Principais Frameworks de Automação de Testes *(numeração no slide: 24)*

- Os frameworks de teste fornecem uma classe base e pronta, em geral chamada `"TestCase"`, que é usada pelo **framework** de teste.
  - Teste Unitário: **JUnit, PyTest, PyUnit, NUnit**
  - Teste API ou BDD: **Postman, Cucumber**
  - Teste de *Features*, Sistema e End-To-End: **Selenium, Cypres, Playwright**
- Para criar um teste automatizado, o *tester* define sua própria classe de teste como uma subclasse (herança) desta classe `TestCase` do framework.
- Os frameworks de teste incluem uma maneira de executar (**TestRunner**) e então verificar e reportar os resultados dos testes (**assert methods**).


---


# 8. Aula 07/08 — Grafos Causa-Efeito, Thread Testing e Cenários (Roteiros)

## 07) Técnicas de Teste de Software — Grafos Causa-Efeito, Teste de Threads e Cenários (Roteiros)

- **Disciplina:** Fundamentos e Técnicas de Verificação e Validação de Software (PUC-Campinas)
- **Professor:** Prof. Ivan Granja
- **Arquivo-fonte:** `08 GrCausaEfeitoThreadsCenários.pdf` (19 páginas, 38 slides)
- **Nota de equivalência:** O arquivo `07 CX-Preta GrCausaEfeitoThreadsCenários.pdf` é idêntico byte a byte a `08 GrCausaEfeitoThreadsCenários.pdf`.

---

### Slide 1 (Página 1)

**Instituição:** PUC-Campinas (Pontifícia Universidade Católica)

> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**07) – Técnicas de Teste de Software**
**Grafos Causa-Efeito, Teste de Threads e Cenários (Roteiros)**

*Prof. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

## Grafos de Causa-Efeito

---

### Slide 3 (Página 2)

#### Grafos de Causa-Efeito — Simbologia (*Symbology*)

> **[Diagrama]** O slide apresenta os quatro conectores lógicos básicos de um Grafo de Causa-Efeito ligando nós de causa ($c_1, c_2$) a um nó de efeito ($e_1$):

1. **Identity** (Identidade): nó $c_1$ ligado diretamente por uma linha/seta a $e_1$:
   $$\begin{cases} \text{se } c_1 = 1 \Rightarrow e_1 = 1 \\ \text{se } c_1 = 0 \Rightarrow e_1 = 0 \end{cases}$$

2. **"Not"** (Negação): nó $c_1$ ligado a $e_1$ com símbolo de negação (laço/til `~` sobre a aresta):
   $$\begin{cases} \text{se } c_1 = 1 \Rightarrow e_1 = 0 \\ \text{se } c_1 = 0 \Rightarrow e_1 = 1 \end{cases}$$

3. **"Or"** (Disjunção): nós $c_1$ e $c_2$ convergem para $e_1$ atravessando um arco marcado com $\lor$:
   $$\begin{cases} \text{se } c_1 = 1 \text{ ou } c_2 = 1 \Rightarrow e_1 = 1 \\ \text{se } c_1 = 0 \text{ e } c_2 = 0 \Rightarrow e_1 = 0 \end{cases}$$

4. **"And"** (Conjunção): nós $c_1$ e $c_2$ convergem para $e_1$ atravessando um arco marcado com $\land$:
   $$\begin{cases} \text{se } c_1 = 1 \text{ e } c_2 = 1 \Rightarrow e_1 = 1 \\ \text{se } c_1 = 0 \text{ ou } c_2 = 0 \Rightarrow e_1 = 0 \end{cases}$$

---

### Slide 4 (Página 2)

#### Grafos de Causa-Efeito — Restrições (*Constraints*)

> **[Diagrama]** O slide ilustra as cinco restrições padrão entre nós ($a, b, c$) representadas por linhas tracejadas:

1. **Exclusive (`E`)**: linhas tracejadas partindo do rótulo `E` com setas apontando para os nós `a` e `b` (no máximo um dos nós pode ser verdadeiro).
2. **Inclusive (`I`)**: linhas tracejadas partindo do rótulo `I` com setas apontando para os nós `a`, `b` e `c` (pelo menos um dos nós deve ser verdadeiro).
3. **Only one (`O`)**: linhas tracejadas partindo do rótulo `O` com setas apontando para os nós `a` e `b` (exatamente um dos nós deve ser verdadeiro).
4. **Requires (`R`)**: seta curva tracejada partindo do nó `a` para o nó `b`, rotulada com `R` (se `a` ocorre, `b` é requerido).
5. **Masks (`M`)**: seta curva tracejada partindo do nó `a` para o nó `b`, rotulada com `M` (a ocorrência de `a` mascara/impede `b`).

---

### Slide 5 (Página 3)

#### Grafos de Causa-Efeito

**Exemplo:** Determinar tarifa de Energia Elétrica a cobrar

**Causas:**
1. Indicador Residencial
2. Indicador Comercial
3. Consumo em horário de pico $> 100\text{ Kw/h}$
4. Consumo Normal $\ge 100\text{ Kw/h}$

**Efeitos:**
- 101 - Taxa A
- 102 - Taxa B
- 103 - Taxa C

---

### Slide 6 (Página 3)

#### Grafos de Causa-Efeito — Grafo do Exemplo

> **[Diagrama]** Grafo Causa-Efeito completo conectando as causas (`1`, `2`, `3`, `4`), nós intermediários (`11`, `12`, `13`, `14`, `15`, `16`) e efeitos (`101`, `102`, `103`):
>
> - **Restrições entre causas:**
>   - `E` (*Exclusive*) entre `1` (Indicador Residencial) e `2` (Indicador Comercial), com setas tracejadas apontando para `1` e `2`.
>   - `R` (*Requires*) entre `3` e `2`, com seta tracejada partindo de `3` e apontando para `2`.
> - **Nós intermediários e conexões:**
>   - `15` ($\lor$): recebe entradas diretas de `1` e `2`. Sua saída segue em direção a `103` (e ramifica para a lógica dos demais efeitos).
>   - `11` ($\land$): recebe entradas diretas de `2` e `3`.
>   - `12` ($\land$): recebe entradas negadas ($\sim$) de `3` e `4`.
>   - `13` ($\lor$): recebe entradas diretas de `3` e `4`.
>   - `14` ($\land$): recebe entrada direta de `1` e saída de `12`. Sua saída liga-se a `101`.
>   - `16` ($\land$): recebe entrada vinda de `11` e entrada vinda de `4` (com negação $\sim$ no percurso) / `13`, conectando-se aos efeitos `101`, `102` e `103` conforme a combinação das arestas do diagrama.
> - **Efeitos:** `101`, `102`, `103`.

---

### Slide 7 (Página 4)

#### Grafos de Causa-Efeito — Interpretação parcial

> **[Diagrama]** No canto superior esquerdo aparece em miniatura o grafo completo do Slide 6 e, abaixo dele, o subgrafo destacado ligando `1`, `3`, `4` aos nós intermediários `12` e `14` até o efeito `101`:
> - `3` (com negação $\sim$) e `4` (com negação $\sim$) entram em `12` com operador $\land$.
> - `1` e `12` entram em `14` com operador $\land$.
> - `14` liga-se diretamente a `101`.

**Interpretação parcial**
**101 – Taxa A**
- Depende de 14 e 12
  - 14 depende de 1 (indicador residencial)
  - 12 depende de **não** 3 (consumo em horário de pico $> 100\text{Kw/h}$)
  - **e**
  - 12 depende de **não** 4 (Consumo Normal $\ge 100\text{ Kw/h}$)

---

### Slide 8 (Página 4)

#### Diretrizes de Uso

- Útil quando há **muitas combinações** de vários dados de entradas
- Útil quando da validação de código + GUI (UI)
- Processamento do objeto de teste possui muitos *if-then-elses*
- Se tabelas de decisão fizerem parte do esforço de análise e especificação o teste será facilitado
- Grafos causa-efeito podem ser úteis como passo intermediário entre a especificação e tabela de decisão

---

### Slide 9 (Página 5)

#### Tabelas de Decisão e Grafos Causa-efeito também podem ser úteis combinadas com GUI

> **[Captura de tela]** Janela da aplicação **"Conversor de Taxa de Câmbio"** contendo:
> - Campo *dropdown* **Moeda Base:** `Real(R$)`
> - Campo de texto **Valor a Converter:** `1`
> - Campo de texto (saída) **Valor Convertido:** *(em branco)*
> - Campo *dropdown* **Moeda Conversão:** `Real(R$)`
> - Botões inferiores: `Converter`, `Limpar`, `Finalizar` (além dos botões de minimizar e fechar `X` na barra de título).

- Deriva-se os **casos de teste** a partir do comportamento da Interface e da Especificação
  - **Entradas:** Diferentes combinações de DADOS (de qualquer fonte) + EVENTOS
- Para gerar a massa teste, aplica-se as combinações de **dados de teste** (dados de entrada) providas pelas Tabelas de Decisão

---

### Slide 10 (Página 5)

#### Grafo Causa-Efeito para Comportamento da GUI

| Causas | Intermediários | Efeitos |
| :--- | :--- | :--- |
| `C1` MB Selec | `C 1.2.4.6` | `E1` Valor convertido |
| `C2` MC Selec <> MB | `C 1.3.4.6` | |
| `C3` MC Selec = MB | | |
| `C4` VaC > 0 | `C 1.2.5.6` | `E2` Msg Erro |
| `C5` VaC <= 0 | `C 1.3.5.6` | |
| `C6` Click CONVERTER | | `E3` Limpa Campos Da Tela |
| `C7` Click LIMPAR | | |
| `C8` Click Finaliz. ou “X” | | `E4` Fim Programa |

---

### Slide 11 (Página 6)

#### Grafo Causa-Efeito para Comportamento da GUI (Grafo Conectado)

> **[Diagrama]** Apresenta a mesma tabela do Slide 10 agora conectada por arestas coloridas ligando Causas $\to$ Intermediários $\to$ Efeitos:
> - **Caminho Azul (`C 1.2.4.6` $\to$ `E1`):** `C1` (MB Selec), `C2` (MC Selec <> MB), `C4` (VaC > 0) e `C6` (Click CONVERTER) conectam-se a `C 1.2.4.6`, que se liga a `E1 Valor convertido`.
> - **Caminho Verde (`C 1.3.4.6` $\to$ `E2`):** `C1`, `C3` (MC Selec = MB), `C4` e `C6` conectam-se a `C 1.3.4.6`, que se liga a `E2 Msg Erro`.
> - **Caminho Laranja (`C 1.2.5.6` $\to$ `E2`):** `C1`, `C2`, `C5` (VaC <= 0) e `C6` conectam-se a `C 1.2.5.6`, que se liga a `E2 Msg Erro`.
> - **Caminho Roxo (`C 1.3.5.6` $\to$ `E2`):** `C1`, `C3`, `C5` e `C6` conectam-se a `C 1.3.5.6`, que se liga a `E2 Msg Erro`.
> - **Ligação Direta (`C7` $\to$ `E3`):** `C7 Click LIMPAR` liga-se diretamente a `E3 Limpa Campos Da Tela`.
> - **Ligação Direta (`C8` $\to$ `E4`):** `C8 Click Finaliz. ou "X"` liga-se diretamente a `E4 Fim Programa`.

---

### Slide 12 (Página 6)

#### Tabelas de Decisão para gerar Dados de Teste

| Condições / Ações | Regra 1 | Regra 2 | Regra 3 | Regra 4 | Regra 5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **C1: Moeda Base** | V1 | i1 | -o- | V1 | V1 |
| **C2: Moeda de Conversão** | V1 | -o- | i2 | I1 | V1 |
| **C3: Valor a Converter** | V1 | -o- | -o- | -o- | I1 |
| **A1: Valor Convertido = Valor a Converter * Taxa** | X | | | | |
| **A2: Msg Erro: Moeda Inválida** | | X | X | | |
| **A3: Msg Erro: Valor a Converter Inválido** | | | | | X |
| **A4: Msg Erro: Escolheu mesmas moedas** | | | | X | |

**Definição das partições:**
- **Moeda Base:** $\text{v1} = \{\text{Real, Dolar, Euro, Iene, Libra}\}$ $\quad \text{i1} = \{\text{ outras moedas }\}$
- **Moeda Conversão:** $\text{v1} = \{\text{Real, Dolar, Euro, Iene, Libra}\} - \{\text{Moeda Base}\}$
  $\text{i1} = \text{Moeda Base} \quad \text{i2} = \{\text{ outras moedas }\}$
- **Valor a converter:** $\text{v1} = \{\text{valor converter} > 0\} \quad \text{i1} = \{\text{valor converter} \le 0\}$

---

### Slide 13 (Página 7)

#### Casos de Teste

| # Caso Teste | Entrada 1 | Entrada 2 | Entrada 3 | Entrada 4 | Entrada 5 (pelo BD) | Saída Esperada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1 (1-2-4-6)** *(linha destacada em verde)* | Moeda Base | Moeda a Converter | Valor a Converter | Botão Converter | Taxa de Conversão | Val Convertido ou MSG de Erro |
| **2** | Moeda Base | Moeda a Converter | Valor a Converter | Botão LIMPAR | Taxa de Conversão | Val a Converter = 1 e Val Convertido em branco |
| **3** | Botão Converter | - | - | - | - | Valor Convertido ou Mensagem de Erro |
| **4** | Botão Limpar | - | - | - | - | Val a Converter = 1 e Valor Convertido em Branco |
| **5** | Botão Finalizar | - | - | - | - | Encerrar Aplicação |
| **6** | Botão “X” | - | - | - | - | Encerrar Aplicação |
| **7** | Valor Convertido | - | - | - | - | Impedir Preenchimento |

Neste caso de teste, há informações que orientarão a geração de:
- Massa de Dados de Entrada
- Dados de Saída
- Scripts de Teste

---

### Slide 14 (Página 7)

#### Casos de Teste — Instanciados com a Massa de Dados + Eventos

**Caso de Teste #1**

| Moeda Base *(Entrada)* | Moeda a Converter *(Entrada)* | Valor a Converter *(Entrada)* | Botão Converter *(Entrada)* | Taxa *(Entrada)* | Saída Esperada |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Real | Real | 1 | Click | - | **Mensagem Erro:** “moeda selecionadas são as mesmas” |
| Dólar | Real | 100 | Click | 2,04 | **Valor Convertido:** 204,00 |
| Real | Euro | -150,44 | Click | - | **Mensagem de Erro:** “Valor a converter inválido” |
| Euro | Peso | 0,18 | Click | - | **Mensagem Erro:** “moeda Selecionada Inválida” |
| Real | Euro | 8,79 | Click | 0,37 | **Valor Convertido:** 3,25 |
| .... | .... | .... | .... | .... | ... |

> **[Anotações visuais no diagrama]** Três balões explicativos apontam para as colunas da tabela:
> - **Massa de Dados** $\to$ aponta para as colunas `Moeda Base`, `Moeda a Converter`, `Valor a Converter` e `Taxa`.
> - **Evento** $\to$ aponta para a coluna `Botão Converter`.
> - **Saídas Esperadas** $\to$ aponta para a coluna `Saída Esperada`.

---

### Slide 15 (Página 8)

## Thread Testing

---

### Slide 16 (Página 8)

#### Thread Testing - Princípios

- Princípios da Técnica
  - Aplicação dos Conceitos Primitivos Dados. Dispositivo, Ação, Evento para descobrir *threads* que originem casos de teste
  - Uso do modelo comportamental (ou de controle) como base para geração de casos de teste do objeto do teste (sistema, sub-sistema, transação...)

---

### Slide 17 (Página 9)

#### Conceitos Básicos - ASF

- **ASF (Função/Ação Atômica do Sistema):** é observável no momento em que uma ação significativa acaba de ser executada no sistema.
- Em Sistemas dirigidos por eventos, ASF são separados por **pontos de ociosidade do sistema**
  - Pontos de ociosidade são aqueles em que o sistema acabou de executar a última ação atômica (ASF) e está aguardando um novo evento para disparar (*triggering*) uma nova ação.

---

### Slide 18 (Página 9)

#### Thread Testing - Mecanização

- Mecanização da Técnica
  - Identificação de ASFs do Objeto do Teste
  - Modelagem de um grafo, contendo as transições entre os ASFs
  - Identificação das Threads
  - Instanciação de Casos de teste para as threads segundo algum critério
    - Baseada em Eventos/Sinais
    - Baseada em Dados
    - Baseada em Estados

---

### Slide 19 (Página 10)

#### Conceitos Básicos - Thread

- *Thread* (linha, fio, filamento) é algo difícil de definir ao pé da letra
- É possível tratar *threads* como um conceito primitivo, permitindo várias visões:
  - **Cenário** de Uso (de ponta a ponta – *end-to-end*)
  - Sequência de transições em uma máquina de estados finitos (do estado inicial até o final)
  - Sequência nivelada de eventos-ações, que integram um cenário de ponta a ponta

---

### Slide 20 (Página 10)

#### Exemplo - Grafo Caixa Eletrônico

> **[Diagrama]** Grafo direcionado de ASFs de um Caixa Eletrônico:
> - **Ponto inicial** (círculo preto sólido) e conector **`A`** apontam para **`1. Entrada Cartão`**.
> - **`1. Entrada Cartão`** possui um auto-laço (`1` $\to$ `1`) e uma transição para **`2. Validar Senha`**.
> - **`2. Validar Senha`** possui uma transição de retorno para **`1. Entrada Cartão`** e uma transição para **`3. Escolha Transação`**.
> - **`3. Escolha Transação`** ramifica-se para três nós:
>   - **`4. Consulta Saldo`**
>   - **`5. Depósito`**
>   - **`6. Saque`** (que também possui um auto-laço `6` $\to$ `6`).
> - Os nós `4`, `5` e `6` convergem para **`7. Finalização Transação`** (destacado em amarelo).
> - **`7. Finalização Transação`** aponta para o conector **`A`**.

**Legenda no slide:**
- **Nós:** ASF
- **Arcos:** Fluxo
- **Threads:** caminhos entre ASF *fonte* e ASF *sumidouro* (*Ponta a ponta*)

---

### Slide 21 (Página 11)

#### Conceitos Básicos - Thread Testing

- **Dados:** Informação, persistente ou não, usada e/ou produzida pelo sistema
- **Ações:** Disparadas em função de alguma entrada (dados e/ou eventos) e que produzem saídas (dados ou sinais que poderão ser reconhecidos como eventos por outros objetos).
  - Ações são sensíveis à metodologia em uso, por isso podem ter várias denominações:
    - Transformação; transformação de dados;
    - Transformação de controle; processo; função;
    - Tarefa; método; serviço

---

### Slide 22 (Página 11)

#### Conceitos Básicos - Thread Testing

- **Dispositivo:** Condutor entre o meio e o sistema
  - Fonte (ponte físico-lógico)
  - Destino (ponte lógico-físico)
- **Evento:** Entrada que acontece em um dispositivo (ambiente) e é reconhecido pelo sistema
  - Conduzem dados ao sistema
  - Conduzem controle ao sistema
  - Conduzem informação Temporal
- **Sinal (evento particular, só de saída):** Saída para o ambiente decorrente de ação, destinada a um dispositivo, que poderá ser reconhecida como evento pelo próprio (ou por outro) sistema

---

### Slide 23 (Página 12)

#### Conceitos Básicos - Thread Testing

> **[Diagrama conceitual]** Mostra as associações entre os conceitos primitivos:
> - Um bloco externo agrupa `Dado`, `Sinal`, `Evento` e `Dispositivo`:
>   - `Sinal` possui relação de generalização/herança (seta com triângulo vazio) apontando para `Evento`.
>   - `Evento` liga-se a `Dispositivo` pela associação **`ocorre`**.
> - O bloco externo liga-se a `Ação` por duas associações: **`entrada`** e **`Saída`**.
> - `Ação` liga-se a `Thread` pela associação **`Seqüência de`**.
> - Nota abaixo do diagrama: **Todas as associações são N:N**.

---

### Slide 24 (Página 12)

#### Conceitos Básicos - Diferentes Visões

> **[Diagrama]** Relaciona os cinco conceitos primitivos centrais (`Dado`, `Evento`, `Ação`, `Thread`, `Dispositivo`) aos cinco modelos de software ao redor:
> - **`Modelo Estrutural`** liga-se a `Dado`, `Evento` e `Ação`.
> - **`Modelo Contexto`** liga-se a `Dispositivo`.
> - **`Modelo de Dados`** liga-se a `Dado`.
> - **`Modelo Funcional`** liga-se a `Ação` e `Thread`.
> - **`Modelo Comportamental`** liga-se a `Evento` e `Ação`.

---

### Slide 25 (Página 13)

#### Exemplo - Caixa Eletrônico

> **[Diagrama]** Mesmo grafo do Slide 20, agora anotado com rótulos na notação `Evento / Ação`:
> - **Início $\to$ `1. Entrada Cartão`:** `Start / Exibir Tela Boas Vindas`
> - **Auto-laço em `1. Entrada Cartão`:** `Cartão Inválido / Exibir MSGxx` / `Ejetar Cartão`
> - **`1. Entrada Cartão` $\to$ `2. Validar Senha`:** `Cartão Legítimo / Exibir Tela Senha`
> - **`2. Validar Senha` $\to$ `1. Entrada Cartão`:** `Senha Inválida / Exibir MSG xx` / `Exibir Tela Boas Vindas`
> - **`2. Validar Senha` $\to$ `3. Escolha Transação` $\to$ `{4. Consulta Saldo, 5. Depósito, 6. Saque}` $\to$ `7. Finalização Transação`:** *(arcos ainda sem rótulos neste slide)*
> - **`7. Finalização Transação` $\to$ `A`:** `Resultado Conferido / Ejetar Cartão`
> - **Legenda inferior:** `Notação: Evento / Ação`

---

### Slide 26 (Página 13)

#### Modelo Comportamental Vs. Outros modelos

- Grafo modela o comportamento do objeto do teste
- O Comportamento do objeto de teste pode ser testado conjuntamente com o domínio de entrada e de saída do objeto de teste
  - são fundamentais para que as *threads* tornem-se casos de teste e possua massa de dados relevante

---

### Slide 27 (Página 14)

#### Exemplo Thread: Consulta de Saldo

**`Seq ASFs: 1ⁿ-2-3-4-7 ou 1ⁿ-[2-1ⁿ]ⁿ-2-3-4-7`**

> **[Diagrama]** Grafo do Slide 25 destacando em linhas espessas a *thread* de Consulta de Saldo:
> - `Start / Exibir Tela Boas Vindas` $\to$ **`1. Entrada Cartão`** (com auto-laço `Cartão Inválido / Exibir MSGxx / Ejetar Cartão`) $\to$ `Cartão Legítimo / Exibir Tela Senha` $\to$ **`2. Validar Senha`** (com possível retorno `Senha Inválida / Exibir MSG xx / Exibir Tela Boas Vindas` para `1`) $\to$ **`3. Escolha Transação`** $\to$ **`4. Consulta Saldo`** $\to$ **`7. Finalização Transação`** $\to$ `Resultado Conferido / Ejetar Cartão` $\to$ `A`.
> - **Legenda inferior:** `Notação: Evento / Ação`

---

### Slide 28 (Página 14)

#### Grafo Completo: ASFs e pares evento / ação

> **[Diagrama]** Grafo completo refinado com estados de espera/execução e respectivos pares `Evento / Ação` e condições de guarda `[...]`:
> - **`A` $\to$ `1. Aguardando Entrada Cartão`**
> - **Auto-laço em `1`:** `Cartão Inválido / Exibir MSGxx / Ejetar Cartão`
> - **`1` $\to$ `2. Aguardando Senha`:** `Cartão Legítimo / Exibir Tela Senha`
> - **Auto-laço em `2`:** `Senha Inválida [tentativa < 3] / Exibir MSG Senha Inválida / Exibir Tela Senha`
> - **`2` $\to$ `3. Aguardando escolha de Transação`:** `Senha Válida / Exibir Tela Transação`
> - **`3` $\to$ `7. Encerrando Sessão da transação` (caminho de consulta):** `Transação Consulta Saldo Escolhida / Obter Saldo / Exibir Saldo`
> - **`3` $\to$ `5. Efetuando Depósito` $\to$ `7. Encerrando Sessão da transação`:** *(setas sem rótulo textual)*
> - **`3` $\to$ `6. Efetuando Saque`:** `Transação Saque Escolhida / Exibir Tela Saque`
> - **Auto-laço em `6`:** `Valor Saque Inválido / Exibir MSG`
> - **`6` $\to$ `7` (transição superior):** `Saque Inválido [Valor Saque < Numerário] / Exibir Tela Numerário Insuficiente`
> - **`6` $\to$ `7` (transição inferior):** `Saque OK [Valor Saque < Saldo+Limite] / Efetivar Saque / Exibir Tela Saque Concluído`
> - **`7` $\to$ `A`:** `Resultado Conferido / Ejetar Cartão / Encerrar Sessão`

---

### Slide 29 (Página 15)

#### Obtendo os Casos de teste

- Ex: Critérios para Selecionar Casos de Teste
  - Testar todos os Eventos
  - Testar todas as Ações
  - Testar todas as AFS
  - Testar todas as Transições
  - Testar todos Cenários End-to-End

- Ex: Todos as ASFs
  - As 3 Threads abaixo serão suficientes = 3 caso de testes
  - `1-2-3-4-7-`; `1-2-3-5-7`; `1-2-3-6-7`

---

### Slide 30 (Página 15)

#### Obtendo os Casos de teste

- Threads do Exemplo, segundo o Critério **Todos os Cenários End-to-End**
  - Cartão Inválido (`1-1-*`)
  - Senha Inválida 3 Vezes (`1-2-2-2-1`)
  - Senha Inválida 2 Vezes (`1-2-2-3-*`)
  - Consulta de Saldo (`1-2-3-4-7`)
  - Depósito Bem Sucedido (`1-2-3-5-7`)
  - Saque Bem-Sucedido (`1-2-3-6-7`)
  - Saque: Insuficiência de Numerário (`1-2-3-6-7`)
  - Saque: Saldo Insuficiente (`1-2-3-6-7`)
  - Etc....

**`*` Qualquer sequência deste ponto em diante até o nó final do grafo**

---

### Slide 31 (Página 16)

#### Obtendo os Casos de teste

| # Caso Teste | Entrada 1 | Entrada 2 | Entrada 3 | Entrada 4 | Entrada 5 | Saída Esperada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** *(linha destacada em verde)* | Cartão | Senha | Botão SALDO | Botão Saldo Conferido | - | Comprovante de Saldo |
| **2** | Cartão | Senha | Senha | Senha | - | Cartão Bloqueado |
| **3** | Cartão | - | - | - | - | Cartão Inválido |
| **4** | Cartão | Senha | Botão Depósito | Valor Depósito | Botão Depósito Conferido | Saldo Acrescido valor Depósito / Comprovante Impresso |
| **5** | ... | ... | .... | .... | ... | ... |
| **6** | .... | .... | .... | .... | ... | ... |
| **7** | .... | ..... | .... | .... | .... | ..... |

Neste caso de teste, há informações que orientarão a geração de:
- Massa de Dados de Entrada
- Dados de Saída (saída calculada pelo oráculo)
- Scripts de Teste

---

### Slide 32 (Página 16)

#### Casos de Teste Instanciados

**Caso de Teste #1**

| Cartão *(Entrada)* | Senha *(Entrada)* | Botão SALDO *(Entrada)* | Botão Saldo Conferido *(Entrada)* | Saída Esperada |
| :--- | :--- | :--- | :--- | :--- |
| `1234 45544` | `562123` | `Click` | `Click` | **Saldo = R$ 89,00** |
| `36474 43423` | `8928333` | `Click` | `Click` | **Saldo = R$ -1.892,00** |
| .... | .... | .... | .... | ... |

> **[Anotações visuais no diagrama]** Três balões explicativos apontam para as colunas da tabela:
> - **Massa de Dados de Entrada** $\to$ aponta para as colunas `Cartão` e `Senha`.
> - **Eventos** $\to$ aponta para as colunas `Botão SALDO` e `Botão Saldo Conferido`.
> - **Saídas Esperadas** $\to$ aponta para a coluna `Saída Esperada`.

---

### Slide 33 (Página 17)

## Teste de Cenários
## (Roteiros de Negócio)

---

### Slide 34 (Página 17)

#### Cenários (Roteiros de negócio) — Princípios

- Princípios da Técnica
  - Verificar comportamentos resultantes da combinação e agrupamento de diversos testes preparados para níveis anteriores.
  - Aproveitar casos de teste já gerados usando-se as técnicas anteriores, muitas vezes exigindo uma nova massa de dados
  - Permite reproduzir situações (eventos) do mundo real ligados ao sistema em sua totalidade (cenários de teste)
  - Complementa as técnicas anteriores e mostra-se útil nos testes de Validação e Sistema

---

### Slide 35 (Página 18)

#### Cenários (Roteiros de Negócio) — Mecanização

- Mecanização da Técnica
  - Ter em mãos todos os casos de teste já usados para cada funcionalidade testada individualmente (caso de uso, transação, etc..)
  - Montar cenários (roteiros de negócio) combinando casos de teste disponíveis, segundo algum critério.
  - Preparar scripts para os roteiros levantados
    - Poderá requer adaptações nas massas de teste disponíveis (condições e principalmente nos valores de entrada a serem utilizados)

---

### Slide 36 (Página 18)

#### Exemplo — Sistema Contas Correntes

| Funcionalidade | Casos de Teste (e/ou suas variações) disponíveis |
| :--- | :--- |
| **Abrir Conta** | `CT#1`: Abertura bem sucedida; `CT#2`: Erro na abertura da conta |
| **Encerrar Conta** | `CT#3`: Conta com resíduo de fundo; `CT#4`: Conta já encerrada; `CT#5`: Encerramento OK; `CT#6`: Conta devedora; `CT#7`: Não cumpre prazo inatividade |
| **Depósito** | `CT#8`: Depósito OK |
| **Saque** | `CT#9`: Saque bem sucedido; `CT#10`: Saldo insuficiente; `CT#11`: Numerário Insuficiente; `CT#12`: Excede o Limite diário |
| **Efetuar Transferência** | `CT#13`: Transferência OK; `CT#14`: Limite Excedido; `CT#15`: Conta Alvo Inexistente |
| **Autenticação** | `CT#16`: PIN e PASSWORD OK; `CT#17`: Erro no PIN; `CT#18`: Erro na PASSWORD |

---

### Slide 37 (Página 19)

#### Exemplo — Sistema Contas Correntes

| Cenário | Seqüência de Casos de Teste anteriores (condições a impor) |
| :--- | :--- |
| **Saldo Devedor** | `1+16+8+9` (valor $>$ saldo e $<$ Limite crédito) |
| **Sugerir Cliente Especial** | `1 + [ [16+8] | [16+9] | [16+13] ]ⁿ` (saldo médio do período $>$ parâmetro desejado) |
| **Identificar Bons Clientes sem movimentação** | `1 + [ [16+8] | [16+9] | [16+13] ]ⁿ` (saldo médio $>$ parâmetro & ultimo-mov $<$ data) |
| **Apontar evento para CRM** | `1 + [ [16+8] | [16+9] | [16+13] ]ⁿ` (perfil movimentação = parâmetro desejado) |
| **Perda de bom cliente** | `1 + [ [16+8] | [16+9] | [16+13] ]ⁿ + 3` (resíduo fundo $>$ parâmetro ou saldo médio $>$ parâmetro) |

---

### Slide 38 (Página 19)

#### Diretrizes de Uso

- Aplicação é Fácil
- Definir um critério (baseado nos modelos de negócio) para identificar cenários relevantes
- Armazenar os cenários gerados (um cenário inteiro pode servir na seqüência definida para outro cenário)


---


# 9. Aula 09 — Testes End-to-End (Especificações de Casos de Uso e User Stories)

## 08) Técnicas de Teste de Software — Teste Baseado em Especificações de Casos de Uso e User Stories

- **Disciplina:** Fundamentos e Técnicas de Verificação e Validação de Software (PUC-Campinas)
- **Professor:** Prof. Ivan Granja
- **Arquivo-fonte:** `09. E-2-E UseCasesSpecs_UserStories.pdf` (16 páginas, 31 slides)

---

### Slide 1 (Página 1)

**Instituição:** PUC-Campinas (Pontifícia Universidade Católica)

> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**08) – Técnicas de Teste de Software**
**Teste Baseado em Especificações de Casos de Uso e User Stories**

*Prof. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

## Considerações sobre Teste End-To-End (E2E)
### *High Order Testing*

---

### Slide 3 (Página 2)

#### Teste END-TO-END (E-2-E)

Teste Direcionado a objetos de mais alta ordem (*high order*)
Produtos que são testados
- *User stories*
- *Features* e Funcionalidades
- Processos de negócio
- Grupos de processos relacionados

- São testes de ponta a ponta (E-2-E) nos quais a variação dos testes também se dá nos múltiplos cenários obtidos do **fluxo de conversação** do que está sendo testado, não apenas nos dados.

> **[Diagrama]** Pirâmide de testes exibida à direita, dividida em três camadas com indicação de abordagem à esquerda (`Black Box` nas camadas superiores e `White Box` na base):
> - **Topo (Black Box):** **End-to-End** (`10⁰ of 1m Web Tests`)
> - **Meio (Black Box):** **Integration** (`10ⁿ⁺¹ of 1s Service Tests`)
> - **Base (White Box):** **Unit** (`10ⁿ⁺² of 1ms of Code Tests`)

---

### Slide 4 (Página 2)

#### Teste END-TO-END — O que são Fluxos de Conversação?

- Artefatos do projeto que narram (ou ‘demonstram’) como se dá a interação entre usuário e o sistema, assim indicam os eventos (ações provocadas pelo usuário na **UI – User Interface**) envolvidos:
  - Mover do *mouse*, Cliques/Seleção de Menus e Objetos...
  - Digitação de Dados, Acionamento de botões
- Sistema reage a eventos executando ações internas
  - Acionam *controllers* ou serviços de APIs, carrega outra tela
  - Instanciam objetos, executam métodos/funções, etc..
- Assumiram várias formas na evolução da ES:
  - Fluxogramas interativos
  - Fluxos narrativos e Especificações tabulares de *use cases*
  - Protótipos de baixa ou de alta fidelidade

---

### Slide 5 (Página 3)

#### Quais Comportamentos testar? Quem é o Oráculo

- Tratando-se de ‘High-order testing’ os testes end-to-end (E-2-E) podem ter duas abordagens:

**Abordagem 1:** Automação que simule a tela real, passo a passo, sempre na mesma sequência.
- uma série de chamadas de API pode ser necessária para ‘emular’ a mesma sequencia que ocorre na tela do sistema, com variação de dados, se necessário.
- Um caso de teste p/cada comportamento (cenário) identificado na tela – Técnicas Threads, GCE, Diagrama de estados da tela
- Múltiplas AAA em um mesmo caso de teste – *Arrange/Action/Assert* (preparar, executar e verificar)

---

### Slide 6 (Página 3)

#### Quais Comportamentos testar? Quem é o Oráculo

- Tratando-se de ‘High-order testing’ os testes end-to-end (E-2-E) podem ter duas abordagens:

**Abordagem 2:** Teste na(s) UI(s) envolvidas – Alto custo de automação (Ver slides de automação de teste)
- Teste **manual** ou **Ferramentas de gravação de interação** registram movimentos e cliques, seleções de menu, entradas de teclado
  - Estas ferramentas de automação tem altos custos
- Altos custos de gestão/manutenção dos testes
- Podem ser substituidas pelos *scripts* (casos de teste) em *frameworks* selecionado (Selenium, por exemplo)
  - Custos mais controlados, mas ainda altos

---

### Slide 7 (Página 4)

#### Quem é o Oráculo de um teste E-2-E?

- **O Coração dos Testes:** Critérios de Aceite
- **O que são:** Regras e condições que estão contidas e determinam se a *user story*, cenário ou o *use case* foi concluída(o) com sucesso.
- **Papel do testador:** Derivar testes diretamente desses critérios e selecionar o oráculo adequado
- **Onde estão os requisitos/regras:** itens citados e referenciados no fluxo narrativo de um caso de uso
- **Ou Formato Gherkin (BDD):** Ideal para mapear os critérios de forma testável em ambientes ágeis.
  - **Dado/Given** [cenário inicial/contexto]
  - **Quando/When** [uma ação é executada]
  - **Então/Then** [o resultado esperado acontece]

---

### Slide 8 (Página 4)

## Teste Baseado em Especificações de Casos de Uso

---

### Slide 9 (Página 5)

#### Teste Baseado em Caso de Uso

- Princípios da Técnica
  - Usar as informações dos casos de uso para geração dos casos de teste

- Mecanização da Técnica
  - Levantamento dos fluxos de eventos
  - Definição dos cenários de teste
  - Definição dos casos de teste
  - Combinações dos casos de teste
  - Geração de dados de teste para cada caso de teste

---

### Slide 10 (Página 5)

#### Caso de Uso

> **[Elemento visual]** Símbolo UML de Caso de Uso (elipse amarela) rotulado **`UseCase`**.

**Definição UML:** “A Descrição de um Conjunto finito de seqüências de ações, incluindo variantes, que um sistema realiza, para produzir um resultado observável a um ator”

**Outras observações encontradas em fontes:**
- Um caso de uso representa uma seqüência especial de transações, realizadas entre um ator e um sistema, através de um diálogo” I. Jacobson

---

### Slide 11 (Página 6)

#### Especificação e Documentação de Casos de Uso

- Casos de uso são elementos comportamentais da UML. Denotam o comportamento desejado para o sistema
- Logo, todo caso de uso deve(ria) ter algum nível de descrição de seu comportamento.
- Uma descrição descreve requisitos e narra o comportamento do caso de uso em questão
- A UML não define um padrão para a Especificação dos Casos de Uso. Fica a critério do desenvolvedor e do processo definido.

---

### Slide 12 (Página 6)

#### Teste Baseado em Caso de Uso

- Mesmo que a UML jamais tenha imposto um modelo, há dois modos “clássicos” de especificar cada caso de uso
  - Especificação Tabular
  - Especificação em Fluxo Narrativo de Eventos
- A especificação tabular é mais sucinta e visual, enquanto o fluxo narrativo é mais detalhado
  - Qualquer que seja o tipo, não deve ter detalhes de tecnologia (Ex: Clicar no botão...).
  - Qualquer produto da Engenharia de Requisitos que trate da função do sistema deve(ria) ser isento de tecnologia
- Complementam ambas as técnica a aplicação de protótipos da interface (GUI) do caso de uso

---

### Slide 13 (Página 7)

#### Teste Baseado em Caso de Uso — Especificação (Descrição) Tabular

- Modelo em tabela com duas colunas:
  - À esquerda os estímulos provocados pelos atores envolvidos
  - À direita a resposta planejada do sistema
- Além da principal, deve haver descrição tabular para as situações alternativas e exceções

**Ex. Descrição tabular**

| Cliente | Sistema |
| :--- | :--- |
| Insere seu cartão no caixa eletrônico. | Apresenta solicitação de senha. |
| Digita senha. | Valida senha e exibe menu de operações disponíveis. |
| Solicita realização de saque. | Requisita quantia a ser sacada. |
| Fornece o valor da quantia que deseja sacar. | Fornece a quantia desejada e imprime o recibo para o Cliente |
| Retira a quantia e o recibo. | |

---

### Slide 14 (Página 7)

#### Teste Baseado em Caso de Uso — Especificação Em Fluxo Narrativo de Eventos

- Estrutura “Comum” para a Especificação de um caso de uso em Fluxo Narrativo de Eventos

  **Nome:** Descreve o propósito do caso de uso
  **Descrição:** Resumo de sua função
  **Fluxo de Eventos:** Descreve a sequência de ações do ator (estímulos/eventos) e as respostas do sistema, até o resultado ser produzido para o ator
  **Requisitos Especiais:** Requisitos Não funcionais do caso de uso
  **Pré-Condições:** Condições a serem satisfeitas antes do caso de uso ser invocado
  **Pós-Condições:** Condições que devem ser satisfeitas após a invocação do caso de uso

---

### Slide 15 (Página 8)

#### Teste Baseado em Caso de Uso – Fluxo Narrativo

**Nome:** Registrar Entrada do Veículo no Estacionamento

**Pré-Condições:** Todos os componentes da pista de entrada no estacionamento deve estar em funcionando (Totem de chegada + impressora + sensores + leitor e gravador de cartão + cancela).

**Pós-Condições:** -

**Descrição:** Este caso de uso permite ao usuário registrar a entrada de seu veículo no estacionamento, retirando um comprovante se optar pelo sistema pós-pago.

**Fluxo Normal de Eventos:**
1. `<ator>` Solicitar entrada no estacionamento (pressiona botão no totem de estacionamento) **[FE001]**
   - 1.1. `<sistema>` Verifica existência de cartão no estoque do totem para emissão
   - 1.2. `<sistema>` Apura data e Hora de Entrada do Veículo (Estadia do veículo)
   - 1.3. `<sistema>` Inclui registro de estadia do veículo, com status “em aberto”.
   - 1.4. `<sistema>` tira foto da placa do veículo
   - 1.5. `<sistema>` grava e armazena a foto tirada, associando-a ao registro de estadia.
   - 1.6. `<sistema>` Obtém o próximo cartão de estacionamento
   - 1.7. `<sistema>` grava o número estadia na tarja magnética do cartão de estacionamento
   - 1.8. `<sistema>` libera o cartão de estacionamento no Totem para retirada do Condutor
2. `<ator>` Retira o cartão comprovante do Totem
   - 2.1. `<sistema>` envia ordem de abertura da cancela
   - 2.2. `<sistema>` Obtém mensagem de Boas Vindas a ser sintetizada
   - 2.3. `<sistema>` Sintetiza mensagem de Boas Vindas, para o condutor
   - 2.4. `<sistema>` Encerra o caso de uso

---

### Slide 16 (Página 8)

#### Teste Baseado em Caso de Uso – Fluxo Narrativo

**Fluxos Alternativos:**

**[FA001] Condutor usará Cartão de Estacionamento “Pré-Pago”**
1. `<ator>` Introduz cartão pré-pago de estacionamento
   - 1.1. `<sistema>` Apura data e Hora de Entrada do Veículo
   - 1.2. `<sistema>` verifica disponibilidade de saldo no cartão pré-pago **[FE002]**
   - 1.3. `<sistema>` retorna ao item 1.3 do Fluxo principal

**Fluxos de Exceção:**

**[FE001] Não há Cartões disponíveis para emissão**
- 1.1. `<sistema>` Envia alerta para central de monitoramento
- 1.2. `<sistema>` Obtém mensagem de voz de Alerta de Falta de Cartões a ser sintetizada
- 1.3. `<sistema>` Sintetiza mensagem de Falta de Cartões no autofalante, para o condutor
- 1.4. `<sistema>` Encerra o caso de uso

**[FE002] Não há Crédito suficiente para pagamento mínimo**
- 2.3.1 `<sistema>` Sintetiza mensagem de Insuficiência mínima de créditos no cartão pré-pago, para o condutor.
- 2.3.2 `<sistema>` encerra o caso de uso

---

### Slide 17 (Página 9)

#### Teste Baseado em Caso de Uso – Fluxo Narrativo

- Em geral, três tipos de fluxos:
  - **Fluxo Básico de Eventos:**
    Descreve a sequência normal de eventos que ocorre na ativação do caso de uso
  - **Fluxo de Eventos alternativos:**
    Descreve as seqüências alternativas que são tratadas
  - **Fluxo de Eventos de Exceção:**
    Descreve como são tratadas exceções, erros, anormalidades, etc...

> **[Diagrama]** Representação visual dos fluxos entre **`Início do Caso de Uso`** e **`Fim do Caso de Uso`**:
> - Eixo central vertical descendente em preto: **Fluxo básico**.
> - Arcos azuis desviando-se e retornando ao fluxo básico: **Fluxo alternativo 1** (à direita) e **Fluxo alternativo 2** (à esquerda).
> - Ramos vermelhos que se desviam para fora sem retornar ao fluxo principal (encerramento por erro): **Fluxo Exceção 1** (à direita) e **Fluxo Exceção 2** (à esquerda).

---

### Slide 18 (Página 9)

#### Teste Baseado em Caso de Uso – Fluxo Narrativo

- Cenários não são sinônimos de fluxos. Podem ser combinações de cenários que levam ao encerramento do caso de uso (normal ou por exceção):
- Cenários dos fluxos do exemplo:
  - Nº 1 = Fluxo Principal (FP)
  - Nº 2 = FP + FA1 + FP
  - Nº 3 = FP + FA1 + FE1
  - Nº 4 = FP + FE2
  - Nº 5 = FP + FA2 + FP
  - Nº 7 = FP + FA2 + FP + FE2
  - Nº 6 = FP + FA2 + FA1 + FP

> **[Diagrama]** Repete o diagrama de fluxos do Slide 17 (`Início do Caso de Uso` $\to$ `Fluxo básico` $\to$ `Fim do Caso de Uso`, com `Fluxo alternativo 1`, `Fluxo alternativo 2`, `Fluxo Exceção 1` e `Fluxo Exceção 2`) para ilustrar as combinações de caminhos acima.

---

### Slide 19 (Página 10)

#### Teste Baseado em Caso de Uso - Mecanização

1. Levantamento do Fluxo de Eventos
   - Partindo da especificação do caso de uso, descrever o fluxo básico, os alternativos e os fluxos de exceção.
   - Se não houver especificação, partir da implementação deve-se realizar *thread testing*.
   - Se forem desenvolvidos, outros diagramas UML podem apoiar esta etapa:
     - Diagrama Atividades $\rightarrow$ identificação dos fluxos
     - Diagrama seqüência $\rightarrow$ visão da integração que pode ser exercitada por fluxos

---

### Slide 20 (Página 10)

#### Teste Baseado em Caso de Uso - Mecanização

2. Definir os cenários a serem testados
   - Partindo do fluxo básico, dos alternativos e dos fluxos de exceção, definir os cenários que serão testados
   - Novamente, se forem desenvolvidos, outros diagramas UML podem apoiar esta etapa:
     - Diagrama Atividades $\rightarrow$ identificação de cenários
     - Diagrama seqüência $\rightarrow$ visão da integração que pode ser exercitada pelos cenários
   - Pode haver definição de um critério para definir os cenários que devem ser combinados

---

### Slide 21 (Página 11)

#### Teste Baseado em Caso de Uso - mecanização

3. Definir os casos de teste
   - Para cada cenário encontrado, definir um caso de teste
   - Caso de Teste derivados de casos de uso são em geral, possuem eventos e dados como entradas.
   - Associar o *script* de teste para cada caso de teste

4. Combinar casos de teste
   - Criar novos cenários a partir dos casos de teste disponíveis (ver próxima técnica)

5. Gerar Dados de teste (Entradas + saídas esperadas)
   - Partindo de um critério de seleção de dados, instanciar os caso de teste com valores e apontar as saídas esperadas

---

### Slide 22 (Página 11)

#### Teste Baseado em Caso de Uso

**Vantagens:**
- Casos de uso são definidos no início do projeto e são largamente adotados na prática
- Casos de uso revelam o ponto de vista da utilização (do usuário) do sistema

**Desvantagens e Dificuldades:**
- Não há padrão de forma e nível de abstração de casos de uso
- Nem sempre os casos de uso são mantidos consistentes com a implementação ao longo do projeto

---

### Slide 23 (Página 12)

#### Aplicabilidade das Técnicas de Teste

| | Unidade | Integração | Aceitação | Sistema |
| :--- | :---: | :---: | :---: | :---: |
| **Part. Eq.** | Sim | Não | Sim | Não |
| **BVA** | Sim | Não | Sim | Sim |
| **Tab Dec** | Sim | Não | Sim | Não |
| **Caso uso** | Não | Sim | Sim | Sim |

---

### Slide 24 (Página 12)

## Teste Baseado em user Stories

---

### Slide 25 (Página 13)

#### O Desafio dos Testes no mundo do Agilismo

- **O problema:** O desenvolvimento ágil é rápido, mas documentações extensas atrasam o processo.
  - Porém, a falta de documentação tira a variação (riqueza) e ‘enfraquece’ os oráculos de teste
- **A solução:** Usar a **User Story** (ou cenários, ou deacrição de *fetures*) como a mesmo fonte para desenvolvedores e testadores, desde que o conteúdo suporte o trabalho de ambos os papéis.
- **O benefício:** Alinhamento precoce entre o negócio, o desenvolvimento e a teste

---

### Slide 26 (Página 13)

#### O que é e o que contém é uma user story?

- **Definição:** Uma descrição curta de uma funcionalidade sob a perspectiva do usuário final.
- **Estrutura Clássica (suporta início da conversa):**
  - **Como um** [persona]
  - **Eu quero** [alcançar um objetivo]
  - **Para que** [obter um benefício/valor]
- **Além da estrutura clássica, a conversa deve levar:**
  - A captura e refinamento suficiente da conversação
  - Critérios de Aceite claramente estabelecidos
- **Exemplo:** *Como um cliente de e-commerce, eu quero adicionar e salvar itens no carrinho para que eu possa comprá-los mais tarde.*

---

### Slide 27 (Página 14)

#### O Coração dos Testes de US: Critérios de Aceite

- **O que são:** Regras e condições que determinam se a *User Story* foi concluída com sucesso.
  - Os testes derivam diretamente desses critérios.
- **Formato Gherkin (BDD):** Ideal para mapear os critérios de forma testável.
  - **Dado/Given** [cenário inicial/contexto]
  - **Quando/When** [uma ação é executada]
  - **Então/Then** [o resultado esperado acontece]
- Gerar cenários BDD, quantos forem necessários.
  - Melhor se já vierem definidos na User Story, pis passaram por discussão prévia

---

### Slide 28 (Página 14)

#### Passo a Passo: Da Story aos Cenários (os itens de BDD) de Teste

- **Refinamento:**
  - PO (ou Engenheiros de Produto) discutir a história com a equipe o suficiente antes desta vira item (*issue*) do *Product Backlog*? Quando? No *Planning*?
  - Equipe necessita de um membro com a visão crítica de testador? Será que ele ajuda nos testes e na automação? Seria ele um bom crítico do que a IA entrega?
- **Mapeamento de Fluxos:**
  - Identificar o caminho feliz (sucesso) e os caminhos alternativos/exceções (erros). Uai, já vi isso em *use case*?
- **Escrita dos Casos de Teste:**
  - Traduzir critérios de aceite (BDDs) em roteiros ou automações
- **Execução e Validação:**
  - Quem é o oráculo que vai ‘garantir’ que o comportamento do software bate com o esperado pela história

---

### Slide 29 (Página 15)

#### Matriz de Testes para uma User Story

Para garantir a diversidade, da US testamos em diferentes camadas?
- **Testes Unitários:** Serviços, classes, métodos, funções foram testados pelos respectivo dev? Adequadamente?
- **Testes Funcionais (Caixa-Preta):** A funcionalidade/*fetaure* implementa/cumpre o que o critério de aceite pede?
- **Testes Negativos:** O sistema barra o usuário se ele tentar violar as regras da história/*feature*?
- **Testes Estruturais (Caixa-Branca):** A soma de todos os testes atingiu qaul cobertura da métrica adotada? (todas as instuções? Todos os ramos?)
- **Testes de Interface (UI/UX):** Atende às necessidades descritas para o usuário/persona (teste de usabilidade)?
- **Testes de Regressão:** A nova história quebrou alguma unidade, funcionalidade antiga do sistema?

---

### Slide 30 (Página 15)

#### A Definição de "Pronto" (DoD – Definition of Done)

- DoD é algum grau ‘formal e compartilhada’ definido por uma equipe de desenvolvimento sobre o estado em que um incremento de produto, de um *feature*, ou uma tarefa atinge os critérios de qualidade necessários para o negócio.
- Uma *User Story* só está **100% concluída (Done)** quando os testes atingem seus propósitos:
  - Todos os critérios de aceite foram validados:
    - Unitários? Funcional (cx-preta) da *feature* ou também Estrutural (cx-branca)? regressão? usabilidade?
  - Nenhum *bug* crítico ou de alta prioridade está aberto.
  - Os testes automatizados daquela funcionalidade foram criados e rodaram com sucesso?

---

### Slide 31 (Página 16)

#### Aplicabilidade das Técnicas de Teste

| | Unidade | Integração | Aceitação | Sistema |
| :--- | :---: | :---: | :---: | :---: |
| **Part. Eq.** | Sim | Não | Sim | Não |
| **BVA** | Sim | Não | Sim | Sim |
| **Tab Dec** | Sim | Não | Sim | Não |
| **Caso uso** | Não | Sim | Sim | Sim |
| **user stories** | Não | Sim | Sim | Sim |


---


# 10. Aula 10 — Técnicas de Teste para Software Orientado a Objetos

## 10) Técnicas de Teste para Software Orientado a Objetos

- **Disciplina:** Fundamentos e Técnicas de Verificação e Validação de Software (PUC-Campinas)
- **Professor:** Prof. Ivan Granja
- **Arquivo-fonte:** `10.TesteOO.pdf` (17 páginas, 34 slides)

---

### Slide 1 (Página 1)

**Instituição:** PUC-Campinas (Pontifícia Universidade Católica)

> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**10) – Técnicas de Teste para Software Orientado a Objetos**

*Prof. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

#### Teste Orientado a Objetos

- Objetivos Teste OO são os mesmos em relação ao teste tradicional
  - Expor o maior número de falhas, dispondo de um tempo, esforço e recursos limitados (realísticos e gerenciáveis)
- Técnicas e abordagens são normalmente ‘semelhantes’, mas há desafios adicionais para Teste OO provocados diferenças entre mitos e realidades práticas.
  - **Mito:** Alto Nível de Reuso aliviará a necessidade de testes cuidadosos
  - **Realidade:** “Cada reuso é aplicado em um novo contexto, logo reteste é prudente”. - Binder

---

### Slide 3 (Página 2)

#### Desafios do Teste OO impostos pelos pilares do Paradigma

- **Encapsulamento:** Como testar comportamentos internos sem quebrar a caixa preta? (Visibilidade de métodos e atributos).
  - Desafios de observação e de visibilidade de comportamentos e dos estados das instâncias
- **Herança:** O problema do acoplamento e o risco de quebrar subclasses ao alterar a superclasse.
  - Necessidade de retestar características herdadas em todas as subclasses da hierarquia, mesmo s/ sobreposição (*overriding*)
- **Polimorfismo:** Como garantir que todas as implementações de uma interface ou classe abstrata se comportem conforme o esperado.
  - Necessidade de retestar os métodos que assumem diferentes implementações, em cada contexto.

---

### Slide 4 (Página 2)

#### Teste OO — Preocupações Adicionais impostas pelo paradigma

- Mudanças na forma como desenvolvemos software provoca mudanças na forma como testamos
- Impactos do **Encapsulamento** no Teste OO
  - Dificulta a facilidade de observar alguns resultados encapsulados nas instâncias
  - Limita de visibilidade, pois instâncias (objetos) encapsulam métodos, atributos e estados
  - Classes cujos objetos possuem vários estados requerem testes sobre estas situações e as transições sobre estes, não apenas sobre seus dados (atributos) e a lógica de implementada em seus métodos.

---

### Slide 5 (Página 3)

#### Teste OO — Preocupações Adicionais impostas pelo paradigma

- Impactos da **Herança** no Teste OO
  - A herança pode levar à falsa conclusão de que subclasses que herdam características de superclasses não precisam ser testadas, reduzindo o esforço do teste.
  - Na verdade, a herança define um novo contexto para os métodos.
    - O comportamento dos métodos herdados pode alterar-se em virtude dos outros métodos chamados na subclasse.
  - Um método testado em uma superclasse precisa ser retestado ao ser reutilizado em uma subclasse.
  - Mesmo que um método seja herdado integralmente de uma superclasse sem nenhuma modificação (herança estrita), deverá ser retestado no contexto da subclasse.

---

### Slide 6 (Página 3)

#### Tipos de Teste OO

- Testar classes não é como testar funções isoladas ou soltas (procedimental “C”), que equivalem a testar um único método de classe.
- Classes são construções multipropósitos, c/ distintos graus de coesão interna, o que exigirá uma abordagem de teste unitário p/cada tipo de classe.
- Classes chamam outras classes (ou instâncias) e isso implica em integração.
- Um sistema é composto por muitas classes e seus pacotes

> **[Diagrama]** Comparação das **Fases de Teste** entre **Teste Procedimental** e **Teste Orientado a Objetos**:
>
> | Fase de Teste | Teste Procedimental | Teste Orientado a Objetos |
> | :--- | :--- | :--- |
> | **Teste de Unidade** | Sub-rotina ou função | Método |
> | **Teste de Integração** | Duas ou mais unidades | Classe |
> | **Teste de Sistema** | Toda aplicação | Toda aplicação |

---

### Slide 7 (Página 4)

#### Pirâmide do Teste – Visão para o Teste OO

> **[Diagrama]** Pirâmide de testes (*The test pyramid*, com indicação à esquerda de *Increased automation* e *Reduced costs* apontando para a base) mapeada para a visão Orientada a Objetos:
>
> - **Topo (`System tests`):** **Teste Inter Classes — END-TO-END (processos, grande features e sistema)**
> - **Camada intermediária superior (`Feature tests`):** **Teste Inter Classes (features simples)**
> - **Camada intermediária inferior (parte superior de `Unit tests`):** **Teste Inter Classes — Integração**
> - **Base (parte inferior de `Unit tests`):** **Teste intra Classe**
> - **Abaixo da base:** **Teste intra método**

- **Intra Método** – **Base** da Pirâmide (unidade = método)
- **Intra Classe** – Mais para cima, mas na base (unidade = Classe)
- **Inter Classes** – **Meio** da Pirâmide. Entre 2 classes (integração)
- **Inter Classes** – **Topo** da Pirâmide. Várias classes juntas (*feature*, funcionalidade, processo de negócio, ou de sistema)

---

### Slide 8 (Página 4)

#### Desafios do Teste OO — Teste distintos para diferentes Tipos de Classes

**Classe Utilitária:** agrupa métodos e/ou funções auxiliares que não dependem do estado de uma instância.
- Ex: Classe **Math** do java

**Classe de Entidade (*Entity*):** Representa um conceito do mundo real ou uma tabela do banco de dados.
- Armazenam dados (atributos) e regras de negócio simples ligadas àquele conceito, implementadas em seus métodos.
- Podem, ou não, ter um estado significativo
- Ex: **Conta** (credora/devedora), **Turma** (aberta/fechada), **ProcessoDoSO** (Aguradando/Executando/Bloqueado), **TaxaDeConversao** (s/estado significativo)

---

### Slide 9 (Página 5)

#### Desafios do Teste OO — Teste distintos para diferentes Tipos de Classes

**Classe Controladoras (*controllers*):** contem a lógica de negócio, orquestrando as operações. Em geral reagem a eventos.
- São acionadas como decorrência a algum evento
- Ex: Classe **CurrencyServices**, que é uma API, que ao aciona o método `converter()`, que encapsula a lógica de conversão de moedas

---

### Slide 10 (Página 5)

#### Conceito-Chave: Retenção do Estado

- Retenção de estado é a capacidade de uma instância (objeto) armazenar e manter suas informações e dados ao longo de todo o seu ciclo de vida
  - **Ciclo de Vida do objeto:** 1 Instanciação – N chamadas aos seus métodos – 1 Destruição
- Em termos simples, significa que o objeto "lembra" de suas próprias características e do que aconteceu com ele no passado, mesmo depois que uma ação ou método foi executado.
- Isso não ocorrem em funções isoladas (em C) pois a próxima chamada de uma função não tem qualquer lembrança armazenada (variáveis internas) da execução anterior

---

### Slide 11 (Página 6)

#### Retenção de Estados para Projeto de Casos de Teste

**Exemplo:** Classe Conta
- **Atributos:**
  - `numero`
  - `saldo`
  - `limiteCredito`
  - `dataAbertura`, etc..
- **Métodos:**
  - Construtor
  - *getters*/*setters* p/os 4 atributos
  - `Sacar(valor : double): boolean`
  - `depositar(valor : double)`

> **[Diagrama de Classe UML]** `ContaCorrente` *(powered by Astah)*:
>
> **Atributos:**
> - `- numero : long`
> - `- dataAbertura : Calendar`
> - `- saldo : double`
> - `- limiteCredito : double`
>
> **Métodos:**
> - `+ ContaCorrente() : void`
> - `+ getNumero() : void`
> - `+ getDataAbertura() : void`
> - `+ getSaldo() : void`
> - `+ getLimiteCredito() : void`
> - `+ setNumero(l : long) : void`
> - `+ setDataAbertura(dt : int) : Calendar`
> - `+ setSaldo(val : double) : void`
> - `+ setLimiteCredito(val : double) : void`
> - `+ sacar(val : double) : boolean`
> - `+ depositar(valor : double) : void`

---

### Slide 12 (Página 6)

#### Retenção de Estados para Projeto de Casos de Teste

**CONTA bancária tem Estados relevantes?**
- Questão 1: Quais são os estados de uma Conta durante seu ciclo de vida?
  - **Credora (Saldo >= 0)**
  - **Devedora (Saldo < 0)**
- Questão 2: O que provoca transição entre estes estados?

> **[Diagrama]** **DTE – Diagrama de Transição de Estados (UML)** *(powered by Astah)*:
> - **Estado inicial** $\rightarrow$ **`Credora`**
> - **`Credora`** $\rightarrow$ **`Credora`** *(auto-transição superior)*: `sacar [saldo atualizado >= 0]`
> - **`Credora`** $\rightarrow$ **`Credora`** *(auto-transição inferior)*: `depositar`
> - **`Credora`** $\rightarrow$ **`Devedora`**: `saque [Saldo Atualizado < 0]`
> - **`Devedora`** $\rightarrow$ **`Credora`**: `Sacar [saldoAtualizado >= 0]`
> - **`Devedora`** $\rightarrow$ **`Devedora`** *(auto-transição superior)*: `depositar [saldo Atualizado < 0]`
> - **`Devedora`** $\rightarrow$ **`Devedora`** *(auto-transição inferior)*: `sacar`
> - **`Credora`** $\rightarrow$ **Estado final**: `Fechar [Saldo = 0]`

---

### Slide 13 (Página 7)

#### Observe a Classe Conta em JAVA

```java
// Classe Conta
class Conta {
    private String numero;
    private double saldo;
    private double limiteCredito;
    private LocalDate dataAbertura;

    // Construtor
    public Conta(String numero, double saldo Inicial, double limiteCredito,
LocalDate dataAbertura) {
        this.numero = numero;
        this.saldo = saldoInicial;
        this.limiteCredito = limiteCredito;
        this.dataAbertura = dataAbertura;
    }

    // Método para depositar
    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    } //fim método
```

---

### Slide 14 (Página 7)

#### Observe a Classe Conta em JAVA

```java
    // Método para sacar
    public boolean sacar(double valor) {
        // Permite sacar se o valor estiver dentro do saldo + limite de crédito
        if (valor > 0 && valor <= (this.saldo + this.limiteCredito)) {
            this.saldo -= valor;
            return true;
        } else {
            return false;
        }
    }

    // Método auxiliar para verificar o estado da conta
    public String getEstado() {
        return this.saldo >= 0 ? "Estado: CREDORA" : "Estado: DEVEDORA";
    }

    // Getters para exibição de dados
    public String getNumero() { return numero; }
    public double getSaldo() { return saldo; }
    public double getLimiteCredito() { return limiteCredito; }
    public LocalDate getDataAbertura() { return dataAbertura; }
}
```

---

### Slide 15 (Página 8)

#### Observe o Driver (caso de teste) e a retenção e transição de estados

```java
// Classe Driver (Executável)
public class Main {
    public static void main(String[] args) {
        // 1. Construindo a conta com saldo inicial positivo de 500(Credora)
        System.out.println("--- Criando a Conta ---");
        Conta minhaConta = new Conta("12345-6", 500.00, 1000.00, LocalDate.now());
        System.out.printf("Conta nº %s criada em %s. Saldo: R$ %.2f (%s)%n%n",
                minhaConta.getNumero(),minhaConta.getDataAbertura(),
                minhaConta.getSaldo(), minhaConta.getEstado());

        // 2. Depósito que mantém a classe no estado CREDORA
        // pois a instância tinha conhecimento do seu estado anterior (retenção)
        System.out.println("--- Executando Depósito ---");
        minhaConta.depositar(200.00)

        // 3. Saque põe a classe no estado DEVEDORA (usa saldo e parte do limite)
        // pois a instância tinha conhecimento do seu estado anterior (retenção)
        System.out.println("--- Executando Saque ---");
        if (minhaConta.sacar(850.00))
            System.out.println("Depósito com sucesso");
    }
}
```

---

### Slide 16 (Página 8)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por Estados**
  1. Levantar os Estados da Classe
  2. Levantar as transições
  3. Levantar a(s) sequencia(s) de chamada de métodos que provoca o ciclo de vida da classe e, por conseguinte, as transições de estados
  4. Escolha um critério (Ex: todos os estados uma vez ou todas as tansições de estados uma vez) e trasnformar as sequências levantadas em caso(s) de teste, seguindo o padrão **AAA – Arrange, Action, Assert**

---

### Slide 17 (Página 9)

#### Teste Intra Classes – Projeto de Casos de Teste

**Exemplo:** Classe Conta
1. **Estados:**
   - Credora (saldo >= 0)
   - Devedora (saldo < 0)
2. **Transições de Estados:**
   - Credora – Credora
   - **Credora – Devedora** *(destacado em vermelho)*
   - **Devedora – Credora** *(destacado em vermelho)*
   - Devedora – Devedora
- Em **preto** as transições para o próprio estado atual. Em **vermelho**, entre estados.

> **[Diagramas reproduzidos]** À direita constam novamente o diagrama de classe UML `ContaCorrente` e o DTE (`Credora` / `Devedora`) apresentados nos Slides 11 e 12.

---

### Slide 18 (Página 9)

#### Teste Intra Classes – Projeto de Casos de Teste

**Exemplo:** Classe Conta
3. **Sequencia de chamadas de métodos p/testar o ciclo de vida**
- **Comportamento Padrão e simbologia:**
  `construtor – N chamadas métodos da classe que operam sobre o estado - destrutor (se a linguagem exigir)`
  **N** (vários); **[ ]** opcional; **–** e ; **|** ou

`ContaCorrente() – [Sacar | Depositar] ⁿ – Fim da Instância` (java não tem destrutor explícito)

**`(*)` getters não mudam estado**

> **[Diagramas reproduzidos]** À direita constam novamente o diagrama de classe UML `ContaCorrente` e o DTE (`Credora` / `Devedora`).

---

### Slide 19 (Página 10)

#### Teste Intra-Classes – Projeto de Casos de Teste

##### Particionamento baseado em Estados

- Por fim, gerar as variações relevantes, buscando ativar sequencias de métodos que provoquem mudanças de estado
  - Partir das sequencias padrões que representam o ciclo de vida dos objetos da classe
- **Ex:** Sequencias que provocam mudança de estado (valor)
  - `Construtor (saldo 0) - depositar (1000) – `**`sacar (1001)`**
  - `Construtor (saldo -100) – depositar (99) – `**`depositar (10)`**
  - `Construtor (saldo 1000) – sacar (950) – `**`sacar (150)`**
  - `Construtor (saldo 0) – `**`sacar (100)`**` – `**`depositar (150)`**

Preparar assertivas que verifiquem, nos pontos corretos **(em vermelho)** *(destacados em negrito acima)*, se a mudança de estado de fato ocorreu

---

### Slide 20 (Página 10)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por Atributos**
  1. Identificar atributos chave e que determinam/contribuem p/ comportamento da classe (Ex: Conta)
     - **Saldo** é um atributo chave, mas já usada no particionamento estados
     - **Numero da conta** não é tão relevante (‘só chave’)
  2. Que métodos acionar para testar só o atributo **Saldo**?
     - Operações que **usam** o atributo Saldo: **Saque(), Depósito(), getSaldo()**
     - Operações que **modificam** o atributo Saldo: **Construtor, Sacar(), Depositar(), setSaldo()**
     - Operações **não modificam/usam** o atributo Saldo: **as demais**

---

### Slide 21 (Página 11)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamento **por Atributos (Continuação)**
  - Testar sequências, usando o comportamento padrão, para cada atributo selecionado
  - Identificar outros atributos relevantes para que sejam particionados
- Exemplo: atributo **limiteCrédito**
  **Sequencia:** `ContaCorrente() – setLimiteCredito() - getLimiteCredito() - fim`
- Transformar a sequencia padrão em casos de teste
- Estudar os outros atributos, para vericiar se são relevantes para que sejam particionados
  - **Numero da Conta, data de abertura**

---

### Slide 22 (Página 11)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por categorias de métodos**
  1. Baseiam-se na natureza dos métodos:
     - **Inicialização/Terminação:** `Construtor()` e `Destrutor()`
     - **Computação/Operações:** operações relevantes
     - **Setup de valores:** Setters
     - **Consultas:** getters
     - **Predicativas ou Condicionais** – operações que retornam *boolean*
  2. Separar cada método da classe em categorias

---

### Slide 23 (Página 12)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamento por Categoria de Métodos (continuação)
- Exemplo – **Classe Conta**
  - **Inicialização/Terminação:** `Conta()` – não tem destrutor
  - **Computação/Operações:** `Depositar()` e `Sacar()`
  - **Setup de valores:** seriam *setters* ( mas não há na classe Java)
  - **Consultas:** os 4 *getters*
  - **Predicativas ou Condicionais** – nenhuma, mas poderia haver uma `isCredora() : booolean`
- Preparar os casos de testes para chamar cada método pelo menos uma vez, ou alguma outra combinação adequada.
  - Cobertura do algoritmos e sua logica
  - Aumento da cobertura caixa branca

---

### Slide 24 (Página 12)

#### Técnicas de Teste OO – Que dados usar?

- Particionamento de Equivalência, BVA e outras técnicas tradicionais continuam válidas no teste OO, especialmente para geração das massas de dados.
- Particularmente útil para teste baseado em atributos, mas também para criar variação de massa de dados em teste de estados e de categorias de métodos

Ex: Atributo **limiteCredito** da Classe **Conta**
- **Partição Válida:** `> 0`
- **Partição Limite:** `exatamente zero`
- **Partição Inválida:** `< 0`

---

### Slide 25 (Página 13)

#### Teste Intra Classes – Projeto de Casos de Teste

**Método: Comportamento Padrão + combinações relevantes**

**Passo 2:** Derivar Casos de Teste e massa de dados para:
- Primeiro, testar as sequencias do comportamento Padrão (passo 1)
- Em seguida, testar as combinações relevantes, em geral deriváveis das sequencias do padrão.
  Ex: Variações relevantes de `[depositar | sacar | getSaldo | setLimiteDeCredito | getLimiteDeCredito]ⁿ⁻ᵛᵉᶻᵉˢ`

---

### Slide 26 (Página 13)

#### Teste Intra-Classes– Projeto de Casos de Teste

##### Particionamento baseado em Atributos

Baseiam-se na utilização dos atributos chave e que determinam/contribuem p/ comportamento da classe
- **Saldo** é um atributo chave para a Classe
- **Numero da conta** não é tão relevante

Particionamento do métodos para o atributo **Saldo**:
- Operações que **usam** o atributo Saldo
  - `Saque()`, `Depósito()`, `getSaldo()`
- Operações que **modificam** o atributo Saldo
  - `Cadastrar()`, `Sacar()`, `Depositar()`
- Operações **não modificam/usam** o atributo Saldo
  - `Abrir()`, `Fechar()`, `getLimiteDeCrédito()`

---

### Slide 27 (Página 14)

#### Teste Orientado a Objetos — Teste Unitário de Classe

- **Exemplo: Classe Pilha**

> **[Diagrama]** Diagrama esquemático da classe **`PILHA`** (delimitada por uma elipse tracejada):
> - Entram setas externas em **`Pilha`** (construtor) e em **`~Pilha`** (destrutor).
> - De **`Pilha`** saem setas para **`Push`** e para **`cheia`**.
> - De **`Push`** sai seta para **`cheia`**.
> - De **`~Pilha`** saem setas para **`Pop`** e para **`vazia`**.
> - De **`Pop`** sai seta para **`vazia`**.

---

### Slide 28 (Página 14)

#### Teste Orientado a Objetos — Teste Unitário de Classe

- **Sequências de Integração**
  - `Pilha-[Push-Cheia] ⁿ`
  - `[Pop-Vazia] ⁿ - ~Pilha`
- **Integração Incremental (dois a dois)**
  - `Push-Cheia`
  - `Pop-Vazia`

---

### Slide 29 (Página 15)

#### Teste Orientado a Objetos — Teste de Integração (InterClasses)

- **Foco:** Testar a colaboração entre as diversas classes do sistema
  - Estratégia Incremental (dois a dois)
  - Estratégias de mais de uma classe:
    - Estratégia de comportamentos End-to-End
    - Estratégia baseada em Threads
- Abordagens:
  - Incremental: Duas classes que colaboram
  - Entre mais de 2 classes:
    - Levantar todas as classes que colaboram para formar algo End-to-End (funcionalidade, processo, *feature*) ou uma *thread* (linha completa) de classes colaborativas

---

### Slide 30 (Página 15)

#### Teste Orientado a Objetos — Teste de Integração (InterClasses)

##### Estratégia Incremental

- Integrar duas classes que trocam mensagens (método de uma chama método de outra)
- Testar pares de classes pelos métodos que se integram
- Diagramas UML são fontes de informação para o teste de integração, pois mostram as classes que colaboram trocam mensagens.
- Partir da classes que só colaboram para as classes que só solicitam colaboração

---

### Slide 31 (Página 16)

#### Teste de Integração (InterClasses) — Classes Envolvidas em um Caixa Eletrônico (ATM)

> **[Diagrama de Classes UML]**
> - **`Interface ATM`**: `verifyStatus()`, `depositStatus()`, `dispenseCash()`, `pritnAccntStat()`, `readCardInfo()`, `getCashAmnt()`
> - **`ATM`**: `CardOperation()`, `password()`, `deposit()`, `withdraw()`, `accntStatus()`, `terminate()`
> - **`Banco`**: `verifyAcct()`, `VerifyPIN()`, `Verify Policy()`, `withdrawReq()`, `depositReq()`, `acctInfo()`, `opeanAcct()`, `initialDeposit()`, `authorizeCard()`, `desauthorize()`, `closeAcct()`
> - **`InterfaceCaixa`**: *(sem métodos listados)*
> - **`Conta`**: `open()`, `setup()`, `deposit()`, `withdraw()`, `creditLimit()`, `getBalance()`
> - **`Validadora`**: `validPIN()`, `validAcct()`
>
> **Relacionamentos representados por setas:** `Interface ATM` $\leftrightarrow$ `ATM`, `ATM` $\rightarrow$ `Banco`, `InterfaceCaixa` $\rightarrow$ `Banco`, `Banco` $\rightarrow$ `Conta`, `Banco` $\rightarrow$ `Validadora`.

**Pares a testar:**
- Banco $\rightarrow$ Validadora
- Banco $\rightarrow$ Conta
- ATM $\rightarrow$ Banco
- InterfaceATM $\rightarrow$ ATM
- InterfaceCaixa $\rightarrow$ Banco

---

### Slide 32 (Página 16)

#### Teste Orientado a Objetos — Teste de Integração (Inter-Classes)

##### Estratégia End-to-End e/ou Baseada em Threads

- **End-to-End:** Levantar e Integrar cada uma das sequências de troca de mensagens entre as classe que produzem um cenários E-2-E (funcionalidade, *feature*, processo, etc..)
- **Threads:** Levantar e Integrar cada uma das sequências de troca de mensagens entre as classe que atendem a uma dada entrada ou evento do sistema
- Para ambas (E-2-E e Threads): Testar cada sequência e suas variações/exceções
- Diagramas de Atividades e de Sequências da UML são fontes de informação para estas estartégias, pois mostram distintos cenários que provocam integrações em uma perspectiva temporal

---

### Slide 33 (Página 17)

#### Diagrama de Sequencia — Transação Depósito – Cenário Normal

> **[Diagrama de Sequência UML]**
> **Participantes:** `: Cliente` (ator), `: Interface ATM`, `: ATM`, `: Banco`, `: Conta`, `: Validadora`
>
> **Fluxo temporal de mensagens:**
> 1. `: Cliente` $\rightarrow$ `: Interface ATM`: `Dados Cartão + Operação Depósito`
> 2. `: Interface ATM` $\rightarrow$ `: Interface ATM`: `readCardInfo( )`
> 3. `: Interface ATM` $\rightarrow$ `: ATM`: `CardOperation( )`
> 4. `: ATM` $\rightarrow$ `: Banco`: `verifyAcct( )`
> 5. `: Banco` $\rightarrow$ `: Validadora`: `validAcct( )`
> 6. `: ATM` $\rightarrow$ `: Banco`: `VerifyPIN( )`
> 7. `: Banco` $\rightarrow$ `: Validadora`: `validPIN( )`
> 8. `: Cliente` $\rightarrow$ `: Interface ATM`: `Senha`
> 9. `: Interface ATM` $\rightarrow$ `: ATM`: `password( )`
> 10. `: ATM` $\rightarrow$ `: Conta`: `verifyPassword( )`
> 11. `: ATM` $\rightarrow$ `: Interface ATM`: `getCashAmnt( )`
> 12. `: Cliente` $\rightarrow$ `: Interface ATM`: `Valor do Depósito`
> 13. `: Interface ATM` $\rightarrow$ `: ATM`: `deposit( )`
> 14. `: ATM` $\rightarrow$ `: Banco`: `depositReq( )`
> 15. `: Banco` $\rightarrow$ `: Conta`: `deposit( )`
> 16. `: ATM` $\rightarrow$ `: Interface ATM`: `depositStatus( )`

---

### Slide 34 (Página 17)

#### Teste de Integração (Inter-Classes) — Classes Envolvidas em um Sistema bancário

- Classes que colaboram podem gerar diversos cenários END-TO-END, que incluem variações, exceções e Tratamento de Erros
  - Depósito em Dinheiro no caixa
  - Depósito em Cheque no caixa
  - Depósito Misto no Caixa
  - Depósito de Dinheiro no Caixa Eletrônico
  - Erro Depósito: Cartão Inválido
- Cenários podem ser reusados no teste baseado em casos de uso
- Desenvolver Diagramas de Sequencias é um facilitador


---


# 11. Aula 11 — Controle vs. Garantia da Qualidade (SQA, SQC e Atividades Estáticas)

## 11 – Controle vs. Garantia da Qualidade de Software

- **Disciplina:** Fundamentos e Técnicas de Verificação e Validação de Software (PUC-Campinas)
- **Professor:** Profs. Ivan Granja
- **Arquivo-fonte:** `11 Fundamentos SQA SQC Atividades Estáticas QS.pdf` (6 páginas, 11 slides)

---

### Slide 1 (Página 1)

**Instituição:** PUC-Campinas (Pontifícia Universidade Católica)

> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**11 – Controle vs. Garantia da Qualidade de Software**

*Profs. Ivan Granja*
*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

#### A Qualidade de Software

- O engenheiro de software deve entender conceitos, características e o valor da qualidade
  - Em sentido contrário, também entender o custo da não qualidade
- Também entender como aplicar tudo isso nos processos de desenvolvimento e manutenção de software.
- Ademais, entender como fazer a gestão e gerenciar todos os aspectos da qualidade de software (**SQM – Software Quality Management**)

---

### Slide 3 (Página 2)

#### Software Quality Assurance – SQA (Revisão Aula 1)

- Para começar: Garantia de Qualidade de Software (SQA) **não é sinônimo** de teste de software, mas teste é engrenagem fundamental de SQA/SQM.
- SQA é o conjunto de atividades que definem e avaliam a adequação dos processos de software para prover evidências que estabeleçam confiança de que os processos são apropriados e produzem produtos de software de qualidade adequada e aderente aos fins pretendidos. [SweBok 3ªEd 2014]
- SQA é fundamental em diversas funções organizacionais, inclusive no desenv. de software
- **Processo de Software** = ferramentas + métodos + técnicas + pessoas

---

### Slide 4 (Página 2)

#### Software Quality Control – SQC (Revisão Aula 1)

- Controle de Qualidade de Software (SQC) é o conjunto de atividades que examinam artefatos específicos do projeto (documentos e executáveis) para determinar se estão em conformidade com os padrões estabelecidos no processo/métodos (incluindo requisitos, restrições, contratos e planos). [SweBok 3ª Ed 2014]
- Avaliam artefatos intermediários ou finais.
  - **Finais** são **dinâmicos**, ou seja, executáveis
  - **Intermediários** são **estáticos**: planos, modelos, especificações, diagramas, programas ou algortimos “em papel” etc..

---

### Slide 5 (Página 3)

#### Conceito Fundamental para SQA e SQC — Análise Estática vs. Dinâmica (Revisão Aula 1)

- **Atividades de Análise Estática:** *(chave lateral direita: "Durante todo o processo de desenvolvimento")*
  - Não envolve execução da aplicação/produto
  - O Objetivo é detectar **defeitos**
  - O foco na avaliação estrutural e conformidade
  - Técnicas:
    - Inspeções, Revisões, *walkthrougs*, *peer-reviews*
  - Pode (e deve) ser aplicada durante todo o processo

- **Atividades de Análise Dinâmica:** *(chave lateral direita: "Durante os 'n' ciclos de execução de testes e evidência das falhas")*
  - Envolve a execução (mesmo parcial) da aplicação
  - O Objetivo é expor as **Falhas**
  - O foco nos Aspectos Computacionais
  - Técnicas:
    - Teste e Simulação
  - Aplicação exige um *release* ou um executável

---

### Slide 6 (Página 3)

#### Modelo V - Qualidade de Software — Atividades Estáticas vs. Dinâmicas (Revisão Aula 1)

> **[Diagrama — Modelo V]**
>
> - **Lado Esquerdo (descendente) — Atividades Estáticas** *(estrela azul com seta azul descendente)*:
>   1. **Definição e Análise: *Modelos Lógicos***
>      - *Requisitos Não Funcionais e Restrições* $\longleftrightarrow$ **Planos de Teste** $\longleftrightarrow$ **Teste de Sistema** *(homologação da aplicação / produto)*
>      - *Requisitos Funcionais (Obtidos c/ o Usuário)* $\longleftrightarrow$ **Planos de Teste** $\longleftrightarrow$ **Teste de Aceitação** *(homologação funcional)*
>   2. **Projeto: *Modelos Físicos e/ou protótipos***
>      - *Arquitetura da Aplicação* $\longleftrightarrow$ **Planos** $\longleftrightarrow$ **Teste de Integração**
>   3. **Vértice inferior:** **Implementação: *Código*** $\longleftrightarrow$ **Teste de Unidade**
> - **Lado Direito (ascendente) — Atividades Dinâmicas** *(estrela verde com seta verde ascendente)*:
>   - **Teste de Unidade** $\rightarrow$ **Teste de Integração** $\rightarrow$ **Teste de Aceitação** *(homologação funcional)* $\rightarrow$ **Teste de Sistema** *(homologação da aplicação / produto)*

---

### Slide 7 (Página 4)

#### Atividades de Análise Estática vs. Dinâmica

- Nas atividades dinâmicas, expõem-se **falhas**
- As falhas expõe o erro computacional (quando visíveis ou perceptíveis), mas tem que ser analisadas em busca dos **defeitos (*bugs*)** que a geraram
- A não exposição direta dos defeitos (os *bugs* propriamente ditos), implica no conceito de **latência**:
  - Define-se **latência de falha** como o período de tempo desde a ocorrência da falha até a manifestação do erro computacional devido àquela falha
  - Define-se **latência de erro** como o período de tempo desde a ocorrência do erro computacional até a manifestação do defeito devido aquele erro.

---

### Slide 8 (Página 4)

#### Atividades de Análise Estática vs. Dinâmica

- Atividades Dinâmicas podem ser “tardias” em alguns processos/métodos, aumentando o custo de correção (*fix* erros)
  - Momento/Local em que o *bug* (defeito) foi inserido pode estar "longe" daquele que a falha correspondente foi exposta
- **Quanto mais tardia a exposição, mais cara a correção**
- Mais atividades e custos:
  - depuração - localização e remoção do defeito
  - repetição dos testes

> **[Gráfico]** *Relative cost to fix error* (escala logarítmica de `1` a `1000`) versus fase do ciclo de vida (`Requirements`, `Design`, `Code`, `Development test`, `Acceptance test`, `Operation`):
> - Mostra curva crescente exponencial para *Larger software projects* (dados de IBM-SSD, GTE, TRW survey com mediana e faixa 20%–80%, e SAFEGUARD) e faixa inferior para *Smaller software projects* (`[Boehm, 1980]`), evidenciando que corrigir um erro na fase de *Operation* custa de dezenas até ~1000 vezes mais do que na fase de *Requirements*.
> - *Fonte: B.B.Bohem, in Software Engineering Economics (fig. 4.2, pag.. 40)*

---

### Slide 9 (Página 5)

#### Atividades de Análise Estática vs. Dinâmica

- Outro fenômeno a considerar é a **amplificação de defeitos**
- Um defeito produzido em um passo do processo/método de desenvolvimento (mesmo que pouco formais ou ágeis) será transmitido para o seguinte e parte deles ainda será amplificado.

**Exemplo:** Uma entidade mal especificada em um MER, pode levar a definição de atributos inadequados, os quais serão propagados para a classe correspondente, levando a codificação de métodos desnecessários para manipular estes atributos estranhos.

> **[Diagrama]** Modelo de amplificação e detecção de defeitos ao longo das etapas (*Fonte: R.S.Pressman, in Software Engineering - Practitioner´s Approach - 2nd Edition (fig 12.4, pag. 441)*):
>
> - **Esquema de uma etapa (*Development step*):**
>   - **Defects:** recebe *Errors from previous step*, divididos em *Errors passed through*, *Amplified errors* ($1 : x$) e *Newly generated errors*.
>   - **Detection:** aplica *Percent efficiency for error detection*, gerando *Errors passed to next step*.
> - **Fluxo numérico no diagrama:**
>   1. **Preliminary design:** `0` anteriores, `0` amplificados, `10` novos $\rightarrow$ detecção `0%` $\rightarrow$ **`10`** erros passam adiante.
>   2. **Detail design:** `6` passam direto, `4 × 1,5` (`x = 1,5`) amplificados, `25` novos $\rightarrow$ detecção `0%` $\rightarrow$ **`37`** erros passam adiante.
>   3. **Code / unit test:** `10` passam direto, `27 × 3` (`x = 3`) amplificados, `25` novos $\rightarrow$ detecção `20%` $\rightarrow$ **`94`** erros vão `to integration`.
>   4. **Integration test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`47`** erros passam adiante.
>   5. **Validation test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`24`** erros passam adiante.
>   6. **System test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`12`** **`Latent errors`**.

---

### Slide 10 (Página 5)

#### Atividades Estáticas no Controle de Qualidade de Software (SQC)

- Atividades Estáticas são eficazes na localização direta dos defeitos (*bugs*) nos diversos tipos de artefatos.
- Estudos (gráfico ao lado) apontam que:
  - +/- 40% dos *bugs* são introduzidos na codificação
  - +/- 60% dos *bugs*, nas atividades de análise/design

> **[Gráfico de pizza]** Distribuição da origem dos defeitos (*Fonte: H. Van Vilet, in Software Engineering - principles and Practice (fig 13.2, pag. 317)*):
> - **`design`: 64%**
> - **`coding`: 36%** (com pequena subdivisão interna sombreada na fatia de codificação)

- A maioria dos produtos das atividades de análise e design do processo de desenvolvimento de software:
  - São estáticos (modelos, diagramas, especificações)
    - **Exceção:** protótipos executáveis
  - Logo, não são “testáveis” (não de pode aplicar V&V dinamicamente)
  - A avaliação da qualidade implica na inspeção destes produtos do processo, o que é realizado por atividades também estáticas:
    - Inspeções
    - Revisões e *peer-reviews*
    - *Walktroughs*
    - Mais radicalmente, com *pair programming*

---

### Slide 11 (Página 6)

#### Atividades Estáticas no Controle de Qualidade de Software (SQC)

> “Todo trabalho técnico precisa de revisões pela mesma razão que os lápis precisam de borrachas:
> Errar é Humano”.
> *(Daniel P. Freedman / Gerald M. Weinberg)*

- Revisões devem ser realizadas por (ou conjuntamente com) terceiros, sob pena de baixa eficácia.
- Quem produz um material conhece-o tão bem que:
  - Tende a olhar por cima as revisões (*overlook*)
  - Não adota o nível de isenção que é exigido em revisão
- Logo, o autor não é a pessoa indicada para avaliar o material que produziu em uma revisão
  - Livros precisam de revisores...


---


# 12. Aula 12 — Introdução e Valor das Técnicas Estáticas da Qualidade de Software

## 12 – Introdução e Valor das Técnicas aplicadas nas Atividades Estáticas do Controle de Qualidade de Software

**Disciplina:** Verificação e Validação de Software (PUC-Campinas)  
**Professores:** Profs. Ivan Granja  
**Arquivo fonte:** `12  Introdução Técnicas Estáticas QS.pdf` (12 páginas, 24 slides)

---

### Slide 1 *(Página 1)*

**12 – Introdução e Valor das Técnicas aplicadas nas Atividades Estáticas do Controle de Qualidade de Software**

- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  
Slide de abertura com logotipo da **PUC-Campinas** à esquerda e, à direita, ilustração composta por peças de quebra-cabeça associadas a etapas de qualidade e testes de software (entre os rótulos visíveis nas peças estão *Requirements*, *Design*, *Code*, *Testing*, *Integration test*, *System test*, *Validation Testing*, *Test Plan*, *Test Case*, *Up to the user*).

---

### Slide 2 *(Página 1)*

#### Software Quality Control – SQC - (Revisão Aula 1)

- Controle de Qualidade de Software (SQC) é o conjunto de atividades que examinam artefatos específicos do projeto (documentos e executáveis) para determinar se estão em conformidade com os padrões estabelecidos no processo/métodos (incluindo requisitos, restrições, contratos e planos). **[SweBok 3ª Ed 2014]**

- Avaliam artefatos intermediários ou finais do processo.
  - **Finais** são dinâmicos, ou seja, programas executáveis
  - **Intermediários** são estáticos: planos, modelos, especificações, diagramas, programas ou algoritmos "em papel" etc..

- As Atividades de SQC podem ser, portanto, de dois tipos:
  - **Estáticas** ou **Dinâmicas**, cada um com foco, eficácia e objetivos próprios.

---

### Slide 3 *(Página 2)*

#### As Propriedades Desejáveis dos Modelos de Software

As propriedades desejáveis de qualquer item produzido, a qualquer tempo, pelos métodos/processo de engenharia de software são:

- Completude
- Correção
- Consistência
- Não-ambiguidade
- Não-redundância
- Ausência de informações estranhas
- Adequação a padrões, notação, normas e convenções
- Adequação estética

Definem um conjunto consistente de critérios de avaliação de qualidade e de adequação de qualquer item produzido pelo engenheiro de software.

---

### Slide 4 *(Página 2)*

#### Completude

- Um documento ou modelo está completo se não faltam informações necessárias (não contém omissões).
- A completude é o grau em que os requisitos especificados estão presentes e considerados nos sucessivos produtos do processo de software.

- Exemplos de não-completude:
  - No documento de especificação de requisitos:
    - Algum requisito importante não foi incluído
    - Falta preenchimento de seções (partes) do documento
  - Nos Modelos de Análise / Design:
    - A representação de um conceito claramente especificado nos requisitos não está presente em nenhum diagrama ou modelo preparado posteriormente
  - Na codificação:
    - Uma das condições de exceção de uma regra de negócio não incluída no código

---

### Slide 5 *(Página 3)*

#### Correção

- Um documento ou modelo está correto se descrever com precisão e acurácia aquilo a que se propõe, em termos:
  - **Sintáticos:** aplicação da linguagem usada, sua gramática e elementos (construções).
  - **Semânticos:** uso das construções da linguagem de modelagem para representar corretamente o significado daquilo que está sendo modelado.
- A Correção é o grau em que um modelo satisfaz os requisitos de software e seus modelos de design são livres de defeitos e, por fim, se atende às partes interessadas.

- Exemplos de Não-Correção:
  - Em documentos de requisitos:
    - Um requisito descreve um fato ou regra não verdadeira
  - Em Modelos de Análise / Design:
    - Um diagrama contém uma representação incorreta de requisitos do domínio do problema ou usa a linguagem inadequadamente

---

### Slide 6 *(Página 3)*

#### Consistência

- Um documento ou modelo está consistente se as informações nele contidas não conflitam com o conteúdo de outras partes do próprio documento ou mesmo com outros documentos, por ele referenciados.
- Consistência é o grau em que os modelos contêm requisitos, asserções, restrições, funções ou descrições de componentes conflitantes *(nota: no sentido da presença/ausência de conflitos entre esses elementos)*.

- Exemplos de Inconsistências:
  - Em documentos de requisitos:
    - Em dois pontos do documento há descrição conflitante de um mesmo conceito (requisito)
  - Em documentos de análise/projeto:
    - Uma representação de um conceito em um diagrama que está em desacordo com a representação do mesmo conceito no mesmo ou em outro diagrama

---

### Slide 7 *(Página 4)*

#### Não ambiguidade

- Um documento ou modelo não contém ambiguidades se as informações nele contidas não dão margem a interpretações distintas, ou seja, não levando a imprecisões ou interpretações incorretas.
- Ambiguidade é um caso particular de imprecisão, pois algo ambíguo é impreciso.

- Exemplo:
  - Em docs de requisitos:
    - Um requisito tem várias interpretações devido ao uso de termos diferentes que significam a mesma coisa, ou haver vários significados para um mesmo termo
  - Em docs de análise / projeto:
    - Uma representação de um conceito *(no slide: "um conceitos")* não está clara e pode causar má interpretação por quem usa o modelo.

---

### Slide 8 *(Página 4)*

#### Não redundância

- Um documento ou modelo não contém redundâncias se não houver repetição ou cópia de conceitos/informações nele próprio ou em vários documentos relacionados.
- Uso de referência, ao invés de cópia/repetição, é prática para evitar redundância;

- Exemplos:
  - Em documentos de requisitos:
    - Uma mesma regra de negócio aparece várias vezes em documentos diferentes, quando deveria aparecer uma vez só e ser referenciada por estes vários documentos.
  - Em docs de análise / projeto:
    - Um mesmo conceito aparece diversas vezes no modelo quando poderia existir uma única vez e ser referenciado (ex: `include` ou `extend` de caso de uso)

---

### Slide 9 *(Página 5)*

#### Ausência de informações estranhas

- Um documento ou modelo não contém informações estranhas se não encontramos itens que claramente estão fora de contexto, e que possivelmente deveriam estar em outro lugar ou só fazem sentido em outro contexto.

- Exemplos:
  - Em docs de requisitos:
    - Um requisito descreve informações que não são necessárias ou úteis ao projeto
    - Um requisito funcional que, em seu próprio texto, determina qual a tecnologia deve implementá-lo.
  - Em docs de análise / projeto:
    - Um diagrama contém uma representação que pode até ser correta ou verdadeira, mas não se aplica ao domínio do projeto, como uma Classe `PedidoDeCompra` em um Sistema Acadêmico.

---

### Slide 10 *(Página 5)*

#### Adequação a padrões, notação, normas e convenções

- Um documento ou modelo está adequado aos padrões, notação, normas e convenções quando cumpre exigências e recomendações destes tipos, mesmo quando eles são adotados tacitamente ou por prática de uma comunidade.
- Inadequação a padrões, notações e convenções são um caso particular de incorreção.

- Exemplo de não adequações:
  - Criar e especificar soluções usando inadequadamente os modelos referenciais de arquitetura de software (ou padrões arquiteturais)
  - Codificar soluções usando inadequadamente padrões de projetos
  - Em um programa Java, escrever classes começando com letras minúsculas ou não usar apenas letras maiúsculas e *underlines* para definir uma constante.

---

### Slide 11 *(Página 6)*

#### Adequação Estética

- Um Documento ou modelo está adequado à estética e à notação quando aplica a sintaxe destes elementos de comunicação de maneira correta.
- Inadequações estéticas *(no slide: "Inadequação estéticas")* também são um caso particular *(no slide: "um casos particulares")* de incorreção.

- Exemplo de não adequações:
  - Não respeita padrões estéticos, ainda que tacitamente aceitos.
  - Modelos que, pela estética ruim, tornam-se difíceis de ler e entender.

---

### Slide 12 *(Página 6)*

#### Revisão Técnica – Definição e Histórico

- **Revisão:** é a leitura, inspeção ou exame de um material com o objetivo de avaliá-lo.
- A atividade de revisão começou como uma métrica de controle gerencial
  - Revisão de progresso
- Porém, notou-se que o progresso não pode ser avaliado simplesmente contando-se o número de tarefas finalizadas
- Era preciso estabelecer um meio de avaliar também a qualidade do trabalho executado
- Surgem as revisões que avaliam aspectos técnicos do produto, em particular sua adequação e qualidade
- Qualquer produto (final ou intermediário) do processo de desenvolvimento de software pode ser submetido a uma revisão técnica

---

### Slide 13 *(Página 7)*

#### Revisão Técnica – Objetivos

- Assegurar que o item produzido – seja ele um documento, modelo, *script*, programa, manual, tutorial ou qualquer outro que produza valor:
  - Seja útil para o momento
  - Possua qualidade suficiente para quem vai utilizá-lo mais à frente (usuário final ou outro engenheiro de software)

- As revisões são aplicadas em vários pontos durante o desenvolvimento de software e servem para descobrir defeitos que possam ser eliminados antes de serem passados adiante e possivelmente amplificados.

- Tem como objetivo "purificar" as atividades de engenharia de software

---

### Slide 14 *(Página 7)*

#### Revisão Técnica - Quando Aplicar ?

> "Nosso processo era inaceitável: nós estávamos inspecionando a qualidade do produto, e não manufaturando o produto com qualidade".  
> **K. Theodor Krantz, Presidente da Velcro (USA).**

- Inspeção ao final do processo de manufatura era a forma de garantir que o consumidor receberia um produto adequado
  - Equivale, na Engenharia de Software, ao teste de software
- As revisões técnicas equivalem a "manufaturar com qualidade", ou seja, ter qualidade durante todo o processo
- Podem (e devem) ser aplicadas desde as primeiras fases do processo, quando:
  - O custo de correção é mais baixo
  - Evita-se propagação do erro cometido
  - Provêem métricas e informações valiosas para medição e gestão do processo de desenvolvimento

---

### Slide 15 *(Página 8)*

#### Revisões Técnicas - Formatos

- Quanto ao formato e exigências podem ser:

- **Formais:**
  - Avaliação por escrito dos objetos
  - Responsabilidade pela qualidade da avaliação
  - Pode ser realizada por uma pessoa ou por uma equipe.

- **Informais:**
  - Avaliação sem produção de comentários e/ou relatórios escritos, apenas reportes informais.
  - *Pair-programming* é uma prática que inclui, em si, uma revisão informal.

---

### Slide 16 *(Página 8)*

#### Revisões Técnicas - Planejamento

- As abordagens variam conforme o processo:
  - Em métodos ágeis, é uma função (dinâmica) do time
  - Em processos heurísticos/tradicionais, requer planejamento

- Cabe ao time (ágil) ou ao gerente de projeto e o engenheiro de qualidade de software (métodos tradicionais):
  - Elencar o que (que produtos) deve ser revisado
  - Definir quem deve fazer a revisão e qual a técnica adequada
  - Determinar *"checkpoints"* dentro do processo onde a revisão deve ser aplicada ou contabilizada (se as revisões em si forem contínuas *(no slide: "forma contínuas")*)
  - Determinar resultados esperados de cada revisão aplicada

---

### Slide 17 *(Página 9)*

#### Revisões Técnicas – Alguns Checkpoints

*(Ilustração no canto superior direito: placa vermelha octogonal "STOP".)*

| Revisão | Resultado esperado |
| :--- | :--- |
| **Requisitos de sistema** | Entendimento do que o sistema deve fazer |
| **Requisitos do software** | Aprovar a especificação de requisitos e iniciar projeto preliminar |
| **Plano de teste** | Aprovar a estratégia de teste |
| **Projeto preliminar** | Estabelecer uma linha base para o projeto; determinar uma abordagem básica para o projeto e teste do software |
| **Projeto detalhado** | Aprovar projeto detalhado; autorizar o início da codificação e teste |
| **Revisão de módulos** | Aprovar a finalização da implementação e teste das unidades; liberar para demais fases de teste |
| **Teste de validação (sistema)** | Determinar o final dos testes de validação (sistema) |
| **Aceitação** | Aceitar o produto; aprovar implementação operacional |

---

### Slide 18 *(Página 9)*

#### Revisões Técnicas – Outras Justificativas

- Como qualquer processo de comunicação, em particular os humanos, processos de engenharia de software são feitos em equipe, propensos a entropia, ruído e mal entendimento
  - Ex: Requisitos expressam o resultado de um processo de comunicação entre engenheiro de software e cliente

- As primeiras especificações de requisitos (Iniciais) são escritas em alguma língua viva e:
  - Por pessoas não treinadas para tal e, muitas vezes, validadas por usuários com pouca cultura de desenvolvimento.
  - Línguas vivas são altamente propensas a imprecisões e ambiguidades.
  - No entanto, as especificações de software devem ser precisas, completas e sem ambiguidades.

- Requisitos são a fonte mais comum de problemas de software e a propagação de defeitos deste tipo até as fases mais adiantadas do processo custa muito caro.

---

### Slide 19 *(Página 10)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão, segundo JONES

**Descrição dos diagramas comparativos (Jones, 1997):**

1. **Diagrama superior — A Realidade sem uso de revisões e inspeções**  
   *Legenda:* *Defeitos Injetados e Descobertos sem uso de Inspeções/Revisões Formais (Jones, 1997)*  
   - Duas barras horizontais divididas pelas fases: `Requisitos | Design | Codificação | Documentação | Testes | Manutenção`.
   - Linha superior: **Defeitos Injetados**; linha inferior: **Defeitos Descobertos**.
   - As setas partem dos defeitos injetados em *Requisitos*, *Design*, *Codificação* e *Documentação* e se cruzam diagonalmente rumo ao final do ciclo, concentrando a descoberta nas fases de **Testes** e **Manutenção**.
   - Abaixo de *Testes* e *Manutenção*, um destaque em retângulo/colchete identifica a **"Zona do Caos"**.

2. **Diagrama inferior — O desejável, com uso de revisões e inspeções**  
   *Legenda:* *Defeitos Injetados e Descobertos com uso de Inspeções/Revisões Formais (Jones, 1997)*  
   - Mesmas duas barras horizontais com as fases: `Requisitos | Design | Codificação | Documentação | Testes | Manutenção`.
   - As setas partem de **Defeitos Injetados** e são interceptadas logo em seguida na linha de **Defeitos Descobertos** (na própria fase ou na fase imediatamente adjacente: *Requisitos* $\rightarrow$ *Requisitos/Design*; *Design* $\rightarrow$ *Design/Codificação*; *Codificação* $\rightarrow$ *Codificação/Testes*; *Documentação* $\rightarrow$ *Documentação*; *Testes* $\rightarrow$ *Testes*; *Manutenção* $\rightarrow$ *Manutenção*), evitando a propagação para a Zona do Caos.

---

### Slide 20 *(Página 10)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão

- **Foco:** Remoção de defeitos
- Levam a aumentos Significativos na Qualidade do Produto Final, remoção de causa-raiz, extinção de propagação *(no slide: "proporgação")* de defeitos

- **Avaliadas por uma Métrica Importante: (*Yield*)**

$$x = \frac{a}{a + b}$$

*(No slide: `x = a / (a+b)`)*

- **$a$:** nº defeitos localizados antes da implantação (ou antes do final da fase atual ou *sprint*)
- **$b$:** nº defeitos localizados após $x$ meses em produção (ou na fase ou *sprint* seguinte)

---

### Slide 21 *(Página 11)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão

- Estudo de Capers Jones aponta que:

$$x = \frac{a}{a + b} > 0{,}99$$

*(No slide: `x = a / (a+b) > 0.99`)*

- Este *Yield* só foi obtido em empresas com grandes taxas de eficiência na cultura e aplicação das técnicas estáticas (inspeção e revisão) para detecção e remoção de defeitos o mais cedo possível

---

### Slide 22 *(Página 11)*

#### O Uso de Técnicas de Revisão — Estudo de Capers Jones

| Fator | Pior | Média | Melhor |
| :--- | :---: | :---: | :---: |
| Inspeção de Design: **Não** <br> Inspeção de Código: **Não** <br> Pontos de Garantia da Qualidade: **Não** <br> Testes c/ equipe própria: **Não** | 30% | 40% | 50% |
| Inspeção de Design: **Não** <br> Inspeção de Código: **Não** <br> Pontos de Garantia da Qualidade: **Sim** <br> Testes c/ equipe própria: **Sim** | 50% | 65% | 75% |
| Inspeção de Design: **Sim** <br> Inspeção de Código: **Sim** <br> Pontos de Garantia da Qualidade: **Não** <br> Testes c/ equipe própria: **Não** | 70% | 85% | 90% |
| Inspeção de Design: **Sim** <br> Inspeção de Código: **Sim** <br> Pontos de Garantia da Qualidade: **Sim** <br> Testes c/ equipe própria: **Sim** | 95% | 99% | 99.99% |

---

### Slide 23 *(Página 12)*

#### As Principais Técnicas Estáticas

- Teste de Mesa - *DeskChecking* *(no slide: "DeskCheking")*
- Revisões:
  - Revisões Técnicas Formais – RTF
  - Revisões pelos pares *(no slide: "pelo pares")* – *peer review*
- *Walkthroughs*
- Provas de Correção
- *Pair Programming*

- Essas técnicas são confundidas entre si e/ou usadas incorretamente, porém existem algumas diferenças e particularidades entre elas.

---

### Slide 24 *(Página 12)*

#### Implicações no Teste da Falta (ou má) de Revisões

- Algumas implicações da má (ou falta de) revisões:
  - Propagação de defeitos
  - Projeto de Casos de Teste redundantes para requisitos igualmente redundantes.
  - Ausência de casos de testes importantes devido a omissões e não completude
  - Definição de saídas esperadas erradas, devido à falta de correção
  - Projeto equivocado de casos de teste e massa de dados devido a requisitos mal especificados ou diagramas mal modelados
  - Perda de tempo no projeto de casos de teste devido à necessidade de resolução de ambiguidades ou presença de informações estranhas nos documentos
  - Dificuldade de extração de informações para projetar casos de teste e massa de dados, quando a testabilidade oferecida pelo documento for baixa.
  - Dificuldade de entendimento do documento quando a linguagem nele adotada for inapropriada


---


# 13. Aula 13 — Principais Técnicas Estáticas da Qualidade de Software

## 13 – Principais Técnicas Estáticas da Qualidade de Software

**Disciplina:** Verificação e Validação de Software (PUC-Campinas)  
**Professores:** Profs. Ivan Granja  
**Arquivo fonte:** `13  Prinicipais Técnicas Estáticas QS.pdf` (15 páginas, 29 slides)

---

### Slide 1 *(Página 1)*

**13 – Principais Técnicas Estáticas da Qualidade de Software**

- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  
Slide de abertura com logotipo da **PUC-Campinas** à esquerda e, à direita, ilustração com peças de quebra-cabeça representando fases de desenvolvimento e teste (*Requirements*, *Design*, *Code*, *Testing*, *Integration test*, *System test*, *Validation Testing*, *Test Plan*, *Test Case*, *Up to the user*).

---

### Slide 2 *(Página 1)*

#### Controle de Qualidade: Testes vs Revisões

- Testes são a técnica mais utilizada para expor falhas e encontrar defeitos em programas. Mas sofrem de três problemas fundamentais:

1. *Dev* que também é *tester* terá que testar o código com base no seu entendimento do que esse código deveria fazer (com pouca documentação).
   - Se houve *(no slide: "hove")* má interpretação do propósito do código, isso se refletirá tanto no código quanto nos testes.

2. Os testes às vezes são difíceis de projetar, com a consequência de que estes podem não fornecer cobertura de todo o código que você escreveu.
   - Isso geralmente é um problema com código que lida com muitos erros e exceções, o que ocorrem raramente.

---

### Slide 3 *(Página 2)*

#### Controle de Qualidade: Testes vs Revisões

3. Os testes não informam nada sobre outros atributos de um programa, como sua legibilidade, estrutura ou capacidade de evolução, ou se ele está interagindo de forma eficiente com seu ambiente.
   - Em tempo de teste, não há tempo para abrir e ler criticamente o programa.

Para reduzir os efeitos desses problemas, muitas empresas de software insistem que todo o código passe por um processo de revisão antes de ser integrado e versionado na *build* do produto.

- As revisões de código complementam os testes.
- Outras coisas podem ser revisadas (*design*, requisitos..).

---

### Slide 4 *(Página 2)*

#### Controle de Qualidade: Testes vs Revisões

- Revisões são eficazes p/ detectar *bugs* que podem surgir quando sequências incomuns de código são executadas.
- Detalhes do processo variam entre empresas, dependendo de sua cultura (mais ou menos formal) e de seus métodos de trabalhar.

**Descrição do diagrama (processo de revisão de código):**  
Fluxo sequencial da esquerda para a direita dividido em quatro etapas, com os papéis indicados acima/abaixo e caixas conectadas por setas:

1. **Review preparation** (*Programmer*):
   - Caixa 1: `Set up review`
   - Caixa 2: `Prepare code`
   - Caixa 3: `Distribute code/tests`
   - $\rightarrow$ seta para a próxima etapa.
2. **Code checking** (*Reviewer*):
   - Caixa 1: `Check code`
   - Caixa 2: `Write review report`
   - $\rightarrow$ seta para a próxima etapa.
3. **Review** (*Reviewer* acima, *Programmer* abaixo):
   - Círculo em destaque: `Discussion`
   - $\rightarrow$ seta para a próxima etapa.
4. **Follow-up** (*Programmer*):
   - Caixa 1: `Prepare to-do list`
   - Caixa 2: `Make code changes`

*Fonte:* SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Slide 5 *(Página 3)*

#### O que é Revisão de Código - Retomando

- A revisão de código envolve uma ou mais pessoas examinando o código (ou outro produto) para verificar erros e anomalias e discutindo os problemas com o desenvolvedor.
- Se problemas forem identificados, é responsabilidade do desenvolvedor alterar o código para corrigi-los.

---

### Slide 6 *(Página 3)*

#### A Origem e a Evolução das revisões

- A ideia geral de revisões de código foi divulgada nos anos 1970 sob o nome de "inspeções de programa".
  - As **inspeções** de programa envolviam uma equipe de quatro a seis pessoas que examinavam o código e preparavam um relatório formal sobre os problemas encontrados.
  - São parte das Revisões Técnicas Formais (RTF). São muito eficazes na descoberta de erros. Porém, envolvem muitas pessoas, são caras e difíceis *(no slide: "difícies")* de organizar.
- Uma abordagem simplificada tornou-se a norma. Um único revisor é utilizado, que pode fazer parte da mesma equipe de desenvolvimento ou trabalhar em uma área relacionada especializada.

---

### Slide 7 *(Página 4)*

#### Benefícios das revisões

- Além de encontrar *bugs*, as revisões de código são importantes para:
  - Compartilhar o conhecimento sobre o projeto, arquitetura *(no slide: "aqruiteura")* e a base de código.
    - Se todos os membros da equipe estiverem envolvidos na revisão e programação, se alguém sair do time ou estiver indisponível, será mais fácil para outros assumirem o trabalho e continuarem o desenvolvimento.
  - Aumentar a legibilidade e a compreensibilidade do código.
    - Aumento da Manutenibilidade – Facilidade de manutenção
  - Verificar a conformidade com esse padrão, se a empresa adota (ou segue convenções *(no slide: "conveções")*) padrão de codificação.

---

### Slide 8 *(Página 4)*

#### Alguns Preceitos Básicos das revisões

- As inspeções de programas e revisões de código geralmente envolvem uma reunião entre o desenvolvedor e os revisores de código.
  - Modo mais eficaz de organizar uma revisão. Discussões presenciais (olho no olho) são a forma mais rápida de resolver mal-entendidos e dúvidas.
  - Times que não trabalham localizados *(ou seja, distribuídos)*, a revisão pode envolver suporte de ferramentas *(no slide: "ferrametas")* de reuniões.
- Deve durar cerca de uma hora, para que entre 200 e 400 linhas de código possam ser bem revisadas.
- É eficaz preparar uma lista de verificação (**checklist**) para os revisores usarem ao verificar o código.
  - As listas de verificação podem conter uma combinação de itens gerais e específicos com base em erros característicos do time e da *(no slide: "sda")* linguagem que está sendo adotada.

---

### Slide 9 *(Página 5)*

#### Papel da IA nas revisões vs. Métodos Clássicos

Grandes Desafios das revisões Tradicionais:

- **Gargalos na entrega:** *Pull Requests* (PRs) grandes e importantes no projeto ficam parados aguardando disponibilidade de desenvolvedores seniores.
- **Fadiga de revisão:** Revisores humanos perdem o foco ao checar repetidamente estilo, formatação e erros simples.
- **Inconsistência:** O nível de exigência varia conforme o revisor e o prazo do projeto.
- **Planejamento:** Dificuldade de sincronizar cronograma de revisões com as tarefas e agilidade do time.

---

### Slide 10 *(Página 5)*

#### Papel da IA nas revisões – Fluxo Moderno p/ Agil

- Aplicação de IA no 'Agilismo' (Fluxo Moderno)
  - **Primeira linha de defesa:** A IA analisa o código assim que o PR é aberto, bloqueando falhas óbvias antes do *dev* acionar um colega humano.
  - **Foco no estratégico:** Com o básico validado pela máquina, humanos focam em arquitetura, regras de negócio e manutenibilidade.
  - **Feedback imediato:** O autor corrige erros em minutos, reduzindo o vai-e-vem de comentários.
- IAs são fantásticas e importantes. Mas itens e materiais "sensíveis" nunca poderão prescindir de serem revisados por olhos humanos.

---

### Slide 11 *(Página 6)*

#### Revisões Técnicas – Principais Técnicas

- Teste de Mesa - *DeskChecking* *(no slide: "DeskCheking")*
- Revisões:
  - Revisões Técnicas Formais – RTF
  - Revisões pelos pares *(no slide: "pelo pares")* – *peer review*
- *Walkthroughs*
- Provas de Correção
- *Pair Programming*

- Essas técnicas são confundidas entre si e/ou usadas incorretamente, porém existem algumas diferenças e particularidades entre elas.

---

### Slide 12 *(Página 6)*

#### Teste de Mesa

- Técnica tradicional e provê bons resultados
- Ler e revisar algum item do software que foi produzido durante o desenvolvimento (programa, especificação, projeto, etc...)
- Deve ser compartilhada com outras pessoas
  - Autor conhece o material produzido (*"overlook"*)
  - Autor não toma postura "destrutiva" contra si próprio

---

### Slide 13 *(Página 7)*

#### Revisões RTF

- RTF = Revisões Técnicas Formais
- Reuniões altamente estruturadas *(no slide: "estruturada")* e organizadas para revisar itens do software com objetivo de:
  1. descobrir erros de função, lógica ou implementação em qualquer representação do software;
  2. verificar se o software que se encontra sob revisão atende a seus requisitos;
  3. garantir que o software tenha sido representado de acordo com padrões predefinidos;
  4. obter um software que seja desenvolvido uniformemente; e
  5. tornar os projetos mais administráveis

---

### Slide 14 *(Página 7)*

#### Revisões RTF

- Restrições Importantes:
  - 3 a 5 pessoas $\Rightarrow$ Evitar muita polêmica
  - Papéis muito bem definidos
  - As pessoas devem comparecer preparadas para a reunião de revisão **(improvisação é desprezada)**
  - Reunião com tempo estipulado
  - Foco Estrito (restringir os itens de uma reunião) tem maior probabilidade de revelar defeitos

---

### Slide 15 *(Página 8)*

#### Revisões RTF

- Etapas:
  1. Planejamento: Constituição do Grupo de Revisão
  2. Visão Geral: Colocar os revisores a par do projeto
  3. Preparação: Leitura e anotações no material
  4. Seção *(Sessão)* de Inspeção:
     - **Objetivo:** Encontrar defeitos (não corrigi-los)
     - Duração e Produção: 90-120 minutos, 120 loc/hora
     - Papéis: Moderador, Programador, Projetista e "Testador"
     - Projeto é *(no slide: "e")* verificado contra um **Checklist**
     - Produto Final da Revisão: Lista de Defeitos Encontrados
  5. Correção: Estima-se tempo para as correções
  6. Follow-Up: Marca-se, ou não, nova reunião

---

### Slide 16 *(Página 8)*

#### Revisões RTF

- Outros Pontos Importantes:
  - Autor não deve ter postura de defensor do produto
  - Revisão não deve ter espírito de "caça às bruxas"
  - Lista de erros $\rightarrow$ Refinamento do *"CheckList"*
  - Identificação de Seções *"Error-Prone"* do produto
  - Relatório de Revisão $\rightarrow$ resultados e conclusões

---

### Slide 17 *(Página 9)*

#### Revisões RTF

- Exemplo: *Checklist* (parcial) de Revisão de Código
  1. Erros de Inicialização *(no slide: "Incialização")* de variáveis
  2. Erros de declaração de variáveis (escolha do tipo)
  3. Erros de Computação (Divisão por zero, *overflow*)
  4. Erros em Condições (`>` ao invés de `>=`)
  5. Erros em Laços (infinitos, executados $n-1$ vezes)
  6. Erros em Interfaces Internas (número de ordem dos parâmetros, erros de assinatura, etc..)

---

### Slide 18 *(Página 9)*

#### Revisões RTF

- Outros possíveis *Checklists*:
  - Planejamento e Procedimentos de Teste
  - Documentação
  - Cumprimento de Normas e Padrões
  - Modelos de Análise e Projeto
  - Modelos de Bancos de Dados
  - Outros

---

### Slide 19 *(Página 10)*

#### Revisões pelos pares – *peer review*

- Técnica de revisão de um produto, na qual um colega (*peer*) do projetista ou do programador revisa o produto desenvolvido, buscando encontrar erros ou oferecer sugestões de melhoria.
- Seu objetivo é também determinar pontos fortes e fracos do produto revisado

---

### Slide 20 *(Página 10)*

#### Revisões pelos pares – *peer review*

- *Peer Review* pode ser também uma revisão de diretrizes, procedimentos e serviços fornecidos a uma entidade.
- *Peer Review* são menos burocráticas que RTFs.
- *Peer Review* é uma parte importante da verificação e é um mecanismo efetivo de identificação e auxilia a remoção de defeitos. Uma consequência importante é um melhor entendimento dos artefatos (*work products*) e os processos que os produzem, então defeitos podem ser prevenidos e oportunidades de melhoria dos processos podem ser identificadas

---

### Slide 21 *(Página 11)*

#### Revisões pelos pares – *peer review*

- *Peer Review* são principalmente aplicadas a artefatos (*work products*, no slide: *"work porducts"*) desenvolvidos pelo projeto (especificação, design, implementação, testes), mas podem ser aplicadas para outros artefatos tais como documentação e material de treinamento, que são desenvolvidos tipicamente por grupos de suporte
- *Peer Review* é uma *(técnica)* muito recomendada como mecanismo para obtenção da KPA Revisão, do nível 3 do CMM (estagiado)

---

### Slide 22 *(Página 11)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- Em sua forma mais usual, o processo de *walkthrough* é feito com base em uma simulação passo a passo de um procedimento, com conjuntos de entradas fictícias:
  - Percorrimento de um código, linha por linha.
  - Simulação de Execução de um fluxo de um caso de uso.
- Apesar disso, o termo tem sido ampliado para a revisão de materiais não-procedimentais, como descrições de dados, manuais de referência ou mesmo outras especificações de requisitos

---

### Slide 23 *(Página 12)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- **Etapas do Processo:**
  1. Formação da Equipe de *walkthrough*
  2. Seleção dos Itens a serem *(no slide: "a ser")* revisados e Fluxos de *walkthrough* (se houver)
  3. Apresentador (desenvolvedor) faz a Preleção do seu item (substitui a preparação prévia)
     - Se houver mais de 7 participantes, pode-se substituir preleção *(no slide: "pode-se substituição prelação")* por absorção de tópicos (relatórios por áreas, por etapas, etc.)
  4. Um dos Participantes (Relator) deverá anotar os tópicos identificados e preparar o relatório final (consolidado ou por tópicos)

---

### Slide 24 *(Página 12)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- **Cuidados:**
  1. Pessoas *(no slide: "Pessoa")* familiarizadas podem ficar entediadas com a apresentação
  2. Pessoas menos preparadas podem não acompanhar o ritmo
  3. Embora *walkthrough* usualmente garanta que o produto possa ser compreendido, ele provavelmente não garante que o produto será compreendido sem a presença de um apresentador habilidoso.
  4. Por outro lado, uma apresentação mal pronunciada poderá fazer com que o grupo rejeite um item de alta qualidade
     - Capacidade de separar a apresentação do material
  5. Problemas do *walkthrough* tornam-se mais críticos quando a apresentação prossegue rapidamente e o material não pode ser estudado adequadamente

---

### Slide 25 *(Página 13)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- Uma vantagem dos *walkthroughs* é o tratamento rápido de uma grande quantidade de material,
- Se os participantes estiverem atentos e representarem uma ampla variedade de habilidades e opiniões, o processo de *walkthrough* poderá fornecer uma forte garantia de que nenhum ponto maior (mais crítico) tenha ficado omitido no material apresentado.
- Pode ser uma opção como Técnica de Revisão, cabendo à organização avaliar suas vantagens e desvantagens.
  - Onde existem grandes números de participantes pode ser impossível dispor de um preparo de todos. Em tais casos, o *walkthrough* pode ser a única maneira razoável de garantir que todos os presentes tenham realmente examinado o material.

---

### Slide 26 *(Página 13)*

#### *Pair Programming*

- Técnica em que dois desenvolvedores atuam juntos no desenvolvimento de um artefato do processo (programa, protótipo, modelo de dados, etc..)
- Popularizada em XP (*eXtreme Programming*)
  - Um deles, o "controlador", escreve o material (código, por exemplo),
  - O outro, chamado de "observador" (ou "navegador"), analisa cada linha do código.
  - Os dois trocam de papel frequentemente, bem como os pares não podem ser fixos.

---

### Slide 27 *(Página 14)*

#### *Pair Programming*

- Não deixa de ser uma revisão por pares. Porém, mais radical, na medida em que acontece ao mesmo tempo da produção do artefato.
- Busca diminuir a quase zero o tempo entre o cometimento do erro pelo desenvolvedor no papel de controlador, sua consequente introdução no artefato e a sua identificação (pelo par observador ou navegador) e, portanto, sua consequente remoção
- Também acelera as lições aprendidas e a propagação de virtudes, padrões e linguagem e cultura do time de projeto.

---

### Slide 28 *(Página 14)*

#### Provas de Correção

- Baseadas em Matemática Formal
- Prova que determinados *(no slide: "um determinados")* elementos do software (algoritmos, por exemplo) estão corretos
- Custo Alto
- Validação continua sendo exigida
- *"CleanRoom" Software Development*

---

### Slide 29 *(Página 15)*

#### Os sete Pecados Capitais em Revisões *(De qualquer tipo ou categoria)*

1. Participantes não entendem o Processo de Revisão
2. Revisores criticam os Produtores (autores) e não os Produtos
3. Revisões não são Planejadas
4. Reuniões de Revisão desviam para a Solução do Problema
5. Revisores não são preparados
6. Pessoas erradas participam da Reunião
7. Revisores focam no estilo e não na essência (conteúdo)


---


# 14. Aula 14 — Reporte de Falhas e Monitoramento de Defeitos

## 14 – Reporte de Falhas e Monitoramento de Defeitos

**Disciplina:** Verificação e Validação de Software (PUC-Campinas)  
**Professores:** Profs. Ivan Granja  
**Arquivos fonte comparados:**
1. **Versão A (`14 Reporte de Falhas e Monitoramento de Defeitos.pdf` — 1 espaço após "14"):** 10 páginas, 20 slides (versão completa com seção de Métricas de Execução de Testes e Análise de Defeitos nos slides 10 a 20).
2. **Versão B (`14  Reporte de Falhas e Monitoramento de Defeitos.pdf` — 2 espaços após "14"):** 5 páginas, 9 slides (versão revisada nos slides 1 a 9, encerrando no Slide 9 — os tópicos de métricas passaram para a Aula 15).

> [!NOTE]
> **Resumo das diferenças entre as duas versões:**
> - **Numeração externa dos slides:** A Versão B exibe os números de slide (1 a 9) impressos abaixo de cada quadro; a Versão A não exibe numeração externa de slide.
> - **Slide 2:** Na Versão A consta *"expões Falhas"*; na Versão B foi corrigido para *"expõe Falhas"*.
> - **Slide 3:** Na Versão A consta *"realiados sobre os defeitos"*; na Versão B foi corrigido para *"realizados sobre os defeitos"*.
> - **Slide 7:** Na Versão A consta *"Classificação do defeito: • Interruptor do projeto"*; na Versão B foi alterado para *"Classificação do defeito por Severidade: • Interruptor (do projeto ou do Sw em produção)"*.
> - **Slides 10 a 20:** Existem **apenas na Versão A** (a Versão B termina no Slide 9, página 5).

---

### Slide 1 *(Página 1 — Versões A e B)*

**Reporte de Falhas e Monitoramento de Defeitos**

- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  
Slide de abertura com logotipo da **PUC-Campinas** à esquerda e, à direita, ilustração com peças de quebra-cabeça associadas a atividades de teste e qualidade (*Requirements*, *Design*, *Code*, *Testing*, *Integration test*, *System test*, *Validation Testing*, *Test Plan*, *Test Case*, *Up to the user*).

---

### Slide 2 *(Página 1 — Versões A e B)*

#### Reporte de Falhas e Monitoramento de Defeitos

- Processo de Teste expõe *(Versão A: "expões")* Falhas, que ao serem localizadas devem ser reportadas e documentadas para o desenvolvedor
- Os processos de revisão e inspeção apontam diretamente o defeito em algum item (artefato) software (*bug*)
- Processo de Qualificação das falhas, localização, abertura e monitoramento do ciclo de vida dos defeitos (decorrentes da falha ou não), desde a identificação ao encerramento (do defeito) deve ser alvo da gestão da equipe.

> **Diferença A vs. B:** Correção ortográfica na Versão B (*"expões"* $\rightarrow$ *"expõe"*).

---

### Slide 3 *(Página 2 — Versões A e B)*

#### Reporte e Monitoramento de Defeitos

- Equipe deve estabelecer práticas e procedimentos de reporte de falhas e também da qualificação, reporte e acompanhamento de defeitos
  - As Falhas devem ser analisadas em busca do(s) defeito(s) que a ocasionou, pois o *tracking* deve ser realizados *(Versão A: "realiados")* sobre os defeitos
  - Periodicidade Ideal: Diária, menor se possível
  - Defeito deve ser aberto em tempo muito próximo ao momento da exposição da Falha
  - A falha reportada deve ser relacionada ao caso de teste (e que dados da massa) que a expôs e dar detalhes que permitam sua reprodução, sempre anexando a evidência de falha (*print screen*, um documento, etc...)

> **Diferença A vs. B:** Correção ortográfica na Versão B (*"realiados"* $\rightarrow$ *"realizados"*).

---

### Slide 4 *(Página 2 — Versões A e B)*

#### Monitoramento (*Tracking*) de Defeitos

- Devem descrever o defeito no software e/ou no item de documentação onde foi localizado
  - Planilha ou ferramenta de *bug tracking*

- Informações Importantes a registrar por defeito:
  - Número do Defeito (ID)
  - Falha Correspondente (e respectivas evidências)
  - Datas: de Abertura, de Início da Correção, de final da Correção, de Reincidência (se houver), de Encerramento
  - Caso, massa e *script* de teste associado à falha que expôs o defeito (se originada no teste)
  - Descrições e comentários sobre o defeito
  - Severidade, Causas e Prioridade
  - Status (Situação atual – ciclo de vida do defeito)
  - Responsabilidade

---

### Slide 5 *(Página 3 — Versões A e B)*

#### Principais Dados coletados na ferramenta de monitoramento de Defeitos

**Tabela de campos coletados:**

| ID | Data Desc | Script ID | ID CT | Falha corresp | Status | Severidade | Causa | Prioridade | Tipo |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | | | | | | | | | |

**Principais Status Possíveis:**
- Aberto (novo)
- Em Correção
- Corrigido
- Aberto (Recorrente)
- Etc...

*(À direita da lista de status encontra-se a miniatura do diagrama de estados do Ciclo de Vida de um Defeito, detalhado no Slide 6.)*

---

### Slide 6 *(Página 3 — Versões A e B)*

#### O Ciclo de Vida de um Defeito

- O diagrama *(no slide: "digrama")* abaixo mostra as transições de estados de cada defeito monitorado

**Descrição detalhada do Diagrama de Estados (UML):**
1. **Estado inicial** (círculo preto sólido) $\rightarrow$ transiciona para o estado composto **Aberto**, entrando especificamente no subestado **Novo**.
2. **Estado composto `Aberto`:** contém dois subestados:
   - `Novo`
   - `Recorrente`
3. **Transição de `Aberto` para `Em Correção`:** parte da borda/subestados de `Aberto` para o estado composto `Em Correção`, entrando especificamente no subestado **Pendente**.
4. **Estado composto `Em Correção`:** contém três subestados em fluxo sequencial:
   - `Pendente` $\rightarrow$ `Corrigido` $\rightarrow$ `Revisado/Retestado`
   - Há também uma seta de retorno de `Revisado/Retestado` para `Pendente` (caso o reteste falhe / a correção não seja aceita).
5. **Transição de saída de `Em Correção`:** parte de `Revisado/Retestado` para o estado externo **`Corrigido`** (à direita).
6. **A partir do estado externo `Corrigido`:**
   - Uma transição segue para o **estado final** (círculo preto com anel externo, representando defeito encerrado).
   - Outra transição retorna do estado **`Corrigido`** para o subestado **`Recorrente`** dentro de **`Aberto`** (reabertura por reincidência).

---

### Slide 7 *(Página 4 — Versões A e B)*

#### Ações imediatas ao mapeamento dos defeitos

**Versão A:**
- Classificação do defeito:
  - Interruptor do projeto
  - Crítico
  - Não Crítico
  - Estético
- A taxonomia acima pode variar, mas um número limitado de classes deve ser definido

**Versão B:**
- Classificação do defeito **por Severidade**:
  - Interruptor **(do projeto ou do Sw em produção)**
  - Crítico
  - Não Crítico
  - Estético
- A taxonomia acima pode variar, mas um número limitado de classes deve ser definido

> **Diferença A vs. B:** A Versão B especifica explicitamente que a classificação é **"por Severidade"** e amplia o primeiro nível para **"Interruptor (do projeto ou do Sw em produção)"**.

---

### Slide 8 *(Página 4 — Versões A e B)*

#### Ações imediatas ao mapeamento dos defeitos

- Priorização do defeito $\rightarrow$ abordagem de correção
  - **Alta** $\rightarrow$ Correção Imediata
  - **Média** *(no slide: "Media")* $\rightarrow$ Corrigir o mais rapidamente possível
  - **Baixa** $\rightarrow$ Corrigir depois da correção dos mais prioritários

- A abordagem e ação de tempo de reparo definido como ideal pela equipe pode variar de acordo com a prioridade do defeito.

---

### Slide 9 *(Página 5 — Versões A e B — Fim da Versão B)*

#### Ações imediatas ao mapeamento dos defeitos

- Identificação da causa (origem humana) do defeito de acordo com o erro cometido.:
  - **Erro de Teste:** Erro no caso de teste, massa ou saída esperada $\rightarrow$ (mudar e retestar)
  - **Erro de Codificação:** Erro no programa (inicialização, condições, laços, interfaces, etc..)
  - **Erro de Dados:** Erro na escolha do tipo de dados
  - **Erro na modelagem**
  - **Erro nos requisitos** *(no slide: "Erro no requisitos")*
  - **Outras categorias**

> **Observação:** O arquivo `14  Reporte de Falhas e Monitoramento de Defeitos.pdf` (**Versão B**) encerra-se neste slide (Página 5, Slide 9). Os **Slides 10 a 20** abaixo constam exclusivamente no arquivo `14 Reporte de Falhas e Monitoramento de Defeitos.pdf` (**Versão A**).

---

### Slide 10 *(Página 5 — Exclusivo da Versão A)*

#### Métricas de Execução de Testes

- **Usando dados oriundos do Status de Execução de Casos de Teste** *(no slide: "Casos de Teste Testes")*
  - Total de casos de Testes Executados ($\text{TCTE}$)
  - Total de casos de Teste Projetados e não executados ($\text{TCTNE}$)
  - Total de Falhas ($\text{TF}$)
  - Total de Casos de teste que revelaram falhas ($\text{TCTRF}$)

- **Métricas:**
  - $\dfrac{\text{TCTNE}}{\text{TCTE}}$ *(no slide: `TCTNE / TCTE`)*
  - $\dfrac{\text{TCTRF}}{\text{TCTE}}$ *(no slide: `TCTRF / TCTE`)*
  - $\dfrac{\text{TF}}{\text{TCTE}}$ *(no slide: `TF / TCTE`)*

---

### Slide 11 *(Página 6 — Exclusivo da Versão A)*

#### Métricas Básicas do monitoramento de Defeitos

- **Tempo de Vida do Defeito (*Defect Age*):**
  - Tempo necessário entre o defeito ser aberto e encerrado

- **Tempo Médio para Reparar ($\text{MTTR}$):**
  - Tempo médio para correção dos defeitos (geral ou por categoria de *bug*)

- **Densidade de Defeitos:**
  - $\dfrac{\text{Defeitos}}{\text{KLOC}}$ (todo o software / por módulo / por componente / por serviço)

---

### Slide 12 *(Página 6 — Exclusivo da Versão A)*

#### Comportamento da Densidade de Defeitos

- Maior densidade de defeitos ocorre em módulos muito simples e também em módulos muito complexos.

**Descrição do gráfico (*Densidade por Complexidade*):**
- **Eixo horizontal ($x$):** Complexidade ciclomática `V(G)`, com valores discretos de `1` a `6`.
- **Eixo vertical ($y$):** `Densidade`, com escala de `0` a `15` (marcas em `0`, `5`, `10`, `15`).
- **Comportamento da curva:**
  - Em `V(G) = 1`: Densidade $\approx 6$ (alta para módulos muito simples)
  - Em `V(G) = 2`: Densidade $\approx 2$
  - Em `V(G) = 3`: Densidade $\approx 1$ (ponto mínimo da curva)
  - Em `V(G) = 4`: Densidade $\approx 6$
  - Em `V(G) = 5`: Densidade $\approx 8$
  - Em `V(G) = 6`: Densidade $\approx 10$ (crescimento contínuo para módulos muito complexos)

---

### Slide 13 *(Página 7 — Exclusivo da Versão A)*

#### Análise de Métricas — Severidade de Defeitos

- Avaliar o total e porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado em conjunto com a sua origem (erro humano):
  - Falta de controle de qualidade (revisões/inspeções)
  - Problemas no teste (casos de teste mal projetados)
  - Problemas de processo de Desenvolvimento
  - Problemas de processos de Análise
  - Problemas de processos de Arquitetura/Design

- Origem detectada, ações de melhoria tomadas

---

### Slide 14 *(Página 7 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

- Mostra a incidência de defeitos no tempo
- Acumulados e por período
  - Defeitos Reportados por Iteração/Sprint
  - Defeitos Reportados no projeto (acumulados)

- Comportamento Normal *(no slide: "Comportamento Norma:")*:
  - A curva cumulativa no projeto esperada deve crescer rapidamente no início dele e estabilizar-se com a passagem do tempo.
  - Já a Curva por Sprint/iteração/ciclo deve ter forma de parábola.

- Curvas diferentes devem ter causas investigadas

---

### Slide 15 *(Página 8 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Análises providas pelas métricas de defeitos podem ser realizadas em diferentes recortes de dados:
- Pelo total de defeitos
- Seccionada pelo tipo de defeito

**Descrição do gráfico (*Rasteramento de Defeitos* [sic]):**
- **Eixo horizontal ($x$):** Iterações `1`, `2`, `3`, `4`, `5`, `6`.
- **Eixo vertical ($y$):** Quantidade de defeitos de `0` a `60` (marcas de 10 em 10).
- **Séries plotadas:**
  - **Cumulativo** (linha azul escura com losangos): cresce rapidamente no início e tende à estabilização — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 23)`, `(4, 35)`, `(5, 45)`, `(6, 49)`.
  - **por Iteração** (linha magenta com quadrados): formato aproximado de parábola com concavidade para baixo — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 13)`, `(4, 12)`, `(5, 10)`, `(6, 4)`.
- **Observação em vermelho abaixo do gráfico:**
  > **No gráfico do exemplo acima, por falta de indicação contrária, infere-se que o recorte dos dados é pelo total de defeitos**

---

### Slide 16 *(Página 8 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**

---

### Slide 17 *(Página 9 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**
- Equipe errando menos e processo/métodos melhor executados.

OU

- Estratégias de controle de qualidade (teste e/ou revisões/inspeções) não estão mais se mostrando eficazes para os novos defeitos (ou aqueles que ainda permanecem não descobertos) a cada *sprint*?

---

### Slide 18 *(Página 9 — Exclusivo da Versão A)*

#### Análise de Métricas — *Gap* de defeitos

- Responde uma Pergunta sempre desejada: Qual é o *gap* (diferença *(no slide: "deifrença")*) entre o número de defeitos descobertos (reportados) e os já corrigidos?

- Por que fazer esta pergunta?
  - Indica a capacidade e/ou disponibilidade da equipe de desenvolvimento em corrigir defeitos
  - Aumento progressivo do *gap* indica falta de recursos (ou menor prioridade) na equipe para corrigi-los
  - Pode ser observada por recortes de dados, principalmente por severidade e/ou tipo de defeito:
    - **Severidade:** interruptores, críticos e não-críticos
    - **Causa:** Erro de dados, de codificação, de modelagem

---

### Slide 19 *(Página 10 — Exclusivo da Versão A)*

#### Análise de Métricas — *Gap* de Defeitos

- Além de acompanhar os defeitos novos e cumulativos, deve-se acompanhar os defeitos corrigidos por *sprint* (linha laranja, abaixo)
  - $\text{Gap} = \text{Nº defeitos abertos} - \text{nº defeitos corrigidos}$
  - *Gap* progressivamente em queda indica que o número de defeitos residuais está diminuindo
  - Indicador de latência de defeitos (tempo de "existência")

- O que significa alta latência?
  - Dificuldade de Correção
  - Falta de Tempo ou recursos da equipe para corrigir *bugs*?
- Latência precisa ser a mesma por tipo de *bug*?

**Descrição do gráfico (*Gap e Acumulados - Defeitos Estéticos*):**
- **Eixo horizontal ($x$):** Sprints de `0` a `6` (pontos plotados de `1` a `5`).
- **Eixo vertical ($y$):** Quantidade de `0` a `12` (marcas de 2 em 2).
- **Séries plotadas:**
  - **Estéticos Novos** (linha azul): `(1, 1)`, `(2, 3)`, `(3, 4)`, `(4, 2)`, `(5, 0)`.
  - **Estéticos Corrigidos** (linha laranja): `(1, 0)`, `(2, 1)`, `(3, 2)`, `(4, 4)`, `(5, 3)`.
  - **Estéticos Acumulado** (linha cinza): `(1, 1)`, `(2, 4)`, `(3, 8)`, `(4, 10)`, `(5, 10)`.
- **Destaque no gráfico:** No Sprint `4`, uma seta vertical bidirecional entre a linha laranja (`4`) e a linha cinza (`10`) indica **`GAP no Sprint 4`**.

---

### Slide 20 *(Página 10 — Exclusivo da Versão A)*

#### Métricas vs. lições aprendidas

- Documentar todas as lições aprendidas
  - Vícios e erros (humanos) recorrentes do time de desenvolvimento
  - Erros de teste (melhorar rendimento da equipe de teste)
  - Novos tipos de defeitos
  - Relações de causa e efeito descobertas:
    - Defeito $\rightarrow$ Falha
    - Erro Humano $\rightarrow$ Defeitos

- Realimentação das atividades de qualidade
  - Modificação na estratégia de teste
  - *Checklists* de revisão
  - Sequência e procedimentos de revisão


---


# 15. Aula 15 — Métricas de Teste de Software

## 15 – Métricas de Teste de Software

**Disciplina:** Verificação e Validação de Software (PUC-Campinas)  
**Professores:** Profs. Ivan Granja  
**Arquivo fonte:** `15  Métricas de Teste de Software.pdf` (10 páginas, 19 slides)

---

### Slide 1 *(Página 1)*

**Métricas de Testes**

- **Professores:** Profs. Ivan Granja
- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  
Slide de abertura com logotipo da **PUC-Campinas** à esquerda e, à direita, ilustração em peças de quebra-cabeça representando etapas do ciclo de testes e qualidade (*Requirements*, *Design*, *Code*, *Testing*, *Integration test*, *System test*, *Validation Testing*, *Test Plan*, *Test Case*, *Up to the user*).

---

### Slide 2 *(Página 1)*

#### Métricas e Medidas na software *(sic)*

- Uma **métrica** é o grau em que um sistema ou processo de *software* é dotado de uma dada propriedade, segundo um padrão de medida
- Ainda que uma métrica não seja uma medida, pois as **métricas são funções**, enquanto as **medidas são os resultados (as quantidades, os números) obtidos pela aplicação da métrica**, muitas vezes os dois termos são usados como sinônimos na engenharia de *software*

> "Você não controla aquilo que não pode medir."  
> "O único fracasso imperdoável é a incapacidade de aprender com os erros do passado."  
> **DeMarco T.**

---

### Slide 3 *(Página 2)*

#### Métricas, Medidas e Indicadores

**Medir** é o ato de avaliar uma grandeza por meio da comparação com outra grandeza da mesma espécie, tomada como padrão ou unidade referencial.
- Quando se mede o comprimento de um material ou peça, por exemplo, pode-se utilizar o metro como unidade, isto é, o objeto medido é representado como uma fração (ou múltiplo) do metro.
- Consiste no registro de efeitos passados, para prever quantitativamente o futuro.

> "Medida é a quantificação de dados em um padrão e qualidade aceitáveis (exatidão, consistência, etc.)."  
> *BPM CBOK – versão 3.0*

**Medidas** são sempre obtidas como consequência de uma medição, cuja função é uma métrica, às vezes simples (mera contagem) outras vezes complexas (funções matemáticas com $x$ variáveis).

**Exemplos:**
- Tempo Excedido no desenvolvimento de uma tarefa em relação ao tempo atribuído.
- Quantidade de tarefas reabertas em um *Sprint* do projeto.
- Total de horas extras trabalhadas em um *sprint*

---

### Slide 4 *(Página 2)*

#### Métricas, Medidas e Indicadores

**Métricas** estabelecem relação entre medidas de grandezas iguais ou diferentes.
- **Uma medida típica de software:** o número de defeitos encontrados em um componente de um software em relação ao número $X$ de KLOC – ou *kilo line of codes*, ou mil linhas de código ($\text{defeitos} / \text{KLOC}$)

> "Métrica é uma extrapolação de medidas, isto é, uma função que nos leva a alguma conclusão com base em dados finitos."  
> *BPM CBOK – versão 3.0*

O Resultado de toda **Métrica de software**, seja simples ou complexa, é uma nova medida, porém do grau em que um sistema (produto), projeto ou processo de software é dotado de uma dada propriedade.
- No Exemplo acima, a métrica é conhecida por **densidade de defeitos**, e sua unidade resultante será $\text{defeitos/KLOC}$.
- A densidade de defeitos obtida indica o grau de qualidade da programação realizada naquele componente do produto, e tipicamente não deveria ser superior a $10$.

---

### Slide 5 *(Página 3)*

#### Algumas Categorias de Métricas obtidas de Dados de Teste

- **Tipos de Métricas de Teste Principais:**
  - Execução/Progresso, Eficácia/Eficiência do Teste e Custos do Teste
  - Métricas oriundas de Análise de Defeitos (*Bug Tracking*)

- **Outros Tipos:**
  - Alcance/Extensão do Teste (Cobertura de Código, Cobertura de requisitos, etc..)
  - Automação de Testes
  - Situação do Teste

---

### Slide 6 *(Página 3)*

#### Métricas de Testes

- **Usando dados Brutos do Status de Execução, Resultado e Gastos dos Testes**
- **Medidas:**
  - Total de casos de Testes Executados ($\text{TCTE}$)
  - Total de casos de Teste Projetados e não executados ($\text{TCTNE}$)
  - Total de Falhas Expostas ($\text{TF}$)
  - Total de Casos de teste que revelaram falhas ($\text{TCTRF}$)
  - Total de Gastos com Teste ($\text{TGT}$)
  - Tempo de correção do BUG ($\text{TCB}$)
  - Gasto com Correção do BUG ($\text{TGCB}$)
  - Total de Bugs Corrigidos ($\text{TBC}$)

---

### Slide 7 *(Página 4)*

#### Métricas de Testes

- **Métricas de Execução/Progresso:**

$$\text{TCT} = \text{TCTE} + \text{TCTNE}$$

$$\text{Razão Execução dos Testes} = \frac{\text{TCTNE}}{\text{TCTE}}$$

$$\%\text{ Conclusão dos Testes} = \frac{\text{TCTE}}{\text{TCT}}$$

*(No slide: `TCT = TCTE + TCTNE`, `Razão Execução dos Testes = TCTNE / TCTE`, `% Conclusão dos Testes = TCTE / TCT`)*

- **Métricas de Custo:**

$$\text{Custo Médio para Expor Falha} = \frac{\text{TGT}}{\text{TF}}$$

$$\text{Custo Médio para Corrigir BUG} = \frac{\sum \text{TGCB}}{\text{TBC}}$$

*(No slide: `Custo Médio para Expor Falha = TGT / TF`, `Custo Médio para Corrigir BUG = ∑ TGCB / TBC`)*

---

### Slide 8 *(Página 4)*

#### Métricas de Testes

- **Métricas de Eficácia e Eficiência:**

$$\text{Efetividade Casos de Teste} = \frac{\text{TCTRF}}{\text{TCTE}}$$

$$\text{Eficácia dos Testes} = \frac{\text{TF}}{\text{TCTE}}$$

$$\text{Tempo Médio de Reparo (MTTR)} = \frac{\sum \text{TCB}}{\text{TBC}}$$

*(No slide: `Efetividade Casos de Teste = TCTRF / TCTE`, `Eficácia dos Testes = TF / TCTE`, `Tempo Médio de Reparo (MTTR) = ∑ TCB / TBC`)*

- **Observação destacada em vermelho:**
  > **MTTR GERAL e por TIPO DE BUG**

---

### Slide 9 *(Página 5)*

#### Métricas de Testes

- **Algumas Métricas de Teste oriundas do monitoramento de Defeitos:**
  - **Tempo de Vida do Defeito (*Defect Age*):**
    - Tempo decorrido entre o defeito ser aberto e encerrado
  - **Retrabalho ($\text{Rt}$):**
    $$\text{Rt} = \frac{\text{Defeitos reabertos}}{\text{Total Defeitos}}$$
  - **Razão de Defeitos por Severidade:**
    $$\text{Razão de Defeitos por Severidade} = \frac{\text{Total Defeitos por severidade}}{\text{Total Defeitos}}$$
  - ***Gap* de defeitos:**
    - Diferença entre defeitos abertos *(no slide: "aberto")* e fechados

---

### Slide 10 *(Página 5)*

#### Métricas de Testes

- **Algumas Métricas de Teste oriundas do monitoramento de Defeitos:**
  - **Razão de Defeitos por Tipo de Erro Humano:**
    $$\text{Razão de Defeitos por Tipo de Erro Humano} = \frac{\text{Total Defeitos Tipo de Erro}}{\text{Total Defeitos}}$$
    - **Destaque em vermelho:** **(Tipo Erro é a causa-raiz = Erro no Teste, de Dados, na Codificação, no Design, etc..)**
  - **Densidade de Defeitos ($\text{DD}$):**
    $$\text{DD} = \frac{\text{Defeitos}}{\text{KLOC}} \quad (\text{\textit{Kilo line of code}})$$
    - **Destaque em vermelho:** **DD pode ser obtido de Todo o software / por módulo / por componente / por pacote / por serviço / por classe / etc....**

---

### Slide 11 *(Página 6)*

#### Análise de Métricas — Severidade de Defeitos

- Contar total e a porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado na perspectiva da arquitetura do software:
  - Classes / Módulo / Biblioteca / Pacote
  - APIs e Serviços (internos e Externos)
  - BackEnd, FrontEnd, Acesso a Dados?
  - Etc..

- Identifica-se as seções *(no slide: "sessões")* arquiteturais propensas a erros

---

### Slide 12 *(Página 6)*

#### Análise de Métricas — Severidade de Defeitos

- Contar total e a porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado em conjunto com a causa-raiz e origem (erro humano):
  - No controle de qualidade (revisões/inspeções ineficientes?)
  - Problemas no teste (casos de teste mal projetados, erro no oráculo?)
  - Problemas de Desenvolvimento? De Design (UI/UX/Dados)? Problemas na Arquitetura?

- Origem detectada, ações de melhoria tomadas

---

### Slide 13 *(Página 7)*

#### Análise de Métricas — Rastreamento de Defeitos

- Mostra a incidência de defeitos no tempo
- Acumulados e por período
  - Defeitos Reportados por Iteração/Sprint/Fase
  - Defeitos Reportados no projeto (acumulados)

- Comportamento Normal:
  - A curva cumulativa no projeto esperada deve crescer rapidamente no início dele e estabilizar-se com a passagem do tempo.
  - Já a Curva por Sprint/iteração/ciclo deve ter forma de parábola

- Curvas diferentes devem ter causas investigadas

---

### Slide 14 *(Página 7)*

#### Análise de Métricas — Rastreamento de Defeitos

Análises providas pelas métricas de defeitos podem ser realizadas em diferentes recortes de dados:
- Pelo total de defeitos
- Seccionada pela severidade de defeito
- Seccionada pelo tipo de erro humano

**Descrição do gráfico (*Rasteramento de Defeitos* [sic]):**
- **Eixo horizontal ($x$):** Iterações `1`, `2`, `3`, `4`, `5`, `6`.
- **Eixo vertical ($y$):** Quantidade de defeitos de `0` a `60` (marcas de 10 em 10).
- **Séries plotadas:**
  - **Cumulativo** (linha azul escura com losangos): cresce rapidamente no início e tende à estabilização — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 23)`, `(4, 35)`, `(5, 45)`, `(6, 49)`.
  - **por Iteração** (linha magenta com quadrados): formato aproximado de parábola com concavidade para baixo — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 13)`, `(4, 12)`, `(5, 10)`, `(6, 4)`.
- **Observação em vermelho abaixo do gráfico:**
  > **No gráfico do exemplo acima, por falta de indicação contrária, infere-se que o recorte dos dados é pelo total de defeitos**

---

### Slide 15 *(Página 8)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**

---

### Slide 16 *(Página 8)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**
- Equipe errando menos e processo/métodos melhor executados.

OU

- Estratégias de controle de qualidade (teste e/ou revisões/inspeções) não estão mais se mostrando eficazes para os novos defeitos (ou aqueles que ainda permanecem não descobertos) a cada *sprint*?

---

### Slide 17 *(Página 9)*

#### Análise de Métricas — *Gap* de defeitos

- Responde uma Pergunta sempre desejada: Qual é o *gap* (diferença) entre o número de defeitos descobertos (reportados) e os já corrigidos?

- Por que fazer esta pergunta?
  - Indica a capacidade e/ou disponibilidade da equipe de desenvolvimento em corrigir defeitos
  - Aumento progressivo do *gap* indica falta de recursos (ou menor prioridade) na equipe para corrigi-los
  - Pode ser observada por recortes de dados, principalmente por severidade e/ou tipo de defeito:
    - **Severidade:** interruptores, críticos e não-críticos
    - **Causa:** Erro de dados, de codificação, de modelagem

---

### Slide 18 *(Página 9)*

#### Análise de Métricas — *Gap* de Defeitos

- Além de acompanhar os defeitos novos e cumulativos, deve-se acompanhar os defeitos corrigidos por *sprint* (linha laranja, abaixo)

$$\text{Gap} = \text{Nº defeitos abertos} - \text{nº defeitos corrigidos}$$

  - *Gap* progressivamente em queda indica que o número de defeitos residuais está diminuindo
  - Indicador de latência de defeitos (tempo de "existência")

- O que significa alta latência?
  - Dificuldade de Correção
  - Falta de Tempo ou recursos da equipe para corrigir *bugs*?
- Latência precisa ser a mesma por tipo de *bug*?

**Descrição do gráfico (*Gap e Acumulados - Defeitos Estéticos*):**
- **Eixo horizontal ($x$):** Sprints de `0` a `6` (pontos plotados de `1` a `5`).
- **Eixo vertical ($y$):** Quantidade de `0` a `12` (marcas de 2 em 2).
- **Séries plotadas:**
  - **Estéticos Novos** (linha azul): `(1, 1)`, `(2, 3)`, `(3, 4)`, `(4, 2)`, `(5, 0)`.
  - **Estéticos Corrigidos** (linha laranja): `(1, 0)`, `(2, 1)`, `(3, 2)`, `(4, 4)`, `(5, 3)`.
  - **Estéticos Acumulado** (linha cinza): `(1, 1)`, `(2, 4)`, `(3, 8)`, `(4, 10)`, `(5, 10)`.
- **Destaque no gráfico:** No Sprint `4`, uma seta vertical bidirecional entre a linha laranja (`4`) e a linha cinza (`10`) indica **`GAP no Sprint 4`**.

---

### Slide 19 *(Página 10)*

#### Métricas vs. lições aprendidas

- Documentar todas as lições aprendidas
  - Vícios e erros (humanos) recorrentes do time de *(desenvolvimento — texto truncado no slide como "do time de")*
  - Erros de teste (melhorar rendimento da equipe nas atividades de teste)
  - Novos tipos de defeitos
  - Relações de causa e efeito descobertas:
    - Defeito $\rightarrow$ Falha
    - Erro Humano $\rightarrow$ Defeitos

- Realimentação das atividades de qualidade
  - Modificação na estratégia de teste
  - *Checklists* de revisão
  - Sequência e procedimentos de revisão


---


# 16. Material Complementar — Capítulo 14: Software Inspection (Jeff Tian)

## Capítulo Complementar — Inspeções de Software (Chapter 14: Software Inspection)

> **Fonte:** *Software Quality Engineering: Testing, Quality Assurance, and Quantifiable Improvement* — Jeff Tian (Copyright © 2005 IEEE Computer Society), Chapter 14, pp. 237–250 (`Capitulo_Inspeções.pdf`).

---

### Página 1

*Software Quality Engineering: Testing, Quality Assurance, and Quantifiable Improvement*
Jeff Tian
Copyright © 2005 IEEE Computer Society

## CHAPTER 14
## SOFTWARE INSPECTION

Software inspection is the most commonly performed software quality assurance (QA) activity besides testing. Unlike testing, inspection directly detects and corrects software problems without resorting to execution, therefore it can be applied to many types of software artifacts. Depending on various factors, such as the techniques used, software artifacts inspected, the formality of inspection, number of people involved, etc., inspection activities can be classified and examined individually, and then compared to one another. We next discussed these issues, with a focus on the technical aspects of inspection. As a general extension, we also consider static analyses of programs and other software artifacts that can be performed similar to the ways that software inspections are performed.

#### 14.1 BASIC CONCEPTS AND GENERIC PROCESS

Software inspection deals with software defects already injected into the software system by detecting their presence through critical examination by human inspectors. As a result of this direct examination, the detected software defects are typically precisely located, and therefore can be fixed easily in the follow-up activities.

##### The case for inspection

The main difference between the object types of inspection and testing, namely executable programs for testing and all kinds of software artifacts for inspection, is also the primary reason for the existence of inspection: One does not have to wait for the availability of

*(Página original: 237)*

---

### Página 2

*(Cabeçalho: 238 SOFTWARE INSPECTION)*

**Figure 14.1 Generic inspection process**

> **Descrição do diagrama (Figure 14.1):**
> Diagrama de blocos representando o fluxo sequencial do processo genérico de inspeção com realimentação:
> 1. Uma seta contínua de entrada à esquerda, rotulada **`entry`**, aponta para o primeiro bloco retangular: **`Planning & Preparation`**.
> 2. Uma seta contínua aponta de **`Planning & Preparation`** para o segundo bloco retangular: **`Inspection/ Collection`**.
> 3. Uma seta contínua aponta de **`Inspection/ Collection`** para o terceiro bloco retangular: **`Correction & Follow-up`**.
> 4. Uma seta contínua de saída parte à direita de **`Correction & Follow-up`**, rotulada **`exit`**.
> 5. Uma seta tracejada curva parte da base do bloco **`Correction & Follow-up`**, passa por baixo de **`Inspection/ Collection`** e retorna à base de **`Planning & Preparation`**, rotulada **`re-inspection or next round/phase of inspection`**.

executable programs before one can start performing inspection. Consequently, the urgent need for QA and defect removal in the early phases of software development can be supported by inspection, but not by testing. In addition, various software artifacts available late in the development can be inspected but not tested, including product release and support plans, user manuals, project schedule and other management decisions, and other project documents. Basically, anything tangible can be inspected.

Because of this wide variety of objects for inspection, inspection techniques also vary considerably. For example, code inspection can use the program implementation details as well as product specifications and design documents to help with the inspection. Inspection of test plans may benefit from expected usage scenarios of the software product by its target customers. Inspection of product support plans must take into account the system configuration of the product in operation and its interaction with other products and the overall operational environment. Consequently, different inspection techniques need to be selected to perform effective inspection on specific objects.

Similarly, there are different degrees of formality, ranging from informal reviews and checks to very formal inspection techniques associated with precisely defined individual activities and exact steps to follow. Even at the informal end, some general process or guidelines need to be followed so that some minimal level of consistency can be assured, and adequate coverage of important areas can be guaranteed. In addition, some organizational and tool support for inspection is also needed.

##### Generic inspection process

Similar to the generic QA process we described in Chapter 3, all three basic elements of planning, execution, and follow-up are represented in the generic inspection process in Figure 14.1. The major elements are explained below:

- *Planning and preparation*: Inspection planning needs to answer the general questions about the inspection, including:
  - What are the objectives or goals of the inspection?
  - What are the software artifacts to be inspected or the objects of the inspection?
  - Who are performing the inspection?
  - Who else need to be involved, in what roles, and with what specific responsibilities?
  - What are the overall process, techniques, and follow-up activities of the inspection?

  In the inspection literature, the term “inspection” is often used to denote the inspection meeting itself. Preparation for such meetings, as well as all the related activities lead-

---

### Página 3

*(Cabeçalho: FAGAN INSPECTION 239)*

  ing up to these meeting, is often grouped with inspection planning, as the “planning and preparation” step.

- *Inspection or collection*: This step roughly corresponds to the execution of QA activities in our generic quality engineering process. However, as noted above, this step typically refers to the inspection meeting alone in literature, while all the activities leading up to this meeting are grouped in the previous step. This step is also referred to as collection or collection meeting. The focus of this step is to detect faults in the software artifacts inspected, and record the inspection results so that these faults can be resolved in the next step.

- *Correction and follow-up*: The discovered faults need to be corrected by people who are responsible for the specific software artifacts inspected. For example, in design or code inspection, the responsible designer or programmer, often labeled as design or code “owners” in industry, need to fix the design or code. There should be some follow-up activities to verify the fix. Sometimes, new inspection rounds can be planned and carried out, as illustrated by the dotted line leading back from the “correction & feedback” step to the “planning & preparation” step in Figure 14.1.

Therefore, faults are detected directly in inspection, in the preparation or the inspection steps, and removed in the follow-up step.

Within the generic inspection process above, there are numerous possible variations, primarily associated with the answers to the questions posed in the inspection planning step. There is generally a close integration between inspection techniques with inspection processes. Therefore, we introduce commonly used inspection techniques in connection with the corresponding inspection processes and examine their individual characteristics together in subsequent sections.

#### 14.2 FAGAN INSPECTION

The earliest and most influential work in software inspection is Fagan inspection (Fagan, 1976), which is almost synonymous with the term “inspection” itself. Ever since its initial conception, Fagan inspection has been used widely across different industrial boundaries and on many different software artifacts, although most often on program code. Almost all the other inspection processes and techniques can be considered as derivatives of Fagan inspection, by enhancing, simplifying, or modifying it in various ways to fit specific application environment or to make it more effective or efficient with respect to certain criteria.

##### Process and participants

The original Fagan inspection process (Fagan, 1976) included five steps for actual inspection preceded by inspection planning. However, because of the tight connection between the planning and execution of inspections, they are generally considered together in the following six steps:

1. *Planning*: Deciding what to inspect, who should be involved, in what role, and if inspection is ready to start.

---

### Página 4

*(Cabeçalho: 240 SOFTWARE INSPECTION)*

2. *Overview meeting*: The author meets with and gives an overview of the inspection object to the inspectors. Assignment of individual pieces among the inspectors is also done.

3. *Preparation*: Individual inspection is performed by each inspector, with attention focused on possible defects and question areas.

4. *Inspection meeting* to collect and consolidate individual inspection results. Fault identification in this meeting is carried out as a consensus building process.

5. *Rework*: The author fixes the identified problems or provides other responses.

6. *Follow-up*: Closing the inspection process by final validation.

Notice that in the Fagan inspection process, the term “inspection” is used to refer to the inspection meeting, while individual examination of the software artifacts under inspection, often referred to as individual inspection in later literature, is referred to as “preparation”. We should keep this distinction in mind when examining inspection literature in order to avoid unnecessary confusion. In addition, Fagan inspection is typically carried out as an one-pass inspection. Although re-inspection for final validation is allowed, it is not interpreted as another complete round of inspection.

We can adapt the generic inspection program diagram in Figure 14.1 to depict Fagan inspection in the following:

- The “planning and preparation” block in Figure 14.1 can be expanded into three sequential steps, “planning”, “overview”, and “preparation” in Fagan inspection.
- The “inspection/collection” is directly mapped to the “inspection” step.
- The “correction and follow-up” block can be expanded into two sequential steps, “correction”, and “follow-up”.
- The dotted link for the next round of inspection is eliminated.

Fagan inspection typically involves about four people in the inspection team, large enough to allow group interaction to help with the defect detection, but small enough to allow individual voices to be heard. In general, the potential inspectors are identified in the planning stage (Step 1) from those designers, developers, testers, or other software professionals or managers, who are reasonably familiar with the software artifacts to be inspected, but not necessarily those who directly work on it. An ideal mix would include people with different roles, background, experience, and different personal or professional characteristics, to bring diverse views and perspectives to the inspection.

The assignment of individual pieces for inspection among the inspectors needs to take two issues into consideration: overall coverage and areas of focus. On the one hand, different inspectors will be assigned different pieces so as not to unnecessarily duplicate inspection effort. On the other hand, some important or critical pieces may need the focused attention of more than one inspector. A related inspection technique that uses extensive duplicate inspection on critical areas is described in Chapter 16, because they share the same basic idea of duplication for fault tolerance.

The inspection meeting should be an organized event, with one inspector identified as the leader or moderator, who oversees the meeting and ensures that it fulfills its main purpose of defect identification and consolidation. The meeting typically lasts two hours or less to avoid

---

### Página 5

*(Cabeçalho: FAGAN INSPECTION 241)*

the ineffectiveness due to fatigue. The focus is on defect detection and consolidation only, but not on defect resolution, which may easily sidetrack the meeting. The assumption is that a group of people working together would find and confirm problems that individuals may not. However, each individual must be fully prepared and bring forward candidate problems for the team to examine together. In this group process, false alarms will be eliminated, and consolidated defects will be confirmed, recorded, and handed over for authors to fix.

##### General observations and findings

Ever since Fagan inspection was introduced in the 1970s, it has been widely adopted, adapted, and used in many companies covering diverse industries. Some important findings are summarized below:

- *The importance of preparation*: Many studies pointed out the great influence on inspection effectiveness by well-prepared inspectors and their individual inspections. In fact, the majority of defects discovered during inspection were initially noted by individual inspectors during their preparation, while the meetings are mainly used to consolidate the individual results to eliminate false alarms and confirm true defects (Porter and Johnson, 1997). This general observation has lead to several variations of Fagan inspection, as described in the next section.

- *Variations with team size, moderator role, and session coordination*: Depending on the size and complexity of the artifacts to be inspected, different team sizes may be appropriate. This has led to reduced team size for some situations, such as for small pieces of code or small increments in non-traditional (non-waterfall) development processes. In the other direction, larger sized teams or multiple sessions may be used for large or complex inspection objects. When multiple sessions are involved, the coordination issues also need to be addressed. No matter what the variations, the moderator plays a very important role not only in coordination but also directly affects the inspection effectiveness (Holmes, 2003).

- *Defect detection techniques used in inspection*: Various defect detection techniques have been proposed and used in inspection. The general idea is that systematic techniques are more likely to uncover defects during inspection than ad hoc checking (Porter et al., 1996). We will address this issue in Section 14.4.

- *Additional use of inspection feedback*: In addition to correction and direct follow-up actions based on feedback from inspection, the inspection process itself or the overall software development process and product quality can be improved. If root cause analysis is carried out to identify some of the common sources of the defects found during inspection, preventive actions can be carried out to prevent the injection of similar defects in future projects. The performance of these additional analyses or the use of such feedback forms an integral part of some modified inspection processes, such as Gilb Inspection (Gilb and Graham, 1993) to be described in the next section. These causal analysis results can also be used to guide defect prevention activities by removing identified error sources or correcting identified missing/incorrect human actions, as described in Chapter 13.

---

### Página 6

*(Cabeçalho: 242 SOFTWARE INSPECTION)*

#### 14.3 OTHER INSPECTIONS AND RELATED ACTIVITIES

Variations to Fagan inspection have been proposed and used to effectively conduct inspection under different environments. Some of them are direct responses to some of the general findings of Fagan inspection described above. We organize these inspection techniques and processes along two dimensions:

- size and scope of the inspection,
- formality of the inspection.

Since most of them were initially conceived and introduced as alternatives to Fagan inspection, the original descriptions are typically accompanied by comparison to Fagan inspection or empirical studies of the effectiveness of the newly proposed alternatives. We summarize some important inspection techniques and processes below.

##### 14.3.1 Inspections of reduced scope or team size

As described above, Fagan inspection teams typically consist of four members to allow for the potential benefit of group process to discover defects that would otherwise escape the individuals. However, some software artifacts are small enough to be inspected by one or two inspectors. Similarly, such reduced-size inspection teams can be used to inspect software artifacts of limited size, scope, or complexity. Consequently, the so-called two-person inspection (Bisant and Lyle, 1989) was proposed to simplify the Fagan inspection, with an author-inspector pair, but following essentially the same process for Fagan inspection. This technique is cheaper and more suitable for smaller-scale programs, small increments of design and/or code in the incremental or iterative development, or other software artifacts of similarly smaller size.

A typical implementation of two-person inspection is the reversible or symmetric author-inspector pair, that is, the individuals in the pair complement their roles by inspecting each other’s software artifacts. Consequently, on the organization level, this technique is also easier to manage because of the mutual benefit to both individuals instead of the asymmetric relation in Fagan inspection, where the author is the main beneficiary while the inspectors are performing “service” to others or to the company. The idea of two-person inspection has also found renewed interest in the new development paradigm called agile development and extreme programming (Beck, 1999), where the so-called paired programming resembles the author-inspector pair.

On the other hand, there has been empirical evidence pointing to the fact that most of the discovered defects are indeed discovered by individual inspectors during the “preparation” step of Fagan inspection, with the gains of defect detection by the meeting ranging approximately from 5% to 30% (Humphrey, 1989; Porter et al., 1996). Therefore, there is a possibility of eliminating inspection meetings entirely, thus significantly reducing the overall inspection cost without sacrificing many of the benefits from inspection. This results in the so-called meetingless inspection or the use of nominal inspection teams, where individual inspectors do not communicate with each other as a part of inspection (Biffl and Halling, 2003). One issue to deal with in this kind of inspection is the significantly higher false alarm rate (Porter and Johnson, 1997). Various ways of communication can be used to pass the individual inspection results to the author, for example, through direct communication with the author, or through some data or defect repository.

---

### Página 7

*(Cabeçalho: OTHER INSPECTIONS AND RELATED ACTIVITIES 243)*

##### 14.3.2 Inspections of enlarged scope or team size

One direct extension to Fagan inspection is based on the common observation about inspection meetings in Fagan inspection, where people tend to linger on discovered defects and try to both find the causes for them and suggest fixes. These additional activities in the meeting would interfere with the main task of defect detection and confirmation in Fagan inspection and tend to prolong the meeting, leading to diminishing returns as the meeting drags on. On the other hand, these activities do add valuable information to the feedback that can be used to improve the overall inspection process and product quality.

A solution to this problem is proposed in the Gilb inspection (Gilb and Graham, 1993), where an additional step, called “process brainstorming”, is added right after the inspection meeting in Fagan inspection. The focus of this step is root cause analysis aimed at preventive actions and process improvement in the form of reduced defect injections for future development activities. There are several other special features to Gilb inspection, as characterized below:

- The input to the overall inspection process is the product document, rules, checklists, source documents, and kin documents. The emphasis is that any technical documentation, even diagrams, can be inspected.
- The output from the overall inspection process is the inspected (and corrected) input documents, change requests, and suggested process improvements.
- The inspection process forms a feedback loop, with the forward part resembling Fagan inspection but with the added step for process brainstorming, and the feedback part consisting of inspection statistics and adjustment to inspection strategies. Multiple inspection sessions are likely through this feedback loop, by making the dotted line in the generic inspection process in Figure 14.1 into a solid line. In a sense, this overall process resembles our quality engineering process in Figure 5.1 more closely, where analysis and feedback play an important role.
- The inner inspection steps (forward part of the overall feedback loop) are labeled somewhat differently than in the Fagan inspection, as follows (with Fagan inspection equivalent given inside parenthesis):
  1. planning (same),
  2. kickoff (overview),
  3. individual checking (preparation),
  4. logging meeting (inspection),
  5a. edit (rework),
  5b. process brainstorming (),
  6. edit audit (follow-up).

  Notice that 5a and 5b are carried out in parallel in Gilb inspection.
- The team size is typically about four to six.
- Checklists are extensively used, particularly for step 3, individual checking.

Another variation to the above is the phased inspection (Knight and Myers, 1992), where the overall inspection is divided into multiple phases with each focusing on a specific area

---

### Página 8

*(Cabeçalho: 244 SOFTWARE INSPECTION)*

or a specific class of problems. These problems not only include the defects (correctness problems), but also issues with portability, maintainability, etc. This inspection is typically supported by some form of checklist and related software tools. The dynamic team make-up reflects the different focus and skill requirements for individual phases.

##### 14.3.3 Informal desk checks, reviews, and walkthroughs

As mentioned at the beginning of this chapter, inspection is most commonly applied to code, but it could also be applied to requirement specifications, designs, test plans and test cases, user manuals, and other documents or software artifacts. However, these other software artifacts are typically less formal or less precise than the program code itself, which partially explains the need for less formal forms of inspection.

*Desk check* typically refers to informal check or inspection of technical documents produced by oneself, which is not too different from proofreading one’s own writings to catch and correct obvious mistakes. However, with the advance and widespread use of various software tools, many of which come packaged with the compilers or programming support software, we should not be focusing on such things as mis-spelling, format, syntactical errors, and other problems that can be easily detected and/or corrected by these tools. Instead, desk checks should focus on logical and conceptual problems, to make effective use of the valuable time of software professionals.

Similar to desk check, *review* typically refers to informal check or inspection of technical documents, but in this case, produced by someone else, either organized as individual effort, or as group effort in meetings, conference calls, etc. The focus of these reviews should be similar to desk checks, that is, on logical and conceptual problems. The differences in views, experience, and skill set are the primary reasons to use some reviews to complement desk checks. In most companies, the completion of a development phase or sub-phase and important project events or milestones are typically accompanied by a review, such as requirement review, design review, code review, test case review, etc.

A special form of review is called *walkthrough*, a more organized review typically applied to software design and code. Meetings are usually used for these walkthroughs. The designer or the code owner usually leads the meeting, explaining the intentions and rationales for the design or the code, and the other reviewers (meeting participants) examine these design/code for overall logical and environmental soundness and offer their feedback and suggestions. Defect detection is not the focus. Typically, these meetings require less time and preparation by the participants except for the owners.

In practical applications, these informal checks, reviews, and walkthroughs can be used in combination with formal inspections. For example, desk checks should precede any other reviews or inspections because we do not want to waste other people’s time and effort on trivial and obvious mistakes we have made in product development. Information from reviews and walkthroughs can be used to plan for inspections and to determine which part to inspect, inspection techniques or processes to use, whom to invite as inspectors, etc. In addition, follow-up on inspection results and defect fixing can often be an informal review instead of another round of formal inspection.

##### 14.3.4 Code reading

In addition to informal reviews and walkthroughs, various formal review techniques have also been proposed and used on various software artifacts. The most commonly used such formal reviews are various code reading techniques, typically applied by readers to

---

### Página 9

*(Cabeçalho: OTHER INSPECTIONS AND RELATED ACTIVITIES 245)*

**Figure 14.2 A program segment (left) and its permutation (right)**

| Segmento de programa (esquerda) | Permutação (direita) |
| :--- | :--- |
| `1   input(x);` | `1       y <- x;` |
| `2   if(x > 0) then` | `2   if(x > 0) then` |
| `3       y <- x;` | `3   else` |
| `4   else` | `4   output(y);` |
| `5       y <- -x;` | `5       y <- -x;` |
| `6   output(y);` | `6   input(x);` |

> **Nota de notação da Figura 14.2:** No original impresso, a seta de atribuição é representada pelo símbolo `←` ($y \leftarrow x;$ e $y \leftarrow -x;$), e o segmento da esquerda representa o cálculo do valor absoluto ($y = |x|$), enquanto o da direita apresenta as mesmas linhas embaralhadas fora de ordem lógica.

individually examine program code to detect defects. The inspectors or readers focus on reading source code and looking for defects, with feedback to the author either through meetings or other means of communication.

An effective code reading technique for structured programs is top-down hierarchical decomposition combined with bottom-up abstraction. This technique, particularly its bottom-up abstraction, is called code reading with stepwise abstraction (Basili and Mills, 1982). The decomposition allows readers or inspectors to focus on one subpart of a program at a time; and the abstraction builds up a conceptual understanding of the pieces and connects them together in a structural hierarchy to form an overall picture. This divide-and-conquer strategy, which is intrinsically in agreement with structured programming philosophy, applies well to structured programs. In a recent study (Dunsmore et al., 2003b), this reading technique was found to perform well for object-oriented software, although with high cost. It can also be complemented by alternative defect-detection techniques, such as use case driven ones.

The basic idea of coding reading by stepwise abstraction shares many things in common with the mental models programmers use to design and implement programs and readers use to comprehend them. In the program design and implementation process, the overall tasks are decomposed into smaller and smaller ones recursively, until we reach the level that the individual tasks are small enough for implementation as an individual unit (for example, a function, a procedure, or a subroutine). This is the essential idea of structured programming or structured development.

Program comprehension works in the opposite direction: The readers start with individual lines or statements and abstract out individual blocks or units, and then use the abstract representation of them in comprehending higher-level units. This mental model has been empirically validated by some early experiments (Shneiderman, 1977; Shneiderman, 1980). Some of the findings can be best illustrated through the example in Figure 14.2: The left figure resembles a real program segment in pseudo-code, while the right one is the left one reshuffled (or a permutation or mutation of the left). The experienced programmers are much more effective in recalling and reconstructing programs like the left one in experiments than the scrabbled programs like the right one. The explanation is that they can abstract out the “meaning” of such meaningful programs, but for texts like the right one in Figure 14.2, the only way to recall or to reconstruct them is strictly through memorization.

We can also use Figure 14.2, particularly the left figure, to illustrate the ideas of code reading by stepwise abstraction. This program can be divided into three parts: input–processing–output. The middle processing part can be abstracted by an experience reader or programmer to $y = |x|$. Consequently, when this segment is used inside a larger segment or unit, this mental abstraction $y = |x|$ can be used to connect it to the rest of the unit. Therefore, we can build up higher and higher levels of program comprehension for larger and larger units by following such steps. Problems can also be detected along the way.

---

### Página 10

*(Cabeçalho: 246 SOFTWARE INSPECTION)*

In this way, the readers or inspectors are focusing on the semantics or the “meaning” of the program, instead of the syntactical problems that can be easily detected by various programming or debugging tools.

One fact worth noting in the above abstraction is the formalism used, for example, $y = |x|$. In keeping track of larger and larger units and their functions or “meanings”, we might need to describe them or specify them in formal ways. This is similar to the formalism used in formal program specifications that we discuss in Chapter 15 in connection with formal verification of program correctness.

##### 14.3.5 Other formal reviews and static analyses

In addition to formal reviews of program code using various reading techniques above, various formal reviews can also be applied to other software artifacts. For example, in the active design reviews (ADR) (Parnas and Weiss, 1985), to ensure inspectors’ active participation, the author prepares questionnaires to focus on specific scenarios or areas. ADR usually involves many participants, ranging from managers, designers, and programmers. The questions are designed in such a way that they can only be answered by careful study and analysis of the design document. This emphasis on the importance of preparation would likely lead to active participation. The typical ADR meetings are broken down into smaller ones or multiple sessions, with each participated by two to four people to allow for better interaction between reviewers and the author.

Formal reviews and inspections can also be supported, or substituted in some cases, by other analysis techniques for technical documents for software. Inspection belongs to the category of static analysis techniques that directly analyzes the form and structure of a product without executing the product (Wallace et al., 1996). Other static and/or formal analysis techniques can also be used, including various formal model based analyses such as algorithm analysis, decision table analysis, boundary value analysis, finite-state machine analysis, control flow and data dependency analyses, software fault trees, etc. Most of these analyses can be used in testing or other QA activities, and are covered accordingly in connection with corresponding techniques and activities, as described below:

- Decision table and decision tree analyses are related to partitions of choices and partition-based testing. Therefore, they are covered in Chapter 8.
- Boundary value analysis is related to testing for boundary coverage. Therefore, it is covered in Chapter 9.
- Finite-state machine analysis is most closely related to state-based testing, and covered in Chapter 10.
- Control flow and data dependency analyses, and to some degree, algorithm analysis, are most closely related to control flow testing and data dependency testing. Therefore, they are covered in Chapter 11.
- Various analyses related to symbolic executions and program state descriptions or formal specifications, such as in the form of logical pre-/post-conditions and mathematical functions computed by a program, are closely related to formal verifications. Therefore, they are covered in Chapter 15.
- Software fault trees are mostly used in analyzing accidents for safety-critical systems. Therefore, they are covered in Chapter 16 in connection to failure containment strategies commonly used for such systems.

---

### Página 11

*(Cabeçalho: DEFECT DETECTION TECHNIQUES, TOOL/PROCESS SUPPORT, AND EFFECTIVENESS 247)*

#### 14.4 DEFECT DETECTION TECHNIQUES, TOOL/PROCESS SUPPORT, AND EFFECTIVENESS

As an integral part of any software inspection technique and process, defect detection can be carried out and supported by various specific techniques and tools. The overall inspection processes and techniques as well as other factors affect the inspection effectiveness. We discuss these issues below.

##### Defect detection techniques

In the above descriptions of individual inspection techniques and related processes, we have already mentioned the use of checklist, scenarios, stepwise abstraction, etc. for defect detection. We next examine these and other defect detection techniques in more detail.

When no systematic defect detection technique is recommended or used in a specific inspection process, we call it *ad hoc* defect detection. The inspection team could choose to use some systematic defect detection technique to improve inspection effectiveness. For example, although no specific defect detection technique is specified in Fagan inspection, one may choose to leave it as is, thus using ad hoc defect detection, or use other defect detection methods, such as checklist- or scenario-based defect detection. The rationale that motivates people to seek out other defect detection techniques is that systematic defect detection techniques are less likely to miss major areas that we try to cover, thus leading to more defect discoveries and better quality. We will keep this point in mind when we examine various empirical studies about inspection effectiveness at the end of this section.

*Checklist-based* defect detection techniques use various forms of checklists to ensure coverage of important areas for inspection:

- *Artifact-based checklist*: Examples include checklists for major functions or features in requirement and specification inspections, components in design inspections, program functions/routines, data structures and other data definitions, etc., in code inspections. Notice that most of these checklists can also be followed in informal reviews or walkthroughs.
- *Property-based checklist*: Examples include checklists for coding style and standards, conformance to development methodologies, dependencies or coupling between different components, modules, or program parts, etc. This kind of checklists can be constructed based on analysis of common defects in previous releases of the product or similar products from industry, so that these problematic areas can be the focus of effective inspections. Such checklists are more likely to be used in formal inspections instead of informal reviews or walkthroughs.

Notice that these checklists look remarkably similar to the checklists used in our checklist-based testing in Chapter 8. In fact, many of these checklists can be shared between inspection and related testing to reduce the overall QA cost.

*Scenario-based inspection* is closer to usage-based testing we described in Part II of this book than coverage-based testing that checklist-based inspection is akin to. In scenario-based inspection, usage scenarios are used to guide the areas of focus, and typically tie together multiple product components that are involved in the scenario. For example, for an implemented product, customer usage scenarios can be used to inspect the code of the components involved to see if the usage scenarios can be handled properly by the product. An important variation of scenario-based inspection is the use case based inspection for

---

### Página 12

*(Cabeçalho: 248 SOFTWARE INSPECTION)*

object-oriented systems, which has gained popularity in QA for such systems, because of the importance that use cases play in object-oriented methodology.

*Abstraction-based inspection*, similar to the technique of code reading with stepwise abstraction described in Section 14.3, is a special defect detection technique particularly suited for code reading and code inspection for structured programs.

##### Tool support and process integration

Inspection process is human intensive, with the involvement of inspectors spending their valuable time to perform various inspection activities. It is virtually impossible to automate most of these activities. However, proper software tool support can reduce the routine effort and free the inspectors to focus on what they can do best. For example, inspection for syntax errors is a waste of inspectors’ valuable time, because they can usually be more effectively detected by some programming tools. Therefore, the inspectors can focus on logical or conceptual problems.

Communication support, data repository, and groupware can also facilitate the inspection processes better. For example, proper groupware support can help lessen the burdens of inspection meetings, where interactions among the inspectors can be facilitated and recorded, and inspection reports can be easily produced. Communication via asynchronous means and data repositories can help with the communication between inspectors and the author in meetingless inspections as well as in other inspection tasks, such as supporting the use of background information for preparation in Fagan inspection.

To enhance the likelihood for success, inspection needs to be integrated into the overall quality engineering process and software development process. Adequate resources need to be allocated for inspection, and inspection results, as well as possible process improvement suggestions, need to be handled accordingly. As inspections can consume a substantial amount of resources, particularly software professionals’ valuable time, upper management support for these activities is a critical success factor for inspections.

As follow-ups to the completed inspections, we need to go beyond just fixing the discovered defects. Various analyses can be and need to be performed, either within the inspection process, such as in Gilb inspection, or after the inspection process, to extract valuable information and lessons learned from the inspection activities just completed. These analyses and follow-up activities are described in Part IV of this book. A specific analysis technique called orthogonal defect classification (or ODC) (Chillarege et al., 1992) is described in Chapter 20, which can be used to analyze defects discovered during inspection to provide specifically tailored feedback to improve the inspection process and its effectiveness.

##### Inspection effectiveness and related studies

Inspection effectiveness can be assessed from several different perspectives. For example, inspection productivity can be assessed as the number, size, or amount of technical documents inspected per unit time or per session. Inspection intervals, effort, process changes, product modifications and defect fixed, etc., can also be used to assess inspection effectiveness. With the correctness-centered quality perspective in this book, defect-related measures can be directly used to measure inspection effectiveness.

Ideally, the defect measure should be about the latent defects and downstream failures and problems caused by these latent defects or faults that escaped the inspection. However, there are many other factors affecting these latent defects. The usage environment also affects the likelihood for failures. Therefore, most of the inspection effectiveness studies

---

### Página 13

*(Cabeçalho: CONCLUDING REMARKS 249)*

use the number of defects detected, either directly or normalized by size or some other measurement of the inspection objects, to measure the inspection effectiveness.

Among the reported inspection effectiveness studies in literature, most agree that defect detection method used has a strong influence on the inspection effective, while the impact assessments of different inspection processes and techniques were less than unanimous. Most also agree that inspector expertise or skills also have a strong impact on inspection effectiveness, but it is hard to quantify. In a series of studies summarized in Porter and Votta (1997), it was noted that better defect detection techniques, not better process structures, are the key to improving inspection effectiveness. In addition, they found that scenario-based inspection is better than ad hoc or checklist based inspections, and the latter two are about the same in effectiveness.

Other studies also point out similar effects, but the details are different. For example, it was observed that both abstraction-driven and use case driven inspections for object-oriented systems are superior to checklist-based inspection, with the abstraction-driven inspection obtaining high payoff but also incurring high cost, while use cases are easy to use and cost little to implement (Dunsmore et al., 2003b; Dunsmore et al., 2003a). On the topic of reading techniques related to abstraction-driven inspections, it was found that use of multiple reading techniques are superior than using the single best reading technique alone for individual inspections (Biffl and Halling, 2003). Other factors, such as organizational structure, working relationship among participants, and physical proximity, were also found to affect the contents and durations of inspection meeting and inspection effectiveness (Seaman and Basili, 1998).

Therefore, these empirical studies and follow-up studies in the same direction would help us choose appropriate inspection techniques and processes to maximize their effectiveness. In particular, the selection of defect detection techniques can be guided by these studies. On the other hand, the selection of inspection processes and participant is largely determined by the type of technical document to be inspected, the scope of the inspection, and the availability of experts for inspections.

#### 14.5 CONCLUDING REMARKS

To summarize, inspection can be a very effective and efficient way to deal with quality problems caused by faults that have already been injected into software systems. Inspection works by directly examining the software artifacts, identifying problems or faults, and removing them. Sometimes, it is the only way, before execution becomes possible during early development phases, or for informal artifacts where formal analyses cannot be performed. This early and wide applicability is the main advantage of inspection over its close competitor, testing, although both detect the presence of faults, either directly in inspection or indirectly by observing execution failures in testing, and remove them.

As a human-intensive QA alternative, inspection also suffers from its own limitations, including:

- Difficulties in dealing with dynamic and complex interactions often present among many different components or functions in large software systems;
- Difficulties with task automation because of the human expertise involved. Communication and analysis tools can only help inspection to a limited degree, but are not able to replace human inspectors whose ability to detect conceptual problems cannot be matched by any software tool.

---

### Página 14

*(Cabeçalho: 250 SOFTWARE INSPECTION)*

Consequently, inspection forms an important component in an overall suite of techniques and activities to ensure product quality. Detailed comparison of inspection with other common QA alternatives and techniques is presented in Chapter 17.

#### Problems

**14.1** Assess the use of inspection in your organization and describe the forms of inspection used, scope and pervasiveness, formality and process, data collection and data keeping, and integration with other QA activities.

**14.2** Find a piece of code or some technical document and perform a Fagan inspection on it. Document and discuss your experience and findings based on this exercise.

**14.3** Repeat the inspection above, but use a different inspection technique.

**14.4** Document your experience with various review meetings, and discuss the similarities and differences between them and inspection.

**14.5** What is the technique, if any, that you use when you read your own programs or those of someone else’s? Compare your mental process in understanding and checking the code when it is written in a language that your are familiar with that for programs in an unfamiliar language.

**14.6** Despite many empirical studies that compare inspection favorably to testing, it is still not as widely used as testing. What is your assessment of the reason behind this fact?

**14.7** Conduct some small-scale experiments about code reading and understanding similar to that described in Section 14.3 and Figure 14.2 and see how people build up conceptual understanding of programs. For example, you may ask some of your co-workers or classmates to make some changes to a program or rewrite it in a different language, and observe/measure the way they approach this task and the result produced.


---
