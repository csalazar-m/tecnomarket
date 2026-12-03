/**
 * Configuración compartida de simple-react-validator.
 * (La librería que pide el enunciado como "react-simple-validator" se publica
 * en npm con el nombre "simple-react-validator").
 *
 * - Mensajes en español.
 * - Mensajes con estilo de Bootstrap (invalid-feedback).
 * - Validadores personalizados para datos chilenos y archivos.
 */
import React from 'react';

const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const TAMANO_MAXIMO = 2 * 1024 * 1024; // 2 MB

export const opcionesValidador = {
  // Cómo se muestra cada mensaje de error
  element: (mensaje) =>
    React.createElement('div', { className: 'invalid-feedback d-block' }, mensaje),

  messages: {
    required: 'El campo :attribute es obligatorio.',
    email: 'Ingresa un correo electrónico válido.',
    min: 'El campo :attribute debe tener al menos :min caracteres.',
    max: 'El campo :attribute no puede superar los :max caracteres.',
    accepted: 'Debes aceptar los términos y condiciones.',
    in: 'La opción seleccionada no es válida.',
    default: 'El campo :attribute no es válido.'
  },

  validators: {
    // Solo letras (incluye tildes y ñ) y espacios
    nombre_valido: {
      message: 'El campo :attribute solo puede contener letras y espacios.',
      rule: (valor, params, validador) =>
        validador.helpers.testRegex(valor, /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/)
    },
    // Celular chileno: 9XXXXXXXX, con o sin +56
    telefono_cl: {
      message: 'Ingresa un celular válido. Ej: +56912345678',
      rule: (valor, params, validador) =>
        validador.helpers.testRegex(valor.replace(/\s/g, ''), /^(\+?56)?9\d{8}$/)
    },
    // Archivo: tipo y tamaño permitidos
    archivo_valido: {
      message: 'El archivo debe ser JPG, PNG, WEBP o PDF y pesar menos de 2 MB.',
      rule: (archivo) =>
        TIPOS_PERMITIDOS.includes(archivo.type) && archivo.size <= TAMANO_MAXIMO
    },
    imagen_valida: {
      message: 'La imagen debe ser JPG, PNG o WEBP y pesar menos de 2 MB.',
      rule: (archivo) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(archivo.type) &&
        archivo.size <= TAMANO_MAXIMO
    }
  }
};
