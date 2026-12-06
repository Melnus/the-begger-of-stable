#!/usr/bin/env python3
"""The Begger of Stable - build a single-file HTML from the folder sources.
Usage: python3 build.py [output.html]
Default output: ../your_files/the-begger-of-stable-v2.html (the playable file).
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'your_files' / 'the-begger-of-stable-v2.html'

html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = (ROOT / 'css' / 'style.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '</style>')

names = re.findall(r'<script src="js/([a-z0-9/]+\.js)"></script>', html)
combined = '\n'.join((ROOT / 'js' / n).read_text(encoding='utf-8') for n in names)
state = {'first': True}

def inline_script(m):
    if state['first']:
        state['first'] = False
        return '<script>\n' + combined + '</script>'
    return ''

html = re.sub(r'<script src="js/([a-z0-9/]+\.js)"></script>', inline_script, html)
assert 'src="js/' not in html and 'css/style.css' not in html, 'un-inlined reference remains'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding='utf-8')
print('built:', out, len(html), 'chars')
