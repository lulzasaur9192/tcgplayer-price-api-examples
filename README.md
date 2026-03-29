# TCGPlayer Price Monitoring Examples

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://python.org)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![RapidAPI](https://img.shields.io/badge/RapidAPI-Marketplace%20Price%20Tracker-blue)](https://rapidapi.com/lulzasaur9192/api/marketplace-price?utm_source=github-readme&utm_medium=readme&utm_campaign=tcgplayer-price-tracker)

Code examples for tracking **TCGPlayer prices**, **Magic the Gathering prices**, **Pokemon TCG prices**, and more using the [Marketplace Price Tracker API](https://rapidapi.com/lulzasaur9192/api/marketplace-price?utm_source=github-readme&utm_medium=readme&utm_campaign=tcgplayer-price-tracker).

Build a **card price tracker**, **price alert bot**, or **TCG arbitrage** tool with these ready-to-run examples.

## Get API Key

1. Go to [Marketplace Price Tracker on RapidAPI](https://rapidapi.com/lulzasaur9192/api/marketplace-price?utm_source=github-readme&utm_medium=readme&utm_campaign=tcgplayer-price-tracker)
2. Subscribe (free tier available)
3. Copy your API key from the dashboard

## Installation

### Python

```bash
pip install requests
```

### Node.js

```bash
npm install axios
```

## Examples

| File | Language | Description |
|------|----------|-------------|
| [basic_price_check.py](examples/basic_price_check.py) | Python | Check current TCGPlayer card prices |
| [price_alert.py](examples/price_alert.py) | Python | Alert when a card drops below a target price |
| [batch_prices.js](examples/batch_prices.js) | Node.js | Fetch prices for multiple cards at once |
| [webhook_setup.js](examples/webhook_setup.js) | Node.js | Set up price change webhooks |

## Quickstart

```python
import requests

response = requests.get(
    "https://marketplace-price-tracker.p.rapidapi.com/search",
    headers={
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
        "X-RapidAPI-Host": "marketplace-price-tracker.p.rapidapi.com"
    },
    params={"query": "Black Lotus", "marketplace": "tcgplayer"}
)

for item in response.json().get("results", []):
    print(f"{item['name']} — ${item['price']}")
```

## Use Cases

- **TCGPlayer API** price monitoring for Magic the Gathering, Pokemon TCG, Yu-Gi-Oh
- **Card price tracker** for personal collections or store inventory
- **Price alert bot** — get notified when cards hit your buy price
- **TCG arbitrage** — compare buylist pricing across marketplaces
- **Portfolio tracking** — monitor collection value over time

## Keywords

TCGPlayer API, trading card prices, Magic the Gathering prices, Pokemon TCG prices, card price tracker, price alert bot, TCG arbitrage, buylist pricing

## License

MIT
