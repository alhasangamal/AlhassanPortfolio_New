"""Cut the studio portrait out of its blue-grey background.

Usage:
  python scripts/cutout-portrait.py <original.jpg> <out.png> <preview.png> [<upscaled.png>]

The subject mask is always computed on the original photo (its smooth studio background makes the
colour key reliable). If an upscaled version is given, the mask is resized to it and applied there,
so the cut-out gets the extra detail with clean, smooth edges.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

src, out, preview = sys.argv[1], sys.argv[2], sys.argv[3]
hires = sys.argv[4] if len(sys.argv) > 4 else None

im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = 0.299 * r + 0.587 * g + 0.114 * b
# Background: blue-grey studio paper -> blue noticeably above red, mid brightness, low chroma.
cand = (b - r > 10) & (b - r < 45) & (lum > 80) & (lum < 228) & (np.abs(g - (r + b) / 2) < 14)
cand = ndi.binary_opening(cand, iterations=1)
lab, n = ndi.label(cand)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
bg = ndi.binary_closing(bg, iterations=2)
fg = ~bg
# keep largest foreground blob, fill holes
lab2, n2 = ndi.label(fg)
sizes = ndi.sum(fg, lab2, range(1, n2 + 1))
fg = lab2 == (np.argmax(sizes) + 1)
fg = ndi.binary_fill_holes(fg)
# The collar shadow next to the neck leaks into the background fill; below the shoulder line the centre is all subject.
fg[204:278, 200:262] = True
fg = ndi.binary_fill_holes(fg)

# Soft alpha at original resolution
alpha = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))

if hires:
    hi = Image.open(hires).convert('RGB')
    s = hi.size[0] / im.size[0]
    a = np.asarray(hi).astype(np.float32)
    # Resize the soft mask smoothly, then re-tighten its edge so it stays crisp at the new size.
    al = np.asarray(alpha.resize(hi.size, Image.LANCZOS)).astype(np.float32) / 255
    al = np.asarray(Image.fromarray((np.clip(al, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s * 0.6))).astype(np.float32) / 255
    fg_hi = al > 0.5
    # Pull the edge ~1.5 source px inward so no grey studio fringe survives at 4x.
    al = np.clip((al - 0.6) / 0.3, 0, 1)
    # Around the head, a sliver of light studio paper sits inside the mask next to the ears and jaw.
    # In a thin band along the edge, drop pixels that have the background's blue-grey colour (skin is red-leaning).
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    L = 0.299 * R + 0.587 * G + 0.114 * B
    band = fg_hi & ~ndi.binary_erosion(fg_hi, iterations=int(round(5 * s)))
    head = np.zeros_like(band); head[: int(205 * s)] = True
    paper = (B - R > 4) & (L > 120) & (np.abs(G - (R + B) / 2) < 16)
    drop = band & head & paper
    drop = ndi.binary_dilation(drop, iterations=2) & band & head
    al = np.where(drop, 0.0, al)
    al = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
    fg_hi = fg_hi & ~drop
    solid = ndi.binary_erosion(fg_hi, iterations=int(round(3 * s)))
    crop_bottom = int(round(5 * s))
else:
    al = np.asarray(alpha).astype(np.float32) / 255
    # shrink edge slightly to drop grey halo
    al = np.clip((al - 0.45) / 0.55, 0, 1)
    solid = ndi.binary_erosion(fg, iterations=3)
    crop_bottom = 5

# Decontaminate edges: edge pixels take the colour of the nearest solid subject pixel.
_, (iy, ix) = ndi.distance_transform_edt(~solid, return_indices=True)
a2 = a.copy()
edge = al < 0.999
mix = 0.92 if hires else 0.75
a2[edge] = a[iy[edge], ix[edge]] * mix + a[edge] * (1 - mix)
rgba = np.dstack([a2, al * 255]).clip(0, 255).astype(np.uint8)
cut = Image.fromarray(rgba, 'RGBA').crop((0, 0, rgba.shape[1], rgba.shape[0] - crop_bottom))
cut.save(out)
# preview on dark green + orange to inspect edges
W, H = cut.size
pv = Image.new('RGB', (W * 2, H))
pv.paste((17, 64, 44), (0, 0, W, H)); pv.paste((200, 90, 40), (W, 0, W * 2, H))
pv.paste(cut, (0, 0), cut); pv.paste(cut, (W, 0), cut)
pv.save(preview)
print('fg ratio', fg.mean().round(3), 'size', cut.size)
