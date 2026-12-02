export const FECHAS = {
  kahoot: { y: 2026, m: 12, d: 3, titulo: 'Kahoot de repaso', detalle: '3 de diciembre de 2026' },
  examen: { y: 2026, m: 12, d: 10, titulo: 'Examen y entrega del trabajo', detalle: 'Jueves 10 de diciembre de 2026' },
  sinClase: { y: 2026, m: 12, d: 11, titulo: 'No hay clase', detalle: 'Viernes 11 de diciembre' },
}

export const MODULOS = [
  { id: 'Elementos', label: 'Elementos y nulidad', bloque: 'b1' },
  { id: 'Capacidad', label: 'Capacidad para contratar', bloque: 'b2' },
  { id: 'Forma', label: 'Forma e información', bloque: 'b3' },
  { id: 'Periodo de prueba', label: 'Periodo de prueba', bloque: 'b4' },
  { id: 'Concatenación', label: 'Fijeza y concatenación', bloque: 'b5' },
  { id: 'Modalidades', label: 'Modalidades contractuales', bloque: 'b6' },
  { id: 'Contratos formativos', label: 'Contratos formativos', bloque: 'b6' },
  { id: 'Tiempo parcial', label: 'Tiempo parcial y teletrabajo', bloque: 'b7' },
]

export function moduloLabel(id) {
  return MODULOS.find((m) => m.id === id)?.label || id
}
