const infoEventos = {
    "pearl-jam": {
        titulo: "Pearl Jam: Live at Pinkpop 1992",
        descripcion: "Revive la legendaria e histórica presentación de Pearl Jam en el festival Pinkpop de 1992. Siente la energía salvaje de la formación original con un Eddie Vedder en la cima de la era Grunge interpretando himnos generacionales como Alive, Jeremy y Even Flow.",
        imagen: "img/pearl-jam-pinkpop92.jpg",
        precio: "Precio: S/ 180.00",
        fecha: "08 de Junio de 1992"
    },
    "nirvana": {
        titulo: "Nirvana: Live at Reading Festival",
        descripcion: "Considerado uno de los conciertos más icónicos de la historia del rock. Disfruta de la devastadora presentación de Nirvana en Reading 1992, donde Kurt Cobain, Krist Novoselic y Dave Grohl consolidaron su estatus como leyendas de la música alternativa.",
        imagen: "img/nirvana-reading92.jpg",
        precio: "Precio: S/ 220.00",
        fecha: "30 de Agosto de 1992"
    },
    "soundgarden": {
        titulo: "Soundgarden: Lollapalooza Tour",
        descripcion: "La arrolladora potencia vocal de Chris Cornell y los riffs pesados de Kim Thayil se unen en este registro del Lollapalooza 1992, capturando a la banda en su etapa más cruda y visceral promocionando el álbum Badmotorfinger.",
        imagen: "img/soundgarden-lolla92.jpg",
        precio: "Precio: S/ 150.00",
        fecha: "22 de Julio de 1992"
    },
    "alice-in-chains": {
        titulo: "Alice in Chains: Live at The Moore",
        descripcion: "La atmósfera densa y las perfectas armonías vocales de Layne Staley y Jerry Cantrell en el histórico Moore Theatre de Seattle. Un viaje oscuro y nostálgico a las raíces más profundas del sonido alternativo de los 90.",
        imagen: "img/alice-in-chains-moore90.jpg",
        precio: "Precio: S/ 160.00",
        fecha: "22 de Diciembre de 1990"
    },
    "stp": {
        titulo: "Stone Temple Pilots: Core Tour Live",
        descripcion: "Acompaña a Scott Weiland y los hermanos DeLeo en la explosiva gira presentación de 'Core'. Una cátedra de carisma, dinamismo y rock potente directo desde el Chicago Theatre.",
        imagen: "img/stp-chicago93.jpg",
        precio: "Precio: S/ 130.00",
        fecha: "17 de Marzo de 1993"
    },
    "audioslave": {
        titulo: "Audioslave: Live in Havana, Cuba",
        descripcion: "El histórico concierto al aire libre donde Audioslave se convirtió en la primera banda estadounidense de rock alternativo en tocar ante una multitud en La Habana. Chris Cornell y los músicos de Rage Against the Machine haciendo historia pura.",
        imagen: "img/audioslave-cuba05.jpg",
        precio: "Precio: S/ 170.00",
        fecha: "06 de Mayo de 2005"
    },
    "rey-leon": {
        titulo: "El Rey León: Arlequin Teatro",
        descripcion: "Una espectacular adaptación teatral para toda la familia. Con una puesta en escena deslumbrante, música en vivo y un elenco de primer nivel que dará vida a la conmovedora historia de Simba en la sabana africana.",
        imagen: "img/rey-leon.jpg",
        precio: "Precio: S/ 60.00",
        fecha: "29 de Julio"
    },
    "retablo": {
        titulo: "Retablo: Elenco Nacional de Folklore",
        descripcion: "Un despliegue impresionante de danza, color y tradición peruana a cargo del Elenco Nacional de Folklore. Un viaje coreográfico por las diferentes regiones del Perú que celebra nuestra rica herencia cultural.",
        imagen: "img/folklore.jpg",
        precio: "Precio: S/ 45.00",
        fecha: "05 de Agosto"
    },
    "circo-ucrania": {
        titulo: "El Gran Circo de Ucrania",
        descripcion: "Acrobacias extremas, magia y destrezas de nivel mundial en una corta temporada. Artistas galardonados internacionalmente se reúnen para ofrecer un espectáculo visual inolvidable que desafía la gravedad.",
        imagen: "img/circo-ucrania.jpg",
        precio: "Precio: S/ 50.00",
        fecha: "10 de Julio - 16 de Agosto"
    },
    "feria-libro": {
        titulo: "30° Feria del Libro de Lima",
        descripcion: "El evento cultural más importante del año. Cientos de editoriales, presentaciones de autores internacionales, talleres, zonas interactivas y actividades culturales para todos los amantes de la lectura.",
        imagen: "img/feria-libro.jpg",
        precio: "Precio: S/ 10.00",
        fecha: "22 de Julio - 06 de Agosto"
    }
};

