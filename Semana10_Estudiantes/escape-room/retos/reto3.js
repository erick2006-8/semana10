// reto3.js · 🔒 Candado 3: "El catch mudo"
// Si la tarea sale bien devuelve { ok: true, datos }.
// Si falla debe devolver { ok: false, mensaje } con el mensaje del error.

export async function cargarSeguro(tarea) {
  try {
    const datos = await tarea();
    return { ok: true, datos };
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : String(error);
    return { ok: false, mensaje };
  }
}