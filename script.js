const camera = document.querySelector(".camera");
const scenes = document.querySelectorAll(".scene");
const tooltip = document.getElementById("planetTooltip");
const warpVideo = document.getElementById("fastrvl");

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

function startWarp() {
    if (cooling) return;
    cooling = true;

    warpVideo.pause();
    warpVideo.currentTime = 0;
    warpVideo.playbackRate = 3.5;

    Object.assign(warpVideo.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: "15",
        opacity: "0",
        transform: "scale(1.35)",
        filter: "blur(12px)",
        transition: "opacity .45s, transform .8s, filter .45s"
    });

    warpVideo.classList.add("playing");

    warpVideo.play().then(() => {
        requestAnimationFrame(() => {
            warpVideo.style.opacity = "1";
            warpVideo.style.transform = "scale(1)";
            warpVideo.style.filter = "blur(0)";
        });
    }).catch(() => {
        warpVideo.classList.remove("playing");
        cooling = false;
    });
}

window.addEventListener("scroll", () => {
    updateJourney();

    const now = performance.now();
    const speed = Math.abs(scrollY - lastY) / Math.max(now - lastTime, 1);

    if (speed > 1.2) startWarp();

    lastY = scrollY;
    lastTime = now;
});

warpVideo.addEventListener("timeupdate", () => {
    if (warpVideo.duration) {
        warpVideo.playbackRate = 3.5 + (warpVideo.currentTime / warpVideo.duration) * 3.5;
    }
});

warpVideo.addEventListener("ended", () => {
    warpVideo.style.opacity = "0";
    warpVideo.style.transform = "scale(1.3)";
    warpVideo.style.filter = "blur(14px)";

    setTimeout(() => {
        warpVideo.classList.remove("playing");
        cooling = false;
    }, 450);
});

function showTooltip(item, e) {
    tooltip.innerHTML = `<strong>${item.dataset.name || item.alt}</strong><p>${item.dataset.description}</p>`;
    tooltip.style.display = "block";
    moveTooltip(e);
}

function moveTooltip(e) {
    tooltip.style.left = Math.min(e.clientX + 18, innerWidth - 238) + "px";
    tooltip.style.top = Math.min(e.clientY + 18, innerHeight - 140) + "px";
}

document.querySelectorAll(".scene img, .planet").forEach(item => {
    item.addEventListener("mouseenter", e => showTooltip(item, e));
    item.addEventListener("mousemove", moveTooltip);
    item.addEventListener("mouseleave", () => tooltip.style.display = "none");
});

updateJourney();