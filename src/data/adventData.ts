/**
 * DATOS DEL CALENDARIO DE ADVIENTO 3D
 * ===================================
 * Archivo pensado para editar fácilmente tus 24 sorpresas románticas.
 *
 * CÓMO GESTIONAR QUÉ CAJAS ESTÁN ABIERTAS DESDE GITHUB:
 * - Cambia `status: "cerrado"` a `status: "abierto"` en el día que quieras
 *   marcar como ya abierto (aparecerá con brillo dorado y desbloqueado).
 * - Si alguna vez quieres reiniciar el progreso guardado en el celular de ella
 *   para que vuelva a coincidir exactamente con este archivo, sube el número
 *   de `calendarVersion` (por ejemplo de 1 a 2) y haz `git push`.
 *
 * CÓMO PROBAR TODOS LOS DÍAS SIN QUE ELLA VEA EL BOTÓN DE VISTA PREVIA:
 * - En GitHub Pages el botón "Modo Vista Previa" queda oculto para ella.
 * - Para verlo tú desde cualquier dispositivo, entra agregando `?fer=1` al link:
 *   https://devfernando23.github.io/adviento/?fer=1
 *
 * FOTOS OPCIONALES:
 * - Guarda tus fotos en `public/fotos/` y coloca `photoUrl: "fotos/dia-02.jpg"`.
 */

export type SurpriseType = "Cupón" | "Recuerdo" | "Cita" | "Carta";
export type DayStatus = "cerrado" | "abierto";

export interface AdventConfig {
  recipientName: string;
  senderName: string;
  calendarTitle: string;
  calendarSubtitle: string;
  /** Sube este número (1 -> 2 -> 3...) si quieres reiniciar el progreso guardado en el navegador de ella */
  calendarVersion: number;
  /** Parámetro secreto en la URL (?fer=1) para mostrar el interruptor de Modo Vista Previa */
  previewQueryParam: string;
  /** Ruta opcional de un archivo mp3 propio en public/music/. Si se omite o falla, suena la cajita musical integrada. */
  customMusicUrl?: string;
}

export interface AdventDay {
  day: number;
  /** Cambia entre "cerrado" y "abierto" para controlar manualmente desde GitHub si la caja inicia abierta */
  status: DayStatus;
  title: string;
  subtitle: string;
  message: string;
  type: SurpriseType;
  accentColor: string;
  /** Ruta opcional a una fotografía en /public (ej. "fotos/nuestra-foto.jpg") */
  photoUrl?: string;
  photoCaption?: string;
  /** Detalles opcionales para tarjetas de tipo 'Cupón' */
  couponTitle?: string;
  couponTerms?: string;
  /** Lista opcional para tarjetas de tipo 'Recuerdo' */
  highlights?: string[];
  /** Plan sugerido para tarjetas de tipo 'Cita' */
  dateDetails?: string;
  /** Firma o posdata para tarjetas de tipo 'Carta' */
  signature?: string;
}

export const ADVENT_CONFIG: AdventConfig = {
  recipientName: "Mi Amor",
  senderName: "Fer",
  calendarTitle: "24 Días Contigo",
  calendarSubtitle: "Un refugio invernal con un detalle cada día hasta Nochebuena",
  calendarVersion: 1,
  previewQueryParam: "fer",
};

