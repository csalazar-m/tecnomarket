/**
 * Pedido - FORMULARIO (componente de CLASE). Ejercicios 2 y 3.
 *
 *  - Formulario controlado con React (cada input vive en this.state).
 *  - Validaciones con simple-react-validator (mensajes en español).
 *  - Sube el comprobante (opcional) a Firebase Storage.
 *  - Guarda los datos del formulario + carrito en Cloud Firestore.
 *  - Estilos con Bootstrap (form-control, is-invalid, etc.).
 */
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import SimpleReactValidator from 'simple-react-validator';

import { opcionesValidador } from '../utils/validacion';
import { formatearCLP } from '../utils/formato';
import { guardarPedido } from '../services/pedidosService';
import { subirArchivo } from '../services/storageService';

const REGIONES = [
  'Arica y Parinacota', 'Tarapacá', 'Antofagasta', 'Atacama', 'Coquimbo', 'Valparaíso',
  'Metropolitana', "O'Higgins", 'Maule', 'Ñuble', 'Biobío', 'La Araucanía', 'Los Ríos',
  'Los Lagos', 'Aysén', 'Magallanes'
];

const estadoInicial = (usuario) => ({
  nombre: usuario?.displayName || '',
  correo: usuario?.email || '',
  telefono: '',
  region: '',
  direccion: '',
  metodoPago: '',
  comprobante: null,
  comentarios: '',
  aceptaTerminos: false
});

class Pedido extends Component {
  constructor(props) {
    super(props);
    this.state = {
      form: estadoInicial(props.usuario),
      enviando: false,
      pedidoId: null,
      errorEnvio: null,
      claveArchivo: 0 // cambiarla reinicia el <input type="file">
    };

    // autoForceUpdate: el validador re-renderiza el componente al mostrar errores
    this.validator = new SimpleReactValidator({ ...opcionesValidador, autoForceUpdate: this });
  }

  // Evento genérico para inputs de texto, select, radio y checkbox
  manejarCambio = (evento) => {
    const { name, value, type, checked, files } = evento.target;
    let valor = value;
    if (type === 'checkbox') valor = checked;
    if (type === 'file') valor = files[0] || null;

    this.setState((prev) => ({ form: { ...prev.form, [name]: valor } }));
  };

  // Muestra el error de un campo al salir de él
  manejarBlur = (evento) => {
    this.validator.showMessageFor(evento.target.name);
  };

  calcularTotal() {
    return this.props.carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  }

  manejarEnvio = async (evento) => {
    evento.preventDefault();

    if (!this.validator.allValid()) {
      this.validator.showMessages(); // re-render automático (autoForceUpdate)
      return;
    }

    const { form } = this.state;
    const { usuario, carrito } = this.props;
    this.setState({ enviando: true, errorEnvio: null });

    try {
      // 1) Firebase Storage: subir comprobante si se adjuntó
      let comprobanteUrl = null;
      if (form.comprobante) {
        comprobanteUrl = await subirArchivo(form.comprobante, `comprobantes/${usuario.uid}`);
      }

      // 2) Cloud Firestore: guardar el pedido
      const pedidoId = await guardarPedido({
        uid: usuario.uid,
        cliente: {
          nombre: form.nombre.trim(),
          correo: form.correo.trim(),
          telefono: form.telefono.replace(/\s/g, ''),
          region: form.region,
          direccion: form.direccion.trim()
        },
        metodoPago: form.metodoPago,
        comentarios: form.comentarios.trim(),
        comprobanteUrl,
        items: carrito.map(({ id, nombre, precio, cantidad }) => ({ id, nombre, precio, cantidad })),
        total: this.calcularTotal()
      });

      // 3) Limpiar: carrito (callback hacia App), formulario y validador
      this.props.onPedidoEnviado();
      this.validator.hideMessages();
      this.setState((prev) => ({
        pedidoId,
        enviando: false,
        form: estadoInicial(usuario),
        claveArchivo: prev.claveArchivo + 1
      }));
    } catch (error) {
      console.error(error);
      this.setState({
        enviando: false,
        errorEnvio: 'No se pudo enviar el pedido. Revisa tu conexión e inténtalo de nuevo.'
      });
    }
  };

  // Devuelve "is-invalid" si el campo tiene error visible
  claseCampo(nombre, base = 'form-control') {
    const visible = this.validator.messagesShown || this.validator.visibleFields.includes(nombre);
    return `${base}${visible && !this.validator.fieldValid(nombre) ? ' is-invalid' : ''}`;
  }

