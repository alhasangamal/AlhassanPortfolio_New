"""Upscale a photo 4x with Real-ESRGAN (x4plus, ONNX) — tiled, seam-free, runs locally on CPU.

Usage: python scripts/upscale-portrait.py <model.onnx> <input.jpg> <output.png>
Model: Qualcomm AI Hub "real_esrgan_x4plus" ONNX release (BSD-3). No face restoration is applied,
so facial features are not altered — only resolution and detail.
"""
import sys
import numpy as np
import onnxruntime as ort
from PIL import Image

model_path, src, dst = sys.argv[1:4]
sess = ort.InferenceSession(model_path, providers=['CPUExecutionProvider'])
inp = sess.get_inputs()[0]
shape = inp.shape  # e.g. [1, 3, 128, 128] (NCHW) or [1, 128, 128, 3] (NHWC)
nchw = shape[1] == 3
th, tw = (shape[2], shape[3]) if nchw else (shape[1], shape[2])
th = th if isinstance(th, int) else 128
tw = tw if isinstance(tw, int) else 128
print('input', inp.name, shape, '-> tile', th, tw)

img = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255.0
H, W, _ = img.shape
S = 4
ov = 16  # overlap between tiles, in input pixels
step_y, step_x = th - 2 * ov, tw - 2 * ov
pad = np.pad(img, ((ov, ov + th), (ov, ov + tw), (0, 0)), mode='reflect')
out = np.zeros(((H + 2 * ov + th) * S, (W + 2 * ov + tw) * S, 3), np.float32)
weight = np.zeros(out.shape[:2] + (1,), np.float32)

# Feathered weights so overlapping tiles blend smoothly.
wy = np.minimum(np.arange(th * S) + 1, np.arange(th * S)[::-1] + 1).astype(np.float32)
wx = np.minimum(np.arange(tw * S) + 1, np.arange(tw * S)[::-1] + 1).astype(np.float32)
win = np.minimum.outer(np.minimum(wy, ov * S), np.minimum(wx, ov * S))[..., None]

n = 0
for y in range(0, H + ov, step_y):
    for x in range(0, W + ov, step_x):
        tile = pad[y:y + th, x:x + tw]
        t = tile.transpose(2, 0, 1)[None] if nchw else tile[None]
        res = sess.run(None, {inp.name: np.ascontiguousarray(t, dtype=np.float32)})[0][0]
        res = res.transpose(1, 2, 0) if nchw else res
        out[y * S:(y + th) * S, x * S:(x + tw) * S] += res * win
        weight[y * S:(y + th) * S, x * S:(x + tw) * S] += win
        n += 1
out = out / np.maximum(weight, 1e-6)
out = out[ov * S:(ov + H) * S, ov * S:(ov + W) * S]
Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(dst)
print('tiles', n, 'output', out.shape[1], 'x', out.shape[0])
