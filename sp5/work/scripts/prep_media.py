# raw/ -> real/<key>.jpg: historical photos to black-and-white with local contrast restored (faded scans), modern ones
# kept in colour with a light lift; everything capped at 1200 px wide.
import os, cv2, numpy as np
R = "/home/user/gcp/sp5/media/raw"; O = "/home/user/gcp/sp5/media/real"
COLOUR = {"bawumia", "blackstar", "rawlings98", "afenyo", "mahama", "nana", "hundeyin", "knust", "memorialpark", "monument", "bigsix-statue", "bigsix-plaques", "danquah-circle",
          "cedi10", "indep-arch", "cpp-logo", "saltpond", "castle", "memorial48", "nkrumah-time", "nkrumah-stamp57", "stamp-overprint",
          "three-busts", "adjetey", "attipoe", "paagrant-2", "danquah-bust", "bronzehead", "nsawam-road", "jamesfort", "danquah-2"}
FADED = {"danquah-portrait", "akoadjei", "looting", "looting-2", "utc", "lincoln", "obetsebi", "nkrumah-1942"}
clahe = cv2.createCLAHE(clipLimit=1.3, tileGridSize=(8, 8))
for f in sorted(os.listdir(R)):
    k = f.rsplit(".", 1)[0]; im = cv2.imread(os.path.join(R, f), cv2.IMREAD_COLOR)
    if k == "nkrumah-1942": im = im[: int(im.shape[0] * 0.30)]   # the yearbook photo and caption only
    h, w = im.shape[:2]; s = min(1.0, 1200 / w); im = cv2.resize(im, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA) if s < 1 else im
    if k in COLOUR:
        out = im
    else:
        g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
        lo, hi = np.percentile(g, 0.8), np.percentile(g, 99.4); g = np.clip((g - lo) * 255.0 / max(1, hi - lo), 0, 255).astype(np.uint8)
        g = cv2.fastNlMeansDenoising(g, None, 9, 7, 21) if k in FADED else g; g = clahe.apply(g) if k in FADED else g; out = cv2.cvtColor(g, cv2.COLOR_GRAY2BGR)
    cv2.imwrite(os.path.join(O, k + ".jpg"), out, [cv2.IMWRITE_JPEG_QUALITY, 90])
print("ok")
