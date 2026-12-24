// Fits the generated Slice report to the page: full height, rounded corners, no second title.
(() => {
  const frame = document.querySelector("#slice-demo");
  const LOOK = `
    .topbar { display:none; }
    .timeline-section,.flame-section,fieldset,.summary>div { border-radius:24px; }
    .timeline-scroll,#flame,.thread-list,.tooltip,.population h2,.viewer-error { border-radius:16px; }
    #flame { overflow:hidden; }
    button,select,.range-input,.search input,#time-label,.thread-picker summary { border-radius:12px; }
    .population h2 { overflow-wrap:anywhere; }
    @media (max-width:620px) {
      .section-heading { align-items:stretch; flex-direction:column; }
      #time-label,legend { flex-wrap:wrap; white-space:normal; }
    }`;

  const fit = () => {
    const height = frame.contentDocument.querySelector("main")?.offsetHeight;
    if (height) frame.style.height = `${height}px`;
  };
  const setUp = () => {
    const doc = frame.contentDocument;
    const main = doc?.querySelector("main");
    if (!main || doc.querySelector("#site-look")) return;
    const style = doc.createElement("style");
    style.id = "site-look";
    style.textContent = LOOK;
    doc.head.append(style);
    new ResizeObserver(fit).observe(main);
    fit();
  };
  frame.addEventListener("load", setUp);
  if (frame.contentDocument?.readyState === "complete") setUp();
})();
