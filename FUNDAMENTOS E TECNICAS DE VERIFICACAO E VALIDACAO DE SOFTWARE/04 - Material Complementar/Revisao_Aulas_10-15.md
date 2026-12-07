# Revisão das aulas 10 a 15: correções e complementos

Material de estudo que acompanha os slides. Os PDFs originais não foram alterados.
Onde a correção diverge do slide, confirme com o professor qual versão será cobrada.

## Prioridade: o que pode confundir na prova

| Aula | Onde | No slide | Correto |
|---|---|---|---|
| 10 | Diagrama de estados (slides 12, 17, 18) | Devedora → Credora rotulada `Sacar` | É `depositar [saldo atualizado >= 0]`. Saque só diminui o saldo |
| 11 | Latência (slide 7) | Cadeia falha → erro → defeito | Pela aula 02: **defeito → erro → falha** |
| 12 | Consistência (slide 6) | "grau em que os modelos contêm ... conflitantes" | Grau em que **não** contêm elementos conflitantes |
| 14 e 15 | Gráfico de Gap (aula 15, slide 18) | Seta no sprint 4 liga 10 a 4 (gap 6) | Gap no sprint 4 = **3** |

---

## Aula 10: Teste de software orientado a objetos

### Correções

**Código (slides 13 e 15) não compila**
- `double saldo Inicial` → `double saldoInicial`
- `minhaConta.depositar(200.00)` → falta o `;`
- Após `sacar`, a mensagem `"Depósito com sucesso"` → `"Saque com sucesso"`

**Modelo e código não batem**

| Item | UML / texto | Java |
|---|---|---|
| Nome | `ContaCorrente` | `Conta` |
| `numero` | `long` | `String` |
| `dataAbertura` | `Calendar` | `LocalDate` |
| Setters | existem (slides 11, 20, 21, 25) | não existem (o slide 23 reconhece) |
| Getters | retornam `void` no UML | retornam valor |

- O slide 26 cita `Cadastrar()`, `Abrir()` e `Fechar()`, que não estão na classe. O diagrama de estados também usa `Fechar`.
- Nos slides 20 e 26, `getEstado()` também usa o saldo e ficou de fora.
- O diagrama de estados começa sempre em Credora, mas o slide 19 constrói a conta com saldo -100.
- No diagrama de sequência (slide 33), `verifyPassword()` vai do ATM para a Conta, mas a classe `Conta` do slide 31 não tem esse método nem associação com o ATM.

### Complementos

**Informe o limite nas sequências do slide 19.** O resultado depende dele: com limite 0, `sacar(1001)` com saldo 1000 é recusado e não há mudança de estado. A 1ª sequência exige limite ≥ 1; a 3ª e a 4ª exigem limite ≥ 100.

**O driver do slide 15 não é um teste**, pois só imprime e não verifica nada. Em JUnit 5, no padrão AAA, uma sequência cobre as quatro transições:

```java
@Test
void cobreTodasAsTransicoesDeEstado() {
    // Arrange: saldo 0, limite 100
    Conta conta = new Conta("12345-6", 0, 100, LocalDate.of(2026, 1, 10));

    conta.depositar(50);                 // Credora -> Credora
    assertEquals("Estado: CREDORA", conta.getEstado());

    assertTrue(conta.sacar(100));        // Credora -> Devedora (saldo -50)
    assertEquals("Estado: DEVEDORA", conta.getEstado());

    conta.depositar(10);                 // Devedora -> Devedora (saldo -40)
    assertEquals("Estado: DEVEDORA", conta.getEstado());

    conta.depositar(40);                 // Devedora -> Credora (fronteira: saldo 0)
    assertEquals(0, conta.getSaldo(), 0.001);
    assertEquals("Estado: CREDORA", conta.getEstado());
}
```

**Valores de fronteira de `sacar`** (saldo 500, limite 1000): `1500` é aceito, `1500.01` é recusado, `0` é recusado.

**Defeito que a partição do slide 24 revela:** o construtor aceita `limiteCredito` negativo, porque não há validação.

**Boa prática:** para dinheiro, use `BigDecimal` em vez de `double`.

---

