/*
 * Side photo (desktop, >= 1400px): the photo is sticky and fills the space
 * between its current top edge and the bottom of the viewport.
 *  - at the top of the page it sits under the header, so it never makes the
 *    page taller than the screen (no scrollbar on short pages);
 *  - while scrolling, the header moves away and the photo grows until it
 *    reaches the full viewport height (minus the 8px gaps).
 * Without JavaScript the CSS fallback (100vh - 16px) applies.
 */
(function () {
    "use strict";

    var photo = document.querySelector(".image-sticky");
    if (!photo) {
        return;
    }

    var desktop = window.matchMedia("(min-width: 1400px)");
    var GAP = 8; /* same value as "top" in the CSS */
    var pending = false;

    function update() {
        pending = false;
        if (!desktop.matches) {
            photo.style.removeProperty("--side-image-height");
            return;
        }
        var top = Math.max(photo.getBoundingClientRect().top, GAP);
        /* floor: avoid a 1px scrollbar caused by sub-pixel layout */
        var height = Math.floor(document.documentElement.clientHeight - top - GAP);
        photo.style.setProperty("--side-image-height", height + "px");
    }

    function schedule() {
        if (!pending) {
            pending = true;
            window.requestAnimationFrame(update);
        }
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    desktop.addEventListener("change", schedule);
    update();
})();
