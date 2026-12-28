"""Genera los audios de la pestaña Escuchar con la voz Kokoro (Apache 2.0).
Uso: python3 audios.py guion.json CARPETA_DEL_MODELO CARPETA_TEMPORAL audio/ [grabar N de M | unir]
Necesita: pip install sherpa-onnx==1.12.26 numpy, y ffmpeg.
Modelo: github.com/k2-fsa/sherpa-onnx, tts-models, kokoro-en-v0_19."""
import json, sys, os, subprocess, hashlib
from concurrent.futures import ThreadPoolExecutor
import numpy as np
guion, modelo, tmp, out, modo = sys.argv[1:6]
P = json.load(open(guion, encoding="utf8")); SR = 24000
ruta = lambda t: os.path.join(tmp, hashlib.md5(t.encode()).hexdigest() + ".npy")
if modo == "grabar":
    import sherpa_onnx as s
    n, m = int(sys.argv[6]), int(sys.argv[7]); os.makedirs(tmp, exist_ok=True)
    k = s.OfflineTtsKokoroModelConfig(model=modelo + "/model.onnx", voices=modelo + "/voices.bin", tokens=modelo + "/tokens.txt", data_dir=modelo + "/espeak-ng-data")
    tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=k, num_threads=1)))
    for t in [t for p in P for t in p["s"]][n::m]:
        if os.path.exists(ruta(t)): continue
        a = np.array(tts.generate(t, sid=1, speed=0.95).samples, dtype=np.float32)
        np.save(ruta(t) + ".x.npy", (np.clip(a, -1, 1) * 32767).astype(np.int16)); os.rename(ruta(t) + ".x.npy", ruta(t))
else:
    os.makedirs(out, exist_ok=True); T = {}; U = {}; X = ThreadPoolExecutor(4); H = []
    for p in P: U.setdefault(p["u"], []).append(p)
    for u, ps in U.items():
        a = []; x = 0
        for p in ps:
            T[p["id"]] = []
            for i, t in enumerate(p["s"]):
                w = np.load(ruta(t)); T[p["id"]].append(round(x / SR, 1)); pausa = np.zeros(int(SR * (.6 if i < len(p["s"]) - 1 else 1.3)), np.int16)
                a += [w, pausa]; x += len(w) + len(pausa)
        T[u + "$"] = round(x / SR, 1)
        H.append(X.submit(subprocess.run, ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-16:TP=-1.5", "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", "40k", "-write_xing", "1", f"{out}/{u}.mp3"], input=np.concatenate(a).tobytes(), check=True))
    for h in H: h.result()
    open(out + "/tiempos.js", "w").write("// Segundo en que empieza cada párrafo (el primero es el título). unidad$ = duración total\nconst AT = " + json.dumps(T, separators=(",", ":")) + ";\n")
