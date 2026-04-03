const { Redis } = require("@upstash/redis");

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

const LOCATIONS_KEY = "whereis:locations";

async function getLocations() {
  const data = await redis.get(LOCATIONS_KEY);
  return data || [];
}

async function setLocations(locations) {
  await redis.set(LOCATIONS_KEY, locations);
}

async function nextId(locations) {
  if (locations.length === 0) return 1;
  return Math.max(...locations.map((l) => l.id)) + 1;
}

module.exports = { getLocations, setLocations, nextId };
