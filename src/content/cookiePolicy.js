// Cookie policy text. Written to cover the main frameworks at once:
// EU/EEA GDPR + ePrivacy, UK GDPR/PECR, US (CCPA/CPRA and similar state
// laws), Brazil (LGPD), Colombia (Ley 1581 de 2012) and other Latin American
// data protection laws. Update UPDATED and the storage table whenever a new
// tool is added to the site.

export const UPDATED = "2026-11-29";
export const CONTACT_EMAIL = "luchoweb.dev@gmail.com";

export const STORAGE = [
  {
    name: "lang",
    type: { es: "localStorage", en: "localStorage" },
    category: "necessary",
    provider: "luchoweb.dev",
    purpose: {
      es: "Recordar el idioma que elegiste (español o inglés).",
      en: "Remember the language you picked (Spanish or English).",
    },
    duration: { es: "Hasta que lo borres", en: "Until you delete it" },
  },
  {
    name: "lw-cookie-consent",
    type: { es: "localStorage", en: "localStorage" },
    category: "necessary",
    provider: "luchoweb.dev",
    purpose: {
      es: "Guardar tu elección de cookies para no volver a preguntarte en cada visita.",
      en: "Store your cookie choice so you aren't asked again on every visit.",
    },
    duration: { es: "12 meses", en: "12 months" },
  },
];

