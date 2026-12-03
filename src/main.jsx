/**
 * Punto de entrada de la aplicación.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

// Bootstrap (estilos + JS para el menú colapsable) e íconos
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/app.css';

import App from './App';

// HashRouter (rutas tipo /#/productos) funciona sin configuración extra en
// Netlify y también dentro de la app Android generada con Cordova.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
