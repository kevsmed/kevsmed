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
//  capnografia, monitor, estudio, procedimientos, preanestesia,
//  registro, pacu, farmacologia, documento.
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
  //  "autor" es opcional: úsalo para apps hechas por otra persona.
  aplicaciones: {
    categorias: [
      { nombre: "Registro y aprendizaje", dibujo: "cusum",
        descripcion: "Bitácoras de procedimientos y curvas de aprendizaje." },
      { nombre: "Estudio y repaso", dibujo: "estudio",
        descripcion: "Tarjetas, preguntas y repaso espaciado para fijar lo estudiado." },
      { nombre: "Simulación", dibujo: "monitor",
        descripcion: "Casos clínicos con monitor y decisiones en tiempo real." },
      { nombre: "Electrocardiografía", dibujo: "ekg",
        descripcion: "Lectura e interpretación del EKG en el perioperatorio." },
      { nombre: "Ventilación mecánica", dibujo: "ventilacion",
        descripcion: "Modos, curvas y ajustes del ventilador." },
      { nombre: "Anestesia regional", dibujo: "procedimientos",
        descripcion: "Bloqueos, neuroeje y seguridad de las técnicas regionales." }
    ],
    items: [
      {
        nombre: "Bitácora CUSUM",
        categoria: "Registro y aprendizaje",
        descripcion: "Registro de procedimientos con curva de aprendizaje CUSUM por técnica. Funciona sin señal, exporta a Excel y trae la plantilla de Excel en Ajustes.",
        enlace: "apps/bitacora-cusum/",
        etiquetas: ["Registro", "Curva de aprendizaje", "Sin señal"],
        fecha: "2026-10"
      },
      {
        nombre: "Repaso espaciado",
        categoria: "Estudio y repaso",
        descripcion: "Tarjetas con repetición espaciada de relajantes neuromusculares, reversión, ventilación mecánica e interacción corazón-pulmón, y casos por procedimiento (dosis, volúmenes, TOF) cuyos errores vuelven al repaso.",
        enlace: "apps/repaso-espaciado/",
        etiquetas: ["Relajantes", "Ventilación", "Casos"],
        fecha: "2026-12"
      },
      {
        nombre: "Simulador NORA",
        categoria: "Simulación",
        descripcion: "Casos de anestesia fuera del quirófano: resonancia, neurointervencionismo, hemodinámica y endoscopias, con monitor en vivo y decisiones contra reloj.",
        enlace: "apps/simulador-nora/",
        etiquetas: ["NORA", "Casos", "Monitor"],
        fecha: "2026-12"
      },
      {
        nombre: "EKG en marcapasos y DAI",
        categoria: "Electrocardiografía",
        descripcion: "Cómo cambia el trazo con y sin imán según el modo (AAI, VVI, DDD, DAI), el fabricante y la batería, con ejercicios de disfunción del dispositivo.",
        enlace: "apps/ekg-marcapasos/",
        etiquetas: ["Marcapasos", "DAI", "Imán"],
        fecha: "2026-12"
      },
      {
        nombre: "Antitrombóticos y anestesia regional",
        categoria: "Anestesia regional",
        descripcion: "Versión preliminar, sujeta a cambios. Planea punción, catéter, retiro y reinicio hacia adelante o hacia atrás; calendario perioperatorio de anticoagulantes orales, stents, laboratorio, TEG/ROTEM y protocolo de hematoma.",
        enlace: "apps/anticoagulacion-regional/",
        etiquetas: ["ASRA 2025", "AHA/ACC 2026", "Neuroeje", "Preliminar"],
        autor: "Kevin Graciano",
        fecha: "2026-12"
      }


      // Ejemplo de una app nueva (borra las barras // del inicio para activarlo):
      // ,{
      //   nombre: "Curvas del ventilador",
      //   categoria: "Ventilación mecánica",
      //   descripcion: "Qué hace la app, en una o dos frases.",
      //   enlace: "apps/curvas-ventilador/",
      //   etiquetas: ["Ventilación"],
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
      {
        nombre: "Valoración preanestésica Neuro",
        categoria: "Valoración preanestésica",
        descripcion: "Formato completo de consulta preanestésica con examen neurológico, vía aérea, análisis, plan y recomendaciones. Editable y listo para copiar a la historia clínica.",
        archivo: "plantillas/valoracion-preanestesica-neuro.html",
        formato: "Web",
        etiquetas: ["Neuro", "Preanestesia"],
        autor: "Kevin Graciano",
        fecha: "2026-12"
      }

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
