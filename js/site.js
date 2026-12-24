// Looping clips load and play only while on screen, and stay on their poster for reduced motion.
(() => {
  const clips = document.querySelectorAll("video[data-loop]");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    clips.forEach((clip) => { if (clip.closest(".clip")) clip.controls = true; });
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { rootMargin: "120px" });
  clips.forEach((clip) => observer.observe(clip));
})();
