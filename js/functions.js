var salida = "";

// ─── DATOS ───────────────────────────────────────────────────────────────────

const nombresJaponeses = [
    "Haruto", "Yuto", "Sota", "Yuki", "Hayato",
    "Haruki", "Ryusei", "Koki", "Sora", "Ren",
    "Kaito", "Shota", "Daiki", "Takumi", "Riku",
    "Yuma", "Kento", "Naoki", "Ryota", "Hiroto",
    "Kazuki", "Tatsuya", "Kei", "Shun", "Yoshi",
    "Akira", "Kenji", "Taro", "Saburo", "Ichiro",
    "Jiro", "Makoto", "Satoshi", "Noboru", "Hideo",
    "Masashi", "Tomoki", "Yusei", "Kohei", "Ryosei",
    "Sakura", "Yui", "Hina", "Aoi", "Rin",
    "Misaki", "Nana", "Miku", "Ayane", "Koharu",
    "Hinata", "Miyu", "Yuna", "Saki", "Akane",
    "Haruka", "Nanami", "Kana", "Mio", "Yuka",
    "Mei", "Riko", "Noa", "Aya", "Asahi",
    "Kotone", "Ichika", "Madoka", "Kanon", "Sumire",
    "Chiaki", "Tsukasa", "Ryoko", "Asuka", "Yoko",
    "Natsuki", "Momoka", "Azusa", "Shiori", "Honoka",
    "Reo", "Shu", "Tsubasa", "Minato", "Yoru",
    "Ibuki", "Nagi", "Izumi", "Fuma", "Takeru",
    "Yukina", "Sena", "Haru", "Touma", "Reiji",
    "Kirara", "Yuzuki", "Mana", "Suzu", "Runa"
];

const apellidosAlemanes = [
    "Müller", "Schmidt", "Schneider", "Fischer", "Weber",
    "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann",
    "Schäfer", "Koch", "Bauer", "Richter", "Klein",
    "Wolf", "Schröder", "Neumann", "Schwarz", "Zimmermann",
    "Braun", "Krüger", "Hofmann", "Hartmann", "Lange",
    "Schmitt", "Werner", "Schmitz", "Krause", "Meier",
    "Lehmann", "Schmid", "Schulze", "Maier", "Köhler",
    "Herrmann", "König", "Walter", "Mayer", "Huber",
    "Kaiser", "Fuchs", "Peters", "Lang", "Scholz",
    "Möller", "Weiß", "Jung", "Hahn", "Schubert",
    "Vogel", "Friedrich", "Keller", "Günther", "Frank",
    "Berger", "Winkler", "Roth", "Beck", "Lorenz",
    "Baumann", "Franke", "Albrecht", "Schuster", "Simon",
    "Ludwig", "Böhm", "Winter", "Kramer", "Vogt",
    "Stein", "Jäger", "Otto", "Sommer", "Groß",
    "Seidel", "Heinrich", "Brandt", "Haas", "Schreiber",
    "Graf", "Schulte", "Dietrich", "Ziegler", "Kuhn",
    "Kühn", "Pohl", "Engel", "Horn", "Busch",
    "Bergmann", "Thomas", "Voigt", "Sauer", "Arnold",
    "Pfeiffer", "Wolff", "Brunner", "Kraus", "Hammer"
];

const nombresArabes = [
    "Mohammed", "Ahmed", "Ali", "Omar", "Ibrahim",
    "Khalid", "Hassan", "Yusuf", "Abdullah", "Tariq",
    "Bilal", "Samir", "Nasser", "Rami", "Kareem",
    "Zaid", "Faisal", "Majid", "Wael", "Adnan",
    "Sami", "Walid", "Hasan", "Ammar", "Jamal",
    "Badr", "Hamza", "Anas", "Qasim", "Marwan",
    "Tarek", "Moussa", "Ayman", "Reda", "Essam",
    "Sherif", "Osama", "Imad", "Ghassan", "Ziyad",
    "Mazen", "Nidal", "Raed", "Shadi", "Hani",
    "Eyad", "Emad", "Loai", "Khaled", "Jaber",
    "Fatima", "Aisha", "Maryam", "Nour", "Layla",
    "Zahra", "Hana", "Rania", "Dina", "Yasmin",
    "Sara", "Lina", "Rana", "Amira", "Nadia",
    "Salma", "Hiba", "Rima", "Maya", "Abeer",
    "Ghada", "Samira", "Hala", "Amal", "Ruba",
    "Iman", "Sana", "Lubna", "Mariam", "Nawal",
    "Dalal", "Widad", "Asma", "Duaa", "Safaa",
    "Mona", "Ola", "Nada", "Rand", "Suhad",
    "Lama", "Reem", "Wafa", "Zainab", "Arwa",
    "Hajar", "Sumaya", "Basma", "Shahd", "Leen"
];

