"""Web-size copies of the scans: images.py <scan-dir> -> docs/img/D-NNN.jpg, 1600 px wide."""
import glob,os,sys
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in sorted(glob.glob(sys.argv[1]+'/*.jpg')):
    im=Image.open(f).convert('L'); im.thumbnail((1600,1600))
    im.save(f'{ROOT}/docs/img/{os.path.basename(f)}','JPEG',quality=70,optimize=True)
