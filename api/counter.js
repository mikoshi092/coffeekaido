export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  res.setHeader("Cache-Control", "no-store");
  if (!url || !token) {
    res.status(500).json({ error: "counter not configured" });
    return;
  }
  try {
    const r = await fetch(url + "/incr/coffeekaido_counter", {
      headers: { Authorization: "Bearer " + token },
    });
    const data = await r.json();
    res.status(200).json({ count: data.result });
  } catch (e) {
    res.status(502).json({ error: "counter unavailable" });
  }
}
