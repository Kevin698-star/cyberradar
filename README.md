# CyberRadar — Cartilla Digital Interactiva

Proyecto de Trabajo Social · Ingeniería de Sistemas · Universidad de Pamplona
Colegio Provincial San José de Pamplona · Grados 9°, 10° y 11° · 2026

Versión 1.4.0 | React + TypeScript + Vite + Tauri 2 | interfaz en español | recursos locales.

## Novedades — edición ilustrada ampliada 1.4

- Lectura inmersiva: libro a pantalla completa, papel, cantos, lomo, separadores de colores y fondo de escritorio. Sin cabecera ni menú web durante el aprendizaje. Los separadores 1–7 permiten cambiar de capítulo; la cinta de índice devuelve al índice. Se conserva el acceso mediante teclado, esquinas y gestos táctiles.
- 14 recursos WebP locales generados como escenas ilustrativas: 12 fotografías sintéticas de una plancha original y dos recortes de conceptos gráficos (videojuegos y grupo ilustrado). No son fotografías documentales de estudiantes reales ni del colegio. Las imágenes se incluyen físicamente y no requieren red. Algunos recursos se reutilizan en páginas temáticamente relacionadas.
- Siete dibujos vectoriales originales específicos de capítulo (radar, amenazas, canales, termómetro, lupa, castillo y ruta), infografías complementarias, notas adhesivas y composiciones con fotografías, texto y recortes.
- Nexo renovado con un dibujo vectorial tridimensional estilizado, tres expresiones, movimiento, parpadeo, consejos contextuales en cada pliego y 42 preguntas frecuentes. Siete retos rápidos opcionales y sin nota. Las respuestas se preprograman; no hay IA generativa ni API externa.
- Giro 3D con ambas caras de la hoja, usando una copia decorativa del contenido renderizado y sombras dinámicas. No es un simulador físico de deformación continua; CSS 3D nativo evita dependencias adicionales y conserva compatibilidad con WebView2. Respeta la preferencia de movimiento reducido. En pantallas muy estrechas se apilan las páginas; el contenido extenso puede desplazarse dentro de cada hoja, sin perderse.
- 196 páginas de lectura (28 por módulo), con 112 páginas nuevas respecto a 1.3 y 148 ampliaciones en total. Se conservan las siete actividades, siete casos y 49 preguntas oficiales, con el cálculo 25/75 y la evaluación final de 35 preguntas. Los retos relámpago no cambian la calificación. Se mantienen perfiles, guardado, podio, exportaciones, diagnóstico y encuesta.
- **Corrección EBUSY:** el watcher de Vite ignora `**/src-tauri/**` y conserva `127.0.0.1:1420`.
- Las pruebas unitarias comprueban contenido, evaluación, activos locales y configuración. Se verificó sintaxis TypeScript/TSX y una representación HTML estática de los 98 pliegos de lectura, mediante un renderizador estático de componentes; Chromium no completó las nuevas capturas en este entorno. Las imágenes de vistas-previas son referencias de la versión 1.3, cuyo estilo se conserva. No se dispone de acceso a npm en el entorno de generación: falta comprobar el build real de React y Tauri en Windows. Las vistas de diseño son estáticas, no capturas del ejecutable; sus controles no son funcionales.

### Distribución de lectura

| Capítulo | Antes | Nuevas | Ahora |
|---|---:|---:|---:|
| 1 | 11 | 17 | 28 |
| 2 | 15 | 13 | 28 |
| 3 | 14 | 14 | 28 |
| 4 | 11 | 17 | 28 |
| 5 | 11 | 17 | 28 |
| 6 | 10 | 18 | 28 |
| 7 | 12 | 16 | 28 |
| Total | 84 | 112 | 196 |

Las 28 páginas por capítulo incluyen la apertura y el cierre; las actividades, los casos y las verificaciones son pliegos adicionales. El nuevo contenido es una ampliación pedagógica original, no una transcripción de los Word. Se reutilizan las 14 imágenes locales de la edición 1.3, seleccionadas según el tema de cada página. Las 49 preguntas calificables permanecen sin cambios. Si se conservan datos de una versión previa, un marcador antiguo puede apuntar a una página de lectura distinta por la ampliación; los resultados y etapas completadas no se reinician automáticamente. Para una nueva aplicación en el colegio, crea perfiles nuevos.

## Inicio rápido (Windows 10/11 x64)

1. Extrae TODO el ZIP en una carpeta nueva, por ejemplo `%USERPROFILE%\Desktop\cartilla_cyber`. No sobrescribas el proyecto que ya tienes: este es autónomo.
2. Abre esa carpeta en VS Code. En PowerShell, comprueba que estás en la carpeta que contiene `package.json`.
3. Ejecuta:

