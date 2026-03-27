/**
 * Batch TCGPlayer Price Fetcher
 *
 * Fetch prices for multiple trading cards in one script.
 * Useful for portfolio tracking or store inventory updates.
 *
 * Usage:
 *   node batch_prices.js
 *
 * Get your API key at:
 *   https://rapidapi.com/lulzasaur9192/api/marketplace-price-tracker
 */

const axios = require("axios");

const API_KEY = "YOUR_RAPIDAPI_KEY";
const API_HOST = "marketplace-price-tracker.p.rapidapi.com";
const BASE_URL = `https://${API_HOST}`;

const headers = {
  "X-RapidAPI-Key": API_KEY,
  "X-RapidAPI-Host": API_HOST,
};

// Cards to look up
const cards = [
  "Black Lotus",
  "Charizard Base Set",
  "Blue-Eyes White Dragon LOB",
  "Pikachu Illustrator",
  "Force of Will Alliances",
  "Mox Sapphire",
];

/**
 * Fetch price data for a single card.
 * @param {string} cardName - Card name to search.
 * @returns {Promise<Object>} Price data with name, price, and url.
 */
async function fetchPrice(cardName) {
  const response = await axios.get(`${BASE_URL}/search`, {
    headers,
    params: { query: cardName, marketplace: "tcgplayer" },
    timeout: 30000,
  });

  const results = response.data.results || [];
  if (results.length === 0) {
    return { name: cardName, price: null, url: null };
  }

  const top = results[0];
  return {
    name: top.name || cardName,
    price: top.price,
    url: top.url,
  };
}

/**
 * Fetch prices for all cards with concurrency control.
 * @param {string[]} cardList - Array of card names.
 * @param {number} concurrency - Max concurrent requests.
 * @returns {Promise<Object[]>} Array of price results.
 */
async function batchFetch(cardList, concurrency = 3) {
  const results = [];

  for (let i = 0; i < cardList.length; i += concurrency) {
    const batch = cardList.slice(i, i + concurrency);
    const batchResults = await Promise.all(batch.map(fetchPrice));
    results.push(...batchResults);
  }

  return results;
}

async function main() {
  console.log("=== Batch TCGPlayer Price Fetch ===\n");
  console.log(`Fetching prices for ${cards.length} cards...\n`);

  try {
    const results = await batchFetch(cards);

    let total = 0;
    for (const r of results) {
      if (r.price != null) {
        console.log(`  ${r.name} — $${r.price}`);
        total += parseFloat(r.price);
      } else {
        console.log(`  ${r.name} — not found`);
      }
    }

    console.log(`\nTotal portfolio value: $${total.toFixed(2)}`);
  } catch (err) {
    if (err.response && err.response.status === 403) {
      console.error(
        "API key invalid. Get one at https://rapidapi.com/lulzasaur9192/api/marketplace-price-tracker"
      );
    } else {
      console.error(`Error: ${err.message}`);
    }
    process.exit(1);
  }
}

main();
