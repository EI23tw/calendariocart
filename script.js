// =========================================================
// CONFIGURACIÓN IMPORTANTE
// Déjalo en `true` mientras pruebas las 8 cartas y canciones.
// ANTES de subirlo a GitHub Pages para Lili, cámbialo a `false`.
// =========================================================
const MODO_PRUEBA = false;
const ANIO = 2026;

// =========================================================
// TUS 8 CARTAS + SUS CANCIONES DE MORAT
// =========================================================
const cartas = [
    {
        etiqueta: "L",
        dia: 18,
        esFinal: false,
        titulo: "Día 1 — L de Libro (y de Lo primero) 📖🎄",
        cancion: "En un solo día",
        artista: "Morat",
        audio: "musica/dia1.mp3",
        contenido: `Hola, mi niña hermosa, mi mujer, mi esposa, mi todo… ✨
Sorpresa!! A que no te esperabas esto no? Feliz día baby <3

Si estás leyendo esto, significa que ya empezó oficialmente nuestra cuenta regresiva navideña, que ya te entregué lo que estuve planificando jeje. Quise hacerte un detalle diferente este año: una carta por cada letra de tu nombre, desbloqueándose una cada día hasta llegar a Navidad. Siete letras, siete motivos por los que eres lo mejor que me ha pasado, lo más bonito del año y probablemente de mi vida.

Y no podía empezar con otra cosa que no fuera la L de Libro, exactamente El libro del esclavo… y de lo primero que sentí cuando te conocí.

Ese libro siempre va a tener un lugar especial para mí, porque fue la excusa perfecta del destino para cruzarnos. Todavía me acuerdo de lo primero que pensé al conocerte: me pareciste una persona increíble, de esas que casi no existen en este mundo, simplemente tuve una buena impresión de ti desde el inicio, una chica muy talentosa, cuando pensaba en personas increíbles no podía evitar pensar en ti y muchas veces agradecí al mundo que existas porque a veces el mundo necesita más personitas como tú. Me daba coraje pensar por qué no te habían valorado antes si eras una chica tan linda y tan buena, un terroncito de azúcar, y siempre decía para mis adentros que el chico que llegara a estar contigo iba a ser el más afortunado del mundo. No esperé que la vida nos fuera a juntar incluso si un tramo de nuestras vidas hizo que nos alejáramos y tienes razón quizás en lo más profundo de nosotros ambos teníamos un sentimiento por el otro <3.

Lo más gracioso es que en ese momento ni se me pasaba por la cabeza que ese chico afortunado iba a terminar siendo yo, jsjs. Simplemente empezamos a hablar, las cosas fueron fluyendo poco a poco y, sin darme cuenta, ya no te veía solo como una amiga. Me sentía tan cómodo contigo, tan escuchado y tan en paz, que un día supe que quería que fueras mi novia y que te quedaras en mi vida para siempre, casarme contigo y formar una linda familia con unos lindos peques je...

Gracias por haber aparecido en mi camino y por dejarme entrar en el tuyo. Este es apenas el inicio de la semana… así que guarda un poquito de emoción porque mañana se desbloquea la I (¡y nada de intentar hacer trampa antes de tiempo, curiosita, jeje!). Simplemente se me ocurrió hacerlo y dije ¿Por qué no?, ahorita estás durmiendo mientras yo sigo aquí escribiendo y programando todo jeje, eres tan linda amor… Te esfuerzas mucho siempre.

Te amo muchísimo,
Tu chico universitario, tu marido, tu esposo ❤️`
    },
    {
        etiqueta: "I",
        dia: 19,
        esFinal: false,
        titulo: "Día 2 — I de Inspiración ✨🧵",
        cancion: "Mi suerte",
        artista: "Morat",
        audio: "musica/dia2.mp3",
        contenido: `Hola de nuevo, mi diseñadora favorita, la dueña de mi corazón 💖

Llegó el segundo día de nuestra cuenta regresiva, y hoy la letra I es para decirte algo que tal vez no te repito lo suficiente: la enorme inspiración que eres para mí cada día.

Me encanta ver las ganas que le pones a todo lo que haces. Desde la primera vez que vi tus bocetos, tus medidas y la ropa en miniatura que hacías (que por cierto, todavía me debes ver cómo quedó, q//q), me quedé admirado por el talento y la creatividad que tienes. Eres muy trabajadora que también admiro, siempre tratas de superarte, sabes hacer muchas cosas que muchas veces quedo impresionado. Sé que estás en una etapa súper importante, cerrando la prepa y decidiendo qué camino tomar para tu futuro, y entiendo perfectamente que a veces dé un poco de miedo o que tengas que pensar en cosas prácticas como la estabilidad financiera o por cuál carrera te decidirás al final.

Pero quiero que te grabes algo bien fuerte: elijas la carrera que elijas, sé que vas a brillar y lo vas a hacer increíble, porque tienes esa fuerza y esa dedicación que te hacen destacar en todo, hasta en los concursos en los que te metes. Te apoyaré siempre incluso si pueda estar muy lejos. Y por favor, nunca dejes de lado ese sueño de crear. Para mí siempre vas a ser mi diseñadora de modas, mi pequeña comelibros, y aunque hoy no esté físicamente ahí a tu lado para aplaudirte en primera fila, siempre voy a ser tu fan número uno.

Me inspiras a ser mejor, a esforzarme más y a querer construir un futuro bonito contigo. Estoy demasiado orgulloso de la mujer tan capaz, valiente y genial que eres. Gracias por apoyarme siempre en todo, por estar ahí en mis días buenos y días malos, me motivas mucho a esforzarme más porque al final es lindo… muy lindo saber que estás ahí. Porque hace años no pensé que alguien me apoyaría hasta que llegaste tú a mi vida.

Guarda esta energía bonita, porque mañana se desbloquea la segunda L… y ahí vamos a hablar de las locuras que me haces hacer, jsjs 🎄❤️.

Te amo muchísimo,
Tu chico ❤️`
    },
    {
        etiqueta: "L",
        dia: 20,
        esFinal: false,
        titulo: "Día 3 — L de Locuras 🎀🚶‍♂️",
        cancion: "Yo contigo, tú conmigo",
        artista: "Morat",
        audio: "musica/dia3.mp3",
        contenido: `Hola de nuevo, mi niña bonita 💕

Ya vamos en el tercer día y hoy le toca a la segunda L… la L de Locuras. Porque aceptémoslo: desde que llegaste a mi vida no dejo de hacer locuras por amor, jsjs >//<.

Y no hablo solo de las cosas grandes, sino de esos momentos en los que me descubro haciendo cosas que jamás habría imaginado hacer por nadie más. Como aquella vez que me aventé a caminar 12 kilómetros de regreso a casa cargando una figura de My Melody solo porque la vi y me recordó muchísimo a ti. Cualquiera pensaría que estoy loco, pero en mi cabeza solo pensaba en lo lindo que se sentía llevar algo que tenía tu esencia conmigo.

Contigo he hecho tantas cosas nuevas… desde ponerme en modo súper cursi todo el tiempo sin importarme nada, hasta tomarme un montón de fotos solo para mandártelas (algo que nunca había hecho por nadie, je), o desvelarme programando páginas y sorpresitas raras con tal de sacarte una sonrisa a la distancia. Incluso me dan ganas de vencer la vergüenza de que veas el desorden de mi escritorio solo para poder hacer videollamada contigo y verte en vivo un ratito. O pasarme todo un festival de verano japonés para ver qué recuerdito traerte jeje. Espero darte flores un día también, de verdad que tengo muchas ganas de hacer tanto pero es sorpresa >.<

Me encanta esa versión mía que sacas a relucir. Quizás no sea el chico perfecto, pero si hacer locuras significa demostrarte cuánto me importas y lo enamorado que estoy de ti, entonces prometo seguir haciendo mil más por el resto de mi vida, porque no veo a otra chica más en mi vida que no seas tú.

Descansa bonito hoy, que mañana se desbloquea la segunda I… y prepárate porque vamos a hablar de todos los sueños y planes que tengo guardados para los dos 🌙✨.

Te amo muchísimo,
Tu chico ❤️`
    },
    {
        etiqueta: "I",
        dia: 21,
        esFinal: false,
        titulo: "Día 4 — I de Ilusiones 🏮🌕",
        cancion: "A dónde vamos",
        artista: "Morat",
        audio: "musica/dia4.mp3",
        contenido: `Hola de nuevo, mi amor ✨

Llegamos a la mitad de nuestra cuenta regresiva, y hoy la segunda I es para algo que me saca una sonrisa gigante cada vez que pienso en ti: todas las ilusiones y sueños que tengo guardados para los dos.

¿Sabes qué es lo más bonito que cambió en mí desde que estás en mi vida? Que antes pensaba en el futuro en singular, y ahora ya no puedo imaginarme nada si no estás tú ahí. Antes me preguntaba "¿debería vivir en Japón?" y ahora automáticamente mi cabeza dice "¿deberíamos vivir en Japón? O no importa dónde, quiero que ella esté ahí", jsjs. Y aunque sé que todavía falta camino y que hay mil cosas que ver en su momento, me hace demasiada ilusión imaginar todo lo que vamos a vivir juntos. La escuela de los niños, cuánto costará la casa, me gustaría tener álbumes de fotos y marcos de fotos de tú con nuestros pequeños, estar presente en sus vidas mientras crecen y simplemente estar toda mi vida a tu lado.

Sueño con el día en que podamos viajar los dos, perdernos comprando mil cosas de My Melody, ir a un matsuri de noche y verte con un kimono rosa bajo la luz de la luna (aunque tú te ves preciosa con cualquier cosa y sisi sé que no son cosas que usarías, pero solo para la ocasión, je). Sueño con nuestra casita, con construir una familia, con tener a nuestros niños algún día y contarles todas nuestras anécdotas —las buenas y las loquitas— para que sepan que nunca dejamos de amarnos, incluso saber cómo apoyarlos cuando ellos tengan que volar y descubrir el mundo por su cuenta, cuento contigo que si tenemos una hija… estarás ahí cuando presente a su novio… será algo difícil ver cómo la princesita de papi ya dejó de ser esa pequeña princesita que el rey tenía que cuidar…

Pero también tengo ilusiones chiquitas que muero por cumplir: poder abrazarte sin una pantalla de por medio, darte masajitos cuando no te sientas bien, verte comer feliz y dormir abrazaditos después de un día largo, cuidarte cuando tengas cólicos o dolor de piecitos después de usar los tacones. Contigo, el futuro no me da miedo; me emociona muchísimo.

Ya casi llegamos a la recta final… mañana se desbloquea la primera A, y es para darte las gracias por algo muy importante 🏡❤️.

Te amo muchísimo,
Tu chico ❤️`
    },
    {
        etiqueta: "A",
        dia: 22,
        esFinal: false,
        titulo: "Día 5 — A de Agradecimiento 🏡💛",
        cancion: "Aprender a quererte",
        artista: "Morat",
        audio: "musica/dia5.mp3",
        contenido: `Hola de nuevo, mi vida ✨

Ya estamos en el quinto día, y hoy la primera A es para una palabra que se me queda corta cada vez que pienso en ti: agradecimiento.

Quería dedicarte esta carta entera solo para darte las gracias. Gracias por ser mi hogar, ese lugar seguro donde puedo descansar y apoyarme cuando las cosas se ponen pesadas. Gracias por escucharme siempre, por contarme tus cosas —todo, todito— y por dejarme ser parte de tu mundo. Aprecio muchísimo cómo me mimas siempre que puedes y cómo me apoyas en todo, jsjs.

También quiero darte las gracias por algo enorme: por nunca rendirte. Sé que has pasado por cosas difíciles que no han sido nada fáciles, y me siento el chico más afortunado del mundo por poder tenerte aquí, escucharte hablar por horas y ver esos ojitos tan lindos que tienes. Gracias por seguir eligiéndome incluso cuando hay días nublados o pequeños tropiezos; eso me demuestra lo fuerte que es lo nuestro. Porque al final amo a mi mundo y mi mundo… eres tú, nos amamos mucho y eso es muy lindo porque siempre te veo a ti… a la mujer que amo y quiero estar cada momento de mi vida. Muchas veces he estado… demasiado cansado por equipos vagos, problemas familiares, muchas cosas…, pero lo que me ha inspirado a levantarme una y otra vez… es pensar en mi mujer… porque incluso después de un día difícil, el tráfico y todo, regresar y que esté ahí la mujer que amo… es todo lo que necesito, porque en los brazos de esa mujer… puedo derretirme y ser tan vulnerable, contarte cosas y hacer cosas que nunca pensé contarle a alguien…

Quiero que nunca olvides que esto va en ambos sentidos: siempre puedes descansar en mí, he visto cada una de tus versiones, las amo todas, me gustas tú. En tus días soleados y en los nublados, si alguna vez te sientes cansada o caes, aquí voy a estar para cuidarte y ayudarte a levantarte. Nunca más pienses que estás sola, porque tu chico siempre va a estar ahí para ti.

Ya solo nos quedan dos letras… mañana se desbloquea la N, y es para celebrar lo bonito que es cerrar el año juntos 🎄✨.

Te amo muchísimo,
Tu chico ❤️`
    },
    {
        etiqueta: "N",
        dia: 23,
        esFinal: false,
        titulo: "Día 6 — N de Navidad (y de Nosotros) 🎄✨",
        cancion: "No se va",
        artista: "Morat",
        audio: "musica/dia6.mp3",
        contenido: `Hola de nuevo, mi niña hermosa ❤️

Ya estamos a un pasito de terminar esta cuenta regresiva, y hoy la N no podía ser de otra cosa que de Navidad… y de nosotros.

Me puse a pensar en todo lo que ha sido este año y no puedo evitar sonreír. Pasar estas fechas teniéndote en mi vida hace que esta Navidad se sienta completamente diferente y mucho más bonita. Sé que todavía nos separa la distancia y que no podemos abrazarnos en persona en Nochebuena (aunque ya sabes cuánto me gustaría estar ahí contigo comiendo rico y acurrucados), pero aun así te siento súper cerquita de mí, sabes que soy todo tuyo como tú eres toda mía.

Además, por más que este año pase la Navidad solo por 3er año consecutivo lejos de mi familia, estoy feliz de pasarlo a tu lado, por lo menos saber que una personita a lo lejos está conmigo y nos llevamos en nuestro corazón… me encantaría en algún momento celebrar Navidad contigo juntos. Me encanta saber que, aunque estemos en países distintos, cerramos este año juntos, eligiéndonos y con la certeza de que esto que tenemos es de verdad y que nos sigamos amando mucho siempre a pesar de todo.

Ojalá que esta Navidad te regale momentos súper lindos, mucha paz y muchas sonrisas. Siempre he admirado a la familia que tienes, siento que son tan lindos, espero que esta Navidad la pase bien tu mami, tus hermanos, tu hermana, Giovanni, todos… Yo desde aquí voy a estar pensando en ti a cada ratito, mandándote un abrazo enorme y muchos besitos a la distancia.

No me arrepiento de conocerte, te amo solo a ti, me gustas solo tú, me importas demasiado cariño. Mi corazoncito es tuyo, solo tuyo. Gracias por apoyarme, porque podré lograr grandes cosas siempre, podré tener fans, podré en algún momento tener tantas cosas, pero no me importa, solo me importa que el amor de mi vida esté ahí, gracias por todo lo que haces, simplemente agradezco mucho que existas… mi yo de hace muchos años estaría tan feliz de que me haya enamorado perdidamente de una increíble señorita que mucho me quiere, porque yo también te amo con todo mi cuerpo y alma.

Prepara el corazón, porque mañana se desbloquea la última letra… la A final para cerrar con broche de oro (por lo menos el nombre de mi esposa) 🎁💖.

Te amo muchísimo,
Tu chico ❤️`
    },
    {
        etiqueta: "A",
        dia: 24,
        esFinal: false,
        titulo: "Día 7 — A de Amor ❤️🎄✨",
        cancion: "Mi vida entera",
        artista: "Morat",
        audio: "musica/dia7.mp3",
        contenido: `¡Feliz Navidad, mi niña hermosa, mi esposita, mi mujer, la madre de mis niños! 🎁💖

Llegamos al último día de nuestra cuenta regresiva y completamos tu nombre entero: L-I-L-I-A-N-A. Y para cerrar con broche de oro, la última A no podía ser otra que la A de Amor.

Sé que a veces la frase "te amo" se queda cortísima para explicar todo lo que siento por ti, pero hoy quiero decírtelo con todas las fuerzas de mi corazón: te amo, Liliana Gómez Piña. Te amo por tu forma de ser, por tu sonrisa, por tus ojitos lindos, por lo graciosa que eres y por ese corazón tan gigante que tienes. ¡Eres una chica muy increíble y estoy perdidamente enamorado de ti! Quiero que no solo seas mi novia, sino que seas mi esposa y formar una linda familia los dos. Quiero tener a tus niños… quiero cuidarte siempre, cuando te enfermes, apoyarte en los momentos difíciles, estar ahí siempre a tu lado, siento que la vida es un baile, nunca pensé encontrar una pareja de baile, sin embargo no quiero dejar de seguir bailando contigo a tu lado, solo a tu lado…

Durante esta semana te escribí sobre cómo nos conocimos, cuánto me inspiras, las locuras que hago por ti, nuestros sueños, mi agradecimiento y lo feliz que me hace cerrar este año contigo. Pero al final del día, todo se resume en una sola cosa: te elegí a ti y te voy a seguir eligiendo todos los días de mi vida, hasta que la muerte nos separe que incluso eso no nos separará como dijiste. No quiero nadie más que no seas tú, te amo tal y como eres, estoy orgulloso de ti, por todo lo que logras, cómo cada día creces más, es lindo seguir conociéndote, que me permitas estar a tu lado, gracias por traer ese poco de “Liliana” a mi vida, no necesito a nadie más que no seas tú, siempre te elegiré a ti, tengo solo ojos para ti, soy fiel solo a ti, porque tú eres la persona que quiero toda la eternidad…

Nadie se compara contigo, mi mujer. Ese lugar en mi vida es completamente tuyo y de nadie más. Gracias por ser el mejor regalo que me dio este año y por hacerme sentir el chico más afortunado del mundo. Ojalá que este pequeño calendario te haya sacado muchas sonrisas y te haya hecho sentir lo cerquita que estoy de ti, incluso a la distancia, porque incluso si lo estamos sé que muchas veces en tu corazoncito me has sentido cerca a pesar de todo como yo a ti cada vez que te pienso… cada vez que veo mi llavero con tu nombre… todo y simplemente sonrío como un chico tan enamorado.

Te mando el abrazo más grande del mundo y mil besos (que ya te cobraré en persona, jsjs >//<).

¡Feliz Navidad, mi amor! 🎄🥂❤️
Siempre tuyo,
Luis Ramirez ❤️`
    },
    {
        etiqueta: "🎁 Carta Final de Navidad",
        dia: 25,
        esFinal: true,
        titulo: "¡Feliz Navidad, amor! 🎄❤️",
        cancion: "Porfa no te vayas",
        artista: "Morat",
        audio: "musica/dia8.mp3",
        contenido: `Ejem... sé que ayer ya te dije feliz Navidad, pero jeje, hoy también quiero repetírtelo: ¡Feliz Navidad, amor! 🎄❤️

Espero que te hayan gustado mis detalles, no te lo esperabas, ¿verdad? Bueno, mi princesa, simplemente soy un chico al que siempre le ha encantado hacerte detallitos. Me tomé el tiempo de irlos avanzando de a poquitos en mis ratos libres, o cuando te dejaba durmiendo muy feliz jsjs. Perdón por lo poco, como siempre ya lo sabes; me moriría por poder hacer muchísimas cosas más por ti.

Ah, sí, ¿Morat, no? Sé cuánto te gusta, así que me tomé la molestia de investigar y escuchar varias de sus canciones. ¿Por qué? Porque amo conocer cada vez más de ti: tus gustos, tu historia, tus miedos, todo...

Me parece increíble cómo cada día nos conocemos mejor, y cómo, a pesar de todo, confío en ti como nunca lo había hecho con nadie más, sabiendo que tú también confías plenamente en mí. No dejo de amarte con locura ni de recordar lo increíble que es mi mujer. Siempre has hecho muchísimo por mí, créeme que sí. Muchas veces, cuando los problemas me golpean o me dan ganas de tirar la toalla con los proyectos de la universidad, siempre vienes a mi mente y estás ahí para consolarme con un "tranquilo, amor, ya verás que todo irá bien". Puede parecer poco, pero aprecio con el alma tenerte en mi vida, solo a ti.

Es muy lindo que cada cosa bonita que veo por las calles, cada cosa rosa, me recuerde a ti y seas lo primero que viene a mi cabeza. Que me levante y seas mi primer y último pensamiento del día. Gracias por contarme siempre todo, porque por más que pasen los días, nuestra conexión solo se hace más fuerte y siento que eres mi lugar seguro.

Somos muy melosos y muy pasionales, y eso me encanta, porque no dejo de ver a mi mujer, solo a mi mujer. Gracias por ser mi mejor regalo esta Navidad y por iluminar mis días. Te amo con todo mi corazón, hoy y siempre. ❤️

Y bueno… antes de terminar, quiero aprovechar esta Navidad para hacerte una pregunta que ya te hice una vez, pero que hoy quiero volver a hacerte con todavía más certeza y con el corazón aún más enamorado que aquel día:

Liliana Gómez Piña, ¿quieres volver a ser mi novia? ¿Quieres seguir siendo la mujer que ame toda mi vida, toda la eternidad, la persona con la que camine de la mano en los días soleados y en los días nublados?

Porque si tuviera que elegir mil veces, las mil veces te volvería a elegir a ti. Quiero ser tu hogar, tu apoyo cuando el mundo pese, el que celebre cada uno de tus logros y el que te abrace fuerte cuando necesites descansar. No te prometo perfección, pero sí te prometo un amor sincero, fiel y eterno, de esos que no se rinden nunca. Porque tal como dijo tu mami una vez, si nos queremos de verdad, nunca hay que dejarnos ir.

¿Me dejas seguir amándote por el resto de nuestras vidas, mi esposita? 💍❤️🎄

Siempre tuyo,
Luis ❤️`
    }
];

