#!/usr/bin/env python3
"""
Python CLI для просмотра цен официальных подписок AI и сравнения 17 AI API-шлюзов.
Живые данные (обновление каждые 6 ч): https://rullm.org/
"""

import argparse
import json
import pathlib
import urllib.request

BASE_DIR = pathlib.Path(__file__).resolve().parent
RADAR_URL = "https://rullm.org/radar-status.json"
SITE_BASE = "https://rullm.org"
RUB_TO_KZT = 6


def load_json(rel_path: str):
    return json.loads((BASE_DIR / rel_path).read_text(encoding="utf-8"))


def fetch_live_radar():
    try:
        with urllib.request.urlopen(RADAR_URL, timeout=5) as resp:
            if resp.status == 200:
                return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return None
    return None


def cmd_subscriptions(app_slug: str):
    data = load_json("data/official-subscriptions-rub.json")
    apps = data["apps"] if app_slug == "all" else [a for a in data["apps"] if a["slug"] == app_slug]
    print(f"\nОфициальные подписки AI в рублях ({data['updated_at']}, 1 USD = {data['fx_usd_rub']} ₽)")
    for app in apps:
        print(f"\n[{app['name']} — {app['vendor']}]")
        for p in app["plans"]:
            kzt_str = "" if True else f" (~{round(p['minRub'] * RUB_TO_KZT)} ₸)"
            print(f"  - {p['label']:<24} | min: {p['minRub']:>6} ₽{kzt_str} ({p['minCountryCode']}) | US: {p['usRub']} ₽ | -{p['savingsVsUsPct']}%")
    print(f"\nПолная матрица по 50 странам: {SITE_BASE}/subscriptions/\n")


def cmd_model(model_key: str, offline: bool):
    data = load_json("data/ai-gateways-17.json")
    live = None if offline else fetch_live_radar()
    mapping = {
        "deepseek": ("deepseek_v4_1_flash", "deepseek", "DeepSeek V4.1 Flash"),
        "gpt6sol": ("gpt_6_2_sol", "gpt6sol", "GPT-6.2 Sol"),
        "gpt6astra": ("gpt_6_2_astra", "gpt6astra", "GPT-6.2 Astra"),
        "claude": ("claude_opus_5_5", "claude", "Claude Opus 5.5"),
        "gemini4": ("gemini_4", "gemini4", "Gemini 4"),
    }
    local_k, radar_k, label = mapping.get(model_key, mapping["claude"])
    rows = []
    for g in data["gateways"]:
        lgw = (live or {}).get("gateways", {}).get(g["slug"], {})
        lprice = (lgw.get("livePricing") or {}).get(radar_k) or {}
        in_rub = lprice.get("inRub", g["pricing_rub_per_1m_in"][local_k])
        out_rub = lprice.get("outRub", g["pricing_rub_per_1m_out"][local_k])
        ttft = lgw.get("ttftMs", g["ttft_ms"])
        rows.append((in_rub, out_rub, ttft, g["name"], bool(lprice)))
    rows.sort(key=lambda x: x[0])
    print(f"\nСравнение 17 шлюзов по модели: {label}")
    for in_rub, out_rub, ttft, name, is_live in rows:
        tag = "[LIVE]" if is_live else "[SNAP]"
        print(f"  {name:<24} | In: {in_rub:>7.2f} ₽ | Out: {out_rub:>8.2f} ₽ | TTFT: {ttft:>4}ms {tag}")
    print(f"\nИнтерактивное сравнение: {SITE_BASE}/prices/\n")


def main():
    parser = argparse.ArgumentParser(description="RULLM.ORG AI Price & Subscriptions Viewer")
    parser.add_argument("--subscriptions", "-s", nargs="?", const="all", help="chatgpt|gemini|claude|grok|all")
    parser.add_argument("--model", "-m", help="claude|gpt6sol|gpt6astra|deepseek|gemini4")
    parser.add_argument("--offline", action="store_true", help="Use local snapshot without HTTP")
    args = parser.parse_args()
    if args.subscriptions:
        cmd_subscriptions(args.subscriptions.lower())
    elif args.model:
        cmd_model(args.model.lower(), args.offline)
    else:
        cmd_subscriptions("all")


if __name__ == "__main__":
    main()
