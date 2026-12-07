import os
import subprocess
import shutil

FFMPEG = r"C:\Users\lucas\AppData\Local\Programs\Python\Python312\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"

def run_cmd(cmd):
    print("Running:", " ".join(cmd[:6]), "...")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, errors="ignore")
    if res.returncode != 0:
        print("ERROR:")
        print(res.stderr[-1000:])
        raise RuntimeError(f"Command failed with code {res.returncode}")

def main():
    os.makedirs("temp_render", exist_ok=True)
    
    # Common encoding params for consistency across all segments
    ENC_PARAMS = [
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-r", "30", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000"
    ]
    
    # 1. Segment 1: Abertura (Lucas)
    # Slide: 05 - Seminario SO/telas/abertura.png
    # Audio: C:\Users\lucas\Downloads\lucas.mp3
    seg1_out = "temp_render/seg1_abertura.mp4"
    if os.path.exists(seg1_out): os.remove(seg1_out)
    print("[1/7] Rendering Segment 1: Abertura (Lucas)...")
    cmd = [
        FFMPEG, "-y",
        "-loop", "1", "-i", r"05 - Seminario SO\telas\abertura.png",
        "-i", r"C:\Users\lucas\Downloads\lucas.mp3",
        *ENC_PARAMS,
        "-shortest",
        seg1_out
    ]
    run_cmd(cmd)

    # 2. Segment 2: Part 1 do Seminário (Lucas & Leonardo: Slides 1 a 5)
    # From seminario_final_completo.mp4: 0.0s to 249.10s
    seg2_out = "temp_render/seg2_lucas_leo.mp4"
    if not os.path.exists(seg2_out):
        print("[2/7] Extracting Segment 2: Lucas & Leonardo...")
        cmd = [
            FFMPEG, "-y",
            "-i", r"05 - Seminario SO\video\seminario_final_completo.mp4",
            "-to", "249.10",
            *ENC_PARAMS,
            seg2_out
        ]
        run_cmd(cmd)

    # 3. Segment 3: Part 2 do Seminário (Mateus: Slides 6, 7 e 8)
    # From seminario_final_completo.mp4: 249.10s to 448.27s (199.17s)
    seg3_out = "temp_render/seg3_mateus_slides.mp4"
    if not os.path.exists(seg3_out):
        print("[3/7] Extracting Segment 3: Mateus (Slides 6, 7 e 8)...")
        cmd = [
            FFMPEG, "-y",
            "-ss", "249.10",
            "-to", "448.27",
            "-i", r"05 - Seminario SO\video\seminario_final_completo.mp4",
            *ENC_PARAMS,
            seg3_out
        ]
        run_cmd(cmd)

    # 4. Segment 4: Demonstração em C (3 partes gravadas por Mateus)
    # 4.1 Demo Parte 1: demo_0.png + mateus (3).mp3 (58.82s)
    seg4_p1 = "temp_render/seg4_demo_p1.mp4"
    if not os.path.exists(seg4_p1):
        print("[4.1/7] Rendering Demo Parte 1 (Mateus - demo_0.png)...")
        cmd = [
            FFMPEG, "-y",
            "-loop", "1", "-i", r"05 - Seminario SO\telas\demo_0.png",
            "-i", r"C:\Users\lucas\Downloads\mateus (3).mp3",
            *ENC_PARAMS,
            "-shortest",
            seg4_p1
        ]
        run_cmd(cmd)

    # 4.2 Demo Parte 2: demo_1.png (24s) + demo_2.png (28.68s) + mateus (2).mp3 (52.68s)
    seg4_p2 = "temp_render/seg4_demo_p2.mp4"
    if not os.path.exists(seg4_p2):
        print("[4.2/7] Rendering Demo Parte 2 (Mateus - demo_1 e demo_2)...")
        # Use concat filter to switch image at 24.0s
        filter_complex = (
            "[0:v]loop=loop=-1:size=1:start=0,setpts=PTS-STARTPTS,trim=duration=24.0[v1];"
            "[1:v]loop=loop=-1:size=1:start=0,setpts=PTS-STARTPTS,trim=duration=29.0[v2];"
            "[v1][v2]concat=n=2:v=1:a=0[v]"
        )
        cmd = [
            FFMPEG, "-y",
            "-i", r"05 - Seminario SO\telas\demo_1.png",
            "-i", r"05 - Seminario SO\telas\demo_2.png",
            "-i", r"C:\Users\lucas\Downloads\mateus (2).mp3",
            "-filter_complex", filter_complex,
            "-map", "[v]", "-map", "2:a",
            *ENC_PARAMS,
            "-shortest",
            seg4_p2
        ]
        run_cmd(cmd)

    # 4.3 Demo Parte 3: demo_3.png (29s) + demo_4.png (29.27s) + mateus.mp3 (58.27s)
    seg4_p3 = "temp_render/seg4_demo_p3.mp4"
    if not os.path.exists(seg4_p3):
        print("[4.3/7] Rendering Demo Parte 3 (Mateus - demo_3 e demo_4)...")
        filter_complex = (
            "[0:v]loop=loop=-1:size=1:start=0,setpts=PTS-STARTPTS,trim=duration=29.0[v1];"
            "[1:v]loop=loop=-1:size=1:start=0,setpts=PTS-STARTPTS,trim=duration=30.0[v2];"
            "[v1][v2]concat=n=2:v=1:a=0[v]"
        )
        cmd = [
            FFMPEG, "-y",
            "-i", r"05 - Seminario SO\telas\demo_3.png",
            "-i", r"05 - Seminario SO\telas\demo_4.png",
            "-i", r"C:\Users\lucas\Downloads\mateus.mp3",
            "-filter_complex", filter_complex,
            "-map", "[v]", "-map", "2:a",
            *ENC_PARAMS,
            "-shortest",
            seg4_p3
        ]
        run_cmd(cmd)

    # 5. Segment 5: Part 3 do Seminário (Tiago: Slides 9 a 11)
    # From seminario_final_completo.mp4: 448.27s to end
    seg5_out = "temp_render/seg5_tiago.mp4"
    if not os.path.exists(seg5_out):
        print("[5/7] Extracting Segment 5: Tiago (Slides 9 a 11)...")
        cmd = [
            FFMPEG, "-y",
            "-ss", "448.27",
            "-i", r"05 - Seminario SO\video\seminario_final_completo.mp4",
            *ENC_PARAMS,
            seg5_out
        ]
        run_cmd(cmd)

    # 6. Segment 6: Encerramento (Lucas)
    # Slide: 05 - Seminario SO/telas/encerramento.png
    # Audio: C:\Users\lucas\Downloads\lucas (2).mp3
    seg6_out = "temp_render/seg6_encerramento.mp4"
    if os.path.exists(seg6_out): os.remove(seg6_out)
    print("[6/7] Rendering Segment 6: Encerramento (Lucas)...")
    cmd = [
        FFMPEG, "-y",
        "-loop", "1", "-i", r"05 - Seminario SO\telas\encerramento.png",
        "-i", r"C:\Users\lucas\Downloads\lucas (2).mp3",
        *ENC_PARAMS,
        "-shortest",
        seg6_out
    ]
    run_cmd(cmd)

    # 7. Final Concatenation
    concat_list = "temp_render/full_seminario_list.txt"
    with open(concat_list, "w", encoding="utf-8") as f:
        f.write("file 'seg1_abertura.mp4'\n")
        f.write("file 'seg2_lucas_leo.mp4'\n")
        f.write("file 'seg3_mateus_slides.mp4'\n")
        f.write("file 'seg4_demo_p1.mp4'\n")
        f.write("file 'seg4_demo_p2.mp4'\n")
        f.write("file 'seg4_demo_p3.mp4'\n")
        f.write("file 'seg5_tiago.mp4'\n")
        f.write("file 'seg6_encerramento.mp4'\n")

    final_dest = r"05 - Seminario SO\video\seminario_final_completo.mp4"
    final_backup = r"05 - Seminario SO\video\seminario_final_9m30s_backup.mp4"
    if not os.path.exists(final_backup):
        shutil.copy2(final_dest, final_backup)

    print("[7/7] Assembling final complete video...")
    cmd = [
        FFMPEG, "-y",
        "-f", "concat", "-safe", "0",
        "-i", concat_list,
        "-c", "copy",
        final_dest
    ]
    run_cmd(cmd)

    # Also copy to Downloads so user can access it immediately
    downloads_dest = r"C:\Users\lucas\Downloads\seminario_final_completo.mp4"
    shutil.copy2(final_dest, downloads_dest)
    print(f"\nSUCCESS! Video rendered at:\n- {final_dest}\n- {downloads_dest}")

if __name__ == "__main__":
    main()
