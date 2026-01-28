const observer = new MutationObserver((mutations, obs) => {
    const bar = document.querySelector('.bar_c38106');
    const mainview = document.querySelector('.base__5e434');
    const itemsCont = document.querySelector('div.itemsContainer_ef3116');

    if (bar) bar.remove();
    
    if (mainview && mainview.dataset.fullscreen !== "true") {
        mainview.dataset.fullscreen = "true";
    }

    if (itemsCont) {
        const color = getComputedStyle(itemsCont).color;
        let meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }
        meta.content = color;
    }

    if (!document.querySelector('.bar_c38106') && mainview?.dataset.fullscreen === "true" && itemsCont) {
        obs.disconnect();
    }
});

observer.observe(document.body, { childList: true, subtree: true });