
document.getElementById("header").innerHTML = `

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">

<header class="futuristic-menu">

    <div class="container-menu-container">

        <div class="logo-container">
            <img src="./assets/img/logo.png"
                 alt="Lucas"
                 class="logo-img">
        </div>

        <button class="menu-toggle"
                id="menuToggle"
                aria-label="Abrir menu"
                aria-expanded="false"
                aria-controls="navContainer">

            <span></span>
            <span></span>
            <span></span>

        </button>

        <nav class="nav-container" id="navContainer">

            <ul class="nav-menu">

                <li class="nav-item">
                    <a href="#" class="nav-link active">
                        <span id="nav-home">INÍCIO</span>
                    </a>
                </li>

                <li class="nav-item">
                    <a href="#formacoes" class="nav-link">
                        <span id="nav-education"></span>
                    </a>
                </li>

                <li class="nav-item">
                    <a href="#project" class="nav-link">
                        <span id="nav-about"></span>
                    </a>
                </li>

                <li class="nav-item">
                    <a href="#contacto" class="nav-link">
                        <span id="nav-contact"></span>
                    </a>
                </li>

                <li class="nav-item">

                    <div class="language-selector"
                         aria-label="Escolher idioma">
                        <button type="button" data-language="fr">
                            FR
                        </button>

                        <span>|</span>

                        <button type="button" data-language="en">
                            EN
                        </button>
                        <span>|</span>
                        <button type="button" data-language="pt">
                            PT
                        </button>

                        <span>|</span>

                        

                    </div>

                </li>

            </ul>

        </nav>

    </div>

    <div class="home">

        <h1 id="hero-greeting"></h1>

        <div class="hero-description">
            <h3 id="hero-role"></h3>
        </div>

    </div>

</header>

`;


// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navContainer = document.getElementById("navContainer");

menuToggle.addEventListener("click", function () {

    const isOpen = navContainer.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// FECHAR MENU DEPOIS DE CLICAR NUM LINK

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navContainer.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
