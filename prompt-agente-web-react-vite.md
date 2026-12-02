# Especificación y Prompt Maestro para Agente LLM: Generador de Aplicación Web en React + Vite para Salud Laboral y Contrato de Trabajo

Este documento contiene la especificación técnica completa y el prompt maestro listo para ser entregado a un agente de Inteligencia Artificial (como Gemini, Claude o GPT-4). Su propósito es instruir al agente en la programación integral de una aplicación web interactiva desarrollada con **React, Vite, Framer Motion y Tailwind CSS**.

---

## 1. Directiva del Sistema y Rol del Agente LLM

```markdown
[ROL DEL SISTEMA]
Eres un Desarrollador Full-Stack Frontend Expert Senior especializado en React, Vite, Framer Motion y Tailwind CSS. Tu objetivo es generar la arquitectura de código limpia, modular y funcional para una Single Page Application (SPA) de estudio interactivo para la asignatura de IPE I (Unidad Didáctica 3: El Contrato de Trabajo).
```

---

## 2. Requisitos de Diseño y Frameworks

1. **Stack Tecnológico:**
   * **Core:** React 18+ con Vite.
   * **Estilos:** Tailwind CSS con arquitectura de diseño limpia y limpia.
   * **Animaciones:** `framer-motion` (animaciones fluidas de entrada, transiciones de página, feedback interactivo al pulsar botones y microinteracciones premium).
   * **Iconografía:** Librería de iconos de `iconmcp.com` / `@mcp/icons` (o Lucide React como fallback compatible).
   * **Persistencia:** `localStorage` del navegador para estadísticas de perfil, progreso del temario y resultados de tests.

2. **Paleta de Colores y Estética Visual:**
   * **Base Neutra:** Fondos oscuros/claros ultra-limpios basados en tonos neutros (`zinc-900`, `zinc-800`, `zinc-100`, `slate-50`).
   * **Color Accent Único Premium:** Violeta Élite / Indigo (`#6366F1` / `indigo-600`) para elementos activos, indicadores de foco, bordes destacados e hitos.
   * **Colores Semánticos de Estado:** Verde Éxito (`emerald-500`), Rojo Error (`rose-500`), Amarillo Advertencia (`amber-500`).

---

## 3. Estructura de Páginas y Vistas Requeridas

La aplicación debe contar con un menú de navegación principal con **4 páginas/vistas navegables**:

```
                              ┌──────────────────────────────┐
                              │  Navegación Principal React  │
                              └──────────────┬───────────────┘
                                             │
      ┌───────────────────┬──────────────────┴───────────────────┬───────────────────┐
      ▼                   ▼                                      ▼                   ▼
┌───────────┐      ┌─────────────┐                        ┌─────────────┐     ┌─────────────┐
│  INICIO   │      │   TEMARIO   │                        │  CUESTIONA- │     │   PERFIL /  │
│ (Dashboard)│     │(Módulos UI) │                        │    RIOS     │     │ ESTADÍSTICAS│
└───────────┘      └─────────────┘                        └─────────────┘     └─────────────┘
```

### Vista 1: Inicio (Dashboard Principal)
* **Banner de Cuenta Atrás y Fechas Clave:**
  * 🎯 **Kahoot de Repaso:** 3 de Diciembre de 2026.
  * 📝 **Examen Oficial Tema 3 + Entrega de Trabajo:** Jueves 10 de Diciembre de 2026.
  * 🌴 **Aviso:** Viernes 11 de Diciembre (No hay clase).
* **Resumen de Progreso Global:** Porcentaje de temario completado y media de aciertos en tests.
* **Tarjeta de Acceso Rápido:** "Pregunta del Día" sobre capacidad de contratación o contratos formativos.

