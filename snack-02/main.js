/* Array di squadre */
const teams = [
    {
        name: "Team A",
        score: 0,
        fouls: 0,
    },
    
    {
        name: "Team B",
        score: 0,
        fouls: 0,
    },
    
    {
        name: "Team C",
        score: 0,
        fouls: 0,
    },
    
    {
        name: "Team D",
        score: 0,
        fouls: 0,
    }
]

/* Generazione numeri random e settaggio proprietà oggetti */

/**
 * 
 * @param {Number} min Il valore minimo da generare
 * @param {Number} max Il valore massimo da generare
 * @returns Un valore randomico tra il minimo ed il massimo inclusi
 */
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * max) + min;
}

for (const team of teams) {
    team.score = getRandomNumber(0, 7);
    team.fouls = getRandomNumber(0, 25);
}

/* Generazione nuovo array */
const foulsList = [];

for (const team of teams) {
    const foulObj = {
        name: team.name,
        fouls: team.fouls
    };

    foulsList.push(foulObj);
}

/* Stampa */
console.log(foulsList);