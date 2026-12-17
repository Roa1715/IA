# Semana 01 — Maqueta UX del Asistente de Conocimiento Riwi (Trayecto 2)

En esta primera semana del **módulo IA del Trayecto 2** (*Taller de experiencia de usuario para una aplicación con IA*) se diseña y valida la **experiencia de usuario (UX)** completa mediante una maqueta HTML/CSS/JS navegable **sin conexión a ningún modelo de lenguaje (LLM)**. Antes de conectar una API, validamos que la interfaz comunique límites claros, muestre fuentes verificables, sepa decir «no sé» y ofrezca siempre una salida directa a un coach humano.

---

## Archivos incluidos

- **`index.html`**: Estructura semántica y accesible con los 4 estados obligatorios, aviso de límites permanente, modal de derivación a coach, resumen visual del flujo de interacción y bloque con las 4 correcciones aplicadas tras probar con otro equipo.
- **`styles.css`**: Hoja de estilos limpia, de alto contraste (WCAG AA+), responsiva y respetuosa con `prefers-reduced-motion`.
- **`app.js`**: JavaScript liviano 100 % local (sin `fetch`, sin APIs) para alternar los 4 estados en un clic y simular consultas con respuestas locales.
- **`flujo-interaccion.md`**: Diagrama Mermaid y tabla paso a paso del recorrido completo (*Consulta → Espera → Respuesta → Fuente visible → Error/No sé → Salida a humano*) más decisiones de diseño.
- **`pruebas-usuario.md`**: Protocolo de prueba con otro equipo (*«averigua cuándo se entrega el proyecto»*), hallazgos sin ayudar, fricciones detectadas, ajustes realizados y resultados de re-prueba.

---

## Cómo abrir y probar la maqueta

No necesitas instalar dependencias ni levantar un servidor obligatorio:

1. **Opción rápida (doble clic):** Abre directamente `Semana_01_Maqueta_UX/index.html` en Google Chrome, Firefox o Edge.
2. **Opción con servidor local (opcional):**
   ```bash
   cd Semana_01_Maqueta_UX
   python3 -m http.server 8000
   ```
   Luego abre `http://localhost:8000` en tu navegador.

### Qué probar durante la demostración
- Usa la barra superior **«Estados de la maqueta»** para inspeccionar en 1 clic:
  1. **Estado Vacío** (bienvenida + 3 sugerencias clicables).
  2. **Estado Cargando** (*«Pensando… Consultando la base de conocimiento del clan»*).
  3. **Estado Respuesta + Fuente** (respuesta estructurada + tarjeta con enlace clicable a Moodle Riwi).
  4. **Estado Error / «No sé»** (mensaje honesto + botones *Reintentar* y *Hablar con un coach ahora*).
- Haz clic en una sugerencia (por ejemplo, *«¿Cuándo se entrega el proyecto?»*) para ver la transición **Vacío → Cargando → Respuesta con fuente**.
- Escribe una pregunta sobre **notas, salud o permanencia** (o algo fuera de la base del clan) en el campo inferior para comprobar el estado honesto de **Error / «No sé»** y escalamiento obligatorio.
- Haz clic en **«Hablar con un coach»** para abrir la salida directa a una persona.

---

## Checklist de criterios de aceptación (Semana 01)

- [x] Maqueta navegable en HTML/CSS/JS local **sin conexión a API de LLM**.
- [x] **Estado Vacío** con mensaje de bienvenida y sugerencias iniciales clicables.
- [x] **Estado Cargando** con indicador sutil (*«Pensando… Consultando la base de conocimiento del clan»*).
- [x] **Estado Respuesta** con respuesta clara y **cita de fuente visible con enlace clicable** debajo.
- [x] **Estado Error / «No sé»** honesto con botón **Reintentar / Reformular** y botón de escalamiento.
- [x] **Aviso de límites** visible de forma permanente (no escondido en letra pequeña): *«Respuestas generadas con IA; pueden contener errores. Verifica siempre la fuente oficial.»*
- [x] **Control humano / Salida a una persona** destacada con botón **«Hablar con un coach»**, enlace al canal del clan y aviso explícito para temas delicados (salud, notas, permanencia).
- [x] Flujo de interacción documentado en `flujo-interaccion.md` y resumido visualmente en `index.html`.
- [x] Pruebas de usuario, fricciones, ajustes y re-prueba documentados en `pruebas-usuario.md` y visibles en `index.html`.
