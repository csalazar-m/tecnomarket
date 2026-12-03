/**
 * Login - Inicio de sesión y registro con Firebase Auth (Ejercicio 3).
 * Componente FUNCIONAL con hooks; también valida con simple-react-validator.
 */
import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import SimpleReactValidator from 'simple-react-validator';

import { opcionesValidador } from '../utils/validacion';
import { iniciarSesion, registrarUsuario, mensajeErrorAuth } from '../services/authService';

const Login = ({ usuario }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.desde || '/productos';

  const [modo, setModo] = useState('ingresar'); // 'ingresar' | 'registrar'
  const [datos, setDatos] = useState({ nombre: '', correo: '', clave: '', confirmar: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [, forzarRender] = useState(0);

  // Se crea una sola instancia del validador para todo el ciclo de vida
  const validator = useRef(null);
  if (!validator.current) validator.current = new SimpleReactValidator(opcionesValidador);
  const v = validator.current;

  // Si ya hay sesión, se redirige
  useEffect(() => {
    if (usuario) navigate(destino, { replace: true });
  }, [usuario, destino, navigate]);

  const esRegistro = modo === 'registrar';

  const manejarCambio = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const cambiarModo = (nuevo) => {
    setModo(nuevo);
    setError(null);
    v.hideMessages();
    v.purgeFields(); // olvida las reglas de campos que ya no se muestran
    forzarRender((n) => n + 1);
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!v.allValid() || clavesNoCoinciden) {
      v.showMessages();
      forzarRender((n) => n + 1);
      return;
    }

    setEnviando(true);
    setError(null);
    try {
      if (esRegistro) {
        await registrarUsuario(datos.nombre.trim(), datos.correo.trim(), datos.clave);
      } else {
        await iniciarSesion(datos.correo.trim(), datos.clave);
      }
      // La redirección la hace el useEffect cuando App recibe el usuario
    } catch (err) {
      setError(mensajeErrorAuth(err));
      setEnviando(false);
    }
  };

  // Reglas de validación
  const errNombre = esRegistro ? v.message('nombre', datos.nombre, 'required|nombre_valido|min:3') : null;
  const errCorreo = v.message('correo', datos.correo, 'required|email');
  const errClave = v.message('contraseña', datos.clave, 'required|min:6');
  const errConfirmar = esRegistro
    ? v.message('confirmación', datos.confirmar, 'required')
    : null;
  // Comparación manual: la contraseña puede tener caracteres (| ,) que
  // romperían la sintaxis de reglas del validador.
  const clavesNoCoinciden = esRegistro && datos.confirmar !== '' && datos.confirmar !== datos.clave;

  return (
    <div className="container" style={{ maxWidth: 460 }}>
      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${!esRegistro ? 'active' : ''}`}
                onClick={() => cambiarModo('ingresar')}
              >
                Ingresar
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${esRegistro ? 'active' : ''}`}
                onClick={() => cambiarModo('registrar')}
              >
                Crear cuenta
              </button>
            </li>
          </ul>
        </div>

        <form className="card-body" onSubmit={manejarEnvio} noValidate>
          {location.state?.desde && (
            <div className="alert alert-info py-2 small">Inicia sesión para continuar.</div>
          )}
          {error && <div className="alert alert-danger py-2">{error}</div>}

          {esRegistro && (
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">Nombre</label>
              <input id="nombre" name="nombre" className="form-control" value={datos.nombre} onChange={manejarCambio} />
              {errNombre}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="correo" className="form-label">Correo</label>
            <input
              id="correo" name="correo" type="email" autoComplete="email"
              className="form-control" value={datos.correo} onChange={manejarCambio}
            />
            {errCorreo}
          </div>

          <div className="mb-3">
            <label htmlFor="clave" className="form-label">Contraseña</label>
            <input
              id="clave" name="clave" type="password"
              autoComplete={esRegistro ? 'new-password' : 'current-password'}
              className="form-control" value={datos.clave} onChange={manejarCambio}
            />
            {errClave}
          </div>

          {esRegistro && (
            <div className="mb-3">
              <label htmlFor="confirmar" className="form-label">Repetir contraseña</label>
              <input
                id="confirmar" name="confirmar" type="password" autoComplete="new-password"
                className="form-control" value={datos.confirmar} onChange={manejarCambio}
              />
              {errConfirmar}
              {v.messagesShown && clavesNoCoinciden && (
                <div className="invalid-feedback d-block">Las contraseñas no coinciden.</div>
              )}
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
            {enviando && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>}
            {esRegistro ? 'Crear cuenta' : 'Ingresar'}
          </button>

          <p className="text-center small text-muted mt-3 mb-0">
            <Link to="/productos">Seguir sin iniciar sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
