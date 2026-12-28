# Hotel Edificio Torrico — Aplicaciones Web

Práctica experimental Unidad I · UTEQ · Software, 5to A · Grupo 8.

## Integrantes
- Francisco Javier Arboleda Yanza
- Denisses Fabiola Huilcapi León
- Allan Noe Villafuerte Rosero

## Proyecto
Versión independiente del sitio público del sistema hotelero Torrico. Conserva su identidad, fotografías y contenido público, pero utiliza HTML5, CSS3 y JavaScript ES6+ sin Flask ni PostgreSQL. No incluye el panel administrativo ni realiza reservas reales. Los datos de JSONPlaceholder son ficticios.

## Ejecutar
Abrir esta carpeta en VS Code, instalar Live Server y abrir index.html con **Go Live**. Alternativa desde la raíz:

```powershell
python -m http.server 5500
```

Visitar http://127.0.0.1:5500/index.html. Para la API se requiere conexión a Internet.

## Organización
- `index.html`: estructura y formulario semántico.
- `css/estilos.css`: estilos mobile-first, variables, Grid, Flexbox.
- `js/app.js`: formulario y consumo asíncrono de JSONPlaceholder.
- `img/`, `iconos/`: recursos propios del proyecto original.
- `docs/`: evidencias y guía de validación (cuando se complete la auditoría).

## Publicación
Crear un repositorio nuevo de GitHub (por ejemplo, Torrico-Aplicaciones-Web), añadir a los integrantes como colaboradores y mantener el historial del proyecto separado de Administración de Bases de Datos. Cada integrante debe hacer una contribución real con su propia cuenta; no se deben atribuir commits a terceros.

## Resultados obtenidos (27/12/2026)

| Indicador | Antes | Después |
| --- | ---: | ---: |
| Lighthouse Mobile / Accessibility | 90 | 100 |
| WAVE (motor): errores | 0 | 0 |
| WAVE (motor): contraste | 3 | 0 |
| Nu HTML Checker: errores | 1 | 0 |
| Validador CSS W3C local: errores | 0 | 0 |

La línea base en docs/antes/ reproduce la página pública original con los datos editoriales predeterminados, sin conexión a PostgreSQL ni las nuevas funciones. Se corrigieron el orden de encabezados, la ausencia de main, el contraste y el desbordamiento a 320 px. Pruebas funcionales: formulario válido/inválido, diez tarjetas obtenidas de la API real, fallo de red simulado y navegación inicial con teclado.

El entorno permitió ejecutar el motor de WAVE, pero no la extensión completa, por lo cual deben repetirse las capturas de la extensión en Chrome. Los validadores se ejecutaron localmente porque el servicio HTML en línea redirigía a su página de estado. No se afirma conformidad WCAG 2.1 AA completa con una prueba automatizada.

## Historial local
Se incluyen cuatro commits técnicos de preparación realizados con una identidad de asistencia, no con cuentas de los integrantes. Para cumplir la rúbrica, cada miembro debe contribuir realmente con su propia cuenta a la publicación, las pruebas, la documentación o las correcciones. No se han creado ni publicado repositorios remotos ni commits atribuidos a los estudiantes.

Ver docs/GUIA_ENTREGA.md para subir el proyecto e incorporar las evidencias pendientes.
