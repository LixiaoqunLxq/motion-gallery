"""Assemble the local gallery from immutable upstream revisions."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tarfile
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / 'sources'
DIST = ROOT / 'dist'
os.chdir(ROOT)

def run(*args):
    subprocess.run(args, check=True)

def download(url, dest):
    run('curl', '--fail', '--location', '--silent', '--show-error', '--retry', '3',
        '--connect-timeout', '20', '--max-time', '600', url, '-o', str(dest))

def get_upstream(item):
    slug, source = item
    commit = source['commit']
    target = SOURCES / slug
    marker = target / '.gallery-revision'
    if marker.exists() and marker.read_text() == commit:
        return
    if target.exists():
        raise SystemExit(f'{target} already exists with a different revision. Use a fresh checkout.')
    print(f"Fetching {source['repo']} @ {commit[:10]}", flush=True)
    with tempfile.TemporaryDirectory(dir=SOURCES) as tmp:
        archive = Path(tmp) / 'source.tar.gz'
        download(f"https://codeload.github.com/{source['repo']}/tar.gz/{commit}", archive)
        with tarfile.open(archive) as tar:
            first = tar.next()
            if not first or tar.pax_headers.get('comment') != commit:
                raise ValueError(f'Unexpected archive revision for {slug}')
        extracted = Path(tmp) / 'snapshot'
        extracted.mkdir()
        run('tar', '-xzf', str(archive), '--strip-components=1', '-C', str(extracted))
        (extracted / '.gallery-revision').write_text(commit)
        extracted.rename(target)

def get_styles():
    dest = ROOT / 'build/shadcn.css'
    digest = '4c371f7a1ff5d219ae2f7ff28bd256b4346fd546fe46fbae22092e57db2f0fae'
    if not dest.exists() or hashlib.sha256(dest.read_bytes()).hexdigest() != digest:
        download('https://unpkg.com/shadcn@4.24.1/dist/tailwind.css', dest)
    if hashlib.sha256(dest.read_bytes()).hexdigest() != digest:
        raise ValueError('Unexpected shadcn stylesheet checksum')

def main():
    SOURCES.mkdir(exist_ok=True)
    DIST.mkdir(exist_ok=True)
    marker = DIST / '.gallery-ready'
    marker.unlink(missing_ok=True)
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(get_upstream, json.loads((ROOT/'upstreams.json').read_text()).items()))
    get_styles()
    run(sys.executable, 'build/catalog.py')
    run(sys.executable, 'build/media.py')
    for name in ['index.html', 'preview.html', 'wall.js', 'wall.css']:
        shutil.copy2(ROOT/'web'/name, DIST/name)
    media = DIST / 'assets/media'
    shutil.copy2(ROOT/'web/ui-mark.svg', media/'ui-mark.svg')
    fallback = media/'fbe549a8d7f5a4de021d.jpg'
    shutil.copy2(fallback if fallback.exists() else DIST/'eb-27-lamp-edouard-wilfrid-buquet.jpg', media/'card-art.jpg')
    shutil.copy2(SOURCES/'sonner/src/styles.css', DIST/'assets/sonner.css')
    run('node', 'build/bundle.mjs')
    for sheet in ('demos', 'uiverse'):
        run('node_modules/.bin/tailwindcss', '-i', f'build/{sheet}.css',
            '-o', f'dist/assets/{sheet}.css', '--minify')
    marker.write_text(json.loads((ROOT/'package.json').read_text())['version'] + '\n')
    print('Gallery ready. Run npm start.')

if __name__ == '__main__':
    main()
