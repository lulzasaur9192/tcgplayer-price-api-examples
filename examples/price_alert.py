"""
TCGPlayer Price Alert Bot

Monitor card prices and print an alert when a card drops
below your target price. Run on a cron or loop to catch deals.

Usage:
    python price_alert.py

Get your API key at:
    https://rapidapi.com/lulzasaur9192/api/marketplace-price-tracker
"""

import requests
import time
import sys

API_KEY = "YOUR_RAPIDAPI_KEY"
API_HOST = "marketplace-price-tracker.p.rapidapi.com"
BASE_URL = f"https://{API_HOST}"

HEADERS = {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": API_HOST,
}

# Cards to watch: { "card name": target_price_usd }
WATCHLIST = {
    "Ragavan Nimble Pilferer": 50.00,
    "Charizard VMAX": 80.00,
    "The One Ring": 40.00,
    "Mox Diamond": 300.00,
}

CHECK_INTERVAL = 3600  # seconds between checks (1 hour)


def get_lowest_price(card_name):
    """
    Fetch the lowest available price for a card on TCGPlayer.

    Args:
        card_name: Card name to search.

    Returns:
        Tuple of (price, listing_url) or (None, None) if not found.
    """
    response = requests.get(
        f"{BASE_URL}/search",
        headers=HEADERS,
        params={"query": card_name, "marketplace": "tcgplayer"},
        timeout=30,
    )
    response.raise_for_status()

    results = response.json().get("results", [])
    if not results:
        return None, None

    # Find the lowest priced listing
    lowest = min(results, key=lambda r: float(r.get("price", 999999)))
    return float(lowest.get("price", 0)), lowest.get("url", "")


def check_watchlist():
    """Check all cards in the watchlist against target prices."""
    print(f"\n[{time.strftime('%Y-%m-%d %H:%M:%S')}] Checking prices...\n")
    alerts = []

    for card, target in WATCHLIST.items():
        try:
            price, url = get_lowest_price(card)
            if price is None:
                print(f"  {card}: not found")
                continue

            status = "BUY!" if price <= target else "waiting"
            print(f"  {card}: ${price:.2f} (target: ${target:.2f}) [{status}]")

            if price <= target:
                alerts.append({
                    "card": card,
                    "price": price,
                    "target": target,
                    "url": url,
                })
        except requests.exceptions.RequestException as e:
            print(f"  {card}: error — {e}")

    return alerts


def main():
    print("=== TCGPlayer Price Alert Bot ===")
    print(f"Watching {len(WATCHLIST)} cards\n")

    for card, target in WATCHLIST.items():
        print(f"  {card} — alert below ${target:.2f}")

    while True:
        alerts = check_watchlist()

        if alerts:
            print("\n*** PRICE ALERTS ***")
            for a in alerts:
                print(f"  {a['card']} is ${a['price']:.2f} (target ${a['target']:.2f})")
                print(f"    {a['url']}")
            # In production, send notification via email/Discord/Slack here
            print("***\n")

        print(f"Next check in {CHECK_INTERVAL}s...")
        try:
            time.sleep(CHECK_INTERVAL)
        except KeyboardInterrupt:
            print("\nStopped.")
            sys.exit(0)


if __name__ == "__main__":
    main()
