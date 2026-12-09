from PIL import Image
from pathlib import Path
import sys
p=Path(sys.argv[1])
Image.new('RGB',(32,24),(32,64,128)).save(p/'blue.png')
f=Image.new('RGB',(32,24)); pix=f.load()
for y in range(24):
 for x in range(32):
  v=255 if x%2 else 0
  pix[x,y]=(v,v,v)
f.save(p/'stripe.png')
j=Image.new('RGB',(32,24),(200,32,16)); exif=j.getexif();exif[271]='Fixture Maker';exif[272]='Fixture Camera';exif[305]='Fixture Software';j.save(p/'marked.jpg',exif=exif)
j.save(p/'plain.jpg')
