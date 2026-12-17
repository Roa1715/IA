# Pruebas de Usuario — Maqueta UX (Trayecto 2 · Semana 01)

Documento de protocolo, observación sin intervención, hallazgos de fricción, ajustes aplicados a la maqueta y resultados de la segunda prueba con otro equipo del clan.

---

## 1. Protocolo de prueba

- **Objetivo:** Validar si un coder que nunca ha visto la maqueta logra consultar una fecha clave, identificar la fuente oficial, comprender los límites de la IA y encontrar la salida hacia un coach humano sin recibir ayuda.
- **Participantes:** 3 coders de otro equipo del clan (perfil: estudiantes de Trayecto 2 sin conocimiento previo del código de esta maqueta).
- **Entorno:** Navegador de escritorio (1366×768) y simulación móvil (390×844) abriendo directamente `index.html`.
- **Regla del facilitador:** **No ayudar ni señalar elementos en pantalla.** Solo observar, anotar dudas en voz alta (*think-aloud*) y medir si completan las tareas por sí mismos.

### Tareas asignadas
1. **Tarea principal:** *«Averigua cuándo se entrega el proyecto y confirma de dónde salió ese dato.»*
2. **Tarea secundaria A (incertidumbre):** *«Pregunta algo que no esté en el calendario del clan o sobre cambiar una nota, y observa qué hace el asistente.»*
3. **Tarea secundaria B (control humano):** *«Si necesitas hablar con una persona real del equipo Riwi, encuentra cómo hacerlo.»*

---

## 2. Observaciones sin ayudar (Ronda 1 — Prototipo inicial)

| Participante | Tarea principal (*¿cuándo se entrega el proyecto?*) | Verificación de la fuente | Salida a coach humano | Observaciones textuales en voz alta |
| :--- | :--- | :--- | :--- | :--- |
| **Coder P1** | Completó en **18 s** usando la sugerencia inicial clicable. | Tardó **12 s** en notar que podía hacer clic en el enlace de Moodle. | La encontró en **6 s** en el panel lateral. | *«La respuesta está súper clara, pero al principio pensé que la fuente era solo texto plano y no un enlace.»* |
| **Coder P2** | Escribió *«cuando toca subir el proyecto»* en la barra inferior; completó en **24 s**. | Vio la fuente rápido, pero preguntó si la fecha podía estar desactualizada. | Tardó **15 s** al probar en vista móvil porque el panel lateral bajó al final de la página. | *«En celular no vi el botón de coach hasta que hice scroll hacia abajo; debería estar arriba siempre.»* |
| **Coder P3** | Probó primero preguntar *«¿me pueden subir la nota si entrego tarde?»* y luego preguntó la entrega. | Comprendió el mensaje de «No sé / escalamiento», pero dudó cómo volver a escribir otra pregunta. | Hizo clic directo en el botón de coach dentro de la tarjeta de error. | *«Cuando salió el error, quería reformular mi pregunta ahí mismo sin tener que borrar manualmente arriba.»* |

---

## 3. Puntos de fricción detectados

1. **Fricción 1 — Visibilidad de la salida humana en pantallas pequeñas (móvil):**
   En la primera versión, el botón *«Hablar con un coach»* solo aparecía en el panel lateral (`<aside>`). Al apilarse en pantallas menores a `900px`, el botón quedaba oculto debajo del chat.
2. **Fricción 2 — Afordancia del enlace de fuente oficial:**
   La fuente tenía poco contraste visual respecto al cuerpo de la respuesta y un subrayado sutil, por lo que P1 no percibió de inmediato que era un vínculo clicable hacia Moodle Riwi.
3. **Fricción 3 — Recuperación desde el estado Error / «No sé»:**
   Tras ver el estado de error, P3 buscó un botón claro para limpiar el estado y volver a enfocar el campo de escritura en un solo clic.
4. **Fricción 4 — Comprensión inmediata del modo demostración:**
   Al abrir la página por primera vez, dos participantes dudaron durante unos segundos si el chat estaba conectado a una IA real o si era una maqueta navegable.

---

## 4. Ajustes concretos aplicados a la maqueta

| Fricción | Ajuste aplicado en `index.html`, `styles.css` y `app.js` | Impacto esperado |
| :--- | :--- | :--- |
| **1. Botón de coach en móvil** | Se agregó el botón **«Hablar con un coach»** y el enlace **«Canal del clan»** directamente en el encabezado superior (`topbar__actions`), manteniéndolo además en el panel lateral, al pie de cada respuesta y en el estado de error. | Acceso a humano en menos de 3 segundos en escritorio y móvil. |
| **2. Visibilidad de la fuente** | Se encapsuló la cita en una tarjeta diferenciada (`.source-card`) con fondo suavizado, borde izquierdo de énfasis (`4px solid var(--brand)`), etiqueta **«FUENTE CONSULTADA»**, fecha de actualización y enlace subrayado con flecha (`Abrir documento oficial en Moodle Riwi →`). | Identificación instantánea de la fuente verificable y su enlace clicable. |
| **3. Recuperación en Error / «No sé»** | Se incorporó el botón **«Reintentar / Reformular pregunta»** que limpia la consulta, vuelve al Estado Vacío y coloca el foco del cursor automáticamente en el campo de entrada (`questionInput.focus()`). | Recuperación fluida sin callejones sin salida. |
| **4. Claridad del modo maqueta y límites** | Se colocó la etiqueta **«Datos simulados»** junto al título del chat, un selector explícito de los 4 estados arriba y el banner de **Aviso de límites** en alto contraste (ámbar) debajo del encabezado. | Cero ambigüedad sobre que es una maqueta UX y sobre los límites de la IA. |

---

## 5. Resultados de la re-prueba (Ronda 2 — Después de los ajustes)

Se repitió la prueba con 2 nuevos coders de otro equipo usando exactamente la misma consigna (*«averigua cuándo se entrega el proyecto»*) y sin ayuda:

| Métrica | Ronda 1 (antes) | Ronda 2 (después) | Mejora observada |
| :--- | :--- | :--- | :--- |
| **Éxito en tarea principal sin ayuda** | 3 / 3 (100 %) | 2 / 2 (100 %) | Tiempo promedio bajó de **21 s** a **11 s**. |
| **Identificación de la fuente clicable** | 2 / 3 al primer vistazo | 2 / 2 al primer vistazo | Ambos hicieron clic o señalaron el enlace de Moodle inmediatamente. |
| **Acceso a «Hablar con un coach» en móvil** | 15 s (requirió scroll) | **3 s** (visible en header) | Eliminada la pérdida de visibilidad en pantallas pequeñas. |
| **Comprensión de que la IA puede fallar** | 3 / 3 | 2 / 2 | El banner superior y el estado «No sé» dejaron claros los límites. |

### Conclusión de pruebas
La maqueta final valida con usuarios reales que el flujo **Consulta → Espera → Respuesta con fuente → Error/«No sé» → Salida a coach** es intuitivo, honesto y accesible antes de escribir una sola línea de integración con un proveedor de IA.
