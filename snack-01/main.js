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

/* Se l'array è vuoto stampo errore */
if (!bikeList.length) {
    console.log("Non sono presenti bici");

} else {

    /* Variabile di appoggio per peso minore inizializzata ad una bici a caso, il primo */
    let lighterBike = bikeList[0];
    
    /* Ciclo l'array e leggo i pesi saltando il primo*/
    for (let i = 1; i < bikeList.length; i++) {
        const bike = bikeList[i];
        const bikeWeight = bike.peso
        
        /* Se il peso è il minore di quello salvato lo sostituisco */
        if (bikeWeight < lighterBike.peso) {
            lighterBike = bike;
        }
    }
    
    /* Stampo bici con peso minore */
    console.log(lighterBike);
}
