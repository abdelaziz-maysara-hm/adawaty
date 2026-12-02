#!/usr/bin/env python3
"""Generate the sample input files used by the browser tool smoke test.

Nothing here is committed: every fixture is generated on demand into
.tool-smoke/fixtures/ so the repository holds no binary test files.

Needs: Python 3 with Pillow, pillow-heif, python-docx, openpyxl,
python-pptx, and the ffmpeg CLI. PDFs are made separately by
make-pdf-fixtures.mjs (headless Chromium), so real selectable text is used.
"""
import gzip
import io
import json
import os
import subprocess
import sys
import zipfile

from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', '..', '.tool-smoke', 'fixtures')
OUT = os.path.abspath(OUT)
os.makedirs(OUT, exist_ok=True)


def p(name):
    return os.path.join(OUT, name)


def font(size):
    for candidate in (
        '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
        '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
        '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf',
    ):
        if os.path.exists(candidate):
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def photo(width=800, height=600, seed=0):
    img = Image.new('RGB', (width, height))
    px = img.load()
    for y in range(height):
        for x in range(width):
            px[x, y] = ((x * 255 // width + seed) % 256, (y * 255 // height) % 256, (128 + seed * 3) % 256)
    d = ImageDraw.Draw(img)
    d.ellipse((width * 0.3, height * 0.2, width * 0.7, height * 0.8), fill=(240, 200, 160), outline=(20, 20, 20), width=4)
    d.rectangle((40, 40, 200, 140), fill=(30, 90, 200))
    d.text((60, height - 90), 'Adawaty sample', fill=(255, 255, 255), font=font(36))
    return img


def images():
    a = photo()
    a.save(p('photo.jpg'), quality=90)
    a.save(p('photo.jfif'), format='JPEG', quality=90)
    photo(seed=60).save(p('photo2.jpg'), quality=90)
    a.save(p('photo.png'))
    a.save(p('photo.webp'), quality=85)
    a.save(p('photo.avif'), quality=70)
    a.save(p('photo.bmp'))
    a.save(p('photo.tiff'))
    a.convert('P', palette=Image.ADAPTIVE).save(p('photo.gif'))
    a.resize((256, 256)).save(p('photo.ico'))
    try:
        import pillow_heif
        pillow_heif.register_heif_opener()
        a.save(p('photo.heic'), quality=80)
    except Exception as error:  # pragma: no cover - optional
        print('HEIC fixture skipped:', error)
    # transparent logo
    logo = Image.new('RGBA', (300, 300), (0, 0, 0, 0))
    d = ImageDraw.Draw(logo)
    d.ellipse((20, 20, 280, 280), fill=(16, 185, 129, 230))
    d.text((80, 120), 'LOGO', fill=(255, 255, 255, 255), font=font(48))
    logo.save(p('alpha.png'))
    # OCR text image
    t = Image.new('RGB', (1000, 300), 'white')
    d = ImageDraw.Draw(t)
    d.text((40, 60), 'HELLO WORLD 2026', fill='black', font=font(72))
    d.text((40, 170), 'Free online tools', fill='black', font=font(56))
    t.save(p('textimg.png'))
    t.save(p('textimg.jpg'), quality=95)
    # animated gif
    frames = [photo(320, 240, seed=i * 40) for i in range(6)]
    frames[0].save(p('anim.gif'), save_all=True, append_images=frames[1:], duration=150, loop=0)
    with open(p('logo.svg'), 'w', encoding='utf-8') as f:
        f.write('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">'
                '<rect width="200" height="200" fill="#0f766e"/><circle cx="100" cy="100" r="60" fill="#fbbf24"/>'
                '<text x="100" y="110" font-size="28" text-anchor="middle" fill="#111">SVG</text></svg>')
    # scanned (image-only) PDF, 2 pages
    pages = []
    for i in range(2):
        pg = Image.new('RGB', (1240, 1754), 'white')
        d = ImageDraw.Draw(pg)
        d.text((100, 150), f'Scanned page {i + 1}', fill='black', font=font(64))
        d.text((100, 300), 'HELLO WORLD 2026', fill='black', font=font(64))
        pages.append(pg)
    pages[0].save(p('scanned.pdf'), save_all=True, append_images=pages[1:], resolution=150)


def office():
    import docx
    from docx.shared import Inches
    doc = docx.Document()
    doc.add_heading('Sample report', 0)
    doc.add_paragraph('This is a sample Word document used to test the document tools.')
    doc.add_heading('Section one', level=1)
    doc.add_paragraph('First bullet', style='List Bullet')
    doc.add_paragraph('Second bullet', style='List Bullet')
    table = doc.add_table(rows=3, cols=3)
    for r in range(3):
        for c in range(3):
            table.cell(r, c).text = f'R{r + 1}C{c + 1}'
    doc.add_picture(p('photo.jpg'), width=Inches(3))
    doc.add_paragraph('نص عربي للتجربة داخل مستند وورد.')
    doc.save(p('rich.docx'))

    import openpyxl
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = 'Sales'
    ws.append(['name', 'city', 'score'])
    for row in (['Ali', 'Cairo', 91], ['Mona', 'Giza', 85], ['Omar', 'Alexandria', 78]):
        ws.append(row)
    ws2 = wb.create_sheet('Second')
    ws2.append(['a', 'b'])
    ws2.append([1, 2])
    wb.save(p('sheet.xlsx'))

    from pptx import Presentation
    from pptx.util import Inches as PI
    prs = Presentation()
    for i in range(3):
        slide = prs.slides.add_slide(prs.slide_layouts[1])
        slide.shapes.title.text = f'Slide {i + 1}'
        slide.placeholders[1].text = f'Point A on slide {i + 1}\nPoint B'
    prs.slides[0].shapes.add_picture(p('photo.jpg'), PI(5), PI(4), width=PI(3))
    prs.save(p('deck.pptx'))


def text_files():
    txt = 'Hello world. This is a sample text file.\nSecond line with numbers 123.\nThird line.\n'
    with open(p('text.txt'), 'w', encoding='utf-8') as f:
        f.write(txt)
    with open(p('text2.txt'), 'w', encoding='utf-8') as f:
        f.write('Another file.\nLine two.\n')
    with gzip.open(p('text.txt.gz'), 'wb') as f:
        f.write(txt.encode())
    with open(p('data.csv'), 'w', encoding='utf-8') as f:
        f.write('name,city,score\nAli,Cairo,91\nMona,Giza,85\nOmar,Alexandria,78\n')
    with open(p('data.json'), 'w', encoding='utf-8') as f:
        json.dump([{'name': 'Ali', 'city': 'Cairo', 'score': 91}, {'name': 'Mona', 'city': 'Giza', 'score': 85}], f)
    with open(p('data2.json'), 'w', encoding='utf-8') as f:
        json.dump([{'name': 'Omar', 'city': 'Alexandria', 'score': 78}], f)
    with open(p('data.ndjson'), 'w', encoding='utf-8') as f:
        f.write('{"name":"Ali","score":91}\n{"name":"Mona","score":85}\n')
    with open(p('data.xml'), 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0"?><people><person><name>Ali</name><score>91</score></person><person><name>Mona</name><score>85</score></person></people>')
    with open(p('data.yaml'), 'w', encoding='utf-8') as f:
        f.write('name: Ali\nscore: 91\n')
    with open(p('doc.md'), 'w', encoding='utf-8') as f:
        f.write('# Title\n\nSome **bold** text and a [link](https://example.com).\n\n![img](https://example.com/a.png)\n\n- one\n- two\n')
    with open(p('page.html'), 'w', encoding='utf-8') as f:
        f.write('<!doctype html><html><head><title>Sample</title><style>h1{color:#0f766e}</style><script>var x=1;</script></head><body>'
                '<h1>Hello</h1><p>World &amp; more <a href="https://example.com">link</a></p><img src="https://example.com/a.png" alt="a">'
                '<table><tr><th>name</th><th>score</th></tr><tr><td>Ali</td><td>91</td></tr></table></body></html>')
    with open(p('subs.srt'), 'w', encoding='utf-8') as f:
        f.write('1\n00:00:00,500 --> 00:00:02,000\nHello world\n\n2\n00:00:02,500 --> 00:00:04,000\nSecond line\n')
    with open(p('subs.vtt'), 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n00:00:00.500 --> 00:00:02.000\nHello world\n\n00:00:02.500 --> 00:00:04.000\nSecond line\n')
    with open(p('style.css'), 'w', encoding='utf-8') as f:
        f.write('body { color: red; margin: 0 }\n.a { padding: 4px }\n')
    with open(p('script.js'), 'w', encoding='utf-8') as f:
        f.write('function add(a, b) {\n  return a + b;\n}\nconsole.log(add(1, 2));\n')
    with zipfile.ZipFile(p('sample.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
        z.write(p('text.txt'), 'text.txt')
        z.write(p('data.csv'), 'data.csv')
    # minimal valid EPUB 2
    with zipfile.ZipFile(p('book.epub'), 'w') as z:
        z.writestr(zipfile.ZipInfo('mimetype'), 'application/epub+zip', compress_type=zipfile.ZIP_STORED)
        z.writestr('META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
        z.writestr('OEBPS/content.opf', '<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" unique-identifier="id" version="2.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Sample Book</dc:title><dc:creator>Adawaty</dc:creator><dc:identifier id="id">sample-1</dc:identifier><dc:language>en</dc:language></metadata><manifest><item id="c1" href="c1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="c2.xhtml" media-type="application/xhtml+xml"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/></manifest><spine toc="ncx"><itemref idref="c1"/><itemref idref="c2"/></spine></package>')
        z.writestr('OEBPS/toc.ncx', '<?xml version="1.0"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="sample-1"/></head><docTitle><text>Sample Book</text></docTitle><navMap><navPoint id="n1" playOrder="1"><navLabel><text>Chapter 1</text></navLabel><content src="c1.xhtml"/></navPoint><navPoint id="n2" playOrder="2"><navLabel><text>Chapter 2</text></navLabel><content src="c2.xhtml"/></navPoint></navMap></ncx>')
        for i in (1, 2):
            z.writestr(f'OEBPS/c{i}.xhtml', f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Chapter {i}</title></head><body><h1>Chapter {i}</h1><p>This is chapter {i} of the sample book. It has some text.</p></body></html>')


def ff(*args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)


def media():
    tone = ['-f', 'lavfi', '-i', 'sine=frequency=440:duration=5', '-f', 'lavfi', '-i', 'anoisesrc=d=5:a=0.02']
    mix = ['-filter_complex', '[0:a][1:a]amix=inputs=2:duration=shortest', '-ac', '2', '-ar', '44100']
    ff(*tone, *mix, p('audio.wav'))
    ff('-i', p('audio.wav'), '-c:a', 'libmp3lame', '-b:a', '128k', p('audio.mp3'))
    ff('-f', 'lavfi', '-i', 'sine=frequency=660:duration=3', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '128k', p('tone.mp3'))
    ff('-i', p('audio.wav'), '-c:a', 'aac', '-b:a', '128k', p('audio.m4a'))
    ff('-i', p('audio.wav'), '-c:a', 'aac', '-b:a', '128k', p('audio.aac'))
    ff('-i', p('audio.wav'), '-c:a', 'flac', p('audio.flac'))
    ff('-i', p('audio.wav'), '-c:a', 'libvorbis', p('audio.ogg'))
    ff('-i', p('audio.wav'), '-c:a', 'libopus', '-b:a', '96k', p('audio.opus'))
    ff('-i', p('audio.wav'), '-c:a', 'libopus', '-b:a', '96k', p('audio.webm'))
    vsrc = ['-f', 'lavfi', '-i', 'testsrc2=size=640x360:rate=25:duration=5', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=5']
    ff(*vsrc, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-c:a', 'aac', '-shortest', p('video.mp4'))
    ff('-f', 'lavfi', '-i', 'testsrc=size=640x360:rate=25:duration=4', '-f', 'lavfi', '-i', 'sine=frequency=550:duration=4',
       '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-c:a', 'aac', '-shortest', p('video2.mp4'))
    ff('-i', p('video.mp4'), '-c', 'copy', p('video.mov'))
    ff('-i', p('video.mp4'), '-c', 'copy', p('video.mkv'))
    ff('-i', p('video.mp4'), '-c:v', 'libvpx', '-b:v', '600k', '-c:a', 'libvorbis', p('video.webm'))
    ff('-i', p('video.mp4'), '-c:v', 'mpeg4', '-q:v', '5', '-c:a', 'libmp3lame', p('video.avi'))
    ff('-i', p('video.mp4'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-f', 'flv', p('video.flv'))
    ff('-i', p('video.mp4'), '-c', 'copy', '-f', 'mpegts', p('video.ts'))
    ff('-i', p('video.mp4'), '-vf', 'scale=176:144', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '22050', p('video.3gp'))
    ff('-i', p('video.mp4'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-f', 'mp4', p('video.m4v'))


SPEECH_TEXT = 'Hello and welcome. This is a short test of the speech to text tool. The weather today is sunny and warm.'


def speech():
    # Spoken English for the speech-to-text tool (espeak-ng), saved as MP3 so decoding is tested too.
    subprocess.run(['espeak-ng', '-v', 'en-us', '-s', '150', '-w', p('speech.wav'), SPEECH_TEXT], check=True)
    ff('-i', p('speech.wav'), '-ac', '1', '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '64k', p('speech.mp3'))
    os.remove(p('speech.wav'))


if __name__ == '__main__':
    if sys.argv[2:] == ['speech']:
        speech()
        raise SystemExit(0)
    images()
    office()
    text_files()
    media()
    speech()
    print('fixtures written to', OUT)
    print('\n'.join(sorted(os.listdir(OUT))))