  render() {
    const { form, enviando, pedidoId, errorEnvio, claveArchivo } = this.state;
    const { carrito } = this.props;

    // Pedido enviado con éxito
    if (pedidoId) {
      return (
        <div className="container" style={{ maxWidth: 700 }}>
          <div className="card shadow-sm text-center p-4">
            <i className="bi bi-check-circle-fill text-success display-3"></i>
            <h2 className="mt-2">¡Pedido recibido!</h2>
            <p className="text-muted">
              Código de seguimiento: <code>{pedidoId}</code>
            </p>
            <div className="d-flex gap-2 justify-content-center">
              <Link to="/perfil" className="btn btn-primary">Ver mis pedidos</Link>
              <Link to="/productos" className="btn btn-outline-primary">Seguir comprando</Link>
            </div>
          </div>
        </div>
      );
    }

    if (carrito.length === 0) {
      return (
        <div className="container" style={{ maxWidth: 700 }}>
          <div className="alert alert-info">
            Tu carrito está vacío. <Link to="/productos">Agrega productos</Link> para hacer un pedido.
          </div>
        </div>
      );
    }

    // Reglas de cada campo (se evalúan en cada render)
    const v = this.validator;
    const errNombre = v.message('nombre', form.nombre, 'required|nombre_valido|min:3|max:60');
    const errCorreo = v.message('correo', form.correo, 'required|email');
    const errTelefono = v.message('teléfono', form.telefono, 'required|telefono_cl');
    const errRegion = v.message('región', form.region, 'required');
    const errDireccion = v.message('dirección', form.direccion, 'required|min:5|max:120');
    const errPago = v.message('método de pago', form.metodoPago, 'required');
    const errArchivo = v.message('comprobante', form.comprobante, 'archivo_valido');
    const errComentarios = v.message('comentarios', form.comentarios, 'max:300');
    const errTerminos = v.message('términos', form.aceptaTerminos, 'accepted');

    return (
      <div className="container">
        <h2 className="mb-3">Datos del pedido</h2>
        <div className="row g-4">
          <div className="col-lg-8">
            <form className="card shadow-sm p-4" onSubmit={this.manejarEnvio} noValidate>
              {errorEnvio && <div className="alert alert-danger">{errorEnvio}</div>}

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="nombre" className="form-label">Nombre completo *</label>
                  <input
                    id="nombre" name="nombre" type="text"
                    className={this.claseCampo('nombre')}
                    value={form.nombre} onChange={this.manejarCambio} onBlur={this.manejarBlur}
                  />
                  {errNombre}
                </div>

                <div className="col-md-6">
                  <label htmlFor="correo" className="form-label">Correo electrónico *</label>
                  <input
                    id="correo" name="correo" type="email"
                    className={this.claseCampo('correo')}
                    value={form.correo} onChange={this.manejarCambio} onBlur={this.manejarBlur}
                  />
                  {errCorreo}
                </div>

                <div className="col-md-6">
                  <label htmlFor="telefono" className="form-label">Celular *</label>
                  <input
                    id="telefono" name="telefono" type="tel" placeholder="+56912345678"
                    className={this.claseCampo('teléfono')}
                    value={form.telefono} onChange={this.manejarCambio}
                    onBlur={() => v.showMessageFor('teléfono')}
                  />
                  {errTelefono}
                </div>

                <div className="col-md-6">
                  <label htmlFor="region" className="form-label">Región *</label>
                  <select
                    id="region" name="region"
                    className={this.claseCampo('región', 'form-select')}
                    value={form.region} onChange={this.manejarCambio}
                    onBlur={() => v.showMessageFor('región')}
                  >
                    <option value="">Selecciona una región</option>
                    {REGIONES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                  {errRegion}
                </div>

                <div className="col-12">
                  <label htmlFor="direccion" className="form-label">Dirección de despacho *</label>
                  <input
                    id="direccion" name="direccion" type="text" placeholder="Calle, número, comuna"
                    className={this.claseCampo('dirección')}
                    value={form.direccion} onChange={this.manejarCambio}
                    onBlur={() => v.showMessageFor('dirección')}
                  />
                  {errDireccion}
                </div>

                <div className="col-12">
                  <span className="form-label d-block">Método de pago *</span>
                  {['Transferencia', 'Tarjeta', 'Efectivo contra entrega'].map((m) => (
                    <div className="form-check form-check-inline" key={m}>
                      <input
                        className="form-check-input" type="radio" name="metodoPago"
                        id={`pago-${m}`} value={m}
                        checked={form.metodoPago === m} onChange={this.manejarCambio}
                      />
                      <label className="form-check-label" htmlFor={`pago-${m}`}>{m}</label>
                    </div>
                  ))}
                  {errPago}
                </div>

                <div className="col-12">
                  <label htmlFor="comprobante" className="form-label">
                    Comprobante de transferencia (opcional)
                  </label>
                  <input
                    key={claveArchivo}
                    id="comprobante" name="comprobante" type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    className={this.claseCampo('comprobante')}
                    onChange={(e) => {
                      this.manejarCambio(e);
                      v.showMessageFor('comprobante');
                    }}
                  />
                  <div className="form-text">JPG, PNG, WEBP o PDF. Máximo 2 MB. Se guarda en Firebase Storage.</div>
                  {errArchivo}
                </div>

                <div className="col-12">
                  <label htmlFor="comentarios" className="form-label">Comentarios</label>
                  <textarea
                    id="comentarios" name="comentarios" rows="3"
                    className={this.claseCampo('comentarios')}
                    value={form.comentarios} onChange={this.manejarCambio}
                  ></textarea>
                  <div className="form-text text-end">{form.comentarios.length}/300</div>
                  {errComentarios}
                </div>

                <div className="col-12">
                  <div className="form-check">
                    <input
                      className={this.claseCampo('términos', 'form-check-input')}
                      type="checkbox" id="aceptaTerminos" name="aceptaTerminos"
                      checked={form.aceptaTerminos} onChange={this.manejarCambio}
                    />
                    <label className="form-check-label" htmlFor="aceptaTerminos">
                      Acepto los términos y condiciones *
                    </label>
                    {errTerminos}
                  </div>
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-success btn-lg w-100" disabled={enviando}>
                    {enviando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                        Enviando pedido...
                      </>
                    ) : (
                      'Confirmar pedido'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Resumen del pedido */}
          <aside className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-header bg-white"><strong>Resumen</strong></div>
              <ul className="list-group list-group-flush">
                {carrito.map((i) => (
                  <li key={i.id} className="list-group-item d-flex justify-content-between small">
                    <span>{i.nombre} × {i.cantidad}</span>
                    <span>{formatearCLP(i.precio * i.cantidad)}</span>
                  </li>
                ))}
              </ul>
              <div className="card-footer bg-white d-flex justify-content-between fs-5">
                <span>Total</span>
                <strong>{formatearCLP(this.calcularTotal())}</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }
}

export default Pedido;