// =========================================================
// ELEMENTOS DEL REPRODUCTOR Y LÓGICA
// =========================================================
const audio = document.getElementById("reproductorAudio");
const btnPlayPausa = document.getElementById("btnPlayPausa");
const discoVinilo = document.getElementById("discoVinilo");
const barraProgreso = document.getElementById("barraProgreso");
const tiempoActualEl = document.getElementById("tiempoActual");
const tiempoTotalEl = document.getElementById("tiempoTotal");
const avisoAudio = document.getElementById("avisoAudio");

let temporizadorAviso = null;

function estaDesbloqueada(dia) {
    if (MODO_PRUEBA) return true;
    const hoy = new Date();
    const hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const fechaCarta = new Date(ANIO, 11, dia); // 11 = Diciembre
    return hoySinHora >= fechaCarta;
}

function renderizarCartas() {
    const contenedorNombre = document.getElementById("letrasNombre");
    const contenedorFinal = document.getElementById("seccionFinal");

    cartas.forEach((carta) => {
        const desbloqueada = estaDesbloqueada(carta.dia);
        const boton = document.createElement("button");

        if (!carta.esFinal) {
            boton.className = `tarjeta-letra ${desbloqueada ? "desbloqueada" : "bloqueada"}`;
            boton.innerHTML = `
                ${!desbloqueada ? '<span class="candado">🔒</span>' : ""}
                <span class="letra">${carta.etiqueta}</span>
                <span class="fecha-mini">${carta.dia} dic</span>
            `;
            contenedorNombre.appendChild(boton);
        } else {
            boton.className = `tarjeta-final ${desbloqueada ? "desbloqueada" : "bloqueada"}`;
            boton.innerHTML = `
                ${!desbloqueada ? '<span class="candado">🔒</span>' : ""}
                <span class="titulo-final">${carta.etiqueta}</span>
                <span class="fecha-mini">${carta.dia} de diciembre</span>
            `;
            contenedorFinal.appendChild(boton);
        }

        boton.addEventListener("click", () => {
            if (desbloqueada) {
                abrirCarta(carta);
            } else {
                mostrarAviso(`¡Tranquila, curiosita! 🎄 Esta carta se abre el ${carta.dia} de diciembre.`);
            }
        });
    });
}

