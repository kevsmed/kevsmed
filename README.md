# Mis herramientas de anestesiología

Sitio personal con las apps y plantillas que he creado. Se publica gratis con **GitHub Pages**.

```
index.html     portada (no necesitas editarla)
catalogo.js    lista de apps y plantillas que aparecen en la portada  ← lo que editas
apps/          una carpeta por app (cada una con su index.html)
plantillas/    archivos para descargar (Excel, PDF, Word…)
404.html       página para direcciones que no existen
```

## 1. Publicar el sitio por primera vez

1. Crea una cuenta gratuita en [github.com](https://github.com). Tu nombre de usuario será parte de la dirección del sitio, así que elígelo bien: cambiarlo después cambia la dirección.
2. Crea un repositorio nuevo (botón **New**) con el nombre exacto `tuusuario.github.io` (tu usuario en minúsculas). Déjalo **Public** y no marques ninguna casilla. Pulsa **Create repository**.
3. Descomprime `mi-sitio.zip`. En la página del repositorio pulsa **uploading an existing file** y arrastra **todo lo que hay dentro** de la carpeta `mi-sitio` (no la carpeta misma): `index.html` debe quedar en la raíz. Pulsa **Commit changes**.
4. Ve a **Settings > Pages**. En **Build and deployment**, elige **Source: Deploy from a branch**, rama **main** y carpeta **/ (root)**, y pulsa **Save**.
5. Espera entre 1 y 10 minutos y abre `https://tuusuario.github.io`.

## 2. Probar la bitácora CUSUM

1. En la portada, pulsa **Abrir app** en la tarjeta **Bitácora CUSUM**.
2. Registra un caso de prueba, revisa la pestaña **Curva CUSUM** y descarga el Excel.
3. Borra el caso de prueba desde **Mis registros**.
4. En el celular, instálala: Android, menú del navegador > **Instalar app**; iPhone, desde Safari, **Compartir > Agregar a inicio**.
5. Activa el modo avión y ábrela desde el ícono: debe funcionar sin señal.

Los registros se guardan en el dispositivo y navegador donde se hacen. Descarga el Excel con regularidad: es tu respaldo y con él puedes restaurar todo en otro dispositivo (**Ajustes > Restaurar desde Excel o CSV**).

## 3. Cambiar tu nombre y los textos de la portada

Abre `catalogo.js` en GitHub, pulsa el lápiz (**Edit this file**), cambia `autor: "Tu nombre"` y los demás textos, y pulsa **Commit changes**. El sitio se actualiza en unos minutos.

## 4. Agregar una app nueva

1. Pide a Claude el archivo `.html` de la app («dame el archivo html de esta app para mi sitio»). Si la app usa funciones que solo existen dentro de Claude, como la nube o preguntarle a Claude, pide una versión independiente.
2. En tu computador crea una carpeta con un nombre corto, en minúsculas, sin espacios ni tildes (por ejemplo `calculadora-dosis`) y guarda dentro el archivo con el nombre `index.html`.
3. En GitHub entra a la carpeta `apps`, pulsa **Add file > Upload files**, arrastra tu carpeta y pulsa **Commit changes**.
4. Edita `catalogo.js`: copia el bloque de ejemplo que está en la sección de apps, quita las barras `//` y cambia los textos. El enlace es `apps/calculadora-dosis/`.

Si la app vive en otro lugar, pon su dirección completa en `enlace` (por ejemplo `https://...`) y no subas nada.

## 5. Agregar una plantilla

1. Ponle al archivo un nombre sin espacios ni tildes (por ejemplo `Consentimiento_anestesia.docx`).
2. En GitHub entra a `plantillas`, pulsa **Add file > Upload files**, arrástralo y pulsa **Commit changes**.
3. En `catalogo.js` agrega un bloque en `plantillas` con `archivo: "plantillas/Consentimiento_anestesia.docx"`.

## 6. Actualizar una app

Entra a su carpeta dentro de `apps`, sube los archivos nuevos con el mismo nombre (reemplazan a los anteriores) y pulsa **Commit changes**. Los datos de quienes la usan se conservan, porque la dirección no cambia. GitHub guarda todas las versiones anteriores en **History**.

## 7. Mi bitácora (personal, sincronizada con Supabase)

`apps/mi-bitacora/` es tu bitácora para toda la carrera: guarda en el dispositivo, sincroniza entre tus dispositivos con tu propia base de datos y funciona sin señal. No aparece en la portada, porque solo la usas tú; guárdala en favoritos o instálala en el celular.

**A. Supabase (una sola vez)**
1. Crea una cuenta en [supabase.com](https://supabase.com) y un **New project** (región cercana, por ejemplo São Paulo). Guarda la contraseña de la base de datos.
2. En GitHub abre `apps/mi-bitacora/supabase.sql`, pulsa **Copy raw file**. En Supabase ve a **SQL Editor > New query**, pégalo y pulsa **Run**. Debe decir **Success**.
3. **Authentication > Users > Add user > Create new user**: tu correo y una contraseña, con **Auto Confirm User** marcado.
4. En la configuración de **Authentication**, desactiva **Allow new users to sign up**, para que nadie más pueda crear cuentas.
5. Pulsa **Connect** (o **Project Settings > API Keys**) y copia la **URL del proyecto** y la **clave publicable** (`sb_publishable_...`). Nunca uses la clave secreta.
6. **Authentication > URL Configuration**: en **Site URL** pon `https://tuusuario.github.io/apps/mi-bitacora/`.

**B. Conectar la app**
1. En GitHub abre `apps/mi-bitacora/config.js`, pulsa el lápiz, reemplaza `PEGA_AQUI_LA_URL` y `PEGA_AQUI_LA_CLAVE_PUBLICABLE` (dentro de las comillas) y pulsa **Commit changes**. La clave publicable puede estar a la vista: sin tu contraseña no abre nada.
2. Abre `https://tuusuario.github.io/apps/mi-bitacora/`, ve a **Ajustes > Cuenta y sincronización** e inicia sesión. Repite en cada dispositivo.
3. Pasa tus registros actuales: en la bitácora donde los tienes hoy (la de Claude o la de este sitio), descarga el Excel; en Mi bitácora, **Ajustes > Restaurar desde Excel o CSV**.

**C. Respaldo automático**
Instala el repositorio privado `bitacora-respaldos` siguiendo su propio README: cada día guarda una copia de tu base en GitHub y mantiene activo el proyecto de Supabase.

## Cuidados

- **El repositorio es público.** Cualquiera puede ver los archivos (apps y plantillas), pero no los registros de nadie: esos se quedan en cada dispositivo. Nunca subas datos de pacientes.
- **No cambies la dirección.** Si renombras el repositorio, tu usuario o la carpeta de una app, los navegadores la tratan como otra app y no verán los registros guardados.
- **Si cometes un error en `catalogo.js`**, la portada muestra un aviso rojo con la línea aproximada. En **History** puedes ver y recuperar la versión anterior.
