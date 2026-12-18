// Netlify serverless proxy: keeps Affilyflow API key off the public browser.
export default async (request) => {
  const key = process.env.AFFILYFLOW_API_KEY;
  if (!key) return Response.json({ error: "AFFILYFLOW_API_KEY mangler i Netlify environment variables." }, { status: 500 });
  const incoming = new URL(request.url);
  const allowed = new URLSearchParams();
  for (const name of ["query", "market", "category", "brand", "sort", "limit", "cursor", "grouped"]) {
    const value = incoming.searchParams.get(name);
    if (value) allowed.set(name, value);
  }
  if (!allowed.has("limit")) allowed.set("limit", "30");
  if (!allowed.has("market")) allowed.set("market", "DK");
  const upstream = `https://app.affilyflow.com/api/v1/products?${allowed.toString()}`;
  try {
    const response = await fetch(upstream, {
      method: "GET",
      headers: { "Authorization": `Bearer ${key}`, "Accept": "application/json" }
    });
    const body = await response.text();
    let data;
    try { data = JSON.parse(body); } catch { data = { message: body.slice(0, 500) }; }
    if (!response.ok) {
      return Response.json({ error: `Affilyflow API svarede ${response.status}.`, details: data?.message || data?.error || "Kontrollér API-nøgle og programadgang." }, { status: response.status });
    }
    return Response.json(data, { headers: { "Cache-Control": "public, max-age=300" } });
  } catch {
    return Response.json({ error: "Kunne ikke kontakte Affilyflow. Prøv igen om lidt." }, { status: 502 });
  }
};