export const POLICY = {
  es: {
    title: "Política de cookies",
    updatedLabel: "Última actualización",
    intro:
      "Esta política explica qué cookies y tecnologías similares usa luchoweb.dev, para qué sirven y cómo puedes controlarlas. Está pensada para cumplir con las principales normas de privacidad del mundo, sin importar desde dónde nos visites.",
    summaryTitle: "En resumen",
    summary: [
      "Hoy el sitio no usa cookies de analítica, publicidad ni rastreo.",
      "Solo guarda en tu navegador tu idioma y tu elección de cookies, que son necesarios para que funcione.",
      "Si en el futuro se agrega una herramienta opcional, no se cargará hasta que la aceptes.",
      "No vendemos ni compartimos tus datos personales.",
    ],
    tableTitle: "Lo que guardamos hoy",
    tableHeaders: ["Nombre", "Tipo", "Categoría", "Finalidad", "Duración"],
    categoryNames: { necessary: "Necesaria", preferences: "Preferencias", analytics: "Analítica", marketing: "Marketing" },
    sections: [
      {
        title: "1. Responsable",
        body: [
          "El responsable del tratamiento es Lucho Web (luchoweb.dev), con domicilio en Colombia. Puedes escribir sobre cualquier tema de privacidad a {{email}}.",
        ],
      },
      {
        title: "2. Qué son las cookies y tecnologías similares",
        body: [
          "Las cookies son pequeños archivos que un sitio guarda en tu navegador. Las tecnologías similares, como localStorage, sessionStorage, píxeles o scripts de terceros, funcionan de forma parecida. En esta política llamamos “cookies” a todas ellas.",
          "Pueden ser propias (del sitio que visitas) o de terceros, y de sesión (se borran al cerrar el navegador) o persistentes (duran un tiempo definido).",
        ],
      },
      {
        title: "3. Categorías que usamos",
        list: [
          "Necesarias: hacen que el sitio funcione y recuerdan lo que tú pediste, como el idioma o tu elección de cookies. No requieren consentimiento y no se pueden desactivar desde el panel.",
          "Preferencias: recordarían ajustes opcionales. Hoy no hay ninguna.",
          "Analítica: medirían de forma agregada cómo se usa el sitio. Hoy no hay ninguna.",
          "Marketing: permitirían publicidad personalizada o medición de campañas entre sitios. Hoy no hay ninguna.",
        ],
        body: [
          "Las categorías opcionales permanecen bloqueadas por defecto y solo se activan si las aceptas. Si agregamos una herramienta nueva, la listaremos en la tabla de arriba antes de usarla.",
        ],
      },
      {
        title: "4. Enlaces y servicios de terceros",
        body: [
          "El sitio enlaza a LinkedIn, GitHub, TikTok, Amazon y WhatsApp, y la fuente tipográfica se sirve desde nuestro propio dominio. No incrustamos contenido de esos servicios, así que no instalan cookies mientras navegas aquí. Si haces clic y visitas su sitio, se aplican sus propias políticas de privacidad y cookies.",
        ],
      },
      {
        title: "5. Base legal",
        body: [
          "Usamos el almacenamiento necesario porque es imprescindible para darte el servicio que pides (art. 5.3 de la Directiva ePrivacy y art. 6.1.b y 6.1.f del RGPD, o sus equivalentes). Para cualquier cookie opcional, la base legal es tu consentimiento libre, informado, específico e inequívoco (art. 6.1.a del RGPD, art. 7.I de la LGPD y art. 9 de la Ley 1581 de 2012), que puedes retirar en cualquier momento con la misma facilidad con la que lo diste.",
        ],
      },
      {
        title: "6. Cómo gestionar tus preferencias",
        list: [
          "Desde el enlace “Configurar cookies” al pie de cada página puedes aceptar, rechazar o elegir por categoría, y cambiar tu decisión cuando quieras.",
          "Rechazar es tan fácil como aceptar, y rechazar no te impide usar el sitio.",
          "Tu elección se guarda 12 meses; después te volveremos a preguntar. También te preguntaremos de nuevo si esta política cambia de forma importante.",
          "Respetamos la señal Global Privacy Control (GPC) de tu navegador como una solicitud para no vender ni compartir tus datos.",
          "También puedes bloquear o borrar cookies y almacenamiento local desde la configuración de tu navegador. Si borras el almacenamiento, el sitio olvidará tu idioma y tu elección.",
        ],
      },
      {
        title: "7. Tus derechos según dónde estés",
        list: [
          "Unión Europea, EEE y Reino Unido (RGPD, UK GDPR, ePrivacy y PECR): acceso, rectificación, supresión, limitación, portabilidad, oposición y retirada del consentimiento, y derecho a reclamar ante tu autoridad de protección de datos.",
          "Estados Unidos (CCPA/CPRA de California y leyes estatales similares): saber qué datos se recogen, acceder, corregir y eliminar, optar por no vender ni compartir y no ser discriminado por ejercer tus derechos. No vendemos ni compartimos datos personales ni los usamos para publicidad conductual entre contextos.",
          "Brasil (LGPD): confirmación del tratamiento, acceso, corrección, anonimización, portabilidad, eliminación, información sobre con quién se comparten tus datos y revocación del consentimiento, con derecho a acudir a la ANPD.",
          "Colombia (Ley 1581 de 2012 y Decreto 1377 de 2013, habeas data): conocer, actualizar y rectificar tus datos, pedir prueba de la autorización, ser informado del uso, revocar la autorización o pedir la supresión, y presentar quejas ante la Superintendencia de Industria y Comercio (SIC).",
          "Otros países de América Latina (como México, Argentina, Chile o Perú) y Canadá (PIPEDA): los derechos que te reconozca tu ley local, que atenderemos de la misma manera.",
        ],
        body: [
          "Para ejercer cualquiera de estos derechos escribe a {{email}}. Responderemos dentro de los plazos que fije la ley aplicable (por lo general entre 15 días hábiles y 45 días).",
        ],
      },
      {
        title: "8. Transferencias internacionales",
        body: [
          "Los datos guardados por el almacenamiento necesario permanecen en tu propio navegador y no se envían a nuestros servidores. Si en el futuro una herramienta opcional implica transferir datos fuera de tu país, lo indicaremos aquí junto con las garantías aplicables.",
        ],
      },
      {
        title: "9. Menores de edad",
        body: ["Este sitio está dirigido a profesionales y empresas, no a menores de edad, y no recogemos datos de menores a sabiendas."],
      },
      {
        title: "10. Cambios en esta política",
        body: [
          "Podemos actualizar esta política cuando cambien el sitio o la ley. La fecha de arriba indica la última versión. Si el cambio afecta a lo que consentiste, te pediremos tu consentimiento de nuevo.",
        ],
      },
    ],
    back: "Volver al inicio",
    manage: "Configurar cookies",
  },
  en: {
    title: "Cookie policy",
    updatedLabel: "Last updated",
    intro:
      "This policy explains which cookies and similar technologies luchoweb.dev uses, what they are for and how you can control them. It is written to meet the main privacy laws around the world, wherever you visit from.",
    summaryTitle: "In short",
    summary: [
      "The site uses no analytics, advertising or tracking cookies today.",
      "It only stores your language and your cookie choice in your browser, which it needs to work.",
      "If an optional tool is ever added, it won't load until you accept it.",
      "We don't sell or share your personal data.",
    ],
    tableTitle: "What we store today",
    tableHeaders: ["Name", "Type", "Category", "Purpose", "Duration"],
    categoryNames: { necessary: "Necessary", preferences: "Preferences", analytics: "Analytics", marketing: "Marketing" },
    sections: [
      {
        title: "1. Who is responsible",
        body: [
          "The data controller is Lucho Web (luchoweb.dev), based in Colombia. You can write about any privacy matter to {{email}}.",
        ],
      },
      {
        title: "2. What cookies and similar technologies are",
        body: [
          "Cookies are small files a website stores in your browser. Similar technologies, such as localStorage, sessionStorage, pixels or third-party scripts, work in a comparable way. In this policy we call all of them “cookies”.",
          "They can be first-party (set by the site you visit) or third-party, and session (deleted when you close the browser) or persistent (kept for a set time).",
        ],
      },
      {
        title: "3. Categories we use",
        list: [
          "Necessary: make the site work and remember what you asked for, such as your language or your cookie choice. They don't need consent and can't be turned off in the panel.",
          "Preferences: would remember optional settings. None today.",
          "Analytics: would measure, in aggregate, how the site is used. None today.",
          "Marketing: would allow personalized ads or cross-site campaign measurement. None today.",
        ],
        body: [
          "Optional categories stay blocked by default and are only turned on if you accept them. If we add a new tool, we will list it in the table above before using it.",
        ],
      },
      {
        title: "4. Third-party links and services",
        body: [
          "The site links to LinkedIn, GitHub, TikTok, Amazon and WhatsApp, and the typeface is served from our own domain. We don't embed content from those services, so they don't set cookies while you browse here. If you click through to their sites, their own privacy and cookie policies apply.",
        ],
      },
      {
        title: "5. Legal basis",
        body: [
          "We use necessary storage because it is strictly required to provide the service you ask for (Art. 5(3) ePrivacy Directive and Art. 6(1)(b) and 6(1)(f) GDPR, or their equivalents). For any optional cookie, the legal basis is your freely given, informed, specific and unambiguous consent (Art. 6(1)(a) GDPR, Art. 7(I) LGPD and Art. 9 of Colombian Law 1581 of 2012), which you can withdraw at any time as easily as you gave it.",
        ],
      },
      {
        title: "6. Managing your preferences",
        list: [
          "Use the “Cookie settings” link at the bottom of every page to accept, reject or choose by category, and change your mind whenever you like.",
          "Rejecting is as easy as accepting, and rejecting doesn't stop you from using the site.",
          "Your choice is kept for 12 months; after that we will ask again. We will also ask again if this policy changes in a meaningful way.",
          "We honor your browser's Global Privacy Control (GPC) signal as a request not to sell or share your data.",
          "You can also block or delete cookies and local storage in your browser settings. If you clear storage, the site will forget your language and your choice.",
        ],
      },
      {
        title: "7. Your rights, wherever you are",
        list: [
          "European Union, EEA and United Kingdom (GDPR, UK GDPR, ePrivacy and PECR): access, rectification, erasure, restriction, portability, objection and withdrawal of consent, plus the right to complain to your data protection authority.",
          "United States (California CCPA/CPRA and similar state laws): to know what is collected, to access, correct and delete, to opt out of sale or sharing, and not to be discriminated against for using your rights. We don't sell or share personal data or use it for cross-context behavioral advertising.",
          "Brazil (LGPD): confirmation of processing, access, correction, anonymization, portability, deletion, information on who your data is shared with and withdrawal of consent, with the right to petition the ANPD.",
          "Colombia (Law 1581 of 2012 and Decree 1377 of 2013, habeas data): to know, update and correct your data, request proof of authorization, be told how it is used, revoke authorization or request deletion, and file complaints with the Superintendence of Industry and Commerce (SIC).",
          "Other Latin American countries (such as Mexico, Argentina, Chile or Peru) and Canada (PIPEDA): the rights your local law gives you, which we will handle the same way.",
        ],
        body: [
          "To exercise any of these rights, write to {{email}}. We will reply within the time the applicable law sets (usually between 15 business days and 45 days).",
        ],
      },
      {
        title: "8. International transfers",
        body: [
          "Data kept by necessary storage stays in your own browser and is not sent to our servers. If an optional tool ever involves transferring data outside your country, we will say so here along with the safeguards that apply.",
        ],
      },
      {
        title: "9. Children",
        body: ["This site is aimed at professionals and businesses, not children, and we don't knowingly collect data from minors."],
      },
      {
        title: "10. Changes to this policy",
        body: [
          "We may update this policy when the site or the law changes. The date above shows the latest version. If a change affects what you consented to, we will ask for your consent again.",
        ],
      },
    ],
    back: "Back to home",
    manage: "Cookie settings",
  },
};
