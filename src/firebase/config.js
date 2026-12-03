/**
 * Configuración e inicialización de Firebase.
 * Servicios usados: Authentication, Cloud Firestore y Cloud Storage.
 *
 * Las credenciales se leen desde variables de entorno (archivo .env) para no
 * dejarlas escritas en el código. Ver .env.example.
 */
import { initializeApp } from 'firebase/app';
import {
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'sin-configurar',
authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'sin-configurar',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Aviso en consola si falta la configuración (ayuda al revisar el proyecto)
if (firebaseConfig.apiKey === 'sin-configurar') {
  console.warn(
    '[Firebase] Falta la configuración. Crea el archivo .env a partir de .env.example.'
  );
}

export const app = initializeApp(firebaseConfig);

// initializeAuth con persistencia explícita: funciona tanto en navegador como
// dentro del WebView de Cordova (Android), donde getAuth() intentaría cargar
// recursos de login con popup que no se necesitan.
export const auth = initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence]
});

export const db = getFirestore(app);
export const storage = getStorage(app);
