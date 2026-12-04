// =====================================================================
//  CATÁLOGO DE ANESTESIA KEVS
//  Aquí está todo lo que aparece en la página. Para agregar algo,
//  copia un bloque { ... } completo, pégalo debajo del último, pon una
//  coma entre bloques y cambia los textos. Guarda y súbelo a GitHub.
//
//  Reglas para no romper nada:
//   - Los textos van entre comillas "así".
//   - Entre un bloque y otro va una coma:  },  {
//   - Si la página muestra un aviso rojo, revisa la línea que indica.
//
//  Dibujos disponibles para "dibujo": cusum, ekg, ventilacion,
//  capnografia, procedimientos, preanestesia, registro, pacu,
//  farmacologia, documento.
// =====================================================================

window.CATALOGO = {

  // ---- Portada ------------------------------------------------------
  sitio: {
    titulo: "Anestesia Kevs",
    lema: "Herramientas, plantillas y estudios para la práctica de la anestesiología.",
    institucion: "Postgrado de Anestesiología · UPB",
    autor: ""          // opcional: tu nombre como quieres que aparezca
  },

  // ---- Pestaña "Aplicaciones" ---------------------------------------
  //  Cada app va en "items", con la categoría a la que pertenece.
  //  Una categoría sin apps aparece como "En preparación".
  aplicaciones: {
    categorias: [
      { nombre: "Registro y aprendizaje", dibujo: "cusum",
        descripcion: "Bitácoras de procedimientos y curvas de aprendizaje." },
      { nombre: "Electrocardiografía", dibujo: "ekg",
        descripcion: "Lectura e interpretación del EKG en el perioperatorio." },
      { nombre: "Ventilación mecánica", dibujo: "ventilacion",
        descripcion: "Modos, curvas y ajustes del ventilador." }
    ],
    items: [
      {
        nombre: "Bitácora CUSUM",
        categoria: "Registro y aprendizaje",
        descripcion: "Registro de procedimientos con curva de aprendizaje CUSUM por técnica. Funciona sin señal, exporta a Excel y trae la plantilla de Excel en Ajustes.",
        enlace: "apps/bitacora-cusum/",
        etiquetas: ["Registro", "Curva de aprendizaje", "Sin señal"],
        fecha: "2026-10"
      }

      // Ejemplo de una app nueva (borra las barras // del inicio para activarlo):
      // ,{
      //   nombre: "Ritmos en EKG",
      //   categoria: "Electrocardiografía",
      //   descripcion: "Qué hace la app, en una o dos frases.",
      //   enlace: "apps/ritmos-ekg/",
      //   etiquetas: ["EKG"],
      //   fecha: "2026-12"
      // }
    ]
  },

  // ---- Pestaña "Plantillas de anestesiología" -----------------------
  //  archivo: la ruta dentro de "plantillas/" o un enlace completo (https://...).
  plantillas: {
    categorias: [
      { nombre: "Procedimientos", dibujo: "procedimientos",
        descripcion: "Listas de chequeo y formatos para técnicas y procedimientos." },
      { nombre: "Valoración preanestésica", dibujo: "preanestesia",
        descripcion: "Formatos de consulta preanestésica, riesgo y consentimiento." },
      { nombre: "Registro anestésico", dibujo: "registro",
        descripcion: "Hojas de registro intraoperatorio." },
      { nombre: "Recuperación (PACU)", dibujo: "pacu",
        descripcion: "Escalas, criterios de alta y hojas de recuperación." }
    ],
    items: [
      // Ejemplo de una plantilla (borra las barras // del inicio para activarlo):
      // {
      //   nombre: "Hoja de valoración preanestésica",
      //   categoria: "Valoración preanestésica",
      //   descripcion: "Formato para la consulta preanestésica.",
      //   archivo: "plantillas/Valoracion_preanestesica.docx",
      //   formato: "Word",
      //   fecha: "2026-12"
      // }
    ]
  }

};
