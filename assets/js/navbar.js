window.addEventListener("scroll", () => {
    const navbar = document.getElementById("mainNavbar");
    if (navbar) { // Cek apakah navbar ada di halaman tersebut
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
        navbar.classList.remove("navbar-dark");
        navbar.classList.add("navbar-light");
      } else {
        navbar.classList.remove("scrolled");
        navbar.classList.add("navbar-dark");
        navbar.classList.remove("navbar-light");
      }
    }
  });