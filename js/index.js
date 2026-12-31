// ---------- Esperienze ----------

const experiencesContainer = document.querySelector(".experiences-container");
const experiences = experiencesContainer.querySelectorAll(".experience");
const experiencesDotsContainer = document.querySelector(".experiences-dots-container");
let currentIndex = 0;

function createDots() {
    for (let slide = 0; slide < experiences.length; slide++) {
        const dotButton = slide === 0 ? `
            <button class="experiences-dot primary-transform-scale is-selected" onclick="changeExperience(${slide}, this)">
            </button>
        ` : `
            <button class="experiences-dot primary-transform-scale" onclick="changeExperience(${slide}, this)">
            </button>
        `
        experiencesDotsContainer.innerHTML += dotButton;
    }
}

createDots();

function changeExperience(direction, src = null) {

    const previousIndex = currentIndex;
    let nextIndex = 0;

    if (typeof(direction) == "number") {
        nextIndex = direction;
    } else {
        const step = direction === "left" ? -1 : 1;
        nextIndex = currentIndex + step;
        if (nextIndex < 0 || nextIndex >= experiences.length) return;
    }

    experiences[currentIndex].classList.remove("current");
    experiences[nextIndex].classList.add("current");
    experiencesDotsContainer.children[currentIndex].classList.remove("is-selected");
    experiencesDotsContainer.children[nextIndex].classList.add("is-selected");
    
    currentIndex = nextIndex;



}


experiencesContainer.querySelectorAll(".experiences-arrow").forEach((arrow) => {
    arrow.addEventListener("click", () => changeExperience(arrow.dataset.direction));
});

// Swipe su touch
let startX = 0;
let startY = 0;

experiencesContainer.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
}, { passive: true });

experiencesContainer.addEventListener("touchend", (event) => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        changeExperience(dx < 0 ? "right" : "left");
    }
}, { passive: true });



// ---------- Calendario ----------

const monthsContainer = document.getElementById("calendar-months");
const eventsContainer = document.getElementById("calendar-events");

function eventTemplate(event) {
    const hours = event.Hours
        ? `<div class="calendar-event-time"><img src="./svgs/clock.svg" width="20px"><p class="lora-normal">${event.Hours}</p></div>`
        : "";

    if (window.innerWidth >= 769) {
        return `
            <article class="calendar-event secondary-transform-scale default-box-shadow">
                <div class="calendar-date-container">
                    <h3 class="lora-bold">${event.Number}</h3>
                    <p class="lora-bold">${event.Day}</p>
                </div>
                <div class="calendar-event-divisor"></div>
                <div class="calendar-event-description">
                    ${hours}
                    <h3 class="montserrat-bold">${event.Title}</h3>
                    <p class="montserrat-normal">${event.Description}</p>
                </div>
                <button class="calendar-event-booking-button default-box-shadow primary-transform-scale">
                    <h3 class="montserrat-bold">Prenota</h3>
                </button>
            </article>`;
    } else {
        return `
            <article class="calendar-event secondary-transform-scale default-box-shadow">
                <div class="calendar-date-time-container">
                    <div class="calendar-date-container">
                        <h3 class="lora-bold">${event.Number}</h3>
                        <p class="lora-bold">${event.Day}</p>
                    </div>
                    ${hours}
                </div>
                <div class="calendar-event-divisor"></div>
                <div class="calendar-event-description">
                    <h3 class="montserrat-bold">${event.Title}</h3>
                    <p class="montserrat-normal">${event.Description}</p>
                </div>
                <button class="calendar-event-booking-button default-box-shadow primary-transform-scale">
                    <h3 class="montserrat-bold">Prenota</h3>
                </button>
            </article>`;
    }
    
}

function showMonth(events, month) {
    eventsContainer.innerHTML = events
        .filter((event) => event.Month === month)
        .map(eventTemplate)
        .join("");

    monthsContainer.querySelectorAll("button").forEach((button) => {
        const isSelected = button.textContent === month;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
}

function createCalendar(events) {
    const months = [...new Set(events.map((event) => event.Month))];
    
    monthsContainer.innerHTML = "";
    eventsContainer.innerHTML = "";

    if (months.length === 0) {
        eventsContainer.textContent = "Nessun evento in programma.";
        return;
    }

    months.forEach((month) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "montserrat-normal calendar-months-button primary-transform-scale";
        button.textContent = month;
        button.addEventListener("click", () => showMonth(events, month));
        monthsContainer.append(button);
    });

    showMonth(events, months[0]);
}

function readCalendar() {

    Papa.parse("./csv/events.csv", {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: (results) => createCalendar(results.data),
        error: (error) => {
            console.error("Errore nel caricamento degli eventi:", error);
            eventsContainer.textContent = "Non è stato possibile caricare gli eventi. Ricarica la pagina.";
        }
    });

}

readCalendar();

let previousWindowWidth = window.innerWidth;

window.addEventListener("resize", (event) => {
    
    const wasDesktop = previousWindowWidth >= 769;
    const isDesktop = window.innerWidth >= 769; 

    if (wasDesktop !== isDesktop) {
        readCalendar();
    }
        
    previousWindowWidth = window.innerWidth;

})