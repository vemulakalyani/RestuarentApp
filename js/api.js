const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchData() {
  await delay(1200);

  const res = await fetch("./data/content.json");

  if (!res.ok) throw new Error("Failed");

  return res.json();
}

export const api = {
  getHeroContent: async () => (await fetchData()).hero,
  getFeaturesContent: async () => (await fetchData()).features,
  getNavigation: async () => ({})
};