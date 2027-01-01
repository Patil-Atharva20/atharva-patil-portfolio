(() => {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Credentials", href: "#credentials" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const desktopNavigation = document.getElementById("desktop-navigation");
  const mobileNavigation = document.getElementById("mobile-navigation");
  const menuToggle = document.querySelector(".editorial-menu-toggle");

  if (!(desktopNavigation instanceof HTMLUListElement)
      || !(mobileNavigation instanceof HTMLUListElement)
      || !(menuToggle instanceof HTMLButtonElement)) {
    throw new Error("Editorial navigation markup is incomplete.");
  }

  const renderLinks = (navigation) => {
    const currentPath = window.location.hash || "#home";
    navigation.replaceChildren(...links.map((link) => {
      const item = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      if (currentPath === link.href) {
        anchor.setAttribute("aria-current", "page");
      }
      item.append(anchor);
      return item;
    }));
  };

  const renderNavigation = () => {
    renderLinks(desktopNavigation);
    renderLinks(mobileNavigation);
  };

  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close sections menu" : "Open sections menu");
    mobileNavigation.hidden = !isOpen;
  };

  renderNavigation();
  window.addEventListener("hashchange", renderNavigation);
  window.matchMedia("(max-width: 799px)").addEventListener("change", (event) => {
    if (!event.matches) {
      setMenuOpen(false);
    }
  });

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
})();
