/**
 * Servicio de pedidos: guarda y consulta los datos del formulario en
 * Cloud Firestore (colección "pedidos").
 */
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';

const COLECCION = 'pedidos';

/**
 * Guarda un pedido en Firestore.
 * @param {object} pedido datos del cliente, items del carrito, total, etc.
 * @returns {Promise<string>} id del documento creado
 */
export const guardarPedido = async (pedido) => {
  const docRef = await addDoc(collection(db, COLECCION), {
    ...pedido,
    estado: 'pendiente',
    creadoEn: serverTimestamp()
  });
  return docRef.id;
};

/** Obtiene los pedidos del usuario indicado, del más reciente al más antiguo. */
export const obtenerPedidosDeUsuario = async (uid) => {
  const q = query(collection(db, COLECCION), where('uid', '==', uid));
  const snapshot = await getDocs(q);
  const pedidos = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  // Ordenamos en el cliente para no requerir un índice compuesto en Firestore
  return pedidos.sort(
    (a, b) => (b.creadoEn?.seconds || 0) - (a.creadoEn?.seconds || 0)
  );
};