function abrirCarta(carta) {
    document.getElementById("cartaFecha").innerText = `${carta.dia} de diciembre`;
    document.getElementById("cartaTitulo").innerText = carta.titulo;
    document.getElementById("cartaContenido").innerText = carta.contenido;
    document.querySelector(".hoja-carta").scrollTop = 0;

    // Configurar reproductor para esta carta
    document.getElementById("nombreCancion").innerText = carta.cancion;
    document.getElementById("artistaCancion").innerText = carta.artista;
    avisoAudio.classList.add("oculto");
    barraProgreso.value = 0;
    tiempoActualEl.innerText = "0:00";
    tiempoTotalEl.innerText = "0:00";

    audio.src = carta.audio;
    audio.load();
    audio.play().then(() => {
        actualizarEstadoReproductor(true);
    }).catch(() => {
        actualizarEstadoReproductor(false);
    });

    document.getElementById("modalCarta").classList.remove("oculto");
}

function cerrarCarta() {
    document.getElementById("modalCarta").classList.add("oculto");
    audio.pause();
    audio.currentTime = 0;
    actualizarEstadoReproductor(false);
}

function cerrarSiEsFondo(evento) {
    if (evento.target.id === "modalCarta") {
        cerrarCarta();
    }
}

function alternarAudio() {
    if (audio.paused) {
        audio.play().then(() => {
            avisoAudio.classList.add("oculto");
            actualizarEstadoReproductor(true);
        }).catch(() => {
            avisoAudio.classList.remove("oculto");
        });
    } else {
        audio.pause();
        actualizarEstadoReproductor(false);
    }
}

