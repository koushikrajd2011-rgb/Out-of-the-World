const journey = document.querySelector(".journey");
const camera = document.querySelector(".camera");
const scenes = document.querySelectorAll(".scene");

const locationText = document.getElementById("location");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const tooltip = document.getElementById("planetTooltip");

const sceneNames = [
    "EARTH",
    "SOLAR SYSTEM",
    "MILKY WAY",
    "VIRGO SUPERCLUSTER",
    "COSMIC WEB",
    "DEEP UNIVERSE",
    "BLACK HOLE"
];

let lastScroll = window.scrollY;
let lastTime = performance.now();
let warpCooldown = false;

function updateJourney() {
    const scrollable = journey.offsetHeight - window.innerHeight;

    const progress = Math.max(
        0,
        Math.min(1, window.scrollY / scrollable)
    );

    const stage = progress * (scenes.length - 1);
    const currentScene = Math.round(stage);

    scenes.forEach((scene, index) => {
        const distance = Math.abs(stage - index);

        scene.style.opacity = Math.max(0, 1 - distance * 2);
        scene.style.transform = `scale(${1 + distance * 0.06})`;

        if (index === currentScene) {
            scene.classList.add("active");
        } else {
            scene.classList.remove("active");
        }
    });

    locationText.textContent = sceneNames[currentScene];

    progressText.textContent =
        String(currentScene + 1).padStart(2, "0") +
        " / " +
        String(scenes.length).padStart(2, "0");

    progressFill.style.width = `${progress * 100}%`;
}

function triggerWarp() {
    if (warpCooldown) return;

    warpCooldown = true;
    camera.classList.remove("warping");

    void camera.offsetWidth;

    camera.classList.add("warping");

    setTimeout(() => {
        camera.classList.remove("warping");
        warpCooldown = false;
    }, 600);
}

window.addEventListener("scroll", () => {
    updateJourney();

    const now = performance.now();
    const currentScroll = window.scrollY;

    const distance = Math.abs(currentScroll - lastScroll);
    const elapsed = now - lastTime;

    const speed = distance / Math.max(elapsed, 1);

    if (distance > 100 && speed > 1.2) {
        triggerWarp();
    }

    lastScroll = currentScroll;
    lastTime = now;
});

document.querySelectorAll(".planet").forEach(planet => {

    planet.addEventListener("mouseenter", () => {
        tooltip.innerHTML = `
            <strong>${planet.dataset.name}</strong>
            <p>${planet.dataset.description}</p>
        `;

        tooltip.style.display = "block";
    });

    planet.addEventListener("mousemove", event => {
        let x = event.clientX + 18;
        let y = event.clientY + 18;

        // Keep the box inside the screen
        if (x + 220 > window.innerWidth) {
            x = event.clientX - 238;
        }

        if (y + 120 > window.innerHeight) {
            y = event.clientY - 130;
        }

        tooltip.style.left = x + "px";
        tooltip.style.top = y + "px";
    });

    planet.addEventListener("mouseleave", () => {
        tooltip.style.display = "none";
    });

});