export const ADVENT_DAYS: readonly AdventDay[] = [
  {
    day: 1,
    status: "cerrado",
    title: "Empieza nuestra cuenta regresiva",
    subtitle: "Un inicio dulce para un diciembre inolvidable",
    type: "Cupón",
    accentColor: "#d89b48",
    message:
      "Bienvenida a nuestro pequeño refugio invernal, hecho especialmente para ti. Durante los próximos 24 días, cada cajita guarda una carta, un recuerdo, una cita o un cupón pensado solo para verte sonreír. Hoy abrimos la primera.",
    couponTitle: "Vale por un desayuno sorpresa",
    couponTerms:
      "Preparado y servido con todo mi cariño en la cama o donde tú elijas, con tu bebida caliente favorita incluida.",
  },
  {
    day: 2,
    status: "cerrado",
    title: "Diez cosas que amo de ti",
    subtitle: "De las infinitas razones que existen",
    type: "Recuerdo",
    accentColor: "#c86d78",
    message:
      "Hoy no hace falta ningún envoltorio: solo quería dejarte por escrito unas cuantas razones por las que me iluminas cada día.",
    highlights: [
      "La forma en que se te iluminan los ojos cuando algo te emociona.",
      "Tu risa sincera cuando te da un ataque de carcajadas.",
      "Cómo me regalas calma incluso en mis días más pesados.",
      "La ternura con la que cuidas a las personas que quieres.",
      "Tus abrazos cuando hace frío (y cuando no, también).",
      "La pasión que pones en cada uno de tus sueños.",
      "Nuestras bromas privadas que nadie más entendería.",
      "El calor de tu mano cuando caminamos sin prisa.",
      "Lo hermosa que te ves al natural, recién despierta.",
      "El regalo inmenso de que me hayas elegido.",
    ],
  },
  {
    day: 3,
    status: "cerrado",
    title: "Noche de cine y mimos",
    subtitle: "Tu sala privada bajo una cobija tibia",
    type: "Cita",
    accentColor: "#7e8ec9",
    message:
      "Afuera puede hacer frío, pero aquí adentro nos espera una tarde entera para desconectar del mundo, acurrucarnos y ver lo que más se te antoje.",
    dateDetails:
      "Tú eliges la película o maratón sin derecho a queja, yo me encargo de las palomitas, tus snacks favoritos y la manta más suave.",
  },
  {
    day: 4,
    status: "cerrado",
    title: "La casualidad más bonita",
    subtitle: "Un secreto guardado bajo la nieve",
    type: "Carta",
    accentColor: "#d9a45b",
    message:
      "Si alguna vez dudas de cuánto significas para mí, vuelve a abrir esta cajita. Eres la casualidad más bonita que me ha regalado la vida, y si el tiempo volviera atrás, volvería a buscarte y a elegirte mil veces más.",
    signature: "Siempre tuyo, Fer",
  },
  {
    day: 5,
    status: "cerrado",
    title: "Pausa anti-estrés",
    subtitle: "Porque mereces todo el descanso del mundo",
    type: "Cupón",
    accentColor: "#c67085",
    message:
      "Veo cuánto te esfuerzas todos los días y sé que a veces el cansancio pesa. Este vale existe para devolverte un poquito de la paz que siempre me das.",
    couponTitle: "Vale por un masaje relajante de 30 minutos",
    couponTerms:
      "Espalda, hombros o pies, con música tranquila, luz cálida y cero interrupciones.",
  },
  {
    day: 6,
    status: "cerrado",
    title: "La melodía que suena a ti",
    subtitle: "Canciones que guardan nuestra historia",
    type: "Recuerdo",
    accentColor: "#7aa69b",
    message:
      "Dicen que la música guarda los momentos mejor que cualquier cámara. Cada vez que suena una canción suave de amor, mi mente viaja directo a tu sonrisa y a tus gestos. Hoy quiero que pongamos nuestra canción favorita y la cantemos juntos.",
    highlights: [
      "Las canciones que compartimos en trayectos largos.",
      "Tus tarareos distraídos mientras haces tus cosas.",
      "Bailar lento en la sala sin necesidad de una fecha especial.",
    ],
  },
  {
    day: 7,
    status: "cerrado",
    title: "Un antojo dulce",
    subtitle: "¿Helado artesanal o café calientito?",
    type: "Cupón",
    accentColor: "#6da895",
    message:
      "Hoy nos escapamos un rato del reloj para endulzarnos la tarde como te mereces, sin prisas y con buena plática.",
    couponTitle: "Vale por salida por helado o café con postre",
    couponTerms:
      "Canjeable cualquier tarde por los sabores que se te antojen o tu cafetería preferida.",
  },
  {
    day: 8,
    status: "cerrado",
    title: "El día que supe que eras tú",
    subtitle: "Un instante guardado en la memoria",
    type: "Carta",
    accentColor: "#b85c6a",
    message:
      "Recuerdo con claridad el momento en que supe lo especial que eras para mí. No hizo falta una escena de película: bastaron tu sencillez, tu complicidad y la paz enorme que sentí a tu lado. En ese instante comprendí que quería construir muchos inviernos contigo.",
    signature: "Con todo mi amor, Fer",
  },
  {
    day: 9,
    status: "cerrado",
    title: "Paseo bajo las luces de diciembre",
    subtitle: "Una caminata sin prisa de la mano",
    type: "Cita",
    accentColor: "#dfad59",
    message:
      "Quiero llevarte a recorrer las calles iluminadas de la ciudad, con bebidas calientes en las manos, sacando fotos tiernas y disfrutando la brisa de diciembre juntos.",
    dateDetails:
      "Recorrido nocturno para ver las luces navideñas, chocolate caliente o ponche en mano, y parada libre para cenar algo rico.",
  },
  {
    day: 10,
    status: "cerrado",
    title: "Hoy tú llevas la corona",
    subtitle: "El fin definitivo de «lo que tú quieras»",
    type: "Cupón",
    accentColor: "#d6a043",
    message:
      "Para resolver de una vez por todas el dilema más grande de cualquier pareja, hoy el poder gastronómico es completamente tuyo.",
    couponTitle: "Vale por decisión absoluta de la cena",
    couponTerms:
      "Tú decides exactamente qué comemos o cenamos, sin vetos ni «peros» de mi parte.",
  },
  {
    day: 11,
    status: "cerrado",
    title: "Nuestras pequeñas grandes victorias",
    subtitle: "Los detalles cotidianos que nos hacen únicos",
    type: "Recuerdo",
    accentColor: "#8b98cf",
    message:
      "El amor de verdad no vive solo en los aniversarios, sino en la forma en que hemos hecho equipo cada día.",
    highlights: [
      "Reírnos de tonterías hasta quedarnos sin aire.",
      "Entendernos en medio de una habitación con una sola mirada.",
      "Sostenernos cuando alguno llega agotado al final del día.",
      "Los planes improvisados que terminan siendo nuestros favoritos.",
      "Convertir cualquier lugar ordinario en un hogar mientras estemos juntos.",
    ],
  },
  {
    day: 12,
    status: "cerrado",
    title: "Capturando nuestras sonrisas",
    subtitle: "Recuerdos para mirar dentro de muchos años",
    type: "Cupón",
    accentColor: "#6a9ec4",
    message:
      "Me encanta guardar fotografías tuyas y retratos de los dos, así que este vale es para llenar nuestro álbum de nuevos recuerdos.",
    couponTitle: "Vale por sesión de fotos juntos",
    couponTerms:
      "Todas las fotos que quieras —románticas, divertidas o espontáneas— con mi mejor sonrisa y cero quejas.",
  },
  {
    day: 13,
    status: "cerrado",
    title: "Mi lugar seguro",
    subtitle: "Calma en medio del ruido del mundo",
    type: "Carta",
    accentColor: "#c4846c",
    message:
      "A veces el mundo corre demasiado rápido, lleno de pendientes y prisa; pero apenas llego contigo, todo baja el volumen. Eres mi refugio, el lugar donde puedo ser completamente yo sin máscaras. En tus brazos encontré el hogar que no sabía que estaba buscando.",
    signature: "Gracias por ser mi paz, Fer",
  },
  {
    day: 14,
    status: "cerrado",
    title: "Antojo a domicilio",
    subtitle: "Un rescate dulce directo a tu puerta",
    type: "Cupón",
    accentColor: "#cf6c80",
    message:
      "¿Un día largo o un antojo repentino a media tarde? Usa este cupón cuando quieras y deja que yo me encargue de consentirte.",
    couponTitle: "Vale por tu postre o antojo favorito a domicilio",
    couponTerms:
      "Válido para pedir o llevarte personalmente ese chocolate, pastelito o antojo que te alegre el día.",
  },
  {
    day: 15,
    status: "cerrado",
    title: "Una promesa en papel dorado",
    subtitle: "Palabras que quiero cumplirte siempre",
    type: "Carta",
    accentColor: "#ddb05b",
    message:
      "Hoy quiero dejarte una promesa sencilla y honesta: prometo cuidarte, escucharte con paciencia, celebrar tus logros como propios, hacerte reír cuando el día se nuble y recordarte siempre lo inmensamente valiosa que eres.",
    signature: "Con todo mi corazón, Fer",
  },
  {
    day: 16,
    status: "cerrado",
    title: "El comodín sagrado",
    subtitle: "Úsalo con sabiduría real",
    type: "Cupón",
    accentColor: "#9a7ec7",
    message:
      "Un poder extraordinario acaba de caer en tus manos esta mañana. Guárdalo bien para el momento oportuno.",
    couponTitle: "Vale por tener la razón durante 24 horas",
    couponTerms:
      "Ganas automáticamente cualquier debate amistoso del día, con veredicto oficial e inapelable.",
  },
  {
    day: 17,
    status: "cerrado",
    title: "Sueños para nuestro futuro",
    subtitle: "Todo lo hermoso que nos falta por vivir",
    type: "Carta",
    accentColor: "#759ec9",
    message:
      "Cuando imagino el año que viene y las páginas en blanco que nos esperan, lo que más ilusión me da es verte en cada una de ellas. Quiero más viajes, más sobremesas largas, más metas cumplidas hombro a hombro y seguir creciendo contigo.",
    signature: "Por todo lo que viene, Fer",
  },
  {
    day: 18,
    status: "cerrado",
    title: "Cena a la luz de las velas",
    subtitle: "Una velada íntima solo para dos",
    type: "Cita",
    accentColor: "#b5485a",
    message:
      "Reservemos una noche entera para vestirnos bonito o crear nuestro propio restaurante en casa, con velas cálidas, buena música y tiempo solo para mirarnos.",
    dateDetails:
      "Cena especial preparada por mí o en tu lugar favorito, con copa para brindar y un postre compartido.",
  },
  {
    day: 19,
    status: "cerrado",
    title: "Un frasco lleno de besos",
    subtitle: "Para los días en que me extrañes un poquito",
    type: "Recuerdo",
    accentColor: "#d16d7a",
    message:
      "Si alguna tarde nos toca estar lejos o simplemente quieres sentirme cerca, recuerda que aquí tienes un frasco infinito de besos pendientes esperando a ser cobrados en cuanto nos veamos.",
    highlights: [
      "Un beso suave en la frente antes de dormir.",
      "Un beso inesperado mientras cocinamos o reímos.",
      "Un beso lento cuando nos reencontramos al final del día.",
    ],
  },
  {
    day: 20,
    status: "cerrado",
    title: "Noche desconectada",
    subtitle: "Sin pantallas, sin prisa, solo tú y yo",
    type: "Cita",
    accentColor: "#6d7fb8",
    message:
      "A veces el plan más lujoso del mundo es apagar las notificaciones, ponernos pijama cómoda y platicar durante horas hasta quedarnos dormidos abrazados.",
    dateDetails:
      "Pijamada tibia, celulares en modo avión, bebida caliente, algo rico para picar y conversación sin reloj.",
  },
  {
    day: 21,
    status: "cerrado",
    title: "Un poema sin pretensiones",
    subtitle: "Versos sinceros para la noche más larga",
    type: "Carta",
    accentColor: "#d49b62",
    message:
      "No hacen falta rimas perfectas cuando lo que siento es tan real. Eres la luz serena que templa mis mañanas, la risa que desarma cualquier miedo y el abrazo donde todo vuelve a su lugar. Si pudiera volver a empezar, te buscaría mucho antes solo para amarte más tiempo.",
    signature: "— Fer",
  },
  {
    day: 22,
    status: "cerrado",
    title: "El abrazo más cálido",
    subtitle: "Recarga de alma instantánea y sin vencimiento",
    type: "Cupón",
    accentColor: "#6ca697",
    message:
      "Este cupón es distinto a todos los demás: nunca caduca y se renueva cada vez que lo necesitas.",
    couponTitle: "Vale por un abrazo de oso infinito",
    couponTerms:
      "De esos abrazos largos y apretados que reinician el mundo, válido a cualquier hora y sin límite de usos.",
  },
  {
    day: 23,
    status: "cerrado",
    title: "Víspera de Nochebuena",
    subtitle: "A solo unas horas de la última cajita",
    type: "Carta",
    accentColor: "#c45a5a",
    message:
      "Mañana es Nochebuena. Al mirar atrás todo este año, no me queda ninguna duda de que mi mayor fortuna ha sido caminarlo contigo. Gracias por tu paciencia, por tu luz y por hacerme sentir tan afortunado cada día. Prepárate para mañana.",
    signature: "Con toda mi ilusión, Fer",
  },
  {
    day: 24,
    status: "cerrado",
    title: "Feliz Nochebuena, mi vida",
    subtitle: "La última y más brillante puerta de nuestro calendario",
    type: "Cupón",
    accentColor: "#e6b95c",
    message:
      "Llegamos al día 24. La Navidad al fin está aquí, y aunque las luces y los regalos son hermosos, el verdadero milagro de mi vida eres tú. Gracias por cada sonrisa, cada abrazo y por hacer de mis días un hogar. Feliz Navidad, mi amor.",
    couponTitle: "Gran Cupón de Nochebuena: Un deseo ilimitado",
    couponTerms:
      "Válido para pedir lo que tu corazón sueñe: una escapada juntos, un regalo especial o un día entero dedicado exclusivamente a ti.",
    signature: "Te amo hoy y siempre, Fer",
  },
];

export const ADVENT_DAY_MAP: ReadonlyMap<number, AdventDay> = new Map(
  ADVENT_DAYS.map((entry) => [entry.day, entry])
);

export const DEFAULT_OPENED_DAYS: readonly number[] = ADVENT_DAYS.filter(
  (entry) => entry.status === "abierto"
).map((entry) => entry.day);
