// Animate clouds: reset position after going off-screen
document.querySelectorAll(".cloud").forEach((cloud) => {
  cloud.addEventListener("animationiteration", () => {
    const newTop = Math.random() * 30 + 10; // between 10% and 40%
    const newDelay = Math.random() * 30; // random delay
    cloud.style.top = `${newTop}%`;
    cloud.style.animationDelay = `${newDelay}s`;
  });
});

// Add interactive floating effect to characters
document.querySelectorAll(".character").forEach((char, index) => {
  const float = () => {
    char.animate(
      [
        { transform: "translateY(0px)" },
        { transform: "translateY(-10px)" },
        { transform: "translateY(0px)" },
      ],
      {
        duration: 3000 + index * 500,
        iterations: Infinity,
        easing: "ease-in-out",
      }
    );
  };
  float();
});

let hasPlayedAudio = false;

window.addEventListener(
  "click",
  () => {
    if (hasPlayedAudio) return;

    const audio = document.getElementById("bg-audio");
    audio
      .play()
      .then(() => {
        hasPlayedAudio = true;
      })
      .catch((err) => {
        console.warn("Autoplay blocked:", err);
      });
  },
  { once: false }
); // still listen to other clicks, just ignore them

// Public visitor count from visits.apoorvdarshan.com, shown in the hero's top-right corner.
// Runs only on the deployed site and counts this browser at most once a day (UTC);
// if the count can't be loaded, nothing is shown.
const VISITS_URL = "https://visits.apoorvdarshan.com/v1/redbull";
const VISIT_DAY_KEY = "redbull:visit-day";

function loadVisits(onCount) {
  if (
    location.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }
  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      const visits = data && data.visits;
      if (typeof visits !== "number" || !Number.isFinite(visits) || visits <= 0) {
        return;
      }
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      onCount(visits);
    })
    .catch(() => {});
}

function formatVisits(n) {
  return (
    new Intl.NumberFormat("en-US").format(n) +
    (n === 1 ? " visitor" : " visitors")
  );
}

const visitCount = document.getElementById("visitCount");
if (visitCount) {
  loadVisits((visits) => {
    visitCount.textContent = formatVisits(visits);
    visitCount.hidden = false;
  });
}
