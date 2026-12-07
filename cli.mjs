#!/usr/bin/env node
/**
 * CLI-инструмент сравнения цен AI-моделей и официальных подписок в рублях
 * Источник живых данных (обновление каждые 6 часов): https://rullm.org/
 * MIT License
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LIVE_RADAR_URL = 'https://rullm.org/radar-status.json';
const SITE_BASE = 'https://rullm.org';
const RUB_TO_KZT = 6;

const localGateways = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'ai-gateways-17.json'), 'utf8'));
const localSubs = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'official-subscriptions-rub.json'), 'utf8'));

function parseArgs(argv) {
  const args = { cmd: 'help', model: 'claude', app: 'chatgpt', sbp: false, b2b: false, kz: false, offline: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--subscriptions' || a === '-s') {
      args.cmd = 'subscriptions';
      if (argv[i + 1] && !argv[i + 1].startsWith('-')) args.app = argv[++i].toLowerCase();
    } else if (a === '--model' || a === '-m') {
      args.cmd = 'model';
      if (argv[i + 1] && !argv[i + 1].startsWith('-')) args.model = argv[++i].toLowerCase();
    } else if (a === '--gateways' || a === '-g') {
      args.cmd = 'gateways';
    } else if (a === '--sbp') {
      args.sbp = true;
    } else if (a === '--b2b') {
      args.b2b = true;
    } else if (a === '--kz' || a === '--usdt') {
      args.kz = true;
    } else if (a === '--offline') {
      args.offline = true;
    } else if (a === '--help' || a === '-h') {
      args.cmd = 'help';
    }
  }
  return args;
}

async function fetchLiveRadar(offline) {
  if (offline) return null;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(LIVE_RADAR_URL, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function showHelp() {
  console.log(`
=== AI-модели: сравнение цен API-шлюзов и официальных подписок (rullm.org) ===

Использование:
  node cli.mjs --subscriptions [chatgpt|gemini|claude|grok|all]   Официальные подписки по странам (₽)
  node cli.mjs --model [claude|gpt6sol|gpt6astra|deepseek|gemini4] Сравнить 17 шлюзов по одной модели
  node cli.mjs --gateways [--sbp] [--b2b] [--kz]                  Рейтинг 17 AI API-шлюзов (TTFT, аптайм)
  node cli.mjs --model claude --offline                           Использовать локальный срез без сети

Интерактивная веб-версия (50 стран, калькулятор токенов, обновление каждые 6 ч):
  https://rullm.org/prices/
  https://rullm.org/subscriptions/
`);
}

function showSubscriptions(appFilter) {
  const apps = appFilter === 'all' ? localSubs.apps : localSubs.apps.filter((a) => a.slug === appFilter);
  if (!apps.length) {
    console.log('Доступные сервисы: chatgpt, gemini, claude, grok, all');
    return;
  }
  console.log(`\nОфициальные подписки AI в рублях (срез: ${localSubs.updated_at}, 1 USD = ${localSubs.fx_usd_rub} ₽)`);
  for (const app of apps) {
    console.log(`\n[${app.name} — ${app.vendor}]`);
    for (const p of app.plans) {
      const top3 = p.regions
        .slice(0, 3)
        .map((r) => `${r.countryCode}: ${Math.round(r.rubPrice)} ₽ (${r.localPrice})`)
        .join(' | ');
      const kztPart = '';
      console.log(
        `  • ${p.label.padEnd(24)} | Мин: ${String(p.minRub).padStart(6)} ₽${kztPart} (${p.minCountryCode}) | US: ${p.usRub ?? '-'} ₽ | −${p.savingsVsUsPct}%`
      );
      console.log(`    Top-3: ${top3}`);
    }
  }
  console.log(`\nПолная интерактивная матрица по 50 странам: ${SITE_BASE}/subscriptions/\n`);
}

const MODEL_MAP = {
  deepseek: { localKey: 'deepseek_v4_1_flash', radarKey: 'deepseek', label: 'DeepSeek V4.1 Flash' },
  gpt6sol: { localKey: 'gpt_6_2_sol', radarKey: 'gpt6sol', label: 'GPT-6.2 Sol' },
  gpt6astra: { localKey: 'gpt_6_2_astra', radarKey: 'gpt6astra', label: 'GPT-6.2 Astra' },
  claude: { localKey: 'claude_opus_5_5', radarKey: 'claude', label: 'Claude Opus 5.5' },
  gemini4: { localKey: 'gemini_4', radarKey: 'gemini4', label: 'Gemini 4' },
};

async function showModel(modelArg, offline) {
  const m = MODEL_MAP[modelArg] || MODEL_MAP.claude;
  const live = await fetchLiveRadar(offline);
  const rows = localGateways.gateways.map((g) => {
    const liveGw = live?.gateways?.[g.slug];
    const liveRate = liveGw?.livePricing?.[m.radarKey];
    const inRub = liveRate?.inRub ?? g.pricing_rub_per_1m_in[m.localKey];
    const outRub = liveRate?.outRub ?? g.pricing_rub_per_1m_out[m.localKey];
    const ttft = liveGw?.ttftMs ?? g.ttft_ms;
    const up = liveGw?.uptime3d ?? g.uptime3d_pct;
    return { name: g.name, slug: g.slug, inRub, outRub, ttft, up, live: Boolean(liveRate) };
  });
  rows.sort((a, b) => a.inRub - b.inRub);
  console.log(
    `\nСравнение 17 AI API-шлюзов по модели: ${m.label} (${live ? 'LIVE ' + live.updated_at : 'LOCAL ' + localGateways.updated_at})`
  );
  console.log('-----------------------------------------------------------------------------------------');
  for (const r of rows) {
    const tag = r.live ? '[LIVE]' : '[SNAP]';
    const kztNote = '';
    console.log(
      `${r.name.padEnd(24)} | In: ${String(r.inRub.toFixed(2)).padStart(7)} ₽${kztNote} | Out: ${String(r.outRub.toFixed(2)).padStart(8)} ₽ | TTFT: ${String(r.ttft).padStart(4)}ms | Up: ${r.up}% ${tag}`
    );
  }
  console.log(`\nИнтерактивный сравнитель и калькулятор токенов: ${SITE_BASE}/prices/\n`);
}

async function showGateways(opts) {
  const live = await fetchLiveRadar(opts.offline);
  let list = [...localGateways.gateways];
  if (opts.sbp) list = list.filter((g) => g.features.sbp);
  if (opts.b2b) list = list.filter((g) => g.features.b2bUpd);
  if (opts.kz) list = list.filter((g) => g.features.usdtKz);
  console.log(`\nРейтинг AI API-шлюзов (${list.length} / ${localGateways.count}) — ${live ? 'LIVE ' + live.updated_at : localGateways.updated_at}`);
  for (const g of list) {
    const ttft = live?.gateways?.[g.slug]?.ttftMs ?? g.ttft_ms;
    const flags = [g.features.sbp ? 'СБП' : '', g.features.b2bUpd ? 'УПД' : '', g.features.usdtKz ? 'USDT/KZ' : '']
      .filter(Boolean)
      .join(', ');
    console.log(
      `  ${String(g.score).padStart(4)} | ${g.name.padEnd(22)} | TTFT ${String(ttft).padStart(4)}ms | DeepSeek ${g.pricing_rub_per_1m_in.deepseek_v4_1_flash} ₽ | ${flags} -> ${g.rullm_review_url}`
    );
  }
  console.log(`\nПолный рейтинг и методология: ${SITE_BASE}/\n`);
}

const args = parseArgs(process.argv.slice(2));
if (args.cmd === 'subscriptions') showSubscriptions(args.app);
else if (args.cmd === 'model') await showModel(args.model, args.offline);
else if (args.cmd === 'gateways') await showGateways(args);
else showHelp();
