// Sparkle trail
(() => {
  const colour = "#FF87F4";
  const max = 25; // most sparkles on screen at once
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let active = 0;
  let count = 0;
  let last = 0;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || active >= max) return;
      if (e.timeStamp - last < 40) return;
      last = e.timeStamp;

      const star = document.createElement("div");
      const line = `linear-gradient(${colour}, ${colour}) center`;
      // fixed: sparkles can never stretch the page or cause scrollbars
      star.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:5px;height:5px;pointer-events:none;z-index:9998;background:${line}/5px 1px no-repeat,${line}/1px 5px no-repeat;`;
      document.body.appendChild(star);
      active++;

      const drift = ((count++ % 5) - 2) * 20;
      star.animate(
        [
          { transform: "translate(0, 0) scale(1.5)" },
          {
            transform: `translate(${drift / 2}px, 60px) scale(0.7)`,
            offset: 0.5,
          },
          { transform: `translate(${drift}px, 130px) scale(0.3)` },
        ],
        { duration: 2000, easing: "linear" }
      ).onfinish = () => {
        star.remove();
        active--;
      };
    },
    { passive: true }
  );
})();
