import { api } from "./api.js";
import { renderHero, renderFeatures } from "./components.js";
import { Carousel } from "./carousel.js";

const heroEl = document.getElementById("hero");
const featuresEl = document.getElementById("features");

async function init() {
  try {
    heroEl.innerHTML = "Loading...";
    featuresEl.innerHTML = "Loading...";

    const hero = await api.getHeroContent();
    heroEl.innerHTML = renderHero(hero);

    const features = await api.getFeaturesContent();
    featuresEl.innerHTML = renderFeatures(features);

    const track = document.querySelector(".carousel-track");
    const carousel = new Carousel(track);

    document.getElementById("next").onclick = () => carousel.next();
    document.getElementById("prev").onclick = () => carousel.prev();

  } catch (err) {
    heroEl.innerHTML = `
      <p>Error loading</p>
      <button onclick="location.reload()">Retry</button>
    `;
  }
}

init();