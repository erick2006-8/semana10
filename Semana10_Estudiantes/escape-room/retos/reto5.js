// reto5.js · 🔒 Candado 5: "La espera infinita"
// Si la API no responde en `ms` milisegundos, la solicitud debe cancelarse
// (fetch cancelado rechaza con un error de nombre "AbortError").
// Si responde a tiempo, devuelve el JSON.

export async function pedirConLimite(url, ms) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), ms);

  try {
    const respuesta = await fetch(url, { signal: controlador.signal });
    return await respuesta.json();
  } catch (error) {
    if (error?.name === "AbortError") {
      throw error;
    }
    const abortError = new Error(`La solicitud excedió el límite de ${ms} ms`);
    abortError.name = "AbortError";
    throw abortError;
  } finally {
    clearTimeout(temporizador);
  }
}