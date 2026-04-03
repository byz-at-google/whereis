const { verifyAuth } = require("../../_lib/auth");
const { getLocations, setLocations } = require("../../_lib/store");

module.exports = async function handler(req, res) {
  if (!verifyAuth(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const id = parseInt(req.query.id, 10);

  if (req.method === "PUT") {
    const { city, country, lat, lng, label, start_date, end_date } = req.body;
    const locations = await getLocations();
    const idx = locations.findIndex((l) => l.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: "Not found" });
    }

    const existing = locations[idx];
    locations[idx] = {
      ...existing,
      city: city ?? existing.city,
      country: country ?? existing.country,
      lat: lat != null ? parseFloat(lat) : existing.lat,
      lng: lng != null ? parseFloat(lng) : existing.lng,
      label: label ?? existing.label,
      start_date: start_date ?? existing.start_date,
      end_date: end_date !== undefined ? end_date : existing.end_date,
      updated_at: new Date().toISOString(),
    };
    await setLocations(locations);

    return res.json({ location: locations[idx] });
  }

  if (req.method === "DELETE") {
    const locations = await getLocations();
    const idx = locations.findIndex((l) => l.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: "Not found" });
    }
    locations.splice(idx, 1);
    await setLocations(locations);
    return res.json({ deleted: true });
  }

  return res.status(405).json({ error: "Method not allowed" });
};
