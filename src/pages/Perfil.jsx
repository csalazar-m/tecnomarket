/**
 * Perfil - datos del usuario, foto de perfil (Firebase Storage) e
 * historial de pedidos (lectura desde Firestore).
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Cargando from '../components/Cargando';
import { obtenerPedidosDeUsuario } from '../services/pedidosService';
import { subirArchivo } from '../services/storageService';
import { actualizarFoto } from '../services/authService';
import { opcionesValidador } from '../utils/validacion';
import { formatearCLP, formatearFecha } from '../utils/formato';

const COLORES_ESTADO = { pendiente: 'warning', enviado: 'info', entregado: 'success' };

const Perfil = ({ usuario }) => {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [foto, setFoto] = useState(usuario.photoURL);
  const [subiendo, setSubiendo] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  // Equivalente a componentDidMount: carga los pedidos del usuario
  useEffect(() => {
    obtenerPedidosDeUsuario(usuario.uid)
      .then(setPedidos)
      .catch((e) => {
        console.error(e);
        setMensaje({ tipo: 'danger', texto: 'No se pudieron cargar tus pedidos.' });
      })
      .finally(() => setCargando(false));
  }, [usuario.uid]);

  const manejarFoto = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    // Reutilizamos la regla personalizada del validador
    if (!opcionesValidador.validators.imagen_valida.rule(archivo)) {
      setMensaje({ tipo: 'danger', texto: opcionesValidador.validators.imagen_valida.message });
      return;
    }

    setSubiendo(true);
    setMensaje(null);
    try {
      const url = await subirArchivo(archivo, `avatars/${usuario.uid}`);
      await actualizarFoto(usuario, url);
      setFoto(url);
      setMensaje({ tipo: 'success', texto: 'Foto de perfil actualizada.' });
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: 'danger', texto: 'No se pudo subir la imagen.' });
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="container">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm text-center p-4">
            {foto ? (
              <img src={foto} alt="Foto de perfil" className="rounded-circle mx-auto avatar" />
            ) : (
              <i className="bi bi-person-circle text-secondary avatar-icono"></i>
            )}
            <h4 className="mt-3 mb-0">{usuario.displayName || 'Usuario'}</h4>
            <p className="text-muted">{usuario.email}</p>

            <label className="btn btn-outline-primary">
              {subiendo ? 'Subiendo...' : 'Cambiar foto'}
              <input type="file" accept="image/*" hidden onChange={manejarFoto} disabled={subiendo} />
            </label>
            {mensaje && <div className={`alert alert-${mensaje.tipo} mt-3 py-2 small`}>{mensaje.texto}</div>}
          </div>
        </div>

        <div className="col-lg-8">
          <h3>Mis pedidos</h3>
          {cargando ? (
            <Cargando texto="Cargando pedidos..." />
          ) : pedidos.length === 0 ? (
            <p className="text-muted">
              Aún no tienes pedidos. <Link to="/productos">Ir a comprar</Link>
            </p>
          ) : (
            <div className="accordion" id="listaPedidos">
              {pedidos.map((p, indice) => (
                <div className="accordion-item" key={p.id}>
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${indice === 0 ? '' : 'collapsed'}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#pedido-${p.id}`}
                    >
                      <span className="me-auto">
                        {formatearFecha(p.creadoEn)} · <strong>{formatearCLP(p.total)}</strong>
                      </span>
                      <span className={`badge bg-${COLORES_ESTADO[p.estado] || 'secondary'} me-2`}>
                        {p.estado}
                      </span>
                    </button>
                  </h2>
                  <div
                    id={`pedido-${p.id}`}
                    className={`accordion-collapse collapse ${indice === 0 ? 'show' : ''}`}
                    data-bs-parent="#listaPedidos"
                  >
                    <div className="accordion-body small">
                      <p className="mb-1"><strong>Código:</strong> <code>{p.id}</code></p>
                      <p className="mb-1"><strong>Despacho:</strong> {p.cliente?.direccion}, {p.cliente?.region}</p>
                      <p className="mb-2"><strong>Pago:</strong> {p.metodoPago}</p>
                      <ul className="mb-2">
                        {p.items?.map((i) => (
                          <li key={i.id}>{i.nombre} × {i.cantidad} — {formatearCLP(i.precio * i.cantidad)}</li>
                        ))}
                      </ul>
                      {p.comprobanteUrl && (
                        <a href={p.comprobanteUrl} target="_blank" rel="noreferrer">
                          <i className="bi bi-paperclip"></i> Ver comprobante
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Perfil;
