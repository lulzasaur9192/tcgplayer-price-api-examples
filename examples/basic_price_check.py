"""
Basic TCGPlayer Price Check

Look up current market prices for trading cards on TCGPlayer
using the Marketplace Price Tracker API.

Usage:
    python basic_price_check.py

Get your API key at:
    https://rapidapi.com/lulzasaur9192/api/marketplace-price-tracker
"""

import requests
import sys

API_KEY = "YOUR_RAPIDAPI_KEY"
API_HOST = "marketplace-price-tracker.p.rapidapi.com"
BASE_URL = f"https://{API_HOST}"

HEADERS = {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": API_HOST,
}


def check_price(card_name, marketplace="tcgplayer"):
    """
    Look up the current price for a trading card.

    Args:
        card_name: Name of the card to search for.
        marketplace: Marketplace to search (default: tcgplayer).

    Returns:
        List of matching results with prices.
    """
    response = requests.get(
        f"{BASE_URL}/search",
        headers=HEADERS,
        params={"query": card_name, "marketplace": marketplace},
        timeout=30,
    )
    response.raise_for_status()
    return response.json().get("results", [])


def format_price(result):
    """Format a single result for display."""
    name = result.get("name", "Unknown")
    price = result.get("price", "N/A")
    condition = result.get("condition", "")
    url = result.get("url", "")
    return f"  {name} ({condition}) — ${price}  {url}"


def main():
    cards = [
        "Black Lotus",
        "Charizard Base Set",
        "Blue-Eyes White Dragon",
    ]

    print("=== TCGPlayer Price Check ===\n")

    for card in cards:
        print(f"Searching: {card}")
        try:
            results = check_price(card)
            if not results:
                print("  No results found.\n")
                continue
            for r in results[:3]:
                print(format_price(r))
            print()
        except requests.exceptions.HTTPError as e:
            print(f"  API error: {e}")
            if e.response.status_code == 403:
                print("  Check your API key at https://rapidapi.com/lulzasaur9192/api/marketplace-price-tracker")
            sys.exit(1)
        except requests.exceptions.RequestException as e:
            print(f"  Request failed: {e}")
            sys.exit(1)


if __name__ == "__main__":
    main()
