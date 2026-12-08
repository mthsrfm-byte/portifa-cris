// Regenera as imagens da toalha a partir da versão vetorial (src/components/ToalhaSvg.astro).
// Uso: npm run build && npx astro preview  (em outro terminal)  e depois  node scripts/toalha.mjs
// Requer playwright e python3 com Pillow.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 1 });
await p.goto('http://localhost:4321/ferramentas/toalha/', { waitUntil: 'networkidle' });
await (await p.$('svg')).screenshot({ path: '/tmp/toalha.png', omitBackground: true });
await b.close();
execFileSync('python3', ['-c', `
from PIL import Image
im=Image.open('/tmp/toalha.png'); h=im.height
for i in range(4):
    im.crop((0,i*h//4,im.width,(i+1)*h//4)).save(f'public/assets/ilustracoes/toalha-{i+1}.webp','WEBP',quality=58,method=6)
`]);
console.log('ok');
