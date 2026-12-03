/**
 * Servicio de productos: obtiene el catálogo mediante HTTP usando axios.
 * El catálogo está en public/productos.json (simula una API REST).
 */
import axios from 'axios';

// BASE_URL es "./" (ver vite.config.js), así la ruta funciona en web y en Cordova
const URL_PRODUCTOS = `${import.meta.env.BASE_URL}productos.json`;

let cache = null; // evita repetir la petición al navegar entre páginas

export const obtenerProductos = async () => {
  if (cache) return cache;
  const respuesta = await axios.get(URL_PRODUCTOS);
  cache = respuesta.data;
  return cache;
};

export const obtenerProductoPorId = async (id) => {
  const productos = await obtenerProductos();
  return productos.find((p) => p.id === Number(id)) || null;
};
