(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const projectImages = {
    "ocean.html": [".ocean-cover", "#ocean-hero-image"],
    "shiraze.html": [".shiraze-cover", "#shiraze-hero-image"],
  };

  function pageName(url) {
    return new URL(url).pathname.split("/").pop() || "index.html";
  }

  function pairCover(viewTransition, otherUrl) {
    if (!viewTransition) return;
    if (reducedMotion.matches) {
      viewTransition.skipTransition();
      return;
    }
    if (!otherUrl) return;

    const currentPage = pageName(location.href);
    const otherPage = pageName(otherUrl);
    const leavingHome = currentPage === "index.html";
    if (!leavingHome && otherPage !== "index.html") return;

    const selectors = projectImages[leavingHome ? otherPage : currentPage];
    const cover = selectors && document.querySelector(selectors[leavingHome ? 0 : 1]);
    if (!cover) return;

    cover.style.viewTransitionName = "portfolio-cover";
    const restore = () => { cover.style.viewTransitionName = ""; };
    viewTransition.finished.then(restore, restore);
  }

  window.addEventListener("pageswap", (event) => {
    pairCover(event.viewTransition, event.activation?.entry?.url);
  });

  window.addEventListener("pagereveal", (event) => {
    pairCover(event.viewTransition, window.navigation?.activation?.from?.url);
  });

  const sectionLinks = [...document.querySelectorAll(".contents a[href^='#']")]
    .map((link) => ({
      link,
      heading: document.getElementById(link.hash.slice(1)),
    }))
    .filter(({ heading }) => heading);

  if (sectionLinks.length) {
    let frame;
    function updateSection() {
      frame = undefined;
      const readingLine = innerHeight * 0.35;
      let current = null;
      for (const { link, heading } of sectionLinks) {
        if (heading.getBoundingClientRect().top <= readingLine) current = link;
      }
      for (const { link } of sectionLinks) {
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }

    function queueSectionUpdate() {
      frame ??= requestAnimationFrame(updateSection);
    }

    addEventListener("scroll", queueSectionUpdate, { passive: true });
    addEventListener("resize", queueSectionUpdate);
    addEventListener("load", queueSectionUpdate);
    updateSection();
  }

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!reducedMotion.matches) entry.target.classList.add("enter-on-scroll");
      }
    });
    const sections = document.querySelectorAll(".project, .about, .resume-section, .copy");
    for (const section of sections) {
      if (section.getBoundingClientRect().top >= innerHeight) observer.observe(section);
    }
  }
})();
