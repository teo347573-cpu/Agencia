const boton = document.getElementById("btn-idioma");

let enIngles = false;

const textos = {

    es: {
        boton: "EN",
        titulo: "Mi Agencia Web",
        subtitulo: "Recibimos tu idea, creamos tu sitio",
        estado: "en construcción - Versión Inicial",
        lblNombre: "Nombre del cliente",
        phNombre: "Ej. Laura Gómez",
        lblCorreo: "Correo electrónico",
        phCorreo: "Ejemplo@gmail.com",
        lblTipo: "Tipo de proyecto",
        opciones: [

            "Página Web / Landing Page",
            "Sitio Web Corporativo / Negocio",
            "Portafolio Personal o Creativo",
            "Tienda Online / E-commerce",
            "Blog o Página de Contenido",
            "Rediseño de Página Existente",
            "Otra idea / Personalizado"
        ],

        lblDesc: "¿Qué página o idea necesitas?",
        phDesc: "Cuéntanos brevemente qué necesitas para tu negocio...",
        enviar: "Enviar solicitud",
        notaRevision: "Reviso cada solicitud personalmente y te respondo por correo.",
        footerCopy: "© Mi Agencia Web"

    },
    en: {

        boton: "ES",
        titulo: "My Web Agency",
        subtitulo: "We receive your idea, we build your site",
        estado: "under construction - Initial Version",
        lblNombre: "Client name",
        phNombre: "e.g. Laura Gómez",
        lblCorreo: "Email address",
        phCorreo: "Example@gmail.com",
        lblTipo: "Project type",
        opciones: [
            "Website / Landing Page",
            "Corporate / Business Website",
            "Personal or Creative Portfolio",
            "Online Store / E-commerce",
            "Blog or Content Site",
            "Website Redesign",
            "Other idea / Custom"
        ],
        lblDesc: "What page or idea do you need?",
        phDesc: "Briefly tell us what you need for your business...",
        enviar: "Send request",
        notaRevision: "I review every request personally and reply by email.",
        footerCopy: "© My Web Agency"

    }
};

function aplicarIdioma(idioma) {
    const t = textos[idioma];

    boton.textContent = t.boton;
    document.getElementById("titulo").textContent = t.titulo;
    document.getElementById("subtitulo").textContent = t.subtitulo;
    document.getElementById("estado").textContent = t.estado;

    document.getElementById("lbl-nombre").textContent = t.lblNombre;
    document.getElementById("input-nombre").placeholder = t.phNombre;

    document.getElementById("lbl-correo").textContent = t.lblCorreo;
    document.getElementById("input-correo").placeholder = t.phCorreo;

    document.getElementById("lbl-tipo").textContent = t.lblTipo;

    const options = document.getElementById("select-tipo").options;
    for (let i = 0; i < options.length; i++) {
        options[i].textContent = t.opciones[i];
    }

    document.getElementById("lbl-desc").textContent = t.lblDesc;
    document.getElementById("input-desc").placeholder = t.phDesc;

    document.getElementById("btn-enviar").value = t.enviar;
    document.getElementById("nota-revision").textContent = t.notaRevision;
    document.getElementById("footer-copy").textContent = t.footerCopy;

    document.documentElement.lang = idioma;
    
}

boton.addEventListener("click", () => {
    enIngles = !enIngles;
    aplicarIdioma(enIngles ? "en" : "es");

});