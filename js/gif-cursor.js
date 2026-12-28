(() => {
  const cursor = document.getElementById("gif-cursor");
  if (!cursor) return;
  const root = document.documentElement;

  // hiding the class brings the normal pointer back
  function hide() {
    cursor.style.opacity = "0";
    root.classList.remove("gif-cursor-on");
  }

  function move(e) {
    // decide by what is being used right now, not by the device type
    if (e.pointerType !== "mouse") return hide();
    // if the GIF hasn't loaded (or failed), keep the normal pointer
    if (!cursor.complete || !cursor.naturalWidth) return;

    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    cursor.style.opacity = "1";
    root.classList.add("gif-cursor-on");
  }

  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerdown", move, { passive: true });
  root.addEventListener("pointerleave", hide);
  window.addEventListener("blur", hide);
})();