function actualizarEstadoReproductor(sonando) {
    btnPlayPausa.innerText = sonando ? "⏸" : "▶";
    discoVinilo.classList.toggle("girando", sonando);
}

// Actualizar barra y tiempos mientras suena la canción
audio.addEventListener("loadedmetadata", () => {
    tiempoTotalEl.innerText = formatearTiempo(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration) && audio.duration > 0) {
        barraProgreso.value = (audio.currentTime / audio.duration) * 100;
        tiempoActualEl.innerText = formatearTiempo(audio.currentTime);
    }
});

audio.addEventListener("ended", () => {
    actualizarEstadoReproductor(false);
});

audio.addEventListener("error", () => {
    actualizarEstadoReproductor(false);
    avisoAudio.classList.remove("oculto");
});

barraProgreso.addEventListener("input", () => {
    if (!isNaN(audio.duration) && audio.duration > 0) {
        audio.currentTime = (barraProgreso.value / 100) * audio.duration;
    }
});

function formatearTiempo(segundos) {
    const mins = Math.floor(segundos / 60);
    const segs = Math.floor(segundos % 60);
    return `${mins}:${segs < 10 ? "0" : ""}${segs}`;
}

function mostrarAviso(texto) {
    const aviso = document.getElementById("avisoBloqueado");
    aviso.innerText = texto;
    aviso.classList.remove("oculto");

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => {
        aviso.classList.add("oculto");
    }, 3200);
}

function crearNieve() {
    const contenedor = document.getElementById("nieve");
    for (let i = 0; i < 32; i++) {
        const copo = document.createElement("div");
        copo.className = "copo";
        copo.innerText = "❄";
        copo.style.left = Math.random() * 100 + "vw";
        copo.style.fontSize = (Math.random() * 10 + 10) + "px";
        copo.style.opacity = Math.random() * 0.6 + 0.25;
        copo.style.animationDuration = (Math.random() * 6 + 6) + "s";
        copo.style.animationDelay = (Math.random() * 5) + "s";
        contenedor.appendChild(copo);
    }
}

// Iniciar página
renderizarCartas();
crearNieve();
