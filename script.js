  const mobileMenu = document.getElementById("mobile-menu");
  const openBtn = document.getElementById("open-menu"); // your hamburger
  const closeLinks = mobileMenu.querySelectorAll("a, button");

  openBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    document.body.style.overflow = mobileMenu.classList.contains("hidden")
      ? ""
      : "hidden";
  });

  // Close menu when any link or button is clicked
  closeLinks.forEach(el => {
    el.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      document.body.style.overflow = "";
    });
  });

    mobileMenu.addEventListener("click", (e) => {
    // If user taps the backdrop (not the inner menu content)
    if (e.target === mobileMenu) {
      mobileMenu.classList.add("hidden");
      document.body.style.overflow = "";
    }
  });

   