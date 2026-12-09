"""Generate synthetic fixtures for the file-guide smoke test."""
import sys
from pathlib import Path
from gzip import compress
from PIL import Image
from docx import Document
from docx.shared import Inches
from pptx import Presentation
from pptx.util import Inches as SlideInches

p = Path(sys.argv[1])
(p / 'repeated.txt').write_bytes(b'zebra\r\npear\r\nzebra\r\nPear\r\npear')
(p / 'note.txt').write_bytes('Hello, عربى\n'.encode() * 32)
(p / 'note.txt.gz').write_bytes(compress((p / 'note.txt').read_bytes(), mtime=0))
(p / 'table.csv').write_text('name;code\n"North;West";0012\nمثال;0042\n', encoding='utf-8')
Image.new('RGB', (32, 24), (32, 64, 128)).save(p / 'blue.png')
Image.new('RGB', (32, 24), (200, 32, 16)).save(p / 'red.png')
Image.new('RGBA', (32, 24), (32, 64, 128, 0)).save(p / 'transparent.png')
d = Document()
d.add_paragraph('Fixture with two original images.')
for image in ['blue.png', 'red.png']:
    d.add_picture(str(p / image), width=Inches(1))
d.save(p / 'pictures.docx')
plain = Document()
plain.add_paragraph('No pictures')
plain.save(p / 'text-only.docx')
deck = Presentation()
for image in ['blue.png', 'red.png']:
    slide = deck.slides.add_slide(deck.slide_layouts[6])
    slide.shapes.add_picture(str(p / image), SlideInches(1), SlideInches(1), width=SlideInches(1))
deck.save(p / 'pictures.pptx')
