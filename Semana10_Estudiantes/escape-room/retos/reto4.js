// reto4.js · 🔒 Candado 4: "El cargando eterno"
// ui.cargando debe quedar en false cuando la tarea termina, salga bien o salga mal.
// Si la tarea falla, el error debe seguir saliendo (no lo escondas).

export async function conIndicador(tarea, ui) {
  ui.cargando = true;
  try {
    return await tarea();
  } finally {
    ui.cargando = false;
  }
}