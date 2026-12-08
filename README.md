# Сравнение цен AI-моделей и официальных подписок в рублях (2026)

[![Live Data](https://img.shields.io/badge/Живые%20тарифы-обновление%20каждые%206%20ч-2563eb)](https://rullm.org/prices/)
[![Official Subscriptions](https://img.shields.io/badge/Официальные%20подписки-50%20стран%20в%20₽-16a34a)](https://rullm.org/subscriptions/)
[![Gateways](https://img.shields.io/badge/AI%20API%20шлюзов-17%20провайдеров-f59e0b)](https://rullm.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](LICENSE)

Открытый справочник, датасет (JSON / CSV) и CLI-утилита на Node.js и Python для **сравнения цен AI-моделей по API** и **просмотра официальных подписок ChatGPT, Claude, Google AI Gemini и SuperGrok в рублях (₽)** по 50 странам мира.

> **Интерактивная веб-версия с живым обновлением каждые 6 часов:**
> - **Калькулятор токенов и точка безубыточности (API vs подписка):** [rullm.org/calculator/](https://rullm.org/calculator/?utm_source=github&utm_medium=prices-ru)
> - **Официальные подписки в рублях (50 стран, 18 тарифов):** [rullm.org/subscriptions/](https://rullm.org/subscriptions/?utm_source=github&utm_medium=prices-ru)
> - **Сравнение 17 AI API-шлюзов по 1 модели и TTFT-скорости:** [rullm.org/prices/](https://rullm.org/prices/?utm_source=github&utm_medium=prices-ru)
> - **Главный рейтинг шлюзов (OpenAI GPT-4o/5/6.2, Claude, DeepSeek, Gemini):** [rullm.org/](https://rullm.org/?utm_source=github&utm_medium=prices-ru)
> - **Казахская версия репозитория (Қазақша / теңге):** [`kasaraexp/ai-baga-salystyru-zhane-resmi-zhazylymdar-kz`](https://github.com/kasaraexp/ai-baga-salystyru-zhane-resmi-zhazylymdar-kz)

---

## Что внутри этого репозитория

1. **Просмотрщик официальных подписок в рублях** — сравнение тарифов **ChatGPT Plus, ChatGPT Go, ChatGPT Pro 100/200/500, Google AI Plus/Pro/Ultra (Gemini), Claude Pro/Max/Ultra и SuperGrok** по регионам App Store (Филиппины, Бразилия, Индонезия, Турция, Пакистан, США и др.).
2. **Независимое сравнение 17 AI API-шлюзов для России и СНГ** — цены за 1 млн токенов (₽), реальная скорость первого токена (**TTFT**), 3-дневный аптайм, поддержка **СБП**, **закрывающих документов (УПД / ЭДО для ООО и ИП)**, **Prompt Caching** и нативная работа с **Claude Code / Codex CLI / Cursor**.
3. **Готовые CLI-скрипты без зависимостей** (`cli.mjs` и `ai_price_viewer.py`) — мгновенно подтягивают свежий JSON-срез с [`rullm.org/radar-status.json`](https://rullm.org/radar-status.json) с автоматическим оффлайн-фолбеком.
4. **Открытые датасеты для Excel, Python и BI-аналитики** — [`data/official-subscriptions-summary.csv`](data/official-subscriptions-summary.csv), [`data/official-subscriptions-rub.json`](data/official-subscriptions-rub.json), [`data/ai-gateways-17.csv`](data/ai-gateways-17.csv), [`data/ai-gateways-17.json`](data/ai-gateways-17.json).

---

## 1. Официальные подписки AI в рублях (срез 2026-12-07, 1 USD = 83.1739 ₽)

Сколько стоят официальные подписки **ChatGPT Plus / Pro**, **Claude Pro / Max**, **Google AI Gemini** и **SuperGrok** при пересчёте региональных тарифов в рубли:

| Сервис | Тариф | Минимальная цена в мире (₽) | Турция (₽) | США (₽) | Экономия vs США |
|---|---|---:|---:|---:|---:|
| **ChatGPT** (OpenAI) | ChatGPT Plus (1 мес.) | **1 301 ₽** (Филиппины, ₱ 999.00) | 1 634 ₽ | 1 663 ₽ | **−22%** |
| **ChatGPT** (OpenAI) | ChatGPT Go (1 мес.) | **340 ₽** (Индонезия, Rp 75ribu) | 409 ₽ | 665 ₽ | **−49%** |
| **ChatGPT** (OpenAI) | ChatGPT Pro 100 (1 мес.) | **7 673 ₽** (Бразилия, R$ 524,90) | 8 661 ₽ | 8 317 ₽ | **−8%** |
| **ChatGPT** (OpenAI) | ChatGPT Pro 200 (1 мес.) | **13 006 ₽** (Филиппины, ₱ 9,990.00) | 16 342 ₽ | 16 635 ₽ | **−22%** |
| **ChatGPT** (OpenAI) | ChatGPT Pro 500 (1 мес.) | **38 006 ₽** (Бразилия, R$ 2.599,90) | 43 305 ₽ | 41 587 ₽ | **−9%** |
| **Gemini** (Google) | Google AI Pro (5 TB) (1 мес.) | **1 417 ₽** (Бразилия, R$ 96,90) | 1 634 ₽ | 1 663 ₽ | **−15%** |
| **Gemini** (Google) | Google AI Plus (400 GB) (1 мес.) | **365 ₽** (Бразилия, R$ 24,99) | 409 ₽ | 415 ₽ | **−12%** |
| **Gemini** (Google) | Google AI Plus (2 TB) (1 мес.) | **726 ₽** (Чили, $8.990) | 817 ₽ | — | — |
| **Gemini** (Google) | Google AI Plus (200 GB) (1 мес.) | **409 ₽** (Канада, $6.99) | — | — | — |
| **Gemini** (Google) | Google AI Ultra (30 TB) (1 мес.) | **15 493 ₽** (Филиппины, ₱ 11,900.00) | — | 16 634 ₽ | **−7%** |
| **Claude** (Anthropic) | Claude Pro (1 мес.) | **1 477 ₽** (Пакистан, Rs 4,900.00) | 1 634 ₽ | 1 663 ₽ | **−11%** |
| **Claude** (Anthropic) | Claude Max (1 мес.) | **9 063 ₽** (Индонезия, Rp 1,999juta) | 11 439 ₽ | 10 396 ₽ | **−13%** |
| **Claude** (Anthropic) | Claude Ultra (1 мес.) | **18 131 ₽** (Индонезия, Rp 3,999juta) | 21 245 ₽ | 20 793 ₽ | **−13%** |
| **Claude** (Anthropic) | Claude Pro Annual (1 год) | **15 455 ₽** (Египет, EGP 9,999.99) | 19 610 ₽ | 17 882 ₽ | **−14%** |
| **Grok** (xAI) | SuperGrok (1 мес.) | **2 124 ₽** (Турция, ₺1.299,99) | 2 124 ₽ | 2 495 ₽ | **−15%** |
| **Grok** (xAI) | SuperGrok Lite (1 мес.) | **766 ₽** (Индонезия, Rp 169ribu) | 817 ₽ | 832 ₽ | **−8%** |
| **Grok** (xAI) | SuperGrok Plus (1 мес.) | **7 507 ₽** (Пакистан, Rs 24,900.00) | 8 171 ₽ | 8 317 ₽ | **−10%** |
| **Grok** (xAI) | SuperGrok Heavy (1 мес.) | **19 516 ₽** (Филиппины, ₱ 14,990.00) | 21 245 ₽ | 24 952 ₽ | **−22%** |

> Полная интерактивная матрица **по всем 50 странам** с фильтром валют и мгновенным поиском самой выгодной страны доступна на **[rullm.org/subscriptions/](https://rullm.org/subscriptions/)** • Подробная разбивка по регионам: [`docs/official-subscriptions-prices.md`](docs/official-subscriptions-prices.md).

---

## 2. Сравнение 17 AI API-шлюзов для РФ и СНГ (цены за 1 млн входных токенов, ₽)

Актуальное сравнение российских и международных агрегаторов нейросетей по стоимости токенов (**DeepSeek V4.1 Flash**, **GPT-6.2 Sol**, **Claude Opus 5.5**), скорости первого токена (**TTFT**) и способам оплаты:

| # | AI API-шлюз | Балл | TTFT | Аптайм | DeepSeek V4.1 | GPT-6.2 Sol | Claude Opus 5.5 | Оплата |
|---:|---|---:|---:|---:|---:|---:|---:|---|
| 1 | [**Modelseed**](https://rullm.org/review/modelseed/) | **89.4** | 1495 мс | 99.6% | 6,78 ₽ | 5,29 ₽ | 24,37 ₽ | СБП / карты РФ, USDT / РК |
| 2 | [**HydraAI**](https://rullm.org/review/hydraai/) | **85.2** | 1780 мс | 99.1% | 6,60 ₽ | 20,00 ₽ | 188,00 ₽ | СБП / карты РФ, USDT / РК |
| 3 | [**ProxyAPI**](https://rullm.org/review/proxyapi/) | **84.8** | 1950 мс | 99.2% | 26,00 ₽ | 420,00 ₽ | 840,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 4 | [**OpenRouter (USD эталон)**](https://rullm.org/review/openrouter/) | **83.9** | 1620 мс | 99.5% | 1,65 ₽ | 165,00 ₽ | 330,00 ₽ | USDT / РК |
| 5 | [**Polza.ai**](https://rullm.org/review/polza/) | **83.5** | 2200 мс | 98.9% | 22,00 ₽ | 340,00 ₽ | 440,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 6 | [**VseGPT**](https://rullm.org/review/vsegpt/) | **81.2** | 2400 мс | 98.6% | 70,00 ₽ | 150,00 ₽ | 400,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 7 | [**RouterAI**](https://rullm.org/review/routerai/) | **80.4** | 2300 мс | 98.4% | 16,69 ₽ | 216,78 ₽ | 433,57 ₽ | СБП / карты РФ |
| 8 | [**Timeweb Cloud AI**](https://rullm.org/review/timeweb/) | **80.1** | 1920 мс | 99.4% | 28,00 ₽ | 350,00 ₽ | 470,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 9 | [**Cloud.ru Evolution FM**](https://rullm.org/review/cloudru/) | **79.3** | 1850 мс | 99.6% | 34,00 ₽ | 450,00 ₽ | 550,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 10 | [**AITunnel**](https://rullm.org/review/aitunnel/) | **78.1** | 2350 мс | 98.5% | 60,00 ₽ | 390,00 ₽ | 460,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 11 | [**ApiHost**](https://rullm.org/review/apihost/) | **77.6** | 2050 мс | 98.4% | 25,00 ₽ | 290,00 ₽ | 420,00 ₽ | СБП / карты РФ, USDT / РК |
| 12 | [**BotHub**](https://rullm.org/review/bothub/) | **76.9** | 2500 мс | 98.1% | 32,00 ₽ | 380,00 ₽ | 490,00 ₽ | СБП / карты РФ, УПД (ООО/ИП), USDT / РК |
| 13 | [**NeuroAPI**](https://rullm.org/review/neuroapi/) | **76.2** | 2100 мс | 97.8% | 29,00 ₽ | 330,00 ₽ | 450,00 ₽ | СБП / карты РФ, УПД (ООО/ИП), USDT / РК |
| 14 | [**GPTunneL**](https://rullm.org/review/gptunnel/) | **75.4** | 2600 мс | 97.9% | 35,00 ₽ | 410,00 ₽ | 510,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 15 | [**ChadGPT / Chad API**](https://rullm.org/review/chadgpt/) | **74.9** | 2550 мс | 98.2% | 38,00 ₽ | 420,00 ₽ | 530,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 16 | [**GenAPI**](https://rullm.org/review/genapi/) | **74.6** | 2700 мс | 98% | 40,00 ₽ | 430,00 ₽ | 520,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |
| 17 | [**Mitup AI**](https://rullm.org/review/mitup/) | **74.1** | 2650 мс | 98.1% | 36,00 ₽ | 410,00 ₽ | 515,00 ₽ | СБП / карты РФ, УПД (ООО/ИП) |

> Живое сравнение **любой одной модели сразу по 17 шлюзам** (вход / выход / чтение кэша Prompt Caching) и расчёт экономии под ваш объём токенов: **[rullm.org/prices/](https://rullm.org/prices/)** • Детальный разбор всех 17 шлюзов: [`docs/ai-api-gateways-comparison.md`](docs/ai-api-gateways-comparison.md).

---

## 3. Быстрый запуск CLI-просмотрщика цен (Node.js / Python)

Внешние пакеты и API-ключи **не требуются** (чистый Node.js 18+ или Python 3.9+), либо запуск в 1 команду через npm (`npx rullm-prices`):

```bash
# Мгновенный запуск через npm без клонирования репозитория:
npx rullm-prices --subscriptions chatgpt
npx rullm-prices --model deepseek

# Или локально из репозитория:
git clone https://github.com/kasaraexp/ai-sravnenie-cen-modelej-i-podpisok-ru.git
cd ai-sravnenie-cen-modelej-i-podpisok-ru

# 1. Посмотреть самые дешевые страны для официальной подписки ChatGPT / Claude / Gemini / Grok в рублях
node cli.mjs --subscriptions chatgpt
node cli.mjs --subscriptions claude
node cli.mjs --subscriptions all

# 2. Сравнить все 17 AI API-шлюзов по конкретной модели (живой запрос к rullm.org/radar-status.json)
node cli.mjs --model claude
node cli.mjs --model gpt6sol
node cli.mjs --model deepseek

# 3. Отфильтровать шлюзы с оплатой по СБП или с закрывающими документами (УПД для ООО/ИП)
node cli.mjs --gateways --sbp
node cli.mjs --gateways --b2b

# 4. То же самое на Python 3
python3 ai_price_viewer.py --subscriptions all
python3 ai_price_viewer.py --model deepseek
```

---

## 4. Обзоры флагманских моделей, сравнения «лоб в лоб» и гайды (rullm.org)

| Раздел | Полезные страницы на rullm.org |
|---|---|
| **Обзоры AI-моделей** | [GPT-6.2 Astra & Sol](https://rullm.org/models/gpt-6-2-astra-sol/) • [Claude Opus 5.5](https://rullm.org/models/claude-opus-5-5/) • [DeepSeek V4.1 Flash](https://rullm.org/models/deepseek-v4-1-flash/) • [Gemini 4 Carbon/Hydrogen](https://rullm.org/models/gemini-4-neon-carbon-hydrogen/) • [GLM-5.3 Coding](https://rullm.org/models/glm-5-3-coding/) • [Seedream 5 / Seedance 2.5](https://rullm.org/models/seedream-5-seedance-2-5-media/) |
| **Сравнения шлюзов 1-на-1** | [ProxyAPI vs Modelseed](https://rullm.org/vs/proxyapi-vs-modelseed/) • [VseGPT vs Modelseed](https://rullm.org/vs/vsegpt-vs-modelseed/) • [Polza.ai vs Modelseed](https://rullm.org/vs/polza-vs-modelseed/) • [AITunnel vs Modelseed](https://rullm.org/vs/aitunnel-vs-modelseed/) • [ProxyAPI vs VseGPT](https://rullm.org/vs/proxyapi-vs-vsegpt/) • [Polza.ai vs RouterAI](https://rullm.org/vs/polza-vs-routerai/) |
| **Практические гайды** | [Калькулятор токенов ₽/₸](https://rullm.org/calculator/?utm_source=github&utm_medium=prices-ru) • [Цены OpenAI GPT-4o/5/6.2, Claude, DeepSeek, Gemini](https://rullm.org/guides/openai-claude-deepseek-api-prices-rub-2026/?utm_source=github&utm_medium=prices-ru) • [Бесплатные AI API и бонусы](https://rullm.org/guides/free-ai-api-bonuses-2026/?utm_source=github&utm_medium=prices-ru) • [n8n + AI API в рублях](https://rullm.org/guides/n8n-ai-api-gateway-rub-setup/?utm_source=github&utm_medium=prices-ru) • [Свой ChatGPT в Open WebUI](https://rullm.org/guides/open-webui-ai-api-ru-setup/?utm_source=github&utm_medium=prices-ru) • [Cline / Roo Code + Prompt Cache −90%](https://rullm.org/guides/cline-roo-code-api-gateway-ru/?utm_source=github&utm_medium=prices-ru) • [Цены API фото/видео (Flux, Seedream 5, Kling, Veo)](https://rullm.org/guides/multimodal-image-video-ai-api-prices-2026/?utm_source=github&utm_medium=prices-ru) • [Оплата из Казахстана (Kaspi/Halyk/USDT)](https://rullm.org/guides/chatgpt-claude-ai-api-kazakhstan-kaspi-ru/?utm_source=github&utm_medium=prices-ru) • [Бенчмарк TTFT 2026](https://rullm.org/guides/ttft-speed-benchmark-2026/?utm_source=github&utm_medium=prices-ru) • [Оплата в РФ: СБП и УПД](https://rullm.org/guides/pay-ai-api-russia-rub-sbp-upd/?utm_source=github&utm_medium=prices-ru) |
| **Новости и аналитика** | [Новости рынка AI API и моделей](https://rullm.org/news/) • [Рынок AI API в РФ и СНГ 2026](https://rullm.org/news/cis-ai-api-market-rub-kzt-2026-report/) • [Методология рейтинга](https://rullm.org/methodology/) • [Добавить свой AI-шлюз в каталог](https://rullm.org/submit/) |

---

## 5. Частые вопросы (FAQ)

### Сколько стоит официальная подписка ChatGPT Plus и Claude Pro в рублях в 2026 году?
По актуальному курсу ЦБ/FX на 2026-12-07 базовая цена в США составляет **~1 663 ₽/мес** ($19.99) для ChatGPT Plus и Claude Pro. При региональной оплате в странах с более низким тарифом минимальная стоимость начинается от **~1 301 ₽/мес** за ChatGPT Plus (Филиппины), от **~340 ₽/мес** за ChatGPT Go (Индонезия) и от **~1 477 ₽/мес** за Claude Pro (Пакистан). Полный список по 50 странам обновляется на [rullm.org/subscriptions/](https://rullm.org/subscriptions/).

### Что выгоднее: официальная подписка за ~1 660 ₽/мес или оплата API по токенам?
Если вы работаете в чате ежедневно с тяжелыми задачами и не превышаете лимиты сообщений, подписка удобна фиксированной ценой. Но для кодинг-агентов (**Claude Code, Codex CLI, Cursor, OpenCode**), автоматизаций, Telegram-ботов и нерегулярного использования **API с оплатой за токены и Prompt Caching** часто обходится в **2–5 раз дешевле** — при расходе 5–10 млн токенов на DeepSeek V4.1 или GPT-6.2 Sol счёт составляет всего **50–300 ₽/мес**. Посчитать точку безубыточности можно в калькуляторе на [rullm.org/](https://rullm.org/).

### Какие AI API-шлюзы работают с ООО и ИП в России (счёт, УПД, ЭДО)?
Закрывающие документы для юридических лиц и ИП предоставляют **ProxyAPI, Polza.ai, VseGPT, Timeweb Cloud AI, Cloud.ru Evolution FM, AITunnel, BotHub, NeuroAPI, GPTunneL, ChadGPT, GenAPI и Mitup AI**. Подробная инструкция по бухгалтерии и налогам: [Оплата AI API для РФ: СБП, карты и УПД](https://rullm.org/guides/pay-ai-api-russia-rub-sbp-upd/).

### Как добавить свой AI-шлюз или сообщить об изменении тарифов?
Отправьте заявку через открытую форму [rullm.org/submit/](https://rullm.org/submit/) или откройте Issue в этом репозитории.

> Ещё больше ответов на частые запросы (оплата СБП, Prompt Caching, выбор между GPT-6.2 / Claude Opus 5.5 / DeepSeek V4.1): [`docs/faq-seo-guide.md`](docs/faq-seo-guide.md).

---

*Данные синхронизируются с [RULLM.ORG](https://rullm.org/) — независимым навигатором цен на нейросети, AI API-шлюзы и официальные подписки в рублях.*
