/**
 * Servicio de archivos (Firebase Cloud Storage).
 */
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase/config';

/**
 * Sube un archivo a Storage y devuelve su URL pública de descarga.
 * @param {File} archivo archivo seleccionado en un <input type="file">
 * @param {string} carpeta ruta de destino, ej: "comprobantes/uid"
 */
export const subirArchivo = async (archivo, carpeta) => {
  // Se antepone la fecha para que el nombre sea único
  const nombreSeguro = archivo.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const referencia = ref(storage, `${carpeta}/${Date.now()}_${nombreSeguro}`);
  const resultado = await uploadBytes(referencia, archivo, {
    contentType: archivo.type
  });
  return getDownloadURL(resultado.ref);
};