```powershell
npm install
npm test
npm run tauri dev
```

El primer `npm install` y la primera compilación de Rust necesitan Internet. Si solo quieres probar la interfaz en navegador, `npm run dev` y abre `http://127.0.0.1:1420`.

## Crear un ejecutable sin instalador

Detén el servidor de desarrollo con Ctrl+C. Ejecuta:

```powershell
npm run portable
```

En Windows, el ejecutable de release debería quedar en:

```
src-tauri\target\release\cartilla-cyber.exe
```

Cópialo a otra carpeta y, si lo deseas, renómbralo a `CyberRadar.exe`. No distribuyas `target/debug`, `node_modules` ni el instalador NSIS. `--no-bundle` compila el binario sin crear instalador. Tauri incrusta los recursos del frontend en release; la aplicación necesita Microsoft Edge WebView2 Runtime en el equipo de destino. Si no está presente, deberá estar disponible antes de ejecutar. No necesita Node, npm, Rust ni servidor en el equipo de destino. El ejecutable no está firmado; Windows SmartScreen puede advertir sobre binarios no reconocidos. No desactives protecciones de seguridad: comprueba el origen del archivo y usa firma de código si la institución lo exige.

También puedes usar `INICIAR_DESARROLLO.cmd` y `COMPILAR_PORTABLE.cmd` desde el explorador. Estos scripts no elevan privilegios ni alteran la política de ejecución de Windows.

### Requisitos del equipo de desarrollo
Node 22.13+ (LTS recomendada; tu Node 26 también puede utilizarse si las dependencias lo admiten), npm, Rust estable MSVC, Visual Studio Build Tools con C++ y WebView2. No se necesitan Python, SQLite, servicios de IA ni API keys. Vite está fijado al puerto 1420. Si está ocupado, detén el servidor de la cartilla anterior.

## Funciones
- Portada animada, guía introductoria y perfiles por alias/grado; diagnóstico inicial opcional de cinco preguntas de propuesta propia (no afecta la nota).
- 7 módulos basados en el Word de contenidos; 6 ataques (incluye quishing) y 6 canales (SMS/MMS añadido como categoría separada conforme al Word de diseño).
- Actividades: radar, álbum, mapa de canales, termómetro simulado, lupa sobre correo ficticio, castillo de defensas y ruta legal.
- 7 casos prácticos con las cinco dimensiones; 14 verificaciones del asistente Nexo (2 por módulo) y banco final de 35 preguntas (5 por módulo).
- Opción múltiple, V/F, completar por selección y relacionar mediante listas de opciones mezcladas; las parejas cuentan como una pregunta y deben acertarse todas.
- Progreso por módulos realmente completados, verificaciones con retroalimentación y bloqueo del desafío final hasta completar 7 módulos.
- Borrador final persistente y revisión de respuestas después de entregar; intentos finales repetibles.
- Podio: Bronce 60–<75, Plata 75–<90, Oro 90–100; por debajo de 60, En formación.
- Métricas locales y exportación CSV/JSON; encuesta breve de satisfacción (1–5, positiva = 4 o 5). Se excluyen perfiles Demo del panel docente.

## Puntuación y decisiones

`puntaje = 25 * correctasVerificacion / 14 + 75 * correctasFinal / 35`, redondeado a dos decimales. Se aplica el nivel al valor redondeado. La ponderación interpreta el 25 % de la evaluación asignado al asistente en el documento de diseño; la prueba final representa el 75 % restante. Las primeras respuestas de las verificaciones se conservan para evitar duplicar puntuación. La revisión no cambia el puntaje. Los intentos finales quedan registrados y el panel toma el último intento de cada perfil. El reconocimiento no es un certificado oficial universitario.

## Persistencia, privacidad y alcance

Se utiliza `localStorage` del WebView, separado por perfil y por origen. Guarda perfiles, etapas de módulo finalizadas, respuestas de verificación, borrador final e intentos. Las tarjetas o dimensiones parcialmente recorridas vuelven a iniciar si sales antes de completar la etapa. No hay registro centralizado, sincronización entre equipos, autenticación docente ni protección contra manipulación local deliberada. El CSV se exporta por equipo; consolida los registros externamente con los ID de perfil. El número de convocados se ingresa en el panel (120 por defecto según el proyecto; ajústalo al grupo real). Los alias no deben ser nombres completos ni documentos; antes de una aplicación con menores, acuerda con el colegio el consentimiento, acceso a registros, conservación y borrado de datos. Limpiar datos de la aplicación o cambiar identificador puede borrar/aislar el progreso; exporta antes. El ejecutable no incluye telemetría ni comunicación externa. Los ejemplos son texto simulado; las rutas oficiales se muestran como referencia para consultar con conexión.

## Estructura

