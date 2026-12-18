// reto1.js · 🔒 Candado 1: "La promesa olvidada"
// Debe devolver un arreglo con los nombres (title) de los productos.

export async function obtenerNombres(url) {
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error al obtener el catálogo: ${respuesta.status}`);
  }

  const datos = await respuesta.json();
  return Array.isArray(datos?.products)
      ? datos.products.map((p) => p.title)
      : [];
}