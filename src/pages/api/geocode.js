export default async function handler(req, res) {
  const { query } = req.query;
  if (!query) return res.status(400).json([]);
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5`;
  const resp = await fetch(url, {
    headers: { 'User-Agent': 'navigatemapapp/1.0 (your@email.com)' }
  });
  if (!resp.ok) {
    return res.status(resp.status).json([]);
  }
  const results = await resp.json();
  res.status(200).json(results);
}
