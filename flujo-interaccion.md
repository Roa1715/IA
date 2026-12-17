# Flujo de Interacción — Asistente de Conocimiento Riwi (Trayecto 2 · Semana 01)

Este documento describe el flujo completo de experiencia de usuario (UX) del **Asistente de Conocimiento Riwi** antes de conectar cualquier modelo de lenguaje (LLM). El objetivo es asegurar que cada interacción sea transparente, verificable y siempre mantenga el control humano a la vista.

---

## 1. Diagrama de flujo de interacción

```mermaid
flowchart TD
    A["Estado Vacío: Bienvenida + 3 sugerencias clicables"] --> B["Consulta: Coder elige sugerencia o escribe duda"]
    B --> C["Estado Cargando: Indicador sutil 'Pensando... Consultando base del clan'"]
    C --> D{"¿Tema delicado? (salud, notas, permanencia)"}
    D -- "Sí" --> H["Estado Escalamiento Obligatorio: No decide y deriva"]
    D -- "No" --> E{"¿Existe respaldo en fuente oficial de Riwi?"}
    E -- "Sí" --> F["Estado Respuesta: Explicación estructurada + Aviso IA"]
    F --> G["Fuente visible y clicable debajo de la respuesta"]
    G --> I{"¿Quedó resuelta la duda?"}
    I -- "Sí" --> J["Fin de consulta / Nueva pregunta"]
    I -- "No" --> K["Salida a humano: Botón 'Hablar con un coach' o Canal del clan"]
    E -- "No / Fallo técnico" --> L["Estado Error / 'No sé' honesto (sin inventar datos)"]
    L --> M["Botón 'Reintentar / Reformular pregunta'"]
    L --> K
    M --> A
    H --> K
```

---

## 2. Tabla paso a paso del flujo

| Paso | Estado de la UI | Acción del coder | Comportamiento esperado del asistente | Elemento clave de confianza |
| :--- | :--- | :--- | :--- | :--- |
| **1. Inicio** | **Estado Vacío** | Abre la herramienta sin historial previo. | Muestra saludo breve, alcance real del asistente y 3 preguntas sugeridas clicables (*sesión de IA*, *entrega del proyecto*, *Trayecto 2*). | Banner permanente de **aviso de límites** visible desde el primer segundo. |
| **2. Consulta** | **Entrada / Sugerencia** | Hace clic en una tarjeta sugerida o escribe su duda en el campo de texto. | Captura la consulta y evita pantallas congeladas mostrando retroalimentación inmediata. | Etiqueta accesible (`label`) y foco claro para navegación con teclado. |
| **3. Espera** | **Estado Cargando** | Espera la respuesta. | Presenta la pregunta enviada junto a un indicador animado suave (*«Pensando… Consultando la base de conocimiento del clan»*) y líneas guía (skeleton). | Respeta `prefers-reduced-motion` y comunica qué está consultando el sistema. |
| **4. Respuesta** | **Estado Respuesta** | Lee la respuesta estructurada. | Entrega una explicación clara en viñetas, marcada explícitamente como **Generado con IA**. | Aviso visible de que la IA puede equivocarse y debe verificarse la fuente. |
| **5. Verificación** | **Fuente visible** | Revisa el bloque inferior de la respuesta y abre el enlace oficial. | Muestra una tarjeta destacada con el nombre del documento (*«Fuente: Calendario de la cohorte — Moodle Riwi»*) y enlace clicable directo. | Trazabilidad real: la respuesta nunca aparece como «verdad absoluta sin origen». |
| **6. Incertidumbre o fallo** | **Estado Error / «No sé»** | Hace una pregunta fuera de la base de conocimiento o sobre un tema restringido. | Admite honestamente **«No sé»** o indica que el tema requiere revisión humana. Ofrece dos salidas claras: **Reintentar / Reformular** y **Hablar con un coach ahora**. | Previene alucinaciones visibles y bloquea decisiones automáticas en temas críticos. |
| **7. Salida a humano** | **Modal / Canal del clan** | Presiona **«Hablar con un coach»** (disponible en el encabezado, panel lateral, pie de respuesta y estado de error). | Abre opciones directas al canal del clan y Bienestar, confirmando que ningún dato sensible pasa por un modelo de IA. | **Control humano permanente**: la salida a una persona nunca está escondida. |

---

## 3. Decisiones de diseño UX aplicadas

1. **Aviso de límites imposible de ignorar (no en letra pequeña):**
   Se ubicó un cintillo superior de alto contraste (ámbar/marrón sobre fondo claro) justo debajo del encabezado. Así se garantiza que cualquier coder lea que las respuestas son generadas con IA y pueden contener errores antes de enviar su primera pregunta.
2. **Los 4 estados obligatorios inspeccionables en un clic:**
   La barra superior de demostración permite alternar entre **Vacío**, **Cargando**, **Respuesta + Fuente** y **Error / «No sé»** sin necesidad de simular fallos de red ni conectar una API externa.
3. **Cita de fuente acoplada a cada respuesta:**
   La fuente no se oculta en un tooltip ni en un pie de página global; se muestra en una tarjeta con borde izquierdo de énfasis inmediatamente debajo de la respuesta y con un enlace clicable al documento oficial de Moodle Riwi.
4. **Honestidad frente a la incertidumbre («No sé» antes que inventar):**
   En entornos educativos, una fecha inventada hace perder una entrega. Por eso el Estado 4 prioriza decir «No sé» y ofrecer botones explícitos para reformular o escalar a un coach.
5. **Salida a una persona en múltiples puntos del recorrido:**
   El botón **«Hablar con un coach»** permanece fijo en el encabezado y en el panel lateral de **Control humano**, además de reaparecer al pie de cada respuesta y dentro del estado de error.
6. **Accesibilidad y claridad visual:**
   Se usaron contrastes altos (WCAG AA+), jerarquía tipográfica limpia, regiones `aria-live="polite"` y `role="status"`/`role="alert"` para lectores de pantalla, soporte de tecla `Escape` en el modal y respeto por `prefers-reduced-motion`.
