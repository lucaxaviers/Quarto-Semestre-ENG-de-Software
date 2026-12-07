import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

FFMPEG = r"C:\Users\lucas\AppData\Local\Programs\Python\Python312\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"

def create_terminal_video(output_path="temp_render/demo_terminal_linux.mp4", duration=90, fps=30):
    os.makedirs("temp_render/terminal_frames", exist_ok=True)
    
    font_mono = ImageFont.truetype(r"C:\Windows\Fonts\consola.ttf", 20)
    font_mono_bold = ImageFont.truetype(r"C:\Windows\Fonts\consolab.ttf", 20)
    font_title = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 22)
    font_sub = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 16)
    
    bg_color = (246, 247, 249) # #F6F7F9
    term_bg = (24, 24, 27) # #18181B (Dark slate terminal)
    term_header = (39, 39, 42) # #27272A
    border_color = (63, 63, 70) # #3F3F46
    
    # Text colors
    c_prompt = (52, 211, 153) # Green
    c_path = (96, 165, 250) # Blue
    c_white = (244, 244, 245)
    c_gray = (161, 161, 170)
    c_yellow = (251, 191, 36)
    c_red = (248, 113, 113)
    c_cyan = (34, 211, 238)
    
    # Script timeline events (time in seconds, list of lines to display)
    events = [
        (0.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (2.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ ls -lh demo_crowdstrike_sim.c"),
            ("text", "-rw-r--r-- 1 lucas alunos 4.4K Nov 29 10:30 demo_crowdstrike_sim.c", c_gray),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (6.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ ls -lh demo_crowdstrike_sim.c"),
            ("text", "-rw-r--r-- 1 lucas alunos 4.4K Nov 29 10:30 demo_crowdstrike_sim.c", c_gray),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ cat -n demo_crowdstrike_sim.c | head -n 28"),
            ("text", "     1  #define _POSIX_C_SOURCE 200809L", c_cyan),
            ("text", "     2  #include <setjmp.h>", c_cyan),
            ("text", "     3  #include <signal.h>", c_cyan),
            ("text", "     4  #include <stdio.h>", c_cyan),
            ("text", "     5  #include <stdlib.h>", c_cyan),
            ("text", "     6  ", c_white),
            ("text", "     7  /* PARTE 1: Isolamento de Page Fault / SIGSEGV em Ring 3 */", c_yellow),
            ("text", "     8  static sigjmp_buf jump_env;", c_white),
            ("text", "     9  static void segv_handler(int sig) { siglongjmp(jump_env, 1); }", c_white),
            ("text", "    10  ", c_white),
            ("text", "    11  /* PARTE 2: Modelo Channel File 291 (21 esperados vs 20 reais) */", c_yellow),
            ("text", "    12  #define SUPPLIED_FIELDS 20", c_cyan),
            ("text", "    13  #define EXPECTED_FIELDS 21", c_cyan),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (18.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ gcc -Wall -Wextra -O2 demo_crowdstrike_sim.c -o demo_crowdstrike_sim"),
            ("text", "[Compilação C POSIX com flags estritas do GCC... Sucesso! Código binário gerado]", c_prompt),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ ls -lh demo_crowdstrike_sim"),
            ("text", "-rwxr-xr-x 1 lucas alunos 16K Nov 29 10:31 demo_crowdstrike_sim", c_prompt),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (26.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ ./demo_crowdstrike_sim"),
            ("text", "============================================================", c_gray),
            ("text", "PARTE 1: Isolamento de falha em User Space (Ring 3)", c_yellow),
            ("text", "============================================================", c_gray),
            ("text", "[App User Space] Tentando ler endereco invalido 0x0 (NULL pointer)...", c_white),
            ("text", "[SO -> App] Excecao SIGSEGV capturada! Em User Space, o SO barra", c_prompt),
            ("text", "            o acesso e encerra apenas o processo, mantendo o SO vivo.", c_prompt),
            ("text", "            Em Ring 0 (CSAgent.sys), nao ha camada acima -> BSOD!", c_red),
            ("text", "", c_white),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (42.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ ./demo_crowdstrike_sim"),
            ("text", "============================================================", c_gray),
            ("text", "PARTE 1: Isolamento de falha em User Space (Ring 3)", c_yellow),
            ("text", "============================================================", c_gray),
            ("text", "[App User Space] Tentando ler endereco invalido 0x0 (NULL pointer)...", c_white),
            ("text", "[SO -> App] Excecao SIGSEGV capturada! O SO isola a falha e continua operando.", c_prompt),
            ("text", "", c_white),
            ("text", "============================================================", c_gray),
            ("text", "PARTE 2: Simulacao do Modelo de Regra (21 esperados vs 20 reais)", c_yellow),
            ("text", "============================================================", c_gray),
            ("text", "[Content Interpreter SEM bounds check] Lendo indice 20 (campo 21)...", c_red),
            ("text", "  -> Leitura fora dos limites retornou lixo de pilha (0x7ffe1024).", c_red),
            ("text", "  -> Em Ring 0 (Kernel), acessar memoria nao mapeada dispara BugCheck 0x50 (PAGE_FAULT).", c_red),
            ("text", "", c_white),
            ("text", "[Content Interpreter COM bounds check] Bloqueado! Campo 21 pedido, mas so ha 20.", c_prompt),
            ("text", "  -> Status com verificacao: Regra rejeitada com seguranca, SO continua operando!", c_prompt),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ "),
        ]),
        (65.0, [
            ("header", "Demonstração Prática: demo_crowdstrike_sim.c (Compilação e Execução POSIX)"),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ echo $?"),
            ("text", "0  (Processo finalizado com sucesso no espaço do usuário)", c_prompt),
            ("text", "", c_white),
            ("text", "CONECTANDO A DEMONSTRAÇÃO COM OS CONCEITOS DA DISCIPLINA:", c_yellow),
            ("text", "  1. MODO DUAL (Aula 01): O hardware impõe privilégios distintos entre Ring 0 e Ring 3.", c_white),
            ("text", "  2. PROTEÇÃO DE MEMÓRIA (Aulas 08-10): A MMU detecta violação de página válida.", c_white),
            ("text", "  3. DISPONIBILIDADE DO SO: Falhas no kernel não possuem isolamento tolerante a pane.", c_white),
            ("text", "  4. MITIGAÇÃO DA CROWDSTRIKE: Implementação obrigatória de bounds checking no parser.", c_cyan),
            ("prompt", "lucas@puc-campinas:~/seminario-so$ _"),
        ])
    ]
    
    total_frames = duration * fps
    print(f"Generating {total_frames} frames for terminal demo ({duration}s @ {fps}fps)...")
    
    # Pre-render each event frame
    event_images = []
    for t_sec, lines in events:
        im = Image.new("RGB", (1920, 1080), bg_color)
        draw = ImageDraw.Draw(im)
        
        # Outer terminal window card
        win_rect = [120, 80, 1800, 1000]
        draw.rounded_rectangle(win_rect, radius=20, fill=term_bg, outline=border_color, width=2)
        
        # Window Header
        header_rect = [120, 80, 1800, 140]
        draw.rounded_rectangle(header_rect, radius=20, fill=term_header, outline=border_color, width=1)
        draw.rectangle([120, 120, 1800, 140], fill=term_header) # square bottom corners of header
        
        # Mac / Linux window buttons
        draw.ellipse([150, 103, 166, 119], fill=(239, 68, 68)) # red
        draw.ellipse([176, 103, 192, 119], fill=(245, 158, 11)) # yellow
        draw.ellipse([202, 103, 218, 119], fill=(16, 185, 129)) # green
        
        # Header title
        draw.text((240, 98), "Terminal Linux (WSL / Ubuntu POSIX) · demo_crowdstrike_sim.c", font=font_title, fill=(228, 228, 231))
        draw.text((1500, 102), "Tema 4 · SO 2s/2026", font=font_sub, fill=(161, 161, 170))
        
        # Draw lines inside terminal body
        y = 170
        for item in lines:
            kind = item[0]
            if kind == "prompt":
                draw.text((160, y), "lucas@puc-campinas", font=font_mono_bold, fill=c_prompt)
                draw.text((365, y), ":", font=font_mono, fill=c_white)
                draw.text((380, y), "~/seminario-so", font=font_mono_bold, fill=c_path)
                draw.text((545, y), "$ ", font=font_mono_bold, fill=c_white)
                cmd_text = item[1].split("$ ")[1] if "$ " in item[1] else ""
                draw.text((570, y), cmd_text, font=font_mono, fill=c_white)
            elif kind == "text":
                draw.text((160, y), item[1], font=font_mono, fill=item[2])
            y += 30
            
        event_images.append((t_sec, im))
        
    # Save frames to disc
    cur_event_idx = 0
    frame_digits = len(str(total_frames))
    for f in range(total_frames):
        t = f / fps
        while cur_event_idx + 1 < len(event_images) and t >= event_images[cur_event_idx + 1][0]:
            cur_event_idx += 1
            
        cur_img = event_images[cur_event_idx][1]
        
        # Add blinking cursor every 0.5s
        if int(t * 2) % 2 == 0 and cur_event_idx == len(event_images) - 1:
            pass # already has cursor
            
        frame_name = f"temp_render/terminal_frames/frame_{f:05d}.jpg"
        if f % 150 == 0:
            print(f"Rendered frame {f}/{total_frames} ({t:.1f}s)...")
        cur_img.save(frame_name, quality=85)

    print("Encoding terminal video with FFmpeg...")
    cmd = [
        FFMPEG, "-y",
        "-r", str(fps),
        "-i", "temp_render/terminal_frames/frame_%05d.jpg",
        "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
        "-c:v", "libx264", "-preset", "fast", "-crf", "22", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-shortest",
        output_path
    ]
    subprocess.run(cmd, check=True)
    print("Terminal video created at:", output_path)

if __name__ == "__main__":
    create_terminal_video()