### Vista 2: Temario (Módulos de Estudio Interactivos)
* **Navegador por Bloques Temáticos:**
  1. *Bloque 1:* Elementos esenciales del contrato (Consentimiento, Objeto, Causa) y Nulidad Parcial/Total.
  2. *Bloque 2:* Capacidad para contratar (Mayores de edad, Menores de 16-17 años con autorización inicial, Extranjeros de la UE y Extracomunitarios).
  3. *Bloque 3:* Forma del contrato, RD 723/2026 e información por escrito antes del primer día.
  4. *Bloque 4:* Periodo de prueba (duraciones máximas, nulidad por baja médica / Ley 15/2022).
  5. *Bloque 5:* Adquisición de condición de fijo y Regla de Concatenación (18 meses en 24).
  6. *Bloque 6:* Modalidades de contratación (Indefinido ordinario, Fijo-discontinuo, Formación en alternancia 65%/85%, Práctica profesional, Sustitución, Relevo).
  7. *Bloque 7:* Contrato a tiempo parcial, horas complementarias y Teletrabajo (Ley 10/2021).
* **Buscador en Tiempo Real:** Filtrado instantáneo por conceptos clave.

### Vista 3: Cuestionarios y Simulador de Examen
* **Motor de Test Interactivo:**
  * Elección entre Modo Práctica por Módulos o Modo Simulador de Examen (10 preguntas aleatorias).
  * Opciones desordenadas sin patrones fijos de respuesta.
  * Explicación jurídica y técnica inmediata en cada fallo/acierto.
  * Temporizador opcional de examen.

### Vista 4: Perfil y Estadísticas (Persistencia en LocalStorage)
* **Métricas Almacenadas:**
  * Total de cuestionarios completados.
  * Porcentaje medio de precisión (%).
  * Historial de puntuaciones por fecha.
  * Puntos fuertes y débiles según categorías de preguntas.
  * Botón para reiniciar estadísticas almacenadas en `localStorage`.

---

## 4. Banco de Datos JSON de Preguntas para Integrar en React

```json
[
  {
    "id": "q1",
    "modulo": "Capacidad",
    "pregunta": "Un menor de 17 años firma su contrato con autorización escrita de sus padres. A los dos meses, decide dimitir. ¿Requiere autorización parental para firmar la baja?",
    "opciones": [
      "Sí, la representación legal es obligatoria hasta los 18 años.",
      "No, la autorización se exige únicamente al inicio para celebrar el contrato; luego el menor actúa libremente.",
      "Solo si el convenio colectivo de la empresa lo exige explícitamente.",
      "Requiere autorización de la Autoridad Laboral."
    ],
    "correcta": 1,
    "explicacion": "El consentimiento parental se otorga únicamente al inicio para firmar el contrato. Una vez celebrado, el menor es autónomo para ejercer sus derechos y extinguir la relación laboral (Art. 7.b ET)."
  },
  {
    "id": "q2",
    "modulo": "Contratos Formativos",
    "pregunta": "¿Cuál es la duración máxima del periodo de prueba en un contrato de formación en alternancia?",
    "opciones": [
      "1 mes.",
      "2 meses.",
      "No podrá establecerse periodo de prueba.",
      "15 días naturales."
    ],
    "correcta": 2,
    "explicacion": "El artículo 11 del ET prohíbe expresamente el establecimiento de periodo de prueba en los contratos de formación en alternancia."
  },
  {
    "id": "q3",
    "modulo": "Concatenación",
    "pregunta": "¿Cuál es el límite legal de acumulación de contratos temporales por circunstancias de la producción en un margen de 24 meses para convertirse en fijo?",
    "opciones": [
      "Más de 12 meses.",
      "Más de 18 meses.",
      "Más de 20 meses.",
      "24 meses ininterrumpidos."
    ],
    "correcta": 1,
    "explicacion": "Estar contratado más de 18 meses en un periodo de 24 meses mediante contratos por circunstancias de la producción determina la adquisición de la condición de fijo (Art. 15.5 ET)."
  }
]
```

---

## 5. Prompt de Ejecución Directa para el Agente LLM

```markdown
Genera la estructura de componentes React 18 + Vite en JavaScript/TypeScript, utilizando Tailwind CSS y Framer Motion para animaciones. La aplicación debe ser una SPA completa con router de estados para cambiar entre las 4 vistas (Inicio, Temario, Cuestionarios y Perfil). Implementa el guardado en localStorage para persistir las puntuaciones del usuario y asegúrate de aplicar la paleta neutra con el color accent Indigo/Violeta.
```
