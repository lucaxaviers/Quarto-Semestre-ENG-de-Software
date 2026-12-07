# Guia do Grupo: O Que Vocês Precisam Fazer (Passo a Passo)

**Prazo final:** Domingo, **29/11/2026 às 23h59** (horário de Brasília).  
**Tema escolhido:** **Tema 4: CrowdStrike, componentes privilegiados e disponibilidade do SO**.  
**Integrantes:** Lucas Rodrigues Xavier (`25000508`), Leonardo Gambaroni Alves (`25003494`), Mateus Oliveira Rafael (`25001369`), Tiago Medeiros (`25000845`).

---

## Passo 1: Como usar ou editar os slides no Canva
Os 11 slides já estão prontos em **`slides_seminario.pdf`** (formato 16:9).

1. Se quiserem editar ou apresentar pelo Canva, abram **canva.com**, cliquem em **Criar um design** ou **Upload** e escolham **`slides_seminario.pdf`**.
2. O Canva importa as 11 páginas já convertidas em slides editáveis.
3. *(Opcional)*: também dá para apresentar direto por **`slides_seminario.html`** no navegador apertando **`F`** (tela cheia). O edital não obriga a entregar o arquivo dos slides nem usar Canva.

---

## Passo 2: Grupo no Canvas (Hoje)
- Entrem os 4 integrantes (**Lucas, Leonardo, Mateus e Tiago**) no **mesmo grupo dentro do Canvas**.
- Confiram no Slide 1 se os nomes completos e RAs estão exatos.

---

## Passo 3: Rodar a Demo em C (Opcional, ajuda na nota)
O arquivo `demo_crowdstrike_sim.c` não está compilado porque este Windows não tem `gcc` no WSL. Se quiserem mostrar a saída no **Slide 8**, rodem em qualquer Linux, Ubuntu/WSL ou GitHub Codespaces:

```bash
gcc -Wall -Wextra demo_crowdstrike_sim.c -o demo_crowdstrike_sim
./demo_crowdstrike_sim
```

---

## Passo 4: Ensaio e Gravação (12:00 a 15:00)
1. Usem o botão **Iniciar Timer** na barra superior de `slides_seminario.html` durante o ensaio:
   - Meta do roteiro: **13m20s** (~3m20s por integrante).
   - O timer fica **verde** entre `12:00` e `15:00`. Nunca fiquem abaixo de `12:00` nem acima de `15:00`.
2. **Regras obrigatórias na gravação:**
   - **Câmera ligada** e áudio limpo durante a fala de cada um.
   - **Dizer o próprio nome** logo no início da sua parte (*"Meu nome é Lucas Rodrigues Xavier..."*).
   - **Não ler os slides nem o roteiro:** expliquem olhando para a câmera com suas próprias palavras.

---

## Passo 5: Publicar no YouTube e Enviar no Canvas
1. Subam o vídeo no YouTube como **Público** ou **Não listado** (**NUNCA Privado**).
2. Colem esta descrição pronta no YouTube (ajustando apenas a minutagem real se variar alguns segundos):

```text
Seminário de Fundamentos de Sistemas Operacionais | PUC-Campinas (2s/2026)
Prof. Msc. Lucas Reis
Tema 4: CrowdStrike, Componentes Privilegiados e Disponibilidade do SO

Integrantes:
- Lucas Rodrigues Xavier (RA: 25000508)
- Leonardo Gambaroni Alves (RA: 25003494)
- Mateus Oliveira Rafael (RA: 25001369)
- Tiago Medeiros (RA: 25000845)

Capítulos:
00:00 O apagão de 19/07/2024 e Modo Dual (Lucas Rodrigues Xavier)
03:15 Drivers em Ring 0 e atualização de conteúdo (Leonardo Gambaroni Alves)
06:35 Causa raiz (21 vs 20 campos), falha vs ataque e demo em C (Mateus Oliveira Rafael)
10:10 Testes, correções, futuro fora do kernel e conclusão (Tiago Medeiros)

Referências:
- CrowdStrike: Preliminary Post Incident Review & Root Cause Analysis: Channel File 291 (2024)
- Microsoft Official Blog: Helping our customers through the CrowdStrike outage (jul/2024)
- Silberschatz, Galvin, Gagne: Operating System Concepts
```

3. **Testem o link do YouTube em aba anônima** e **enviem o link na atividade do grupo no Canvas** até **29/11/2026 às 23h59**.