```
src/
  App.tsx                   # navegación, perfiles, módulos, evaluación, resultados y métricas
  main.tsx                  # HashRouter
  style.css                 # sistema visual, animaciones CSS, responsive
  components/Visuals.tsx    # Nexo (SVG), actividades y casos
  components/BookReader.tsx # arte de portada
  components/PhysicalBook.tsx # lector inmersivo y actividades
  lib/expansion.ts # 36 páginas complementarias de la edición anterior
  lib/deeperLearning.ts # 112 páginas nuevas, ejemplos y notas de Nexo
  lib/book.ts               # paginación de los capítulos
  components/Quiz.tsx       # componentes de preguntas y revisión
  data/modules.json         # 7 módulos y casos
  data/checks.json          # 14 verificaciones del asistente
  data/questions.json       # 35 preguntas finales
  data/index.ts             # tipos, nombres y descripciones
  lib/engine.ts             # evaluación, niveles, almacenamiento y CSV
src-tauri/                  # configuración nativa, Rust, icono y permisos
 tests/engine.test.mjs      # pruebas automatizadas de lógica y datos
 tests/book.test.mjs        # pruebas de integridad de lectura
```

Se eligió CSS propio y SVG/Lucide locales en lugar de Tailwind/Motion/Lottie para reducir dependencias; conserva React, TypeScript, Vite, HashRouter y Tauri. No se necesitan imágenes externas. El personaje Nexo es un robot SVG animado original (parpadeo/flotación, estados de retroalimentación), no IA generativa.

## Pruebas

`npm test`: pruebas de integridad de datos, paginación, ampliaciones, recursos, asistente, respuestas, relación de columnas, puntajes, mezcla y CSV. Consulte PRUEBAS.txt para el resultado de esta versión. Fueron ejecutadas satisfactoriamente con Node 22.16 en el entorno de generación. También se analizó la sintaxis de los archivos TS/TSX mediante el compilador TypeScript. No se pudo ejecutar `npm install`, el chequeo completo con tipos reales de React, la interfaz React completa ni la compilación de Tauri porque el entorno de generación no tuvo acceso al registro npm ni toolchain Windows. No se adjunta un EXE precompilado. No hay lockfile generado; `npm install` lo creará en tu equipo. Comprueba antes de entregar:

1. `npm install`, `npm test`, `npm run build`, `npm run tauri dev`.
2. Crear perfil Demo, recorrer las 7 actividades/casos y responder verificaciones; evaluar aciertos y errores.
3. Cerrar/reabrir para comprobar persistencia; responder 35 preguntas y comprobar niveles y revisión.
4. Probar CSV/JSON en el equipo Windows, exportar antes de borrar datos.
5. Compilar `npm run portable`; copiar solo el EXE a otro equipo Windows con WebView2, desconectar Internet y repetir el flujo.

## Contenido y referencias

Base: `Contenido_Cartilla_Digital_Modulos_y_Preguntas.docx` y `Documento de diseño y estructura de contenidos V2.docx` (documentos proporcionados por el equipo). Se conservaron los siete módulos, casos, dimensiones y banco de preguntas; se hicieron ajustes de redacción y precisión (incluidas 22 y 26, HTTPS y contraseñas), se añadió el canal SMS/MMS, se diferenciaron beneficios similares de la pregunta 29, se corrigió la formulación de 2FA, se evitó equiparar señal de alerta con prueba de fraude, se adaptó el caso legal para no incentivar acceder a datos de terceros, y se actualizó la ruta de denuncia final. Se incluyó diagnóstico y satisfacción como instrumentos de propuesta, pendientes de aprobación pedagógica. La información legal es formativa, no asesoría jurídica. Revisar antes de aplicar.

Fuentes institucionales consultadas el 26/11/2026:
- Ley 1273 de 2009: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34492
- CAI Virtual: https://caivirtual.policia.gov.co/
- Portal de ciberseguridad de la Policía Nacional: https://www.policia.gov.co/index.php/ciberseguridad
- Fiscalía, mecanismos de atención/Denuncia Fácil: https://www.fiscalia.gov.co/colombia/transparencia-y-acceso-a-informacion-publica/mecanismos-para-la-atencion-al-ciudadano/

## Solución de problemas
- `Waiting for frontend`: detén otros procesos en el puerto 1420 y asegúrate de que `vite.config.ts` y `src-tauri/tauri.conf.json` conservan `127.0.0.1:1420`.
- `Cannot find module`: ejecuta `npm install` en la carpeta extraída. Si no hay Internet, conecta el equipo para instalar dependencias por primera vez.
- Fallo MSVC/Rust: `npx tauri info`; instala los requisitos oficiales si faltan.
- Exportación: WebView2 puede mostrar una ventana de guardado o utilizar Descargas. Comprueba que los archivos se hayan creado.
