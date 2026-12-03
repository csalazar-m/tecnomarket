/** Formatea un número como pesos chilenos. Ej: 19990 -> "$19.990" */
export const formatearCLP = (valor) =>
  new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(valor);

/** Convierte un Timestamp de Firestore en texto de fecha legible. */
export const formatearFecha = (timestamp) => {
  if (!timestamp?.seconds) return 'Procesando...';
  return new Date(timestamp.seconds * 1000).toLocaleString('es-CL');
};
