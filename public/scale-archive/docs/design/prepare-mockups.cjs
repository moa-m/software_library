// LPの画面イメージを既存の端末枠へ合成し、配信用のモックアップ画像を書き出す。
// 画面イメージ自体は再描画しない。ステータスバーとホームインジケーターだけを追加する。
// 実行：リポジトリのルートで `node public/scale-archive/docs/design/prepare-mockups.cjs`
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const lpRoot = path.resolve(__dirname, '../..');
const img = (name) => path.join(lpRoot, 'img', name);
const templateAssets = '/Users/moa/.codex/plugins/cache/openai-curated-remote/product-design/0.1.57/templates/mobile-app/public/assets';

// iPhone枠（1533 × 2904）の画面開口。3倍密度で393 × 852ptに相当する。
const FRAME = { width: 1533, height: 2904 };
// 枠画像の外側にある透明な余白を除いた範囲（側面ボタンを含む）。
const VISIBLE = { left: 118, top: 123, width: 1295, height: 2658 };
const SCREEN = { left: 177, top: 174, width: 1179, height: 2556, radius: 126 };
const STATUS_BAR = 162;
const HOME_AREA = 102;
const OUTPUT_WIDTH = 720;

function roundedMask(width, height, radius) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="#fff"/></svg>`;
    return Buffer.from(svg);
}

async function statusBar(background) {
    const icons = (await fs.readFile(path.join(templateAssets, 'status/ios-status-icons.svg'), 'utf8'))
        .replace(/black/g, '#ffffff')
        .replace('width="79" height="13"', 'width="237" height="39"');
    const time = `<svg xmlns="http://www.w3.org/2000/svg" width="${SCREEN.width}" height="${STATUS_BAR}">
        <rect width="100%" height="100%" fill="${background}"/>
        <text x="165" y="83" text-anchor="middle" fill="#ffffff" font-family="SF Pro Text, Helvetica Neue, Helvetica, sans-serif" font-size="51" font-weight="600">9:41</text>
    </svg>`;
    return sharp(Buffer.from(time))
        .composite([{ input: Buffer.from(icons), left: SCREEN.width - 237 - 78, top: 44 }])
        .png()
        .toBuffer();
}

function homeIndicator() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="15"><rect width="420" height="15" rx="7.5" fill="#ffffff"/></svg>`;
    return { input: Buffer.from(svg), left: Math.round((SCREEN.width - 420) / 2), top: SCREEN.height - 24 - 15 };
}

async function screenCanvas(background, layers) {
    return sharp({ create: { width: SCREEN.width, height: SCREEN.height, channels: 4, background } })
        .composite([{ input: await statusBar(background), left: 0, top: 0 }, ...layers, homeIndicator()])
        .png()
        .toBuffer();
}

async function phone(screen, file, cropHeight) {
    const masked = await sharp(screen)
        .composite([{ input: roundedMask(SCREEN.width, SCREEN.height, SCREEN.radius), blend: 'dest-in' }])
        .png()
        .toBuffer();
    const frame = await fs.readFile(path.join(templateAssets, 'iphone/Bezel.png'));
    let combined = await sharp({ create: { ...FRAME, channels: 4, background: '#00000000' } })
        .composite([{ input: masked, left: SCREEN.left, top: SCREEN.top }, { input: frame, left: 0, top: 0 }])
        .png()
        .toBuffer();
    const bottom = cropHeight || VISIBLE.top + VISIBLE.height;
    combined = await sharp(combined)
        .extract({ left: VISIBLE.left, top: VISIBLE.top, width: VISIBLE.width, height: bottom - VISIBLE.top })
        .png()
        .toBuffer();
    const out = img(file);
    const encoded = await sharp(combined).resize({ width: OUTPUT_WIDTH }).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toBuffer();
    await fs.writeFile(out, encoded);
    const meta = await sharp(encoded).metadata();
    console.log(`${file}: ${meta.width} × ${meta.height}, ${encoded.length} bytes`);
}

async function detail() {
    // 個体詳細：上部の概要と下部ナビゲーションを、1画面に収まる高さで組み合わせる。
    const source = img('animal-detail.webp');
    const scale = SCREEN.width / 450;
    const navTop = 1496;
    const navHeight = Math.round((1600 - navTop) * scale);
    const bodyHeight = SCREEN.height - STATUS_BAR - HOME_AREA - navHeight;
    const body = await sharp(source)
        .extract({ left: 0, top: 0, width: 450, height: Math.round(bodyHeight / scale) })
        .resize({ width: SCREEN.width, height: bodyHeight, fit: 'fill', kernel: 'lanczos3' })
        .png()
        .toBuffer();
    const nav = await sharp(source)
        .extract({ left: 0, top: navTop, width: 450, height: 1600 - navTop })
        .resize({ width: SCREEN.width, height: navHeight, fit: 'fill', kernel: 'lanczos3' })
        .png()
        .toBuffer();
    const screen = await screenCanvas('#1a1814', [
        { input: body, left: 0, top: STATUS_BAR },
        { input: nav, left: 0, top: STATUS_BAR + bodyHeight },
    ]);
    await phone(screen, 'mock-animal-detail.webp');
}

async function calendar() {
    const height = Math.round(960 * SCREEN.width / 800);
    const content = await sharp(img('calendar.webp')).resize({ width: SCREEN.width, kernel: 'lanczos3' }).png().toBuffer();
    const screen = await screenCanvas('#1a170f', [{ input: content, left: 0, top: STATUS_BAR }]);
    await phone(screen, 'mock-calendar.webp', SCREEN.top + STATUS_BAR + height + 220);
}

async function weightChart() {
    const margin = 48;
    const width = SCREEN.width - margin * 2;
    const height = Math.round(800 * width / 1200);
    const content = await sharp(img('weight-chart.webp')).resize({ width, kernel: 'lanczos3' }).png().toBuffer();
    const screen = await screenCanvas('#16130d', [{ input: content, left: margin, top: STATUS_BAR + margin }]);
    await phone(screen, 'mock-weight-chart.webp', SCREEN.top + STATUS_BAR + margin + height + 220);
}

(async () => {
    await detail();
    await calendar();
    await weightChart();
})().catch((error) => {
    console.error(error);
    process.exit(1);
});