const tarjetas = document.querySelectorAll(".tarjeta-evento, .boton-comprar");

if (tarjetas.length > 0) {
    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener("click", () => {
            const idEvento = tarjeta.getAttribute("data-evento");
            localStorage.setItem("eventoSeleccionado", idEvento);
            window.location.href = "evento.html";
        })
    })
}

const tituloPantalla = document.querySelector(".titulo-evento");

if (tituloPantalla) {
    const idGuardado = localStorage.getItem("eventoSeleccionado");

    if (idGuardado && infoEventos[idGuardado]) {
        const datosEvento = infoEventos[idGuardado];

        tituloPantalla.textContent = datosEvento.titulo;
        document.querySelector(".descripcion-evento").textContent = datosEvento.descripcion;
        document.querySelector(".precio-evento").textContent = datosEvento.precio;

        const imagenPantalla = document.querySelector(".imagen-evento");
        imagenPantalla.src = datosEvento.imagen;
        imagenPantalla.alt = datosEvento.titulo;


        const botonInscribirse = document.querySelector(".boton-inscribirse");

        if (botonInscribirse) {
            botonInscribirse.addEventListener("click", () => {
                let misEntradas = localStorage.getItem("misEntradasGuardadas");

                if (misEntradas) {
                    misEntradas = JSON.parse(misEntradas);
                } else {
                    misEntradas = [];
                }

                if (misEntradas.includes(idGuardado)) {
                    alert("Ya estas inscrito en este evento.")
                } else {
                    misEntradas.push(idGuardado);
                    localStorage.setItem("misEntradasGuardadas", JSON.stringify(misEntradas));
                    alert("Inscripción lista! Puedes ver tus tickets en Mi Cuenta.")
                }
            });
        }
    }
}

const listaTicketsContenedor = document.querySelector(".lista-tickets");

if (listaTicketsContenedor) {
    let entradasGuardadas = localStorage.getItem("misEntradasGuardadas");

    if (entradasGuardadas) {
        entradasGuardadas = JSON.parse(entradasGuardadas);
    } else {
        entradasGuardadas = [];
    }

    if (entradasGuardadas.length === 0) {
        listaTicketsContenedor.innerHTML = `
            <p class="sin-tickets" style="text-align: center; color: var(--texto-gris); padding: 32px 0;">
                Aún no te has inscrito en ningún evento.
            </p>
        `;
    } else {
        listaTicketsContenedor.innerHTML = "";

        entradasGuardadas.forEach(idEvento => {
            const datosEvento = infoEventos[idEvento];

            if (datosEvento) {
                const codigoFicticio = Math.floor(1000 + Math.random() * 9000);
                const iniciales = idEvento.substring(0, 2).toUpperCase();

                listaTicketsContenedor.innerHTML += `
                    <article class="ticket-item">
                        <div class="ticket-info">
                            <h3>${datosEvento.titulo}</h3>
                            <p class="ticket-meta">
                                Fecha del Show: ${datosEvento.fecha} | Zona: General
                            </p>
                            <p class="ticket-precio">Pagado: ${datosEvento.precio}</p>
                            <button class="boton-eliminar" onclick="eliminarTicket('${idEvento}')">
                                Cancelar
                            </button>
                        </div>
                        <div class="ticket-codigo">
                            <p class="codigo-texto">ID: #${iniciales}-${codigoFicticio}</p>
                        </div>
                    </article>
                `;
            }
        });
    }
}

function eliminarTicket (idEvento) {
    let entradasGuardadas = JSON.parse(localStorage.getItem("misEntradasGuardadas")) || [];
    entradasGuardadas = entradasGuardadas.filter(id => id !== idEvento);
    localStorage.setItem("misEntradasGuardadas", JSON.stringify(entradasGuardadas));
    location.reload();
};