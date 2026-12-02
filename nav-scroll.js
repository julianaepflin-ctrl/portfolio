const navigationBars = document.querySelectorAll(".site-nav");
let lastDirectionChangeY = window.scrollY;

if (window.scrollY > 50) {
  navigationBars.forEach((bar) => bar.classList.add("is-hidden"));
}

window.addEventListener(
  "scroll",
  () => {
    const currentY = window.scrollY;

    if (currentY <= 8) {
      navigationBars.forEach((bar) => {
        bar.classList.remove("is-hidden", "is-scrolling-up");
      });
      lastDirectionChangeY = currentY;
      return;
    }

    const distance = currentY - lastDirectionChangeY;
    if (distance > 8) {
      navigationBars.forEach((bar) => {
        bar.classList.add("is-hidden");
        bar.classList.remove("is-scrolling-up");
      });
      lastDirectionChangeY = currentY;
    } else if (distance < -8) {
      navigationBars.forEach((bar) => {
        bar.classList.remove("is-hidden");
        bar.classList.add("is-scrolling-up");
      });
      lastDirectionChangeY = currentY;
    }
  },
  { passive: true }
);
