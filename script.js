const peliculas = [
    {
        titulo: "Intensamente 2",
        genero: "Animación",
        anio: 2024,
        imagen: "https://cdn.phototourl.com/anon/2026-11-30-ea49296b-070d-4cc7-bdc1-9dec66f11c0c.jpg",
        calificacion: 7,
    },
    {
        titulo: "Deadpool y Wolverine",
        genero: "Acción",
        anio: 2024,
        imagen: "https://cdn.phototourl.com/anon/2026-12-01-27060a09-fc28-4846-89dc-3b1f519dfca3.jpg",
        calificacion: 7,
    },
    {
        titulo: "Robot Salvaje",
        genero: "Animación",
        anio: 2024,
        imagen: "https://cdn.phototourl.com/anon/2026-12-01-0fe0297e-bba2-4cfe-9dea-2b092e579cfa.jpg",
        calificacion:8,
    },
    {
        titulo: "Serial experiment lain",
        genero: "Misterio",
        anio: 1995,
        imagen: "https://cdn.phototourl.com/anon/2026-12-01-6b972387-8ee1-42aa-966c-d1c70456507c.jpg",
        calificacion: 8,

    },
    {
        titulo: "Cars 2",
        genero: "Accion",
        anio: 2011,
        imagen: "https://cdn.phototourl.com/anon/2026-12-01-c93b8fd2-e668-4b4e-a480-05a2cbb17a99.jpg",
        calificacion: 6,
    },
    {
        titulo: "Coraline",
        genero: "Misterio",
        anio: 2009,
        imagen: "https://cdn.phototourl.com/anon/2026-12-01-07b5da38-485d-430b-b871-13242b4e07f5.jpg",
        calificacion: 7,
    }
];


const cartelera = document.getElementById("cartelera");


const tarjetas = peliculas.map(pelicula => {
   
   if(pelicula.calificacion > 6) {


   
   
   
    return `
        <article class="pelicula">
            <img src="${pelicula.imagen}" alt="${pelicula.titulo}">


            <h2>${pelicula.titulo}</h2>


            <p>Género: ${pelicula.genero}</p>


            <p>Año: ${pelicula.anio}</p>

            <p> <b> calificacion: </b> ${pelicula.calificacion}</p>
        </article>
    `;
   }   
});


cartelera.innerHTML = tarjetas.join("");