## Aula 11: Controle vs. garantia da qualidade

### Correção: latência (slide 7)

Cadeia da aula 02: erro humano → **defeito** (no artefato) → **erro** (valor obtido ≠ esperado) → **falha** (perceptível).

- **Latência de defeito:** da ocorrência do defeito até a manifestação do erro computacional.
- **Latência de erro:** da ocorrência do erro computacional até a manifestação da falha.

O slide parece ter usado a convenção de tolerância a falhas, em que *fault* é "falha" e *failure* é "defeito".

### Complementos

**O título promete "controle vs. garantia"; um quadro fecha a comparação:**

| | SQA (garantia) | SQC (controle) |
|---|---|---|
| Foco | Processo | Artefatos (produto) |
| Pergunta | O processo é adequado? | Este item está conforme? |
| Exemplo | Avaliar se o processo de revisão funciona | Inspecionar um diagrama; executar testes |

**Como ler a amplificação de defeitos (slide 9):**

| Etapa | Conta | Detecção | Passam adiante |
|---|---|---|---|
| Projeto preliminar | 10 novos | 0% | 10 |
| Projeto detalhado | 6 + (4 × 1,5) + 25 = 37 | 0% | 37 |
| Código / unidade | 10 + (27 × 3) + 25 = 116 | 20% | cerca de 93 (a figura mostra 94) |
| Integração | 94 | 50% | 47 |
| Validação | 47 | 50% | cerca de 24 |
| Sistema | 24 | 50% | **12 latentes** |

**Modelo V (slide 6):** o slide põe o teste de sistema no topo e o de aceitação abaixo. Na versão mais difundida (ISTQB), a aceitação fica no topo.

---

## Aula 12: Valor das técnicas estáticas

### Complementos

**As 8 propriedades, cada uma com uma violação:**

| Propriedade | Exemplo de violação |
|---|---|
| Completude | Requisito de login sem dizer o que ocorre com senha errada |
| Correção | "A média para aprovação é 3,0", quando a regra real é 5,0 |
| Consistência | RF03 diz prazo de 7 dias; RF11 diz 14 |
| Não ambiguidade | "O sistema deve responder rapidamente" |
| Não redundância | A mesma regra copiada em três documentos |
| Sem informações estranhas | Classe `PedidoDeCompra` em um sistema acadêmico |
| Padrões e convenções | Classe Java `contaCorrente`, com inicial minúscula |
| Estética | Diagrama com linhas cruzadas, difícil de ler |

**Yield (slides 20 e 21)** é a mesma ideia de DRE (*Defect Removal Efficiency*). Exemplo: 95 defeitos antes da implantação e 5 depois → 95 / 100 = 0,95, abaixo do patamar de 0,99.

**Tabela de Capers Jones (slide 22):** falta dizer que os percentuais são de **eficiência na remoção de defeitos**. Conclusão que vale destacar, na média: só inspeções (85%) superam só garantia da qualidade + testes (65%); tudo junto chega a 99%.

---

## Aula 13: Principais técnicas estáticas

### Comparação

| Técnica | Quem participa | Marca principal | Saída típica |
|---|---|---|---|
| Teste de mesa | Autor, idealmente com outras pessoas | Leitura informal | Anotações |
| RTF / inspeção | 3 a 5 pessoas com papéis | Preparação prévia e checklist | Lista de defeitos e relatório |
| Peer review | Colega do autor | Menos burocrática | Defeitos e sugestões |
| Walkthrough | Apresentador e grupo | Preleção substitui a preparação | Relatório do relator |
| Pair programming | Controlador e navegador | Revisão simultânea à produção | Artefato já revisado |
| Prova de correção | Especialistas | Matemática formal, custo alto | Prova |

### Esclarecimentos

- **Dois conjuntos de números, dois contextos.** Revisão de código (slide 8): cerca de 1 hora, 200 a 400 linhas. Inspeção formal (slide 15): 90 a 120 minutos, 120 linhas por hora. Da mesma forma, 4 a 6 pessoas são as inspeções dos anos 1970 e 3 a 5 é a recomendação para RTF.
- **Análise estática automatizada** (linters, SonarQube) complementa a revisão humana e a IA citada no slide 10, e não aparece no material.
- O CMM citado no slide 21 foi substituído pelo CMMI.
- Slide 15: o certo é "**Sessão** de Inspeção".

