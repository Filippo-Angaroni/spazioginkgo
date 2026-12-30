// Carica l'header condiviso e gestisce il menu mobile
async function loadHeader() {
    const placeholder = document.getElementById("header-placeholder");

    try {
        const response = await fetch("./header.html");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        placeholder.innerHTML = await response.text();
    } catch (error) {
        console.error("Errore nel caricamento dell'header:", error);
        return;
    }

    const button = placeholder.querySelector(".header-menu");
    const nav = placeholder.querySelector(".header-nav");

    const normalizePath = (path) => path.replace(/\/index\.html$/, "/");
    const currentPath = normalizePath(window.location.pathname);

    nav.querySelectorAll("a[href]").forEach((link) => {
        const linkPath = normalizePath(new URL(link.getAttribute("href"), window.location.href).pathname);
        if (linkPath === currentPath) {
            link.setAttribute("aria-current", "page");
        }
    });

    button.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        button.setAttribute("aria-expanded", isOpen);
    });
}

loadHeader();