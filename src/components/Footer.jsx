/**
 * Footer - Componente FUNCIONAL y ESTÁTICO.
 * No recibe props ni tiene estado: siempre muestra lo mismo.
 */
import React from 'react';

const Footer = () => (
  <footer className="bg-dark text-white-50 py-3 mt-auto">
    <div className="container d-flex flex-column flex-md-row justify-content-between small">
      <span>© 2026 TecnoMarket · Proyecto académico</span>
      <span>Programación de Componentes · IPLACEX</span>
    </div>
  </footer>
);

export default Footer;
