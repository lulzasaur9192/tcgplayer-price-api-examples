/**
 * TCGPlayer Price Change Webhook Setup
 *
 * Register a webhook to receive notifications when
 * card prices change beyond a threshold.
 *
 * Usage:
 *   node webhook_setup.js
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
  "Content-Type": "application/json",
};

/**
 * Register a price change webhook.
 * @param {Object} config - Webhook configuration.
 * @param {string} config.callbackUrl - URL to receive POST notifications.
 * @param {string} config.query - Card name to monitor.
 * @param {string} config.marketplace - Marketplace (default: tcgplayer).
 * @param {number} config.threshold - Price change % to trigger (default: 5).
 * @returns {Promise<Object>} Webhook registration response.
 */
async function registerWebhook({ callbackUrl, query, marketplace = "tcgplayer", threshold = 5 }) {
  const response = await axios.post(
    `${BASE_URL}/webhooks`,
    {
      callback_url: callbackUrl,
      query,
      marketplace,
      threshold_percent: threshold,
    },
    { headers, timeout: 30000 }
  );

  return response.data;
}

/**
 * List all registered webhooks.
 * @returns {Promise<Object[]>} Array of webhook registrations.
 */
async function listWebhooks() {
  const response = await axios.get(`${BASE_URL}/webhooks`, {
    headers,
    timeout: 30000,
  });
  return response.data.webhooks || [];
}

/**
 * Delete a webhook by ID.
 * @param {string} webhookId - ID of the webhook to remove.
 * @returns {Promise<void>}
 */
async function deleteWebhook(webhookId) {
  await axios.delete(`${BASE_URL}/webhooks/${webhookId}`, {
    headers,
    timeout: 30000,
  });
}

async function main() {
  console.log("=== TCGPlayer Price Webhook Setup ===\n");

  // Example: Register webhooks for high-value cards
  const monitors = [
    { query: "Black Lotus", threshold: 3 },
    { query: "Charizard Base Set", threshold: 5 },
    { query: "The One Ring", threshold: 10 },
  ];

  const CALLBACK_URL = "https://your-server.com/api/price-webhook";

  try {
    for (const monitor of monitors) {
      console.log(`Registering webhook for "${monitor.query}" (${monitor.threshold}% threshold)...`);

      const result = await registerWebhook({
        callbackUrl: CALLBACK_URL,
        query: monitor.query,
        threshold: monitor.threshold,
      });

      console.log(`  Registered: ${result.id || "ok"}\n`);
    }

    // List all active webhooks
    console.log("Active webhooks:");
    const webhooks = await listWebhooks();
    for (const wh of webhooks) {
      console.log(`  [${wh.id}] ${wh.query} — ${wh.threshold_percent}% threshold`);
    }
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

/*
 * Example webhook payload your server will receive:
 *
 * POST /api/price-webhook
 * {
 *   "event": "price_change",
 *   "query": "Black Lotus",
 *   "marketplace": "tcgplayer",
 *   "previous_price": 5500.00,
 *   "current_price": 5200.00,
 *   "change_percent": -5.45,
 *   "url": "https://tcgplayer.com/...",
 *   "timestamp": "2026-03-27T12:00:00Z"
 * }
 */
