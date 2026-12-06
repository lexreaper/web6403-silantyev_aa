const gamesBody = document.getElementById("games-body");
const gamesMessage = document.getElementById("games-message");

async function loadGames() {
    try {
        const response = await fetch("http://localhost:8000/games");

        if (!response.ok) {
            throw new Error("Ошибка загрузки");
        }

        const result = await response.json();

        gamesBody.innerHTML = "";
        gamesMessage.textContent = "";

        for (const game of result.data) {
            const row = document.createElement("tr");

            const name = document.createElement("td");
            name.className = "comparison__cell comparison__cell--left";
            name.textContent = game.name;

            const genre = document.createElement("td");
            genre.className = "comparison__cell comparison__cell--center";
            genre.textContent = game.genre;

            const year = document.createElement("td");
            year.className = "comparison__cell comparison__cell--right";
            year.textContent = game.year;

            row.append(name, genre, year);
            gamesBody.append(row);
        }

    } catch (error) {
        gamesMessage.textContent = "Не удалось загрузить данные";
        console.error(error);
    }
}

loadGames();
setInterval(loadGames, 10000);