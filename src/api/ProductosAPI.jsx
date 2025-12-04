export const obtenerProductos = async () => {
  try {
    const respuesta = await fetch('https://fakestoreapi.com/products?limit=20'); 
    if (!respuesta.ok) {
      throw new Error('Error al obtener los productos de la API.');
    }
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error en la petición a la API:", error);
    return []; 
  }
};