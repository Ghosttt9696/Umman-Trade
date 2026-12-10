#!/usr/bin/env node
// =====================================================================
//  Генератор PDF-документов из текстов сайта (RU / EN / TK)
//  Запуск:  node scripts/build-pdfs.mjs
//  Результат: src/assets/docs/*.pdf (при сборке node build.mjs копируются в docs/assets/docs/)
// =====================================================================

import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';

import site from '../content/site.mjs';
import ru from '../content/ru.mjs';
import en from '../content/en.mjs';
import tk from '../content/tk.mjs';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'docs');
const FONTS_DIR = path.join(ROOT, 'src', 'assets', 'fonts');
const LOGO_URL = pathToFileURL(path.join(ROOT, 'src', 'assets', 'img', 'logo-mark.png')).href;

const LANGS = [ru, en, tk];

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const PDF_COPY = {
  ru: {
    yarnBadge: 'Лабораторный протокол · Контроль качества',
    yarnDocDate: 'Дата протокола: 30.10.2026',
    yarnSubtitle: 'Пряжа C21S (Ne 21) · Пневмомеханическое прядение OE · 100 % хлопок',
    yarnSpecsHead: 'Характеристики продукции',
    yarnTestsHead: 'Результаты лабораторных испытаний',
    paramCol: 'Показатель',
    valCol: 'Значение',
    exportBadge: 'Экспорт хлопка · Лаборатория HVI',
    exportDocDate: 'Актуальная спецификация',
    exportTitle: 'Экспорт хлопковой продукции и контроль качества HVI',
    exportSubtitle: 'Прямые оптовые поставки из Туркменистана с лабораторным контролем волокна',
    exportItemsHead: 'Экспортируемая продукция',
    exportHviNote: 'Протоколы испытаний HVI и товаросопроводительные документы (сертификаты происхождения и качества) предоставляются на каждую отгружаемую партию по запросу.',
    productCol: 'Продукция',
    descCol: 'Описание и применение',
    footerDocsNote: 'Документ сформирован на основании данных предприятия UMMAN TRADE.',
  },
  en: {
    yarnBadge: 'Laboratory Report · Quality Control',
    yarnDocDate: 'Report date: 30.10.2026',
    yarnSubtitle: 'C21S Yarn (Ne 21) · Open-End (OE) Spinning · 100% Cotton',
    yarnSpecsHead: 'Product specifications',
    yarnTestsHead: 'Laboratory test results',
    paramCol: 'Parameter',
    valCol: 'Measured value',
    exportBadge: 'Cotton Export · HVI Laboratory',
    exportDocDate: 'Product & QA overview',
    exportTitle: 'Cotton Export Products & HVI Quality Control',
    exportSubtitle: 'Direct bulk shipments from Turkmenistan backed by in-house HVI fibre testing',
    exportItemsHead: 'Export product range',
    exportHviNote: 'Batch-specific HVI test reports and shipping documents (certificates of origin and quality) are provided for each lot upon request.',
    productCol: 'Product',
    descCol: 'Description & application',
    footerDocsNote: 'Issued by UMMAN TRADE based on enterprise specifications and laboratory records.',
  },
  tk: {
    yarnBadge: 'Barlaghana beýannamasy · Hil gözegçiligi',
    yarnDocDate: 'Beýannamanyň senesi: 30.10.2026',
    yarnSubtitle: 'C21S (Ne 21) ýüplügi · Pnewmomehaniki OE egriş · 100 % pagta',
    yarnSpecsHead: 'Önümiň häsiýetnamalary',
    yarnTestsHead: 'Barlaghana synaglarynyň netijeleri',
    paramCol: 'Görkeziji',
    valCol: 'Netije',
    exportBadge: 'Pagta eksporty · HVI barlaghanasy',
    exportDocDate: 'Önüm we hil pasporty',
    exportTitle: 'Pagta önümleriniň eksporty we HVI hil gözegçiligi',
    exportSubtitle: 'Öz HVI barlaghanamyzyň gözegçiligi bilen Türkmenistandan göni lomaý üpjünçilik',
    exportItemsHead: 'Eksport edilýän önümler',
    exportHviNote: 'Her bir ugradylýan partiýa üçin HVI synag beýannamalary we ugradyş resminamalary (gelip çykyş we hil şahadatnamalary) ýüz tutma boýunça berilýär.',
    productCol: 'Önüm',
    descCol: 'Düşündiriş we ulanylyşy',
    footerDocsNote: 'Resminama UMMAN TRADE kärhanasynyň maglumatlary esasynda taýýarlandy.',
  },
};

