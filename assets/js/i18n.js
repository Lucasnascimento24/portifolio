
const supportedLanguages = ["pt", "fr", "en"];
const translations = {};

async function loadLanguage(language) {
    if (!supportedLanguages.includes(language)) {
        language = "pt";
    }

    try {
        // Carregar JSON apenas uma vez
        if (!translations[language]) {
            const response = await fetch(`./locales/${language}.json`);

            if (!response.ok) {
                throw new Error(`Erro ao carregar ${language}.json`);
            }

            translations[language] = await response.json();
        }

        const content = translations[language];

        // Atualizar idioma e título da página
        document.documentElement.lang = language;
        document.title = content.pageTitle;

        // Traduzir elementos identificados por ID
        Object.entries(content.elements).forEach(([id, text]) => {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = text;
            }
        });

        // Traduzir elementos repetidos identificados por classe
        Object.entries(content.classes || {}).forEach(([className, text]) => {
            document.querySelectorAll(`.${className}`).forEach(element => {
                element.textContent = text;
            });
        });

        // Atualizar seletor de idioma
        document.querySelectorAll("[data-language]").forEach(button => {
            const selected = button.dataset.language === language;

            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", selected);
        });

        // Guardar idioma escolhido
        localStorage.setItem("portfolio-language", language);

    } catch (error) {
        console.error("Erro na tradução:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage =
        localStorage.getItem("portfolio-language") || "pt";

    loadLanguage(savedLanguage);

    document.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => {
            loadLanguage(button.dataset.language);
        });
    });
});
