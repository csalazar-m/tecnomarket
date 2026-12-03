/**
 * Servicio de autenticación (Firebase Auth - correo y contraseña).
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '../firebase/config';

export const registrarUsuario = async (nombre, correo, clave) => {
  const credencial = await createUserWithEmailAndPassword(auth, correo, clave);
  // Guardamos el nombre visible en el perfil del usuario
  await updateProfile(credencial.user, { displayName: nombre });
  return credencial.user;
};

export const iniciarSesion = async (correo, clave) => {
  const credencial = await signInWithEmailAndPassword(auth, correo, clave);
  return credencial.user;
};

export const cerrarSesion = () => signOut(auth);

/** Se suscribe a los cambios de sesión. Devuelve la función para desuscribirse. */
export const escucharSesion = (callback) => onAuthStateChanged(auth, callback);

export const actualizarFoto = (usuario, url) => updateProfile(usuario, { photoURL: url });

/** Traduce los códigos de error de Firebase Auth a mensajes en español. */
export const mensajeErrorAuth = (error) => {
  const mensajes = {
    'auth/email-already-in-use': 'Ese correo ya está registrado.',
    'auth/invalid-email': 'El correo no es válido.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/user-not-found': 'No existe una cuenta con ese correo.',
    'auth/wrong-password': 'Contraseña incorrecta.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo otra vez.',
    'auth/network-request-failed': 'Sin conexión a internet.'
  };
  return mensajes[error?.code] || 'Ocurrió un error inesperado. Inténtalo nuevamente.';
};
