#!/usr/bin/env node
/**
 * Syncs live 6-hour pricing, TTFT latency, and 3-day uptime from https://rullm.org/radar-status.json
 * into data/ai-gateways-17.json and data/ai-gateways-17.csv.
 * Falls back gracefully without modifying files if the upstream feed is unreachable.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GW_JSON_PATH = path.join(ROOT, 'data', 'ai-gateways-17.json');
const GW_CSV_PATH = path.join(ROOT, 'data', 'ai-gateways-17.csv');
const RADAR_SNAPSHOT_PATH = path.join(ROOT, 'data', 'live-radar-snapshot.json');
const RADAR_URL = 'https://rullm.org/radar-status.json';

function csvEsc(v) {
  const s = String(v ?? '');
  return /["\n,]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function main() {
  const res = await fetch(RADAR_URL, { headers: { 'User-Agent': 'rullm-github-sync/1.0' } });
  if (!res.ok) throw new Error(`Upstream returned HTTP ${res.status}`);
  const radar = await res.json();
  if (!radar || !radar.gateways || !radar.updated_at) {
    throw new Error('Unexpected radar payload shape');
  }

  const gwData = JSON.parse(fs.readFileSync(GW_JSON_PATH, 'utf8'));
  const modelMap = [
    ['deepseek_v4_1_flash', 'deepseek'],
    ['gpt_6_2_sol', 'gpt6sol'],
    ['gpt_6_2_astra', 'gpt6astra'],
    ['claude_opus_5_5', 'claude'],
    ['gemini_4', 'gemini4'],
  ];

  let updatedGateways = 0;
  for (const g of gwData.gateways) {
    const live = radar.gateways[g.slug];
    if (!live) continue;
    if (typeof live.ttftMs === 'number' && live.ttftMs > 0) g.ttft_ms = live.ttftMs;
    if (typeof live.uptime3d === 'number' && live.uptime3d > 0) g.uptime3d_pct = live.uptime3d;
    if (live.livePricing) {
      for (const [localKey, radarKey] of modelMap) {
        const rate = live.livePricing[radarKey];
        if (rate && typeof rate.inRub === 'number' && rate.inRub > 0) {
          g.pricing_rub_per_1m_in[localKey] = rate.inRub;
        }
        if (rate && typeof rate.outRub === 'number' && rate.outRub > 0) {
          g.pricing_rub_per_1m_out[localKey] = rate.outRub;
        }
      }
      updatedGateways++;
    }
  }

  gwData.updated_at = radar.updated_at.slice(0, 10);
  gwData.last_radar_sync_utc = radar.updated_at;
  gwData.fx_rub_per_usd = radar.fx_rub_per_usd;

  fs.writeFileSync(GW_JSON_PATH, JSON.stringify(gwData, null, 2) + '\n', 'utf8');
  fs.writeFileSync(RADAR_SNAPSHOT_PATH, JSON.stringify(radar, null, 2) + '\n', 'utf8');

  const header = ["Шлюз","Рейтинг","TTFT (мс)","Аптайм 3д (%)","DeepSeek V4.1 (₽/1M in)","GPT-6.2 Sol (₽/1M in)","GPT-6.2 Astra (₽/1M in)","Claude Opus 5.5 (₽/1M in)","Gemini 4 (₽/1M in)","СБП РФ","УПД ООО/ИП","USDT/РК","Prompt Cache","Обзор на rullm.org"];
  const rows = [header.map(csvEsc).join(',')];
  for (const g of gwData.gateways) {
    rows.push(
      [
        g.name,
        g.score,
        g.ttft_ms,
        g.uptime3d_pct,
        g.pricing_rub_per_1m_in.deepseek_v4_1_flash,
        g.pricing_rub_per_1m_in.gpt_6_2_sol,
        g.pricing_rub_per_1m_in.gpt_6_2_astra,
        g.pricing_rub_per_1m_in.claude_opus_5_5,
        g.pricing_rub_per_1m_in.gemini_4,
        g.features.sbp ? 'Да' : 'Нет',
        g.features.b2bUpd ? 'Да' : 'Нет',
        g.features.usdtKz ? 'Да' : 'Нет',
        g.features.promptCaching,
        g.rullm_review_url,
      ]
        .map(csvEsc)
        .join(',')
    );
  }
  fs.writeFileSync(GW_CSV_PATH, '\uFEFF' + rows.join('\n') + '\n', 'utf8');
  console.log(`Synced ${updatedGateways} live-API gateways from rullm.org (${radar.updated_at})`);
}

main().catch((err) => {
  console.error('Sync skipped:', err.message);
  process.exit(0);
});
