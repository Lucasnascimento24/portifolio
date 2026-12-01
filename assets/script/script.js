

//Menu Hamburguer que faz abrir e fechar 
  const menuToggle = document.getElementById("menuToggle");
  const navContainer = document.getElementById("navContainer");

  menuToggle.addEventListener("click", () => {
    const isOpen = navContainer.classList.toggle("active");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Fecha o menu ao clicar em um link (mobile)
  document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navContainer.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