---

## Aula 14: Reporte de falhas e monitoramento de defeitos

### Correção: ciclo de vida

O diagrama tem **dois estados chamados "Corrigido"**. Renomeie o final para **Encerrado**, o que combina com a "data de encerramento":

`Novo → Pendente → Corrigido → Revisado/Retestado → Encerrado`

- Reteste reprovado: volta para `Pendente`.
- Defeito reaparece: `Encerrado → Recorrente → Pendente`.
- Ferramentas reais costumam ter também Rejeitado, Duplicado e Adiado.

### Complementos

**Severidade ≠ prioridade.** Severidade é o impacto do defeito; prioridade é a urgência da correção.

| Exemplo | Severidade | Prioridade |
|---|---|---|
| Sistema cai ao fazer login | Alta | Alta |
| Nome da empresa errado na tela inicial | Baixa | Alta |
| Relatório anual trava, e só será usado daqui a meses | Alta | Baixa ou média |
| Ícone desalinhado em tela pouco usada | Baixa | Baixa |

**Exemplo de reporte (dados fictícios):**

> **ID:** BUG-042 · **Status:** Novo · **Severidade:** Crítico · **Prioridade:** Alta
> **Caso de teste:** CT-017 · **Massa:** saldo 500, limite 1000, saque 1500
> **Passos:** criar a conta com esses valores e sacar 1500
> **Esperado:** saque aceito, saldo -1000 · **Obtido:** saque recusado
> **Evidência:** captura de tela anexa · **Responsável:** a definir

---

## Aula 15: Métricas de teste

### Correção: gráfico de Gap (slide 18; repetido na aula 14)

A seta compara o **acumulado** de abertos (10) com os corrigidos **só no sprint 4** (4). Os dois lados precisam ser acumulados:

| Sprint | Novos | Corrigidos | Abertos acum. | Corrigidos acum. | Gap |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 0 | 1 |
| 2 | 3 | 1 | 4 | 1 | 3 |
| 3 | 4 | 2 | 8 | 3 | 5 |
| 4 | 2 | 4 | 10 | 7 | **3** |
| 5 | 0 | 2 | 10 | 9 | 1 |

### Complementos

**Medida, métrica e indicador.** O título dos slides 3 e 4 cita indicadores, mas não os define.
- **Medida:** o número bruto (14 defeitos; 2 KLOC).
- **Métrica:** a função que o calcula ou combina (14 / 2 = 7 defeitos/KLOC).
- **Indicador:** a métrica comparada a uma meta, para decidir (7 está abaixo do teto de 10).

**Fórmulas em um só lugar:**

| Métrica | Fórmula |
|---|---|
| Total de casos de teste | TCT = TCTE + TCTNE |
| % de conclusão | TCTE / TCT |
| Razão não executados por executados | TCTNE / TCTE |
| Efetividade dos casos de teste | TCTRF / TCTE (no máximo 1) |
| Eficácia dos testes | TF / TCTE (pode passar de 1) |
| Custo médio para expor falha | TGT / TF |
| Custo médio para corrigir bug | ∑TGCB / TBC |
| MTTR | ∑TCB / TBC |
| Retrabalho | reabertos / total de defeitos |
| Densidade de defeitos | defeitos / KLOC |
| Cobertura de requisitos (complemento) | requisitos com caso de teste / total de requisitos |

**Outros ajustes**
- Slides 15 e 16: "burnout" provavelmente quer dizer tendência descendente (*burndown*).
- A análise de severidade, rastreamento, gap e lições aprendidas se repete nas aulas 14 e 15. Vale manter só na 15, aplicando a "não redundância" da aula 12.

---

## Erros de digitação a corrigir

"expões" (aula 14), "digrama" e "realiados" (aula 14), "Rasteramento" (gráfico das aulas 14 e 15), "Aguradando" (aula 10, slide 8), "pritnAccntStat" e "opeanAcct" (aula 10, slide 31), "walkthrougs" (aulas 11 e 13).