function baseStyles() {
  const cyr = pathToFileURL(path.join(FONTS_DIR, 'manrope-cyrillic-wght-normal.woff2')).href;
  const latExt = pathToFileURL(path.join(FONTS_DIR, 'manrope-latin-ext-wght-normal.woff2')).href;
  const lat = pathToFileURL(path.join(FONTS_DIR, 'manrope-latin-wght-normal.woff2')).href;
  return `
    @font-face { font-family: 'Manrope'; font-weight: 200 800; src: url('${cyr}') format('woff2'); unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
    @font-face { font-family: 'Manrope'; font-weight: 200 800; src: url('${latExt}') format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
    @font-face { font-family: 'Manrope'; font-weight: 200 800; src: url('${lat}') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }

    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0;
      width: 210mm; height: 297mm;
      font-family: 'Manrope', system-ui, -apple-system, sans-serif;
      color: #16233a; background: #ffffff;
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }
    .page {
      position: relative;
      display: flex; flex-direction: column;
      width: 210mm; height: 297mm;
      padding: 13mm 15mm 12mm;
      overflow: hidden;
    }
    .top-bar {
      position: absolute; top: 0; left: 0; right: 0; height: 4mm;
      background: linear-gradient(90deg, #1d4579 0%, #1d4579 72%, #c99a45 72%, #c99a45 100%);
    }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; padding-bottom: 10px; margin-bottom: 14px;
      border-bottom: 1px solid #e3e7ee;
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand img { width: 38px; height: 38px; object-fit: contain; }
    .brand-name { display: flex; flex-direction: column; line-height: 1; text-transform: uppercase; font-weight: 800; }
    .brand-l1 { font-size: 16px; letter-spacing: 0.05em; color: #1d4579; }
    .brand-l2 { font-size: 10.5px; letter-spacing: 0.16em; color: #a7792c; margin-top: 3px; }
    .meta { text-align: right; }
    .badge {
      display: inline-block; padding: 4px 10px; border-radius: 999px;
      background: #f4f6fa; border: 1px solid #d7dfec;
      color: #1d4579; font-size: 9.5px; font-weight: 700;
      letter-spacing: 0.06em; text-transform: uppercase;
    }
    .doc-date { margin-top: 5px; font-size: 10px; color: #5b6678; font-weight: 600; }

    .hero { margin-bottom: 14px; }
    .hero h1 {
      margin: 0 0 4px; font-size: 19px; line-height: 1.2;
      font-weight: 800; color: #1d4579; letter-spacing: -0.015em;
    }
    .hero p { margin: 0; font-size: 11px; color: #5b6678; font-weight: 500; }

    .kpi-row {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
      margin-bottom: 14px;
    }
    .kpi {
      padding: 10px 12px; border-radius: 10px;
      background: #f4f6fa; border: 1px solid #e3e7ee;
    }
    .kpi strong {
      display: block; font-size: 14.5px; font-weight: 800;
      color: #1d4579; line-height: 1.15;
    }
    .kpi strong::after {
      content: ''; display: block; width: 22px; height: 2px;
      margin-top: 5px; border-radius: 2px; background: #c99a45;
    }
    .kpi span { display: block; margin-top: 5px; font-size: 9.5px; color: #5b6678; line-height: 1.3; }

    .sec-title {
      margin: 12px 0 7px; font-size: 11px; font-weight: 800;
      letter-spacing: 0.08em; text-transform: uppercase; color: #a7792c;
    }

    table {
      width: 100%; border-collapse: separate; border-spacing: 0;
      border: 1px solid #d7dfec; border-radius: 10px; overflow: hidden;
      font-size: 10.5px;
    }
    thead th {
      background: #1d4579; color: #ffffff;
      text-align: left; padding: 7px 12px; font-weight: 700;
      font-size: 9.5px; letter-spacing: 0.05em; text-transform: uppercase;
    }
    thead th.val { text-align: right; }
    tbody td {
      padding: 6.5px 12px; border-top: 1px solid #e3e7ee; vertical-align: top;
    }
    tbody tr:nth-child(even) td { background: #f8faff; }
    tbody td.key { color: #34425a; font-weight: 600; }
    tbody td.val { text-align: right; font-weight: 700; color: #16233a; white-space: nowrap; }
    tbody td.desc { color: #34425a; font-weight: 500; line-height: 1.4; }

    .specs-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
      margin-bottom: 12px;
    }
    .spec-box {
      padding: 8px 10px; border-radius: 8px;
      border: 1px solid #e3e7ee; background: #ffffff;
    }
    .spec-box small { display: block; font-size: 9px; color: #5b6678; font-weight: 600; margin-bottom: 2px; }
    .spec-box strong { display: block; font-size: 10.5px; color: #16233a; font-weight: 700; line-height: 1.25; }

    .callout {
      margin-top: 12px; padding: 10px 13px; border-radius: 10px;
      background: #fdf9f0; border: 1px solid #e8d5a8; border-left: 3.5px solid #c99a45;
    }
    .callout h3 { margin: 0 0 3px; font-size: 11px; font-weight: 800; color: #1d4579; }
    .callout p { margin: 0; font-size: 10px; color: #34425a; line-height: 1.45; }

    .note {
      margin-top: 10px; padding: 9px 12px; border-radius: 8px;
      background: #f4f6fa; border: 1px solid #e3e7ee;
      font-size: 9.5px; color: #5b6678; line-height: 1.45;
    }

    .spacer { flex: 1; }

    .footer {
      margin-top: 14px; padding-top: 10px; border-top: 1.5px solid #1d4579;
      display: flex; justify-content: space-between; align-items: flex-end; gap: 16px;
      font-size: 9px; color: #5b6678; line-height: 1.45;
    }
    .footer strong { color: #16233a; font-weight: 700; }
    .footer-right { text-align: right; white-space: nowrap; }
    .footer-site { color: #1d4579; font-weight: 800; font-size: 10px; }
  `;
}

