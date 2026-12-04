# Anestesia Kevs

Sitio personal con apps y plantillas de anestesiología, publicado con **GitHub Pages** en
**https://kevsmed.github.io/kevsmed/**

```
index.html     portada con las pestañas Aplicaciones y Plantillas (no necesitas editarla)
catalogo.js    lo que aparece en cada pestaña  ← lo que editas
apps/          una carpeta por app (cada una con su index.html)
plantillas/    archivos para descargar (Word, Excel, PDF…)
img/           imagen de la portada (La creación de Adán) y escudos UPB y S.C.A.R.E.
404.html       página para direcciones que no existen
```

## Editar textos, categorías y contenido

Todo se hace en `catalogo.js`: ábrelo en GitHub, pulsa el lápiz (**Edit this file**), cambia lo que necesites y pulsa **Commit changes**. La página se actualiza en unos minutos.

- **Portada:** título, lema, institución y autor en la sección `sitio`. Para cambiar la imagen o los escudos, reemplaza los archivos de `img/` por otros con el mismo nombre.
- **Categorías:** cada pestaña tiene su lista `categorias`, con nombre, descripción y un dibujo (`cusum`, `ekg`, `ventilacion`, `capnografia`, `procedimientos`, `preanestesia`, `registro`, `pacu`, `farmacologia`, `documento`). Una categoría sin contenido aparece como «En preparación».
- **Apps y plantillas:** van en `items`, cada una con su `categoria`. Si la categoría no existe, aparece en «Otras».

## Agregar una app (por ejemplo, de EKG o ventilación)

1. Pide a Claude el archivo `.html` de la app («dame el archivo html de esta app para mi sitio»). Si la app usa funciones que solo existen dentro de Claude, pide una versión independiente.
2. Crea en tu computador una carpeta con nombre corto, en minúsculas, sin espacios ni tildes (por ejemplo `ritmos-ekg`) y guarda dentro el archivo con el nombre `index.html`.
3. En GitHub entra a `apps`, pulsa **Add file > Upload files**, arrastra la carpeta y pulsa **Commit changes**.
4. En `catalogo.js`, dentro de `aplicaciones > items`, copia el bloque de ejemplo, quita las barras `//`, pon `categoria: "Electrocardiografía"` y `enlace: "apps/ritmos-ekg/"`.

## Agregar una plantilla

1. Ponle al archivo un nombre sin espacios ni tildes (por ejemplo `Valoracion_preanestesica.docx`).
2. En GitHub entra a `plantillas`, pulsa **Add file > Upload files**, arrástralo y pulsa **Commit changes**.
3. En `catalogo.js`, dentro de `plantillas > items`, copia el bloque de ejemplo con `archivo: "plantillas/Valoracion_preanestesica.docx"` y su categoría.

## Bitácora CUSUM

- `apps/bitacora-cusum/`: versión sin cuenta; los registros se guardan en el dispositivo.
- `apps/mi-bitacora/`: tu versión personal, sincronizada con Supabase (no aparece en la portada).
- La **plantilla de Excel** está dentro de cada bitácora: **Ajustes > Plantilla de Excel**.

## Mi bitácora con Supabase

**A. Supabase (una sola vez)**
1. Crea una cuenta en [supabase.com](https://supabase.com) y un **New project** (región cercana, por ejemplo São Paulo). Guarda la contraseña de la base de datos.
2. En GitHub abre `apps/mi-bitacora/supabase.sql` y pulsa **Copy raw file**. En Supabase ve a **SQL Editor > New query**, pégalo y pulsa **Run**. Debe decir **Success**.
3. **Authentication > Users > Add user > Create new user**: tu correo y una contraseña, con **Auto Confirm User** marcado.
4. En la configuración de **Authentication**, desactiva **Allow new users to sign up**.
5. Pulsa **Connect** (o **Project Settings > API Keys**) y copia la **URL del proyecto** y la **clave publicable** (`sb_publishable_...`). Nunca uses la clave secreta.
6. **Authentication > URL Configuration**: en **Site URL** pon `https://kevsmed.github.io/kevsmed/apps/mi-bitacora/`.

**B. Conectar la app**
1. En GitHub abre `apps/mi-bitacora/config.js`, pulsa el lápiz, reemplaza `PEGA_AQUI_LA_URL` y `PEGA_AQUI_LA_CLAVE_PUBLICABLE` (dentro de las comillas) y pulsa **Commit changes**.
2. Abre `https://kevsmed.github.io/kevsmed/apps/mi-bitacora/`, ve a **Ajustes > Cuenta y sincronización** e inicia sesión. Repite en cada dispositivo.
3. Pasa tus registros actuales: descarga el Excel de la bitácora donde los tienes y en Mi bitácora usa **Ajustes > Restaurar desde Excel o CSV**.

**C. Respaldo automático**
Instala el repositorio privado `bitacora-respaldos` siguiendo su propio README.

## Cuidados

- **El repositorio es público.** Cualquiera puede ver las apps y plantillas, pero no los registros de nadie. Nunca subas datos de pacientes.
- **No cambies la dirección.** Si renombras el repositorio, tu usuario o la carpeta de una app, los navegadores la tratan como otra app y no verán los registros guardados.
- **Si cometes un error en `catalogo.js`**, la página muestra un aviso rojo con la línea aproximada. En **History** puedes recuperar la versión anterior.
