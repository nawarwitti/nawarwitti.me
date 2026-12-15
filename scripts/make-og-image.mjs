// Generates the preview images shown when a link is shared on LinkedIn, WhatsApp, etc. (1200×630):
//   public/og-image.png                 — the whole site
//   public/og/<locale>/<project>.jpg    — one per project and language (title, status, cover)
// Run with: npm run og   (re-run after changing a project's title, status or cover)
// Text is drawn with fonts installed on this computer (Georgia, Segoe UI, Consolas).
import sharp from 'sharp';
import { parse } from 'yaml';
import { readFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const W = 1200;
const H = 630;
const RED = '#F0455A';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Text as an image (Pango: wraps lines, shapes Arabic, handles right-to-left). */
async function text(str, { font, color, width, align = 'left' }) {
  const img = sharp({
    text: {
      text: `<span foreground="${color}">${esc(str)}</span>`,
      font,
      width,
      rgba: true,
      dpi: 72,
      wrap: 'word',
      align,
    },
  });
  const buf = await img.png().toBuffer();
  const { width: w, height: h } = await sharp(buf).metadata();
  return { buf, w, h };
}

function background() {
  let grid = '';
  for (let x = 0; x <= W; x += 40) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 0; y <= H; y += 40) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.8">
      <stop offset="0" stop-color="#D7263D" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#D7263D" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#111111"/>
  <g stroke="#FFFFFF" stroke-opacity="0.035" stroke-width="1">${grid}</g>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <polyline points="0,520 470,520 500,520 520,478 545,560 565,496 585,520 1200,520"
    fill="none" stroke="#D7263D" stroke-width="3.5" stroke-linejoin="round"/>
</svg>`);
}

// ---------- The site image ----------
async function siteImage() {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111111"/>
  <text x="80" y="150" font-family="JetBrains Mono, Consolas, monospace" font-size="26" fill="#F0455A" letter-spacing="1">ELECTRICAL &amp; ELECTRONICS ENGINEER</text>
  <text x="80" y="270" font-family="Source Serif 4, Georgia, serif" font-weight="600" font-size="96" fill="#F5F3EF">Nawar Witti</text>
  <text x="80" y="345" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="34" fill="#C9C7C1">Electronic hardware · Medical devices · Technical sales</text>
  <polyline points="0,470 560,470 600,470 625,420 655,520 680,440 705,470 1200,470" fill="none" stroke="#D7263D" stroke-width="4" stroke-linejoin="round"/>
  <text x="80" y="575" font-family="JetBrains Mono, Consolas, monospace" font-size="26" fill="#A8A6A0">nawarwitti.me</text>
</svg>`;
  const out = path.join(root, 'public/og-image.png');
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(`Wrote ${out}`);
}

// ---------- One image per project and language ----------
async function cover(src, fit) {
  const box = { w: 440, h: 320 };
  const frame = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${box.w}" height="${box.h}">
  <rect x="0.5" y="0.5" width="${box.w - 1}" height="${box.h - 1}" rx="18" fill="${fit === 'contain' ? '#FFFFFF' : '#0B0B0B'}" stroke="#2E2E2B"/>
</svg>`);
  const layers = [];
  const file = src ? path.join(root, 'public', src) : null;
  if (file && existsSync(file)) {
    const pad = fit === 'contain' ? 18 : 0;
    const img = await sharp(file)
      .resize(box.w - pad * 2, box.h - pad * 2, {
        fit: fit === 'contain' ? 'contain' : 'cover',
        background: { r: 255, g: 255, b: 255, alpha: 0 },
      })
      .png()
      .toBuffer();
    layers.push({ input: img, left: pad, top: pad });
  } else {
    // No photo yet: the pulse line instead
    layers.push({
      input: Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${box.w}" height="${box.h}">
  <polyline points="40,160 170,160 190,160 205,110 225,215 242,135 258,160 400,160" fill="none" stroke="#D7263D" stroke-width="5" stroke-linejoin="round"/>
</svg>`),
      left: 0,
      top: 0,
    });
  }
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${box.w}" height="${box.h}"><rect width="${box.w}" height="${box.h}" rx="18"/></svg>`,
  );
  const img = await sharp(frame)
    .composite([...layers, { input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  return { buf: img, ...box };
}

async function projectImage(locale, slug, data, ui, profile) {
  const rtl = locale === 'ar';
  const textW = 600;
  const textX = rtl ? W - 72 - textW : 72;
  const align = rtl ? 'right' : 'left';
  const serif = rtl ? 'Segoe UI Semibold' : 'Georgia Bold';

  const status = data.statusShort ?? ui.projects.status[data.status] ?? data.status;
  const kicker = [status, ...(data.contextTags ?? []).slice(0, 2)].join('  ·  ');
  const k = await text(kicker, { font: 'Consolas 22', color: RED, width: textW, align });

  let size = 58;
  let title = await text(data.title, {
    font: `${serif} ${size}`,
    color: '#F5F3EF',
    width: textW,
    align,
  });
  const room = 390 - (96 + k.h + 18); // title must end above the pulse line
  while (title.h > room && size > 36) {
    size -= 4;
    title = await text(data.title, {
      font: `${serif} ${size}`,
      color: '#F5F3EF',
      width: textW,
      align,
    });
  }
  const foot = await text(`${profile.name}  ·  nawarwitti.me`, {
    font: 'Consolas 22',
    color: '#A8A6A0',
    width: textW,
    align,
  });
  const c = await cover(data.cover?.src, data.cover?.fit);
  const coverX = rtl ? 70 : W - 70 - c.w;

  const right = (img) => (rtl ? textX + textW - img.w : textX);
  const out = path.join(root, 'public/og', locale, `${slug}.jpg`);
  mkdirSync(path.dirname(out), { recursive: true });
  await sharp(background())
    .composite([
      { input: c.buf, left: coverX, top: 92 },
      { input: k.buf, left: right(k), top: 96 },
      { input: title.buf, left: right(title), top: 96 + k.h + 18 },
      { input: foot.buf, left: right(foot), top: 562 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out);
  console.log(`Wrote ${path.relative(root, out)}`);
}

await siteImage();
for (const locale of ['en', 'tr', 'ar']) {
  const ui = JSON.parse(readFileSync(path.join(root, `src/content/ui/${locale}.json`), 'utf8'));
  const profile = JSON.parse(
    readFileSync(path.join(root, `src/content/profile/${locale}.json`), 'utf8'),
  );
  const dir = path.join(root, 'src/content/projects', locale);
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const fm = readFileSync(path.join(dir, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fm) continue;
    await projectImage(locale, file.replace(/\.md$/, ''), parse(fm[1]), ui, profile);
  }
}
