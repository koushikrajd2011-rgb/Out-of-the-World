const camera = document.querySelector(".camera");
const scenes = document.querySelectorAll(".scene");
const tooltip = document.getElementById("planetTooltip");
const warpVideo = document.getElementById("warpVideo");

const names = ["EARTH", "SOLAR SYSTEM", "MILKY WAY", "VIRGO SUPERCLUSTER", "COSMIC WEB", "DEEP UNIVERSE", "BLACK HOLE"];

const locationText = document.getElementById("location");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function updateJourney() {
    const progress = Math.max(0, Math.min(1, scrollY / (document.querySelector(".journey").offsetHeight - innerHeight)));
    const stage = progress * (scenes.length - 1);
    const current = Math.round(stage);

    scenes.forEach((scene, i) => {
        const distance = Math.abs(stage - i);
        scene.style.opacity = Math.max(0, 1 - distance * 2);
        scene.style.transform = `scale(${1 + distance * .06})`;
        scene.classList.toggle("active", i === current);
    });

    locationText.textContent = names[current];
    progressText.textContent = `${String(current + 1).padStart(2, "0")} / 07`;
    progressFill.style.width = `${progress * 100}%`;
}

let lastY = scrollY, lastTime = performance.now(), cooling = false;

window.addEventListener("scroll", () => {
    updateJourney();

    const now = performance.now();
    const speed = Math.abs(scrollY - lastY) / Math.max(now - lastTime, 1);

    if (speed > 1.2 && !cooling) {
        cooling = true;
        warpVideo.currentTime = 0;
        warpVideo.classList.add("playing");
        warpVideo.play().catch(() => {
            warpVideo.classList.remove("playing");
            cooling = false;
        });
    }

    lastY = scrollY;
    lastTime = now;
});

warpVideo.addEventListener("ended", () => {
    warpVideo.classList.remove("playing");
    cooling = false;
});

document.querySelectorAll(".planet").forEach(planet => {
    planet.addEventListener("mouseenter", () => {
        tooltip.innerHTML = `<strong>${planet.dataset.name}</strong><p>${planet.dataset.description}</p>`;
        tooltip.style.display = "block";
    });

    planet.addEventListener("mousemove", e => {
        tooltip.style.left = Math.min(e.clientX + 18, innerWidth - 238) + "px";
        tooltip.style.top = Math.min(e.clientY + 18, innerHeight - 140) + "px";
    });

    planet.addEventListener("mouseleave", () => tooltip.style.display = "none");
});

updateJourney();