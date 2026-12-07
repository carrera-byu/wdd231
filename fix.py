import pathlib
for p in pathlib.Path('final').glob('*.html'):
    t = p.read_bytes().decode('utf-8-sig')
    if 'Ã' in t:
        t2 = t.encode('latin1', errors='ignore').decode('utf-8', errors='ignore')
        p.write_bytes(t2.encode('utf-8'))
        print('fixed', p)
