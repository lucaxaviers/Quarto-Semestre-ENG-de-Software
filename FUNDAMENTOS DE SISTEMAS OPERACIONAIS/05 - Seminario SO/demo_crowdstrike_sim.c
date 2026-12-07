#define _POSIX_C_SOURCE 200809L

#include <setjmp.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>

/*
 * Seminario de Fundamentos de Sistemas Operacionais - PUC-Campinas (2s/2026)
 * Tema 4: CrowdStrike (19/07/2024) - Demonstracao Didatica Segura
 *
 * Compilar e executar no Linux / WSL / Codespaces:
 *   gcc -Wall -Wextra demo_crowdstrike_sim.c -o demo_crowdstrike_sim
 *   ./demo_crowdstrike_sim
 *
 * Objetivo:
 *   Parte 1: Mostra como uma leitura invalida de memoria em USER SPACE (Ring 3)
 *            gera SIGSEGV (Segmentation Fault) e e contida pelo SO sem derrubar
 *            a maquina, diferente de um driver privilegiado em KERNEL SPACE (Ring 0).
 *   Parte 2: Simula a incompatibilidade de 21 campos esperados vs 20 fornecidos
 *            (como no Channel File 291 / CSAgent.sys) sem e com runtime bounds checking.
 */

static sigjmp_buf jump_env;

static void segv_handler(int sig) {
    (void)sig;
    siglongjmp(jump_env, 1);
}

static void demo_userspace_isolation(void) {
    struct sigaction sa;
    sa.sa_handler = segv_handler;
    sigemptyset(&sa.sa_mask);
    sa.sa_flags = 0;

    if (sigaction(SIGSEGV, &sa, NULL) != 0) {
        perror("sigaction");
        exit(1);
    }

    printf("============================================================\n");
    printf("PARTE 1: Isolamento de falha em User Space (Ring 3)\n");
    printf("============================================================\n");

    if (sigsetjmp(jump_env, 1) == 0) {
        volatile int *ponteiro_invalido = (volatile int *)0x0;
        printf("[App User Space] Tentando ler endereco invalido %p...\n",
               (const void *)ponteiro_invalido);
        int valor = *ponteiro_invalido; /* Dispara page fault invalido */
        printf("Valor lido: %d\n", valor);
    } else {
        printf("[SO -> App] Excecao SIGSEGV capturada! Em User Space, o SO barra\n");
        printf("            o acesso e encerra apenas o processo, mantendo o SO vivo.\n");
        printf("            Em Ring 0 (CSAgent.sys), nao ha camada acima -> BSOD!\n\n");
    }
}

/* =========================================================================
 * PARTE 2: Simulacao da discrepancia 21 vs 20 campos (Channel File 291)
 * ========================================================================= */
#define SUPPLIED_FIELDS 20
#define EXPECTED_FIELDS 21

static int evaluate_rule_unsafe(const int *inputs, int index_requested) {
    /*
     * Sem runtime bounds checking: confia cegamente que o indice do template
     * (campo 21 -> indice 20) existe dentro do array de 20 elementos.
     */
    printf("[Content Interpreter SEM bounds check] Lendo indice %d (campo %d)...\n",
           index_requested, index_requested + 1);
    return inputs[index_requested]; /* Out-of-bounds read! */
}

static int evaluate_rule_safe(const int *inputs, int supplied_len, int index_requested, int *ok) {
    if (index_requested < 0 || index_requested >= supplied_len) {
        printf("[Content Interpreter COM bounds check] Bloqueado! Campo %d pedido, mas so ha %d.\n",
               index_requested + 1, supplied_len);
        *ok = 0;
        return 0;
    }
    *ok = 1;
    return inputs[index_requested];
}

static void demo_template_mismatch(void) {
    int sensor_inputs[SUPPLIED_FIELDS];
    for (int i = 0; i < SUPPLIED_FIELDS; i++) {
        sensor_inputs[i] = 100 + i;
    }

    int campo_21_index = EXPECTED_FIELDS - 1; /* indice 20 (fora de 0..19) */

    printf("============================================================\n");
    printf("PARTE 2: Simulacao do Modelo de Regra (21 esperados vs 20 reais)\n");
    printf("============================================================\n");

    /* 1) Modo inseguro: leitura fora dos limites (simulada em array pequeno) */
    int lixo = evaluate_rule_unsafe(sensor_inputs, campo_21_index);
    printf("  -> Leitura fora dos limites retornou lixo de pilha (%d).\n", lixo);
    printf("  -> Em memoria de kernel nao mapeada, isso causa Kernel Panic/BSOD.\n\n");

    /* 2) Modo corrigido: validacao em tempo de execucao (bounds checking) */
    int ok = 0;
    (void)evaluate_rule_safe(sensor_inputs, SUPPLIED_FIELDS, campo_21_index, &ok);
    printf("  -> Status do sistema com verificacao: %s (disponibilidade preservada)\n",
           ok ? "OK" : "Regra rejeitada com seguranca, SO continua operando!");
}

int main(void) {
    demo_userspace_isolation();
    demo_template_mismatch();
    return 0;
}
