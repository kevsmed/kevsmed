// =====================================================================
//  CATÁLOGO DE TU SITIO
//  Aquí se lista todo lo que aparece en la portada. Para agregar algo,
//  copia un bloque { ... } completo, pégalo debajo del último, pon una
//  coma entre bloques y cambia los textos. Guarda el archivo y súbelo.
//
//  Reglas para no romper nada:
//   - Los textos van entre comillas "así".
//   - Entre un bloque y otro va una coma:  },  {
//   - Si la portada muestra un aviso rojo, revisa la línea que indica.
// =====================================================================

window.CATALOGO = {

  // ---- Datos de la portada -------------------------------------------
  sitio: {
    titulo: "Mis herramientas de anestesiología",
    autor: "Tu nombre",                       // cámbialo por tu nombre
    contexto: "Residencia de Anestesiología",
    descripcion: "Apps, plantillas y recursos que he creado durante la residencia para registrar, medir y aprender."
  },

  // ---- Apps ------------------------------------------------------------
  //  enlace: la carpeta de la app dentro de "apps/", terminada en "/".
  //          También puede ser un enlace completo (https://...) a una app
  //          que viva en otro lugar.
  apps: [
    {
      nombre: "Bitácora CUSUM",
      descripcion: "Registro de procedimientos con curva de aprendizaje CUSUM por técnica. Funciona sin señal, guarda los datos en el dispositivo y exporta a Excel.",
      enlace: "apps/bitacora-cusum/",
      etiquetas: ["Registro", "Curva de aprendizaje", "Sin señal"],
      fecha: "2026-10"
    }

    // Ejemplo de una app nueva (borra las barras // del inicio para activarlo):
    // ,{
    //   nombre: "Calculadora de dosis",
    //   descripcion: "Qué hace la app, en una o dos frases.",
    //   enlace: "apps/calculadora-dosis/",
    //   etiquetas: ["Farmacología"],
    //   fecha: "2026-12"
    // }
  ],

  // ---- Plantillas y documentos -----------------------------------------
  //  archivo: la ruta del archivo dentro de "plantillas/", o un enlace
  //           completo (por ejemplo, a un documento de Google Drive).
  plantillas: [
    {
      nombre: "Plantilla Excel de la bitácora CUSUM",
      descripcion: "Registro de procedimientos con fórmulas de CUSUM, parámetros por técnica y gráfica de la curva. Para llevar la bitácora en Excel o revisar tus datos.",
      archivo: "plantillas/Bitacora_CUSUM_Anestesiologia.xlsx",
      formato: "Excel",
      fecha: "2026-10"
    }
  ]

};