function footerHtml(t, copy) {
  const reqs = t.about.requisites.map(([k, v]) => `<strong>${esc(k)}:</strong> ${esc(v)}`).join(' &nbsp;·&nbsp; ');
  return `
    <div class="spacer"></div>
    <footer class="footer">
      <div>
        <div>${reqs}</div>
        <div style="margin-top:3px">${esc(copy.footerDocsNote)}</div>
      </div>
      <div class="footer-right">
        <div class="footer-site">${esc(site.baseUrl.replace(/^https?:\/\//, ''))}</div>
        <div>${esc(site.phone)} &nbsp;·&nbsp; ${esc(site.email)}</div>
        <div>${esc(t.address)}</div>
      </div>
    </footer>`;
}

function headerHtml(badge, docDate) {
  const [first, ...rest] = site.name.split(' ');
  return `
    <div class="top-bar"></div>
    <header class="header">
      <div class="brand">
        <img src="${LOGO_URL}" alt="">
        <div class="brand-name">
          <span class="brand-l1">${esc(first)}</span>
          <span class="brand-l2">${esc(rest.join(' '))}</span>
        </div>
      </div>
      <div class="meta">
        <span class="badge">${esc(badge)}</span>
        <div class="doc-date">${esc(docDate)}</div>
      </div>
    </header>`;
}

