const { getLocations } = require("./_lib/store");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const locations = await getLocations();
  const today = new Date().toISOString().slice(0, 10);

  // Find entry that covers today
  let loc = locations
    .filter((l) => l.start_date <= today && (!l.end_date || l.end_date >= today))
    .sort((a, b) => (b.start_date > a.start_date ? 1 : -1))[0];

  // Fallback: most recent entry
  if (!loc) {
    loc = [...locations].sort((a, b) =>
      b.start_date > a.start_date ? 1 : -1
    )[0];
  }

  if (!loc) {
    return res.json({ location: null });
  }

  res.json({
    location: {
      city: loc.city,
      country: loc.country,
      lat: loc.lat,
      lng: loc.lng,
      label: loc.label || `${loc.city}, ${loc.country}`,
      start_date: loc.start_date,
      end_date: loc.end_date,
    },
  });
};