const apellidosBrasilenos = [
    "Silva", "Santos", "Oliveira", "Souza", "Rodrigues",
    "Ferreira", "Alves", "Pereira", "Lima", "Gomes",
    "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida",
    "Lopes", "Sousa", "Fernandes", "Vieira", "Barbosa",
    "Rocha", "Dias", "Nascimento", "Andrade", "Moreira",
    "Nunes", "Marques", "Machado", "Mendes", "Freitas",
    "Cardoso", "Ramos", "Gonçalves", "Santana", "Teixeira",
    "Moura", "Correia", "Borges", "Araújo", "Melo",
    "Cavalcanti", "Pires", "Azevedo", "Castro", "Monteiro",
    "Pinto", "Cunha", "Fonseca", "Campos", "Brito",
    "Duarte", "Miranda", "Guimarães", "Peixoto", "Vargas",
    "Figueiredo", "Nogueira", "Coelho", "Tavares", "Lacerda",
    "Matos", "Barros", "Medeiros", "Siqueira", "Magalhães",
    "Carneiro", "Porto", "Sampaio", "Rezende", "Braga",
    "Vasconcelos", "Xavier", "Batista", "Bezerra", "Corrêa",
    "Macedo", "Queiroz", "Pinheiro", "Gaspar", "Leite",
    "Azevedo", "Dorneles", "Paiva", "Serrano", "Leal",
    "Ávila", "Faria", "Abreu", "Valente", "Pacheco",
    "Bastos", "Bettencourt", "Coutinho", "Maia", "Raposo",
    "Esteves", "Trindade", "Simões", "Passos", "Morais"
];

// ─── UTILIDADES ──────────────────────────────────────────────────────────────

/**
 * Devuelve un elemento aleatorio de un arreglo.
 */
const aleatorio = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Genera los datos de un alumno para un índice dado.
 * Nombre principal: japonés o árabe.
 * Segundo nombre (opcional): japonés o árabe.
 * Apellidos: alemán o brasileño.
 * @returns {{ matricula, apellido1, apellido2, nombre, correo }}
 */
function generarAlumno(baseMatricula, indice) {
    const matricula = baseMatricula + indice;

    // Apellido 1: alemán o brasileño
    const apellido1 = aleatorio(aleatorio([apellidosAlemanes, apellidosBrasilenos]));

    // Apellido 2: alemán o brasileño (con posibilidad de null ~20%)
    const apellido2 = Math.random() < 0.2
        ? null
        : aleatorio(aleatorio([apellidosAlemanes, apellidosBrasilenos]));

    // Nombre principal: japonés o árabe
    const nombrePrincipal = aleatorio(aleatorio([nombresJaponeses, nombresArabes]));

    // Segundo nombre (50% de probabilidad): japonés o árabe
    const tieneSegundoNombre = Math.random() < 0.5;
    const nombre = tieneSegundoNombre
        ? `${nombrePrincipal} ${aleatorio(aleatorio([nombresJaponeses, nombresArabes]))}`
        : nombrePrincipal;

    return {
        matricula,
        apellido1,
        apellido2,
        nombre,
        correo: `a${matricula}@unison.mx`,
    };
}

/**
 * Genera un arreglo de N alumnos.
 */
function generarAlumnos(n, baseMatricula = 224250000) {
    return Array.from({ length: n }, (_, i) => generarAlumno(baseMatricula, i));
}

// ─── FORMATEADORES ───────────────────────────────────────────────────────────

function formatearSQL(alumnos) {
    const filas = alumnos.map(({ matricula, apellido1, apellido2, nombre, correo }) => {
        const ap2 = apellido2 ? `UPPER('${apellido2}')` : "NULL";
        return `(${matricula}, UPPER('${apellido1}'), ${ap2}, '${nombre}', '${correo}')`;
    });
    return `INSERT INTO alumnos VALUES\n${filas.join(",\n")};`;
}

function formatearCSV(alumnos) {
    const cabecera = "matricula,apellido1,apellido2,nombre,correo";
    const filas = alumnos.map(({ matricula, apellido1, apellido2, nombre, correo }) =>
        `${matricula},${apellido1},${apellido2 ?? "NULL"},${nombre},${correo}`
    );
    return [cabecera, ...filas].join("\n");
}

function formatearJSON(alumnos) {
    return JSON.stringify(
        alumnos.map(({ matricula, apellido1, apellido2, nombre, correo }) => ({
            matricula,
            apellido1,
            apellido2: apellido2 ?? null,
            nombre,
            correo,
        })),
        null,
        2
    );
}

// ─── CONTROLADORES ───────────────────────────────────────────────────────────

const FORMATOS = {
    "1": { formatear: formatearSQL, archivo: "sistema_escolar.sql" },
    "2": { formatear: formatearSQL, archivo: "sistema_escolar.sql" },
    "3": { formatear: formatearCSV, archivo: "sistema_escolar.csv" },
    "4": { formatear: formatearJSON, archivo: "sistema_escolar.json" },
};

function generar() {
    const opcion    = document.getElementById("opcion").value;
    const registros = parseInt(document.getElementById("registros").value, 10);
    const formato   = FORMATOS[opcion];
    if (!formato) return;

    const alumnos = generarAlumnos(registros);
    salida = formato.formatear(alumnos);

    document.getElementById("salida").innerHTML = salida.replaceAll("\n", "<br>");
}

function guardarArchivo() {
    const opcion  = document.getElementById("opcion").value;
    const formato = FORMATOS[opcion];
    if (!formato || !salida) return;

    const link = document.createElement("a");
    link.href          = "data:text/plain;charset=UTF-8," + encodeURIComponent(salida);
    link.download      = formato.archivo;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}