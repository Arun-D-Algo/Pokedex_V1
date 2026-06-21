const BASE_URL = "https://pokeapi.co/api/v2";

const TYPE_COLORS = {
    normal: "#9CA3AF", fire: "#F97316", water: "#3B82F6",
    electric: "#FBBF24", grass: "#22C55E", ice: "#67E8F9",
    fighting: "#DC2626", poison: "#A855F7", ground: "#D97706",
    flying: "#818CF8", psychic: "#EC4899", bug: "#84CC16",
    rock: "#92400E", ghost: "#6366F1", dragon: "#7C3AED",
    dark: "#374151", steel: "#94A3B8", fairy: "#F9A8D4"
};

const STAT_LABELS = {
    hp: "HP",
    attack: "ATK",
    defense: "DEF",
    "special-attack": "SpATK",
    "special-defense": "SpDEF",
    speed: "SPD"
};


document.getElementById("enterBtn").addEventListener("click", function () {
    document.getElementById("landingScreen").classList.add("hidden");
    document.getElementById("pokedexScreen").classList.remove("hidden");
});



function runSearch() {
    let nameInput = document.getElementById("pokemonName").value.trim().toLowerCase();
    if (nameInput === "") return;
    getPokemon(nameInput);
}

document.getElementById("goBtn").addEventListener("click", runSearch);

document.getElementById("pokemonName").addEventListener("keydown", function (event) {
    if (event.key === "Enter") runSearch();
});



async function getPokemon(nameOrId) {

    let resultView   = document.getElementById("resultView");
    let emptyState   = document.getElementById("emptyState");
    let loadingState = document.getElementById("loadingState");

    resultView.classList.add("hidden");
    emptyState.classList.add("hidden");
    loadingState.classList.remove("hidden");

    try {
        let response = await fetch(BASE_URL + "/pokemon/" + nameOrId);

        if (!response.ok) {
            throw new Error("Pokemon not found");
        }

        let data = await response.json();
        displayPokemon(data);

    } catch (error) {
        loadingState.classList.add("hidden");
        emptyState.classList.remove("hidden");
        document.getElementById("emptyState").innerHTML =
            "<p>NOT FOUND<br>TRY AGAIN</p>";
        console.error(error);
    }
}



function displayPokemon(data) {

    let resultView    = document.getElementById("resultView");
    let loadingState  = document.getElementById("loadingState");
    let screenId      = document.getElementById("screenId");
    let imageEl       = document.getElementById("pokemonImage");
    let card          = document.getElementById("pokemonCard");
    let lensInner     = document.getElementById("lensInner");


    let artworkUrl =
        data.sprites.other &&
        data.sprites.other["official-artwork"] &&
        data.sprites.other["official-artwork"].front_default
            ? data.sprites.other["official-artwork"].front_default
            : data.sprites.front_default;

    imageEl.src = artworkUrl;
    imageEl.onload = function () {
        loadingState.classList.add("hidden");
        resultView.classList.remove("hidden");
    };

    screenId.textContent = "#" + String(data.id).padStart(3, "0");

    lensInner.classList.add("lit");


    let typeBadgesHTML = data.types.map(function (t) {
        let typeName = t.type.name;
        let color = TYPE_COLORS[typeName] || "#666";
        return `<span class="typeBadge" style="background:${color}">${typeName}</span>`;
    }).join("");


    let statsHTML = data.stats.map(function (s) {
        let key = s.stat.name;
        let value = s.base_stat;
        let label = STAT_LABELS[key] || key;
        let percent = Math.min(100, (value / 255) * 100);

        return `
            <div class="statRow">
                <span class="statName">${label}</span>
                <span class="statVal">${value}</span>
                <div class="statBarBg">
                    <div class="statBarFill" style="width:${percent}%"></div>
                </div>
            </div>
        `;
    }).join("");


    let movesHTML = data.moves.slice(0, 6).map(function (m) {
        let moveName = m.move.name.replace(/-/g, " ");
        return `<div class="moveCard">${moveName}</div>`;
    }).join("");


    card.innerHTML = `
        <h2 class="pokeName">${data.name}</h2>
        <p class="pokeIdLabel">NO. ${String(data.id).padStart(3, "0")}</p>

        <div class="typeBadges">${typeBadgesHTML}</div>

        <div class="divider"></div>

        <div class="physGrid">
            <div class="physCard">
                <div class="label">Height</div>
                <div class="value">${(data.height / 10).toFixed(1)} m</div>
            </div>
            <div class="physCard">
                <div class="label">Weight</div>
                <div class="value">${(data.weight / 10).toFixed(1)} kg</div>
            </div>
        </div>

        <div class="divider"></div>

        <div class="sectionLabel">Base Stats</div>
        ${statsHTML}

        <div class="divider"></div>

        <div class="sectionLabel">Moves</div>
        <div class="movesGrid">${movesHTML}</div>
    `;
}