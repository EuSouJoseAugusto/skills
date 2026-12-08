"""Gera trilha + SFX deterministicos (120 BPM, 17.5 s) para o video SaaS."""
import sys, wave
import numpy as np

SR = 44100
D = 20.3
N = int(SR * D)
mus = np.zeros(N)
sfx = np.zeros(N)
rng = np.random.default_rng(7)


def T(dur):
    return np.arange(int(SR * dur)) / SR


def add(buf, sig, t, g=1.0):
    i = int(t * SR)
    if i >= N:
        return
    j = min(N, i + len(sig))
    buf[i:j] += sig[: j - i] * g


def lowpass(x, cutoff):
    """one-pole lowpass; cutoff pode ser array (varia no tempo)."""
    cut = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * cut / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for k in range(len(x)):
        acc = (1 - a[k]) * x[k] + a[k] * acc
        y[k] = acc
    return y


def kick():
    x = T(0.45)
    f = 46 + 120 * np.exp(-x * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 7.5)


def hat():
    x = T(0.07)
    n = np.diff(rng.standard_normal(len(x)), prepend=0)
    return n * np.exp(-x * 70) * 0.22


def pluck(f, dur=0.5, dec=9, harm=(1, 2, 3)):
    x = T(dur)
    s = sum(np.sin(2 * np.pi * f * h * x) / h for h in harm)
    return s * np.exp(-x * dec) * (1 - np.exp(-x * 400))


def bell(f, dur=1.6):
    x = T(dur)
    s = (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x * 3)
         + 0.3 * np.sin(2 * np.pi * f * 5.4 * x) * np.exp(-x * 6))
    return s * np.exp(-x * 2.6) * (1 - np.exp(-x * 600))


def whoosh(dur, peak_frac=0.7, f0=300, f1=5000):
    x = T(dur)
    p = x / dur
    shape = np.where(p < peak_frac, (p / peak_frac) ** 2, np.exp(-(p - peak_frac) * 14))
    cut = f0 + (f1 - f0) * shape
    n = rng.standard_normal(len(x))
    y = lowpass(n, cut) - lowpass(n, cut * 0.25)
    return y * shape * 1.6


def tick(f=2200):
    x = T(0.03)
    return np.sin(2 * np.pi * f * x) * np.exp(-x * 220)


def pop(f=620):
    x = T(0.12)
    fr = f * (1 + 0.8 * np.exp(-x * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-x * 38)


def boom():
    x = T(1.2)
    f = 38 + 60 * np.exp(-x * 12)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 3.2)


# ---------------- musica (120 BPM, compasso = 2 s) ----------------
BEAT = 0.5
roots = [55.0, 43.65, 65.41, 49.0]          # A F C G
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63),
          (196.0, 261.63, 329.63), (196.0, 246.94, 293.66)]
end_music = 19.8
nbeats = int(end_music / BEAT)
for b in range(nbeats):
    t0 = b * BEAT
    if t0 < 16.0 or t0 >= 16.9:              # respiro antes do payoff
        add(mus, kick(), t0, 0.9)
    add(mus, hat(), t0 + BEAT / 2, 1.0)

# baixo com sidechain
tt = np.arange(N) / SR
bar = np.minimum((tt // 2).astype(int), 3 + 0 * tt.astype(int))
bar_idx = (tt // 2).astype(int) % 4
f_b = np.array(roots)[bar_idx]
phase = 2 * np.pi * np.cumsum(f_b) / SR
bass = np.sin(phase) + 0.35 * np.sin(2 * phase) + 0.15 * np.sin(3 * phase)
duck = 1 - 0.75 * np.exp(-(tt % BEAT) * 9)
bass *= duck * 0.32
bass[tt >= end_music] = 0
mus += bass

# pad
pad = np.zeros(N)
for k, ch in enumerate(chords):
    for rep in range(3):
        start = (k + rep * 4) * 2.0
        if start >= end_music:
            continue
        x = T(2.0)
        s = sum(np.sin(2 * np.pi * f * x) + 0.3 * np.sin(2 * np.pi * f * 2 * x) for f in ch)
        s *= np.minimum(1, x / 0.25) * np.minimum(1, (2.0 - x) / 0.25)
        add(pad, s, start, 0.05)
mus += pad

# ---------------- SFX ----------------
# gancho (0-4.0): contador 1.1 -> 2.1, bloco vira card 3.45
for i in range(17):
    add(sfx, tick(1500 + i * 70), 1.1 + i * 0.06, 0.35)
add(sfx, pluck(880, 0.8, 6), 2.1, 0.45)
add(sfx, whoosh(0.5, 0.75, 300, 4000), 3.3, 0.5)
# regra 1 (4.0-8.8): digitacao, clique, post, respostas, selo
for i in range(26):
    add(sfx, tick(2600 + (i % 4) * 150), 4.35 + i * 0.038, 0.12)
add(sfx, pop(900), 5.9, 0.55)
add(sfx, pop(620), 6.0, 0.5)
add(sfx, pop(560), 6.35, 0.55)
add(sfx, pop(680), 6.65, 0.55)
add(sfx, pluck(1046.5, 0.7, 7), 6.95, 0.4)
add(sfx, pluck(1318.5, 0.7, 7), 7.03, 0.3)
add(sfx, whoosh(0.3, 0.6, 600, 3000), 8.5, 0.35)
# regra 2 (8.8-12.3): grade enchendo
for i in range(30):
    add(sfx, tick(1800 + (i % 6) * 120), 9.7 + i * 0.05, 0.16)
add(sfx, whoosh(0.4, 0.7), 11.9, 0.55)
# regra 3 (12.3-15.3): barras + inundacao
for t in [13.2, 13.4, 13.6]:
    add(sfx, pop(300), t, 0.5)
add(sfx, whoosh(0.95, 0.88, 200, 7000), 14.38, 0.7)
# final (15.3-20.3): notebook, grafico, numero, CTA
for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
    add(sfx, pluck(f, 0.5, 8), 15.75 + i * 0.22, 0.28)
add(sfx, boom(), 16.9, 0.9)
add(sfx, bell(659.25), 16.9, 0.35)
add(sfx, bell(987.77), 16.92, 0.22)
add(sfx, pop(700), 17.95, 0.55)
add(sfx, pluck(1318.5, 0.9, 5), 17.97, 0.3)

mix = mus * 0.55 + sfx
fade_out = np.clip((D - tt) / 0.7, 0, 1)
mix *= fade_out
mix[: int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))
mix = mix / np.max(np.abs(mix)) * 0.89
data = (mix * 32767).astype(np.int16)
stereo = np.repeat(data[:, None], 2, axis=1)

with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(stereo.tobytes())
print("ok", sys.argv[1], round(len(data) / SR, 2), "s")