function renderYarnPdfHtml(t) {
  const c = PDF_COPY[t.code];
  const y = t.yarn;
  const kpis = y.stats
    .map((s) => `<div class="kpi"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join('');
  const specs = y.specs
    .map(([k, v]) => `<div class="spec-box"><small>${esc(k)}</small><strong>${esc(v)}</strong></div>`)
    .join('');
  const rows = y.tests
    .map(([k, v]) => `<tr><td class="key">${esc(k)}</td><td class="val">${esc(v)}</td></tr>`)
    .join('');

  return `<!doctype html>
<html lang="${t.code}">
<head><meta charset="utf-8"><style>${baseStyles()}</style></head>
<body>
  <div class="page">
    ${headerHtml(c.yarnBadge, c.yarnDocDate)}
    <section class="hero">
      <h1>${esc(y.title)}</h1>
      <p>${esc(c.yarnSubtitle)}</p>
    </section>
    <div class="kpi-row">${kpis}</div>

    <div class="sec-title">${esc(c.yarnSpecsHead)}</div>
    <div class="specs-grid">${specs}</div>

    <div class="sec-title">${esc(c.yarnTestsHead)}</div>
    <table>
      <thead><tr><th>${esc(c.paramCol)}</th><th class="val">${esc(c.valCol)}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="note">${esc(y.testsNote)}</div>
    <div class="callout">
      <h3>${esc(y.labTitle)}</h3>
      <p>${esc(y.labText)}</p>
    </div>
    ${footerHtml(t, c)}
  </div>
</body>
</html>`;
}

function renderExportPdfHtml(t) {
  const c = PDF_COPY[t.code];
  const x = t.export;
  const kpis = [
    ...x.stats,
    { value: 'HVI', label: x.labTitle },
  ]
    .map((s) => `<div class="kpi"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join('');

  const rows = x.items
    .map((it) => `<tr><td class="key" style="width:30%">${esc(it.name)}</td><td class="desc">${esc(it.text)}</td></tr>`)
    .join('');

  return `<!doctype html>
<html lang="${t.code}">
<head><meta charset="utf-8"><style>${baseStyles()}</style></head>
<body>
  <div class="page">
    ${headerHtml(c.exportBadge, c.exportDocDate)}
    <section class="hero">
      <h1>${esc(c.exportTitle)}</h1>
      <p>${esc(c.exportSubtitle)}</p>
    </section>
    <div class="kpi-row">${kpis}</div>

    <div class="callout" style="margin-top:0; margin-bottom:14px;">
      <h3>${esc(x.labTitle)}</h3>
      <p>${esc(x.labText)}</p>
    </div>

    <div class="sec-title">${esc(c.exportItemsHead)}</div>
    <table>
      <thead><tr><th>${esc(c.productCol)}</th><th>${esc(c.descCol)}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="note" style="margin-top:14px;">
      <div>${esc(x.paragraphs[0])}</div>
      <div style="margin-top:6px; color:#16233a; font-weight:600;">${esc(c.exportHviNote)}</div>
    </div>
    ${footerHtml(t, c)}
  </div>
</body>
</html>`;
}

async function htmlToPdf(html, outPdf) {
  const tmpHtml = path.join(os.tmpdir(), `umman-pdf-${process.pid}-${Math.random().toString(36).slice(2)}.html`);
  await fs.writeFile(tmpHtml, html, 'utf8');
  try {
    await execFileAsync('google-chrome', [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPdf}`,
      pathToFileURL(tmpHtml).href,
    ]);
  } finally {
    await fs.rm(tmpHtml, { force: true });
  }
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const jobs = [];
  for (const t of LANGS) {
    jobs.push({
      file: `altyn-pamyk-yarn-lab-report-${t.code}.pdf`,
      html: renderYarnPdfHtml(t),
    });
    jobs.push({
      file: `umman-trade-cotton-hvi-${t.code}.pdf`,
      html: renderExportPdfHtml(t),
    });
  }
  for (const job of jobs) {
    const dest = path.join(OUT_DIR, job.file);
    await htmlToPdf(job.html, dest);
    const stat = await fs.stat(dest);
    console.log(`PDF: src/assets/docs/${job.file} (${Math.round(stat.size / 1024)} KB)`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
