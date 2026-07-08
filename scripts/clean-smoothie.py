# ------------------------------------------------------------------
#  clean-smoothie.py — quita el fondo blanco/checkerboard del PNG del
#  hero (rawpixel CDN lo aplana) via flood-fill desde los bordes.
#  Preserva los blancos interiores (crema batida) porque solo elimina
#  la región conectada al borde.
#
#  Uso:  python scripts/clean-smoothie.py
# ------------------------------------------------------------------
from collections import deque

import numpy as np
from PIL import Image, ImageFilter

SRC = r"E:\CLAUDE\estado-fit\public\images\hero-smoothie.png"

img = Image.open(SRC).convert("RGBA")
arr = np.array(img)
h, w = arr.shape[:2]
rgb = arr[:, :, :3].astype(int)

# Fondo = píxeles casi neutros y claros (blanco 255 o gris 238 del checker)
r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
maxc, minc = rgb.max(axis=2), rgb.min(axis=2)
is_bg_color = (minc >= 225) & ((maxc - minc) <= 12)

# Flood-fill BFS desde los 4 bordes: solo la región de fondo conectada
visited = np.zeros((h, w), dtype=bool)
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if is_bg_color[y, x] and not visited[y, x]:
            visited[y, x] = True
            q.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if is_bg_color[y, x] and not visited[y, x]:
            visited[y, x] = True
            q.append((y, x))

while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_color[ny, nx]:
            visited[ny, nx] = True
            q.append((ny, nx))

alpha = np.where(visited, 0, 255).astype(np.uint8)

# Suaviza el borde del recorte (feather ~1.5px)
alpha_img = Image.fromarray(alpha, mode="L").filter(ImageFilter.GaussianBlur(1.5))
alpha_soft = np.array(alpha_img)
# No reintroducir fondo: donde era fondo puro, mantener el mínimo
alpha_final = np.minimum(alpha_soft, np.where(visited, 60, 255)).astype(np.uint8)

arr[:, :, 3] = alpha_final
out = Image.fromarray(arr, mode="RGBA")

# Recorta el bounding box del contenido con margen
bbox = Image.fromarray(alpha_final, mode="L").getbbox()
if bbox:
    pad = 8
    left, top, right, bottom = bbox
    out = out.crop(
        (max(0, left - pad), max(0, top - pad), min(w, right + pad), min(h, bottom + pad))
    )

out.save(SRC)
print(f"ok: {out.size[0]}x{out.size[1]}, fondo eliminado")
