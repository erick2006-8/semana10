// reto2.js · 🔒 Candado 2: "El 404 silencioso"
// Si la respuesta NO es correcta, debe lanzar un Error cuyo mensaje incluya el código de estado.
// Si es correcta, devuelve los datos.

export async function obtenerProducto(url) {
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status}: no se pudo obtener el producto`);
  }

  const datos = await respuesta.json();
  return datos;
}