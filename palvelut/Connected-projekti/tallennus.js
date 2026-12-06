const connectedEvents = {
    "peli-ilta": {
        title: "Opiskelijoiden peli-ilta",
        date: "15. tammikuuta 2027",
        time: "klo 17.00–20.00",
        place: "Kampus",
        price: "Maksuton",
        image: "peli-ilta.webp",
        page: "tapahtuma.html"
    },
    "kevatjuhla": {
        title: "Opiskelijoiden kevätjuhla",
        date: "20. maaliskuuta 2027",
        time: "klo 18.00–23.00",
        place: "Kaupungin keskusta",
        price: "5 €",
        image: "kevatjuhla.webp",
        page: "kevatjuhla.html"
    },
    "tapaaminen": {
        title: "Uusien opiskelijoiden tapaaminen",
        date: "25. tammikuuta 2027",
        time: "klo 16.00–18.00",
        place: "Kampus",
        price: "Maksuton",
        image: "tapaaminen.webp",
        page: "tapaaminen.html"
    },
    "piknik": {
        title: "Opiskelijoiden piknik",
        date: "10. toukokuuta 2027",
        time: "klo 14.00–17.00",
        place: "Kaupungin puisto",
        price: "Maksuton",
        image: "piknik.webp",
        page: "piknik.html"
    },
    "leffailta": {
        title: "Leffailta opiskelijoille",
        date: "5. helmikuuta 2027",
        time: "klo 18.00–21.00",
        place: "Kampus",
        price: "3 €",
        image: "leffailta.webp",
        page: "leffailta.html"
    }
};

function getSavedEvents() {
    try {
        return JSON.parse(localStorage.getItem("connectedSavedEvents")) || [];
    } catch (error) {
        return [];
    }
}

function saveEvents(events) {
    localStorage.setItem("connectedSavedEvents", JSON.stringify(events));
}

function updateSaveButtons() {
    const saved = getSavedEvents();
    document.querySelectorAll("[data-event-id]").forEach(button => {
        const isSaved = saved.includes(button.dataset.eventId);
        button.textContent = isSaved ? "Poista tallennetuista" : "Tallenna tapahtuma";
        button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    });
}

function renderSavedEvents() {
    const container = document.getElementById("saved-events");
    if (!container) return;

    const saved = getSavedEvents();
    container.innerHTML = "";

    if (saved.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Et ole vielä tallentanut tapahtumia. Voit tallentaa kiinnostavan tapahtuman Tapahtumat-sivulta.";
        container.appendChild(message);
        return;
    }

    saved.forEach(id => {
        const event = connectedEvents[id];
        if (!event) return;

        const article = document.createElement("article");
        article.className = "event-item";

        const image = document.createElement("img");
        image.className = "event-image";
        image.src = event.image;
        image.alt = event.title;
        article.appendChild(image);

        const heading = document.createElement("h3");
        heading.textContent = event.title;
        article.appendChild(heading);

        ["date", "time", "place", "price"].forEach(key => {
            const paragraph = document.createElement("p");
            const labels = { date: "Päivämäärä", time: "Aika", place: "Paikka", price: "Hinta" };
            const strong = document.createElement("strong");
            strong.textContent = labels[key] + ": ";
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(event[key]));
            article.appendChild(paragraph);
        });

        const link = document.createElement("a");
        link.className = "button";
        link.href = event.page;
        link.textContent = "Avaa tapahtuma";
        article.appendChild(link);

        const remove = document.createElement("button");
        remove.className = "save-button";
        remove.type = "button";
        remove.textContent = "Poista tallennetuista";
        remove.addEventListener("click", () => {
            saveEvents(getSavedEvents().filter(savedId => savedId !== id));
            renderSavedEvents();
        });
        article.appendChild(remove);
        container.appendChild(article);
    });
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-event-id]");
    if (!button) return;

    const id = button.dataset.eventId;
    const saved = getSavedEvents();
    const updated = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    saveEvents(updated);
    updateSaveButtons();
    renderSavedEvents();

    const message = button.parentElement.querySelector(".save-message");
    if (message) {
        message.textContent = updated.includes(id) ? "Tapahtuma tallennettu omiin tapahtumiin." : "Tapahtuma poistettu tallennetuista.";
    }
});

document.addEventListener("DOMContentLoaded", () => {
    updateSaveButtons();
    renderSavedEvents();
});
