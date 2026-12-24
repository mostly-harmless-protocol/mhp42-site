(function () {
  var HOLDER_HREF = "#holder-rewards";
  var ITEM_COUNT = 4;

  function logo(kind) {
    var wrap = document.createElement("span");
    wrap.className = "rewards-marquee-logo rewards-marquee-logo-" + kind;
    wrap.setAttribute("aria-hidden", "true");
    if (kind === "stonkfun") {
      var img = document.createElement("img");
      img.src = "/assets/stonkfun-mark.svg";
      img.alt = "";
      img.width = 18;
      img.height = 18;
      wrap.appendChild(img);
    } else {
      wrap.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="151.5 128.75 56.4 36.1" aria-hidden="true"><path fill="currentColor" d="m 151.50333,151.79978 h 31.34488 l -0.2397,-1.70426 h -26.86038 l 19.10497,-18.41508 c 2.61943,-2.61943 7.24533,-0.92319 8.00973,3.25359 1.37316,8.63142 2.46212,17.81806 3.62777,26.65429 0.60331,3.34935 4.1907,4.12679 6.31357,2.00392 l 13.34079,-13.48858 h -17.42013 l 0.23255,1.67431 h 13.19312 l -10.40466,10.48722 c -1.44795,1.44795 -3.1732,1.39699 -3.82612,-1.03973 l -3.63034,-27.0164 v 0 c -0.83426,-4.87133 -6.70725,-7.32661 -10.5822,-3.7827 z"/></svg>';
    }
    return wrap;
  }

  function item() {
    var el = document.createElement("div");
    el.className = "rewards-marquee-item";
    el.appendChild(logo("stonkfun"));

    var copy = document.createElement("span");
    copy.className = "rewards-marquee-copy";

    var kicker = document.createElement("span");
    kicker.className = "rewards-marquee-kicker";
    kicker.textContent = "Holder Rewards · StonkFun";

    var title = document.createElement("span");
    title.className = "rewards-marquee-title";
    title.textContent = "Hold $42 · Earn $NEURALINK pre-stock rewards automatically";

    copy.appendChild(kicker);
    copy.appendChild(title);
    el.appendChild(copy);
    el.appendChild(logo("neuralink"));

    var dot = document.createElement("span");
    dot.className = "rewards-marquee-dot";
    dot.setAttribute("aria-hidden", "true");
    el.appendChild(dot);
    return el;
  }

  function group(hidden) {
    var el = document.createElement("div");
    el.className = "rewards-marquee-group";
    if (hidden) el.setAttribute("aria-hidden", "true");
    for (var i = 0; i < ITEM_COUNT; i += 1) el.appendChild(item());
    return el;
  }

  function removeHeroCard() {
    document.querySelectorAll(".hero-rewards").forEach(function (node) {
      node.remove();
    });
  }

  function mount() {
    removeHeroCard();
    var hero = document.querySelector(".hero");
    if (!hero || document.querySelector(".rewards-marquee")) return;

    var section = document.createElement("section");
    section.className = "rewards-marquee";
    section.setAttribute("aria-label", "Holder Rewards on StonkFun");

    var link = document.createElement("a");
    link.className = "rewards-marquee-link";
    link.href = HOLDER_HREF;
    link.setAttribute(
      "aria-label",
      "Holder Rewards · StonkFun. Hold $42. Earn NEURALINK pre-stock rewards automatically."
    );

    var viewport = document.createElement("div");
    viewport.className = "rewards-marquee-viewport";

    var track = document.createElement("div");
    track.className = "rewards-marquee-track";
    track.appendChild(group(false));
    track.appendChild(group(true));

    viewport.appendChild(track);
    link.appendChild(viewport);
    section.appendChild(link);
    hero.insertAdjacentElement("afterend", section);
  }

  var observer = new MutationObserver(mount);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
