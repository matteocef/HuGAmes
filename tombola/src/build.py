#!/usr/bin/env python3
"""Ricompone tombola/index.html dai file di questa cartella: python3 tombola/src/build.py
La pagina ha una regola di sicurezza (CSP) che accetta solo questi script, riconosciuti dalla loro impronta:
se modifichi index.html a mano il gioco non parte. Modifica i file qui e rilancia lo script."""
import base64, hashlib, pathlib, re
D = pathlib.Path(__file__).parent
r = lambda f: (D / f).read_text(encoding='utf-8')
scripts = [r('mqtt.min.js'), r('qr.js'), r('app.js').replace('%%CARDS%%', r('cards.txt'))]
assert not any('</script' in s.lower() for s in scripts)
h = ' '.join("'sha256-%s'" % base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() for s in scripts)
servers = ' '.join(sorted({re.match(r'wss://[^/]+', u)[0] for u in re.findall(r"'(wss://[^']+)'", r('app.js'))}))
csp = (f"default-src 'none'; script-src {h}; style-src 'unsafe-inline'; font-src data:; img-src 'self' data:; "
       f"connect-src {servers} ws://localhost:*; worker-src blob:; base-uri 'none'; form-action 'none'")
page = f'''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{csp}">
<title>Tombola di Natale</title>
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<meta name="theme-color" content="#9c0c60">
<style>
{r('fonts.css')}{r('style.css')}</style></head><body>
{r('body.html')}<!-- librerie incluse: mqtt.js 5.10.4 (MIT), qrcode-generator 1.4.4 (MIT) -->
''' + ''.join(f'<script>{s}</script>\n' for s in scripts) + '</body></html>\n'
(D.parent / 'index.html').write_text(page, encoding='utf-8', newline='\n')
print('ok', len(page.encode()), 'byte')
