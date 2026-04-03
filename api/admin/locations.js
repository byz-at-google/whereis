const { verifyAuth } = require("../_lib/auth");
const { getLocations, setLocations, nextId } = require("../_lib/store");

module.exports = async function handler(req, res) {
  if (!verifyAuth(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const locations = await getLocations();
    locations.sort((a, b) => (b.start_date > a.start_date ? 1 : -1));
    return res.json({ locations });
  }

  if (req.method === "POST") {
    const { city, country, lat, lng, label, start_date, end_date } = req.body;

    if (!city || !country || lat == null || lng == null || !start_date) {
      return res
        .status(400)
        .json({ error: "city, country, lat, lng, and start_date are required" });
    }

    const locations = await getLocations();
    const now = new Date().toISOString();
    const entry = {
      id: await nextId(locations),
      city,
      country,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      label: label || "",
      start_date,
      end_date: end_date || null,
      created_at: now,
      updated_at: now,
    };
    locations.push(entry);
    await setLocations(locations);

    return res.status(201).json({ location: entry });
  }

  return res.status(405).json({ error: "Method not allowed" });
};
