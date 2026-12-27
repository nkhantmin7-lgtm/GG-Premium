// Search functionality
function searchCards() {
    const input = document.getElementById("searchInput")
        .value.toLowerCase();

    const cards = document.querySelectorAll(".card");
    let visibleCount = 0;

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}

// Open Cards
const cards = document.querySelectorAll(".card");
cards.forEach(function(card) {
    card.addEventListener("click",function() {
        const page = card.dataset.page;
        window.location.href = page;
    })
})

function searchCards() {
    const inputEl = document.getElementById("searchInput");
    const query = (inputEl ? inputEl.value : "").trim().toLowerCase();
    const hasQuery = query.length > 0;

    const mainSections = document.querySelectorAll("main.container");
    const topSaleMain = mainSections[0];   // First <main class="container"> (Top Sale)
    const catalogMain = mainSections[1];   // Second <main class="container"> (AI Tools, Editing, etc.)
    const underTopSale = document.querySelector(".undertopsale");
    const noResults = document.getElementById("noResults");

    let catalogMatches = 0;

    // 1. While searching, hide Top Sale and the "Explore More" line
    if (topSaleMain) {
        topSaleMain.style.display = hasQuery ? "none" : "";
    }
    if (underTopSale) {
        underTopSale.style.display = hasQuery ? "none" : "";
    }

    // 2. Filter cards in the lower catalog and hide empty category headings/rows
    if (catalogMain) {
        catalogMain.style.display = "";

        const rows = catalogMain.querySelectorAll(".card-row");
        rows.forEach((row) => {
            let rowMatches = 0;
            const cards = row.querySelectorAll(".card");

            cards.forEach((card) => {
                const match = !hasQuery || card.textContent.toLowerCase().includes(query);
                card.style.display = match ? "" : "none";
                if (match) {
                    rowMatches++;
                    catalogMatches++;
                }
            });

            // Hide empty rows and their heading (AI Tools, Editing Software, etc.)
            row.style.display = rowMatches > 0 ? "" : "none";
            const heading = row.previousElementSibling;
            if (heading && heading.classList.contains("section-title")) {
                heading.style.display = rowMatches > 0 ? "" : "none";
            }
        });
    }

    // 3. Show "No cards found" only if nothing matched in the other sections
    if (noResults) {
        noResults.style.display = (hasQuery && catalogMatches === 0) ? "block" : "none";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const inputEl = document.getElementById("searchInput");
    if (inputEl) {
        inputEl.addEventListener("input", searchCards);
    }
});