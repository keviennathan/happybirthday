(function () {
  window.Components = window.Components || {};

  window.Components.profile = {
    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-profile";

      div.innerHTML = `
        <div class="profile-wrapper">
          <div class="glow"></div>
          <img src="${config.photo}" alt="profile" class="profile-picture" />
        </div>

        <div class="wish">
          <h3 class="wish-hbd">${section.wishTitle || "Happy Birthday!"}</h3>
          <h5 class="wish-text">${section.wishText || ""}</h5>
        </div>
      `;

      // Split wish title letters
      const hbd = div.querySelector(".wish-hbd");
      hbd.innerHTML = hbd.textContent
        .split("")
        .map((ch) => `<span>${ch}</span>`)
        .join("");

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {

      const picture = el.querySelector(".profile-picture");

      // Photo appear
      tl.from(picture, {
        duration: 1,
        scale: 0.4,
        opacity: 0,
        rotation: -10,
        ease: "back.out(1.7)"
      })

      // Floating effect
      .to(picture, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      }, "-=0.5")

      // Glow effect
      .from(el.querySelector(".glow"), {
        duration: 1,
        opacity: 0,
        scale: 0.5
      }, "-=2")

      // Title letters animation
      .from(el.querySelectorAll(".wish-hbd span"), {
        duration: 0.6,
        opacity: 0,
        y: -40,
        scale: 0.8,
        ease: "back.out(2)",
        stagger: 0.05,
      })

      // Color animation
      .to(el.querySelectorAll(".wish-hbd span"), {
        color: "var(--primary)",
        duration: 0.5,
        stagger: 0.03,
      }, "-=0.3")

      // Wish text animation
      .from(el.querySelector(".wish-text"), {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: "power2.out"
      }, "-=0.3");
    },

    exit(tl, el) {
      tl.to(el, {
        duration: 0.6,
        opacity: 0,
        y: 40,
        scale: 0.95
      });
    },
  };
})();