/* Progressive enhancement: preserve the browser's native touch scroll and RTL ordering. */
"use strict";
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const makeArrow = (label, dir) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rail-arrow";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (dir < 0 ? "M19 12H5m7-7-7 7 7 7" : "M5 12h14m-7-7 7 7-7 7") + '"/></svg>';
    return button;
  };
  document.querySelectorAll(".horizontal-rail").forEach((rail, index) => {
    const heading = rail.previousElementSibling;
    const link = heading?.querySelector(":scope > a.text-link");
    if (!heading || !link) return;
    rail.id ||= "home-rail-" + (index + 1);
    const label = index === 0 ? "الأعمال" : "المقالات";
    const actions = document.createElement("div");
    actions.className = "rail-actions";
    link.before(actions);
    actions.append(link);
    const controls = document.createElement("div");
    controls.className = "rail-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "التنقل بين " + label);
    const previous = makeArrow(label + " السابقة", 1);
    const next = makeArrow(label + " التالية", -1);
    for (const button of [previous, next]) button.setAttribute("aria-controls", rail.id);
    controls.append(previous, next);
    actions.append(controls);
    const rtl = getComputedStyle(rail).direction === "rtl";
    const distance = () => {
      const card = rail.firstElementChild;
      return (card?.getBoundingClientRect().width || rail.clientWidth * .7) +
        (parseFloat(getComputedStyle(rail).columnGap) || 0);
    };
    const update = () => {
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const position = Math.max(0, Math.min(max, rtl ? -rail.scrollLeft : rail.scrollLeft));
      previous.disabled = position <= 2;
      next.disabled = position >= max - 2;
      controls.hidden = max <= 2;
    };
    let pending = false;
    const scheduledUpdate = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {pending = false; update();});
    };
    const step = logical => {
      rail.scrollBy({left:(rtl ? -logical : logical)*distance(),
        behavior:reduce.matches ? "auto" : "smooth"});
    };
    previous.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    rail.addEventListener("scroll", scheduledUpdate, {passive:true});
    if ("ResizeObserver" in window) new ResizeObserver(scheduledUpdate).observe(rail);
    else window.addEventListener("resize", scheduledUpdate, {passive:true});
    update();

    // Native touch scrolling provides momentum, edge resistance and interruptibility.
    // The pointer handlers below are exclusively for mouse drag.
    let pointer = null, dragging = false, suppressClick = false, startX = 0, startY = 0, initial = 0;
    rail.querySelectorAll("img").forEach(img => {img.draggable = false;});
    rail.addEventListener("dragstart", event => event.preventDefault());
    rail.addEventListener("pointerdown", event => {
      suppressClick = false;
      if (event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary) return;
      pointer = event.pointerId; startX = event.clientX; startY = event.clientY;
      initial = rail.scrollLeft; dragging = false;
    });
    const finish = event => {
      if (pointer === null || (event.pointerId != null && event.pointerId !== pointer)) return;
      const captured = pointer;
      pointer = null;
      rail.classList.remove("is-dragging");
      if (rail.hasPointerCapture(captured)) rail.releasePointerCapture(captured);
      dragging = false; scheduledUpdate();
    };
    window.addEventListener("pointermove", event => {
      if (pointer !== event.pointerId) return;
      const dx = event.clientX - startX, dy = event.clientY - startY;
      if (!dragging) {
        if (Math.abs(dx) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {finish(event);return;}
        dragging = true; suppressClick = true; rail.classList.add("is-dragging");
        try {rail.setPointerCapture(pointer);} catch (_) {}
      }
      event.preventDefault();
      rail.scrollLeft = initial - dx;
    }, {passive:false});
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("blur", finish);
    rail.addEventListener("lostpointercapture", finish);
    rail.addEventListener("click", event => {
      if (suppressClick && event.detail > 0) {
        event.preventDefault(); event.stopPropagation(); suppressClick = false;
      }
    }, true);
    rail.addEventListener("keydown", event => {
      if (event.target !== rail || !["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home" || event.key === "End") {
        const end = rail.scrollWidth-rail.clientWidth;
        rail.scrollTo({left:event.key === "Home" ? 0 : (rtl?-end:end),behavior:"auto"});
      } else {
        rail.scrollBy({left:(event.key==="ArrowRight"?1:-1)*distance(),behavior:"auto"});
      }
    });
  });
})();
