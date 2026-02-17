/* Array di Bici con proprietà nome e peso */
const bikeList = [
    {
        nome: "MountainBike",
        peso: 30
    },
    
    {
        nome: "Graziella",
        peso: 27
    },
    
    {
        nome: "Cinzia",
        peso: 25
    },
]

/* Store DOM elements */
const tableBodyEl = document.getElementById("tableBody");
const alertEl = document.getElementById("alert");

/* Se l'array è vuoto stampo errore */
if (!bikeList.length) {
    /* console.log("Non sono presenti bici"); */
    alertEl.innerText = "Nessuna bici presente";
    alertEl.className = "alert alert-danger";

} else {

    /* Variabile di appoggio per peso minore inizializzata ad una bici a caso, il primo */
    let lighterBike = bikeList[0];
    
    /* Ciclo l'array e leggo i pesi saltando il primo*/
    for (let i = 1; i < bikeList.length; i++) {
        const bike = bikeList[i];
        const bikeName = bike.nome;
        const bikeWeight = bike.peso;

        /* Stampo nella tabella */
        tableBodyEl.innerHTML += `
            <tr>
                <th scope="row">${bikeName}</th>
                <td>${bikeWeight}</td>
            </tr>
        `
        
        /* Se il peso è il minore di quello salvato lo sostituisco */
        if (bikeWeight < lighterBike.peso) {
            lighterBike = bike;
        }
    }
    
    /* Stampo bici con peso minore */
    /* console.log(lighterBike); */
    alertEl.innerHTML = `La bici più leggera è <strong>${lighterBike.nome}</strong>, con un peso di ${lighterBike.peso}`;
    alertEl.className = "alert alert-secondary";
}
