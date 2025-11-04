export const searchAddress = async (query) => {
  const url = `/api/geocode?query=${encodeURIComponent(query)}`;
  const resp = await fetch(url, {
    headers: { 'User-Agent': 'navigatemapapp/1.0 (your@email.com)' }
  });
  return resp.json();
};
