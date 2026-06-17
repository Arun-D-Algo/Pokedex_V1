function getPokemon() {

    let pokemonName =
        document.getElementById("pokemonName").value.toLowerCase();

    let card =
        document.getElementById("pokemonCard");

    fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonName)

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {

            card.innerHTML = `
                <h2>${data.name.toUpperCase()}</h2>

                <img src="${data.sprites.front_default}">

                <p>Height: ${data.height}</p>

                <p>Weight: ${data.weight}</p>

                <p>HP: ${data.stats[0].base_stat}</p>

                <p>Attack: ${data.stats[1].base_stat}</p>

                <p>Defense: ${data.stats[2].base_stat}</p>
            `;
        });
}