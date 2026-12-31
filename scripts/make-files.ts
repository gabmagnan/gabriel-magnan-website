// Makes the resume PDF and the link preview image from the texts of the site.
// Run it after changing content/en.ts: npm run files
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { en } from '../content/en.ts';

const chrome =
  process.env.CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// Read from .env.local so the address is not written in the public code.
const email = process.env.GMAIL_USER;
if (!email) throw new Error('Set GMAIL_USER in .env.local first.');

const portrait = async (size: number) => {
  const image = await sharp('public/portrait.webp')
    .resize(size)
    .jpeg({ quality: 88 })
    .toBuffer();
  return `data:image/jpeg;base64,${image.toString('base64')}`;
};
const rich = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const colours = {
  dialogue: '#0e6875',
  artmajeur: '#bf3a21',
  'gravity-agency': '#9aa0aa',
  'bet-trends': '#f2c14a',
};

const page = (style: string, body: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Gabriel Magnan, resume</title>
<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;700;900&display=block" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Red Hat Display',sans-serif;font-weight:500;-webkit-print-color-adjust:exact}b{font-weight:700}${style}</style>
</head><body>${body}</body></html>`;

const resume = page(
  `@page{size:letter;margin:0}
  body{width:8.5in;height:11in;padding:.45in .55in;color:#131416;font-size:9.3pt;line-height:1.38;display:flex;flex-direction:column}
  header{display:flex;align-items:center;gap:18pt}
  header img{width:62pt;height:62pt;border-radius:50%}
  h1{font-size:27pt;line-height:1;font-weight:900;letter-spacing:-.02em;word-spacing:.1em}
  header p{margin-top:5pt;font-size:12.5pt;font-weight:700}
  header ul{margin-left:auto;text-align:right;list-style:none}
  a{color:inherit;text-decoration:none}
  .intro{margin:13pt 0 3pt}
  h2{font-size:13pt;font-weight:900;letter-spacing:-.01em;margin:9pt 0 5pt}
  article{border-left:4pt solid var(--c);padding-left:11pt;margin-bottom:8pt}
  .top{display:flex;justify-content:space-between;align-items:baseline}
  h3{font-size:10.8pt;font-weight:900}
  article ul{padding-left:11pt;margin-top:2pt}
  .tech{margin-top:2pt;color:#4a4d53;font-size:9pt}
  .cols{display:grid;grid-template-columns:1.25fr 1fr;gap:26pt;margin-top:auto}
  .cols p+p{margin-top:3pt}`,
  `<header><img src="${await portrait(320)}" alt=""><div><h1>Gabriel Magnan</h1><p>Software developer</p></div>
  <ul><li>Montréal, QC</li><li><a href="mailto:${email}">${email}</a></li>
  <li><a href="https://www.linkedin.com/in/gabriel-magnan/">linkedin.com/in/gabriel-magnan</a></li>
  <li><a href="https://www.gabrielmagnan.com">gabrielmagnan.com</a></li></ul></header>
  <p class="intro">${en.about.text.map(rich).join(' ')}</p>
  <h2>${en.experienceTitle}</h2>
  ${en.experiences
    .map(
      (job) => `<article style="--c:${colours[job.id]}">
      <div class="top"><h3>${job.role}, ${job.company}</h3><span>${job.dates}, ${job.place}</span></div>
      <p>${job.lead} <b>${job.metric.value}</b> ${job.metric.label}.</p>
      <ul>${job.rows.map((row) => `<li>${rich(row.text)}</li>`).join('')}</ul>
      <p class="tech">${[...job.technologies.main, ...job.technologies.others].join(', ')}</p></article>`
    )
    .join('')}
  <div class="cols"><section><h2>${en.technologies.title}</h2>${en.technologies.groups
    .map(
      (group) =>
        `<p><b>${group.name}:</b> ${[...group.main, ...group.others].join(', ')}</p>`
    )
    .join('')}</section>
  <section><h2>${en.studies.title}</h2>${en.studies.items
    .map(
      (item) => `<p><b>${item.degree}</b><br>${item.school}, ${item.dates}</p>`
    )
    .join('')}
  <h2>${en.about.languagesTitle}</h2><p>${en.about.languages
    .map((language) => `${language.name} (${language.level.toLowerCase()})`)
    .join(', ')}</p></section></div>`
);

const preview = page(
  `body{width:1200px;height:630px;background:#131416;color:#f5f5f3;display:flex;flex-direction:column;overflow:hidden}
  main{flex:1;display:flex;align-items:center;gap:56px;padding:0 84px}
  img{width:264px;height:264px;border-radius:50%}
  h1{font-size:104px;line-height:.98;font-weight:900;letter-spacing:-.03em}
  p{margin-top:26px;font-size:40px;font-weight:700;color:#c9cbd0}
  footer{display:flex;height:96px}footer i{flex:1}`,
  `<main><img src="${await portrait(528)}" alt=""><div><h1>Gabriel<br>Magnan</h1><p>Software developer in Montréal</p></div></main>
  <footer><i style="background:#0e6875"></i><i style="background:#bf3a21"></i><i style="background:#cdd0d6"></i><i style="background:#f2c14a"></i></footer>`
);

const folder = mkdtempSync(join(tmpdir(), 'gm-files-'));
const run = (name: string, html: string, options: string[]) => {
  const file = join(folder, `${name}.html`);
  writeFileSync(file, html);
  execFileSync(
    chrome,
    [
      '--headless',
      '--disable-gpu',
      '--virtual-time-budget=8000',
      `--user-data-dir=${join(folder, 'chrome')}`,
      ...options,
      `file://${file}`,
    ],
    { stdio: 'ignore', timeout: 40_000 }
  );
};

try {
  run('resume', resume, [
    '--no-pdf-header-footer',
    `--print-to-pdf=${resolve('public/gabriel-magnan-resume.pdf')}`,
  ]);
  run('preview', preview, [
    '--window-size=1200,630',
    '--hide-scrollbars',
    `--screenshot=${resolve('app/opengraph-image.png')}`,
  ]);
} finally {
  rmSync(folder, { recursive: true, force: true });
}
