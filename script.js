
// ========================================
// MINECRAFT CHALLENGE
// ========================================

// ELEMENTOS HTML

const ruleta = document.getElementById("ruleta");
const botonGirar = document.getElementById("botonGirar");
const mensajeRuleta = document.getElementById("mensajeRuleta");

const modalFondo = document.getElementById("modalFondo");
const cerrarModal = document.getElementById("cerrarModal");

const categoriaTitulo = document.getElementById("categoriaTitulo");
const numeroPregunta = document.getElementById("numeroPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const opciones = document.getElementById("opciones");
const resultado = document.getElementById("resultado");
const botonSiguiente = document.getElementById("botonSiguiente");

const contenidoPregunta = document.getElementById("contenidoPregunta");
const contenidoCrafteo = document.getElementById("contenidoCrafteo");

const panelTematico = document.getElementById("panelTematico");
const panelTematicoCrafteo = document.getElementById("panelTematicoCrafteo");

const puntuacionTexto = document.getElementById("puntuacion");
const respondidasTexto = document.getElementById("respondidas");

// ESTADÍSTICAS

let puntuacion = 0;
let respondidas = 0;
let girando = false;
let rotacionActual = 0;
let categoriaActual = "";
let preguntaActual = null;

// ========================================
// TEMÁTICAS VISUALES
// ========================================

const temasDesafios = {
    SUPERVIVENCIA: {
        icono: "🛡️",
        titulo: "SOBREVIVÍ A LA AVENTURA",
        descripcion: "Administrá tus recursos, protegé tu vida y superá los peligros.",
        clase: "tema-supervivencia"
    },

    MOBS: {
        icono: "🧟",
        titulo: "CRIATURAS DEL MUNDO",
        descripcion: "Conocé a los habitantes más peligrosos de Minecraft.",
        clase: "tema-mobs"
    },

    BLOQUES: {
        icono: "🧱",
        titulo: "CONSTRUCCIÓN Y BLOQUES",
        descripcion: "Descubrí los secretos de los materiales y estructuras.",
        clase: "tema-bloques"
    },

    MINERALES: {
        icono: "💎",
        titulo: "RIQUEZAS SUBTERRÁNEAS",
        descripcion: "Demostrá tus conocimientos sobre minerales y herramientas.",
        clase: "tema-minerales"
    },

    NETHER: {
        icono: "🔥",
        titulo: "BIENVENIDO AL NETHER",
        descripcion: "Un mundo peligroso donde cada recurso cuenta.",
        clase: "tema-nether"
    }
};

// ========================================
// CATEGORÍAS Y PREGUNTAS
// ========================================

const categorias = [
    {
        nombre: "SUPERVIVENCIA",
        preguntas: [
            {
                pregunta: "Encontrás una aldea, pero no tenés cama. ¿Qué condición debe cumplirse para que puedas usar una cama y pasar la noche?",
                opciones: [
                    "Debe ser de noche y no debe haber monstruos demasiado cerca",
                    "Tenés que tener al menos 10 niveles de experiencia",
                    "Solamente podés dormir si la cama está dentro de una casa"
                ],
                correcta: 0
            },
            {
                pregunta: "Estás explorando una cueva y tu barra de hambre está casi vacía. ¿Qué efecto tiene llegar a un nivel de hambre muy bajo?",
                opciones: [
                    "Dejás de poder correr y, según la dificultad, también puede bajar tu vida",
                    "Los monstruos dejan de detectarte",
                    "Perdés todos los objetos del inventario automáticamente"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué ventaja importante tiene llevar un escudo al explorar una zona con esqueletos?",
                opciones: [
                    "Puede bloquear sus flechas si lo levantás a tiempo",
                    "Hace que los esqueletos se vuelvan neutrales",
                    "Devuelve automáticamente todas las flechas al arco"
                ],
                correcta: 0
            },
            {
                pregunta: "Moriste lejos de tu base y querés recuperar tus objetos. ¿Qué factor puede hacer que desaparezcan antes de que regreses?",
                opciones: [
                    "Que pasen aproximadamente cinco minutos mientras la zona está cargada",
                    "Que cambies de dimensión una sola vez",
                    "Que duermas en una cama diferente"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Para qué sirve principalmente combinar una botella de agua con ciertos ingredientes en un soporte para pociones?",
                opciones: [
                    "Preparar pociones con distintos efectos",
                    "Reparar herramientas encantadas",
                    "Convertir minerales en lingotes"
                ],
                correcta: 0
            }
        ]
    },

    {
        nombre: "CRAFTEO",
        tipo: "crafteo"
    },

    {
        nombre: "MOBS",
        preguntas: [
            {
                pregunta: "Un Enderman comienza a perseguirte. ¿Cuál de estas acciones puede ayudar a evitar provocarlo?",
                opciones: [
                    "Dejar de mirarlo directamente y refugiarte bajo un techo de dos bloques de altura",
                    "Sostener cualquier mineral en la mano",
                    "Acercarte al agua para que se vuelva amistoso"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué sucede cuando un Creeper recibe el impacto de un rayo?",
                opciones: [
                    "Se convierte en un Creeper cargado y su explosión es más potente",
                    "Se transforma en un Ghast",
                    "Deja caer siempre un disco de música"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué objeto necesitás obtener de un Blaze para fabricar polvo de Blaze?",
                opciones: [
                    "Vara de Blaze",
                    "Lágrima de Ghast",
                    "Crema de magma"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué comportamiento caracteriza a los Piglins adultos cuando el jugador no lleva ninguna pieza de armadura de oro?",
                opciones: [
                    "Pueden volverse hostiles",
                    "Se convierten en aldeanos",
                    "Dejan de aparecer en el Nether"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué necesitás reunir para invocar al Wither en supervivencia?",
                opciones: [
                    "Cuatro bloques de arena de almas o tierra de almas y tres cabezas de Wither esqueleto",
                    "Tres cráneos de Creeper y cuatro bloques de obsidiana",
                    "Un huevo de dragón y cuatro bloques de cuarzo"
                ],
                correcta: 0
            }
        ]
    },

    {
        nombre: "BLOQUES",
        preguntas: [
            {
                pregunta: "Querés conseguir obsidiana para construir un portal. ¿Con qué herramienta podés extraerla y obtener el bloque?",
                opciones: [
                    "Pico de diamante o de netherita",
                    "Pico de hierro",
                    "Cualquier herramienta encantada con Eficiencia"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué necesitás para activar una baliza (beacon) después de colocarla?",
                opciones: [
                    "Una pirámide válida de bloques minerales y una estrella del Nether",
                    "Un marco de portal y un ojo de Ender",
                    "Un bloque de esmeralda y una antorcha"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué bloque permite establecer un punto de reaparición dentro del Nether?",
                opciones: [
                    "Ancla de reaparición",
                    "Cama",
                    "Bloque de magma"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué herramienta o encantamiento es especialmente útil para obtener un bloque de mena sin romperlo en recursos?",
                opciones: [
                    "Toque de seda",
                    "Fortuna",
                    "Empuje"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué ocurre si intentás dormir en una cama dentro del Nether o del End?",
                opciones: [
                    "La cama explota al intentar usarla",
                    "La cama funciona como en el mundo normal",
                    "La cama se convierte en obsidiana"
                ],
                correcta: 0
            }
        ]
    },

    {
        nombre: "MINERALES",
        preguntas: [
            {
                pregunta: "¿Qué efecto tiene el encantamiento Fortuna al extraer ciertos minerales como diamante, carbón o esmeralda?",
                opciones: [
                    "Puede aumentar la cantidad de recursos que sueltan",
                    "Aumenta la durabilidad del mineral",
                    "Hace que el mineral se convierta directamente en un bloque"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué material se necesita para mejorar una armadura o herramienta de diamante a netherita en la mesa de herrería?",
                opciones: [
                    "Lingote de netherita y plantilla de mejora de netherita",
                    "Cuatro fragmentos de netherita en un yunque",
                    "Un bloque de esmeralda y polvo de Blaze"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué se obtiene al fundir mineral de hierro en un horno?",
                opciones: [
                    "Lingote de hierro",
                    "Pepita de hierro directamente",
                    "Bloque de hierro"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Para qué se utiliza principalmente el lapislázuli en una mesa de encantamientos?",
                opciones: [
                    "Es un requisito para aplicar encantamientos",
                    "Repara automáticamente los objetos",
                    "Aumenta la cantidad de experiencia obtenida"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué recurso se obtiene al fundir escombros ancestrales (ancient debris)?",
                opciones: [
                    "Fragmentos de netherita",
                    "Cristales del End",
                    "Cuarzo del Nether"
                ],
                correcta: 0
            }
        ]
    },

    {
        nombre: "NETHER",
        preguntas: [
            {
                pregunta: "¿Qué relación existe entre las distancias recorridas en el Nether y en el mundo normal?",
                opciones: [
                    "Un bloque en el Nether equivale aproximadamente a ocho en el mundo normal",
                    "Un bloque en el Nether equivale a dos en el mundo normal",
                    "Las coordenadas son exactamente iguales"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué objeto suelen ofrecer los Piglins al intercambiar con ellos lingotes de oro?",
                opciones: [
                    "Distintos objetos, como perlas de Ender, obsidiana o pociones",
                    "Siempre una espada de diamante",
                    "Un ojo de Ender garantizado"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué estructura del Nether puede contener cofres con botín valioso y está habitada por Piglins?",
                opciones: [
                    "Bastión en ruinas",
                    "Ciudad del End",
                    "Monumento oceánico"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué ingrediente es necesario para comenzar la mayoría de las pociones básicas en el soporte para pociones?",
                opciones: [
                    "Verruga del Nether",
                    "Polvo de redstone",
                    "Cristal de amatista"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué objeto soltado por los Blazes es fundamental para fabricar ojos de Ender?",
                opciones: [
                    "Polvo de Blaze",
                    "Crema de magma",
                    "Lágrima de Ghast"
                ],
                correcta: 0
            }
        ]
    }
];

// ========================================
// RULETA
// ========================================

botonGirar.addEventListener("click", () => {
    if (girando) return;

    girando = true;
    botonGirar.disabled = true;

    mensajeRuleta.textContent = "¡La ruleta está girando!";

    const indice = Math.floor(Math.random() * categorias.length);
    const categoria = categorias[indice];

    const centroSector = indice * 60 + 30;
    const rotacionObjetivo = (360 - centroSector) % 360;

    const vueltas = (Math.floor(rotacionActual / 360) + 6) * 360;

    rotacionActual = vueltas + rotacionObjetivo;

    ruleta.style.transform = `rotate(${rotacionActual}deg)`;

    setTimeout(() => {
        girando = false;
        botonGirar.disabled = false;

        mensajeRuleta.textContent = `¡Te tocó: ${categoria.nombre}!`;

        abrirDesafio(categoria);
    }, 4200);
});

// ========================================
// ABRIR DESAFÍO
// ========================================

function abrirDesafio(categoria) {
    categoriaActual = categoria.nombre;
    categoriaTitulo.textContent = categoria.nombre;

    modalFondo.classList.add("visible");

    if (categoria.tipo === "crafteo") {
        contenidoPregunta.hidden = true;
        contenidoCrafteo.hidden = false;

        panelTematicoCrafteo.innerHTML = `
            <div class="tematico-icono">🛠️</div>
            <div class="tematico-texto">
                <strong>ESTACIÓN DE FABRICACIÓN</strong>
                <span>Colocá los materiales en el orden correcto para crear tu objeto.</span>
            </div>
        `;

        iniciarCrafteo();

    } else {
        contenidoCrafteo.hidden = true;
        contenidoPregunta.hidden = false;

        const tema = temasDesafios[categoria.nombre];

        if (tema) {
            panelTematico.className = `panel-tematico ${tema.clase}`;

            panelTematico.innerHTML = `
                <div class="tematico-icono">${tema.icono}</div>
                <div class="tematico-texto">
                    <strong>${tema.titulo}</strong>
                    <span>${tema.descripcion}</span>
                </div>
            `;
        }

        mostrarPregunta(categoria);
    }
}

// ========================================
// PREGUNTAS
// ========================================

function mostrarPregunta(categoria) {
    const indice = Math.floor(Math.random() * categoria.preguntas.length);
    const preguntaBase = categoria.preguntas[indice];

    const opcionesMezcladas = preguntaBase.opciones
        .map((texto, indiceOpcion) => ({
            texto,
            esCorrecta: indiceOpcion === preguntaBase.correcta
        }))
        .sort(() => Math.random() - 0.5);

    preguntaActual = {
        ...preguntaBase,
        opciones: opcionesMezcladas.map(opcion => opcion.texto),
        correcta: opcionesMezcladas.findIndex(opcion => opcion.esCorrecta)
    };

    numeroPregunta.textContent = `CATEGORÍA: ${categoria.nombre} • DIFICULTAD: DIFÍCIL`;

    textoPregunta.textContent = preguntaActual.pregunta;

    opciones.innerHTML = "";
    resultado.textContent = "";
    botonSiguiente.hidden = true;

    preguntaActual.opciones.forEach((opcion, indiceOpcion) => {
        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = opcion;

        boton.addEventListener("click", () => {
            comprobarRespuesta(indiceOpcion, boton);
        });

        opciones.appendChild(boton);
    });
}

function comprobarRespuesta(indiceElegido, botonElegido) {
    const botones = opciones.querySelectorAll(".opcion");

    botones.forEach((boton, indice) => {
        boton.disabled = true;

        if (indice === preguntaActual.correcta) {
            boton.classList.add("correcta");
        }
    });

    respondidas++;

    if (indiceElegido === preguntaActual.correcta) {
        puntuacion += 100;

        resultado.textContent = "¡CORRECTO! +100 PUNTOS ⭐";
        resultado.style.color = "#287b27";

    } else {
        botonElegido.classList.add("incorrecta");

        resultado.textContent = "¡NO ES CORRECTO! Seguí intentando 💪";
        resultado.style.color = "#a13b30";
    }

    actualizarEstadisticas();

    botonSiguiente.hidden = false;
}

botonSiguiente.addEventListener("click", cerrarVentana);

// ========================================
// SISTEMA DE CRAFTEO
// ========================================

const materiales = [
    {
        id: "madera",
        nombre: "Tabla de madera",
        imagen: "img/madera.png"
    },
    {
        id: "palo",
        nombre: "Palo",
        imagen: "img/palo.png"
    },
    {
        id: "piedra",
        nombre: "Piedra",
        imagen: "img/piedra.png"
    },
    {
        id: "hierro",
        nombre: "Lingote de hierro",
        imagen: "img/hierro.png"
    },
    {
        id: "diamante",
        nombre: "Diamante",
        imagen: "img/diamante.png"
    }
];

const desafiosCrafteo = [
    {
        nombre: "pico de madera",
        receta: [
            "madera", "madera", "madera",
            null, "palo", null,
            null, "palo", null
        ],
        icono: "⛏️",
        imagen: "img/pico-madera.png",
        puntos: 150
    },

    {
        nombre: "pico de piedra",
        receta: [
            "piedra", "piedra", "piedra",
            null, "palo", null,
            null, "palo", null
        ],
        icono: "⛏️",
        puntos: 200
    },

    {
        nombre: "pico de hierro",
        receta: [
            "hierro", "hierro", "hierro",
            null, "palo", null,
            null, "palo", null
        ],
        icono: "⛏️",
        puntos: 250
    },

    {
        nombre: "pico de diamante",
        receta: [
            "diamante", "diamante", "diamante",
            null, "palo", null,
            null, "palo", null
        ],
        icono: "⛏️",
        puntos: 300
    },

    {
        nombre: "horno",
        receta: [
            "piedra", "piedra", "piedra",
            "piedra", null, "piedra",
            "piedra", "piedra", "piedra"
        ],
        icono: "🔥",
        puntos: 200
    },

    {
        nombre: "cofre",
        receta: [
            "madera", "madera", "madera",
            "madera", null, "madera",
            "madera", "madera", "madera"
        ],
        icono: "📦",
        puntos: 200
    },

    {
        nombre: "espada de hierro",
        receta: [
            null, "hierro", null,
            null, "hierro", null,
            null, "palo", null
        ],
        icono: "⚔️",
        puntos: 250
    },

    {
        nombre: "escudo",
        receta: [
            "madera", "hierro", "madera",
            "madera", "madera", "madera",
            null, "madera", null
        ],
        icono: "🛡️",
        puntos: 250
    }
];

// VARIABLES DEL CRAFTEO

let desafioCrafteoActual = null;
let mesaActual = Array(9).fill(null);
let materialElegido = null;
let desafioResuelto = false;

// ELEMENTOS DEL CRAFTEO

const materialesContenedor = document.getElementById("materiales");
const rejilla = document.getElementById("rejilla");

const materialSeleccionado = document.getElementById("materialSeleccionado");

const resultadoCrafteo = document.getElementById("resultadoCrafteo");
const resultadoCrafteoTexto = document.getElementById("resultadoCrafteoTexto");

const objetivoCrafteo = document.getElementById("objetivoCrafteo");

const comprobarCrafteo = document.getElementById("comprobarCrafteo");
const limpiarCrafteo = document.getElementById("limpiarCrafteo");
const siguienteCrafteo = document.getElementById("siguienteCrafteo");

// ========================================
// INICIAR CRAFTEO
// ========================================

function iniciarCrafteo() {
    mesaActual = Array(9).fill(null);

    materialElegido = null;
    desafioResuelto = false;

    desafioCrafteoActual = desafiosCrafteo[
        Math.floor(Math.random() * desafiosCrafteo.length)
    ];

    objetivoCrafteo.textContent = `¡Fabricá ${desafioCrafteoActual.nombre}!`;

    materialSeleccionado.textContent = "Seleccioná un material de tu inventario.";

    resultadoCrafteo.textContent = "?";
    resultadoCrafteoTexto.textContent = "";

    comprobarCrafteo.disabled = false;
    limpiarCrafteo.disabled = false;

    siguienteCrafteo.hidden = true;

    dibujarInventario();
    dibujarMesa();
}

// ========================================
// DIBUJAR INVENTARIO
// ========================================

function dibujarInventario() {
    materialesContenedor.innerHTML = "";

    materiales.forEach(material => {
        const boton = document.createElement("button");

        boton.className = "material";

        boton.innerHTML = `
            <img src="${material.imagen}" alt="${material.nombre}">
        `;

        boton.title = material.nombre;

        if (materialElegido === material.id) {
            boton.classList.add("seleccionado");
        }

        boton.addEventListener("click", () => {
            if (desafioResuelto) return;

            materialElegido = material.id;

            materialSeleccionado.textContent =
                `Material seleccionado: ${material.nombre}`;

            dibujarInventario();
        });

        materialesContenedor.appendChild(boton);
    });
}

// ========================================
// DIBUJAR MESA
// ========================================

function dibujarMesa() {
    rejilla.innerHTML = "";

    mesaActual.forEach((materialId, indice) => {
        const casilla = document.createElement("button");

        casilla.className = "casilla";

        const material = materiales.find(
            item => item.id === materialId
        );

        casilla.innerHTML = material
            ? `<img src="${material.imagen}" alt="${material.nombre}">`
            : "";

        casilla.addEventListener("click", () => {
            if (desafioResuelto) return;

            if (materialElegido) {
                mesaActual[indice] = materialElegido;

                dibujarMesa();

            } else if (mesaActual[indice]) {
                mesaActual[indice] = null;

                dibujarMesa();
            }
        });

        rejilla.appendChild(casilla);
    });
}

// ========================================
// LIMPIAR MESA
// ========================================

limpiarCrafteo.addEventListener("click", () => {
    if (desafioResuelto) return;

    mesaActual = Array(9).fill(null);
    materialElegido = null;

    materialSeleccionado.textContent =
        "Seleccioná un material de tu inventario.";

    dibujarInventario();
    dibujarMesa();

    resultadoCrafteo.textContent = "?";
    resultadoCrafteoTexto.textContent = "";
});

// ========================================
// COMPROBAR RECETA
// ========================================

comprobarCrafteo.addEventListener("click", () => {
    if (desafioResuelto) return;

    const recetaCorrecta = mesaActual.every(
        (material, indice) => {
            return material === desafioCrafteoActual.receta[indice];
        }
    );

    if (recetaCorrecta) {
        respondidas++;
        puntuacion += desafioCrafteoActual.puntos;

        desafioResuelto = true;

        if (desafioCrafteoActual.imagen) {
            resultadoCrafteo.innerHTML = `
                <img
                    src="${desafioCrafteoActual.imagen}"
                    alt="${desafioCrafteoActual.nombre}"
                >
            `;
        } else {
            resultadoCrafteo.textContent =
                desafioCrafteoActual.icono;
        }

        resultadoCrafteoTexto.textContent =
            `¡EXCELENTE! ¡FABRICASTE ${desafioCrafteoActual.nombre.toUpperCase()}! +${desafioCrafteoActual.puntos} PUNTOS`;

        resultadoCrafteoTexto.style.color = "#287b27";

        siguienteCrafteo.hidden = false;

        comprobarCrafteo.disabled = true;
        limpiarCrafteo.disabled = true;

    } else {
        resultadoCrafteo.textContent = "?";

        resultadoCrafteoTexto.textContent =
            "Esa receta no es correcta. ¡Revisá la posición de los materiales!";

        resultadoCrafteoTexto.style.color = "#a13b30";
    }

    actualizarEstadisticas();
});

siguienteCrafteo.addEventListener("click", cerrarVentana);

// ========================================
// ESTADÍSTICAS
// ========================================

function actualizarEstadisticas() {
    puntuacionTexto.textContent = puntuacion;
    respondidasTexto.textContent = respondidas;
}

// ========================================
// CERRAR VENTANA
// ========================================

function cerrarVentana() {
    modalFondo.classList.remove("visible");
}

cerrarModal.addEventListener("click", cerrarVentana);

modalFondo.addEventListener("click", (evento) => {
    if (evento.target === modalFondo) {
        cerrarVentana();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarVentana();
    }
});
