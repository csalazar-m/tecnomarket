# TecnoMarket 🛒

Tienda web de tecnología desarrollada con **React**, **Firebase** y **Bootstrap**, exportada también como **app Android (APK)** con **Apache Cordova**.

> Examen – Asignatura **Programación de Componentes** – Carrera Analista en Programación – IPLACEX

| Recurso | Enlace |
|---|---|
| Repositorio GitHub | `https://github.com/USUARIO/tecnomarket` *(reemplazar)* |
| Sitio publicado en Netlify | `https://tecnomarket-grupo.netlify.app` *(reemplazar)* |
| Informe de respaldo (reemplaza al video) | `Informe_TecnoMarket.pdf` (entregado en la plataforma) |
| APK firmado | `cordova/platforms/android/app/build/outputs/apk/release/app-release.apk` |

**Integrantes:** Nombre 1 · Nombre 2 · Nombre 3 *(completar)*

---

## 1. Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| React 18 + Vite | Base de la aplicación (JSX, componentes, props, state) |
| React Router 6 | Enrutamiento con y sin parámetros (`/productos`, `/productos/:id`) |
| simple-react-validator | Validación de formularios (el enunciado la llama *react-simple-validator*) |
| Firebase Auth | Registro e inicio de sesión con correo y contraseña |
| Cloud Firestore | Base de datos donde se guardan los pedidos del formulario |
| Firebase Storage | Subida de comprobantes de pago y foto de perfil |
| Axios | Petición HTTP para obtener el catálogo (`public/productos.json`) |
| Bootstrap 5 + Bootstrap Icons | Estilos y diseño responsivo |
| Apache Cordova + Android Studio + Gradle | Exportación a APK para Android |
| Netlify | Despliegue de la versión web |

---

## 2. Cómo cumple cada punto del enunciado

### Ejercicio 1 – Componentes, props, callbacks y carrito

| Requisito | Dónde está |
|---|---|
| Crear proyecto React | `package.json`, `vite.config.js`, `src/main.jsx` |
| **Padre**: lista de productos | `src/components/ListaProductos.jsx` (componente de clase) |
| **Hijo**: renderiza producto y botón | `src/components/ProductoItem.jsx` (componente de clase) |
| `map()` para listar productos | `ListaProductos.render()` → `filtrados.map(producto => <ProductoItem .../>)` |
| Comunicación **padre → hijo** | `ListaProductos` envía `producto`, `enCarrito` y `onAgregar` por props |
| Comunicación **hijo → padre** | `ProductoItem` ejecuta `this.props.onAgregar(producto)` → `ListaProductos.manejarAgregar` → `App.agregarAlCarrito` |
| Carrito con `state` y `this.setState({})` | `src/App.jsx`: `agregarAlCarrito`, `cambiarCantidad`, `quitarDelCarrito`, `vaciarCarrito` |

### Ejercicio 2 – Formulario, validaciones y Firestore

| Requisito | Dónde está |
|---|---|
| Formulario con React | `src/pages/Pedido.jsx` (formulario controlado, componente de clase) |
| Validaciones con simple-react-validator | `src/utils/validacion.js` (mensajes en español y reglas propias) + `Pedido.jsx` y `Login.jsx` |
| Conectar a Firebase | `src/firebase/config.js` (variables en `.env`) |
| Guardar datos en Firestore | `src/services/pedidosService.js` → `addDoc(collection(db, 'pedidos'), ...)` |

**Reglas de validación del formulario de pedido**

| Campo | Reglas |
|---|---|
| Nombre | obligatorio, solo letras (con tildes y ñ), 3–60 caracteres |
| Correo | obligatorio, formato de correo |
| Celular | obligatorio, formato chileno `+569XXXXXXXX` |
| Región | obligatorio (select con las 16 regiones) |
| Dirección | obligatorio, 5–120 caracteres |
| Método de pago | obligatorio (radio buttons) |
| Comprobante | opcional; JPG, PNG, WEBP o PDF de máximo 2 MB |
| Comentarios | máximo 300 caracteres |
| Términos | debe estar marcado |

### Ejercicio 3 – Bootstrap, Auth, Storage y APK

| Requisito | Dónde está |
|---|---|
| Estilos con Bootstrap | Todos los componentes (`navbar`, `card`, `form-control`, `is-invalid`, `accordion`, etc.) + `src/styles/app.css` |
| Firebase Auth | `src/services/authService.js`, `src/pages/Login.jsx`, `src/components/RutaProtegida.jsx` |
| Firebase Storage | `src/services/storageService.js` (comprobante en `Pedido.jsx`, foto en `Perfil.jsx`) |
| Android Studio, Gradle y Cordova | `cordova/config.xml`, `cordova/package.json` – guía en [`docs/APK.md`](docs/APK.md) |
| Exportar a APK | `npm run apk:release` |
| Firmar APK y probar en dispositivo | `cordova/build.json.example` + guía en [`docs/APK.md`](docs/APK.md) |

### Contenidos asociados

| Contenido | Ejemplo en el código |
|---|---|
| JSX | Todos los archivos `.jsx` |
| Componentes de clase | `App`, `ListaProductos`, `ProductoItem`, `Carrito`, `Pedido` |
| Componentes funcionales | `Navbar`, `Footer`, `DetalleProducto`, `Login`, `Perfil`, `Cargando` |
| Componentes estáticos | `Footer`, `Inicio`, `NoEncontrada` (no dependen de props ni estado) |
| Componentes dinámicos | `Navbar` (contador y usuario), `Carrito` (versión `compacto`), `ListaProductos` |
| Props y State | `App` → `Productos` → `ListaProductos` → `ProductoItem` |
| Ciclo de vida | `componentDidMount` (App, ListaProductos), `componentDidUpdate` (App guarda el carrito en localStorage), `componentWillUnmount` (App se desuscribe de Auth; ListaProductos limpia su temporizador) |
| Eventos | `onClick`, `onChange`, `onBlur`, `onSubmit` |
| Rutas con y sin params | `App.jsx` → `/productos` y `/productos/:id` (`useParams` en `DetalleProducto`) |
| HTTP (axios) | `src/services/productosService.js` |

---

## 3. Estructura de carpetas

```
tecnomarket/
├── public/
│   ├── img/                    # imágenes de productos y logo
│   └── productos.json          # catálogo (consumido con axios)
├── src/
│   ├── components/
│   │   ├── Cargando.jsx
│   │   ├── Carrito.jsx
│   │   ├── Footer.jsx
│   │   ├── ListaProductos.jsx  # PADRE
│   │   ├── Navbar.jsx
│   │   ├── ProductoItem.jsx    # HIJO
│   │   └── RutaProtegida.jsx
│   ├── firebase/config.js
│   ├── pages/
│   │   ├── CarritoPagina.jsx
│   │   ├── DetalleProducto.jsx # ruta con parámetro :id
│   │   ├── Inicio.jsx
│   │   ├── Login.jsx           # Firebase Auth
│   │   ├── NoEncontrada.jsx
│   │   ├── Pedido.jsx          # formulario + Firestore + Storage
│   │   ├── Perfil.jsx
│   │   └── Productos.jsx
│   ├── services/               # acceso a Firebase y a la API
│   ├── styles/app.css
│   ├── utils/                  # formato CLP y configuración del validador
│   ├── App.jsx                 # estado global y rutas
│   └── main.jsx
├── firebase/                   # reglas de seguridad de Firestore y Storage
├── cordova/                    # proyecto Cordova para generar el APK
├── scripts/copiar-a-cordova.mjs
├── docs/                       # guía del APK y guion del video
├── .env.example
├── netlify.toml
├── index.html
├── package.json
└── vite.config.js
```

### Rutas

| Ruta | Página | Acceso |
|---|---|---|
| `/` | Inicio | Público |
| `/productos` | Catálogo + carrito lateral | Público |
| `/productos/:id` | Detalle del producto | Público |
| `/carrito` | Carrito completo | Público |
| `/login` | Ingresar / crear cuenta | Público |
| `/pedido` | Formulario de pedido | Requiere sesión |
| `/perfil` | Foto de perfil e historial de pedidos | Requiere sesión |
| `*` | Página 404 | Público |

> Se usa `HashRouter` (URLs del tipo `/#/productos`) porque funciona sin configuración adicional tanto en Netlify como dentro del APK de Cordova.

---

## 4. Instalación y ejecución local

**Requisitos:** Node.js 18 o superior y npm.

```bash
git clone https://github.com/USUARIO/tecnomarket.git
cd tecnomarket
npm install
cp .env.example .env      # en Windows: copy .env.example .env
# editar .env con los datos de Firebase (ver punto 5)
npm run dev               # abre http://localhost:5173
```

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el contenido de `dist/` |
| `npm run build:cordova` | Build + copia a `cordova/www` |
| `npm run apk:debug` | Genera APK de prueba |
| `npm run apk:release` | Genera APK de release firmado |

---

## 5. Configuración de Firebase

1. Entrar a <https://console.firebase.google.com> → **Agregar proyecto**.
2. **Configuración del proyecto → Tus apps → Web (`</>`)** → registrar la app y copiar el objeto `firebaseConfig` en el archivo `.env`.
3. **Authentication → Comenzar → Método de acceso →** habilitar **Correo electrónico/contraseña**.
4. **Firestore Database → Crear base de datos** (modo producción, región `southamerica-east1` o la más cercana). En la pestaña **Reglas**, pegar el contenido de `firebase/firestore.rules` y publicar.
5. **Storage → Comenzar**. En **Reglas**, pegar `firebase/storage.rules` y publicar.
6. **Authentication → Configuración → Dominios autorizados**: agregar el dominio de Netlify (ej. `tecnomarket-grupo.netlify.app`).

Estructura de un documento en la colección `pedidos`:

```json
{
  "uid": "abc123",
  "cliente": { "nombre": "Ana Pérez", "correo": "ana@correo.cl", "telefono": "+56912345678",
               "region": "Metropolitana", "direccion": "Av. Siempre Viva 123, Maipú" },
  "metodoPago": "Transferencia",
  "comentarios": "Dejar en conserjería",
  "comprobanteUrl": "https://firebasestorage.googleapis.com/...",
  "items": [{ "id": 3, "nombre": "Audífonos Bluetooth", "precio": 49990, "cantidad": 2 }],
  "total": 99980,
  "estado": "pendiente",
  "creadoEn": "Timestamp del servidor"
}
```

---

## 6. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Versión final TecnoMarket"
git branch -M main
git remote add origin https://github.com/USUARIO/tecnomarket.git
git push -u origin main
```

> El archivo `.env` y el keystore **no se suben** (están en `.gitignore`).

---

## 7. Despliegue en Netlify

1. Entrar a <https://app.netlify.com> → **Add new site → Import an existing project → GitHub** y elegir el repositorio.
2. Netlify lee `netlify.toml`: comando `npm run build`, carpeta `dist`.
3. En **Site configuration → Environment variables** agregar las seis variables `VITE_FIREBASE_...` del `.env`.
4. **Deploy site**. Cada `git push` a `main` vuelve a publicar automáticamente.
5. Agregar el dominio de Netlify en los dominios autorizados de Firebase Auth (punto 5.6).

---

## 8. Generar el APK (Android)

Resumen (guía completa en [`docs/APK.md`](docs/APK.md)):

```bash
# una sola vez
cd cordova
npm install
npx cordova platform add android
npx cordova requirements android
cd ..

# generar el keystore (una sola vez, fuera del repositorio)
keytool -genkey -v -keystore tecnomarket.keystore -alias tecnomarket -keyalg RSA -keysize 2048 -validity 10000

# copiar cordova/build.json.example a cordova/build.json y completar las claves
npm run apk:release
```

APK resultante: `cordova/platforms/android/app/build/outputs/apk/release/app-release.apk`

Instalar en el celular (con depuración USB activa): `adb install -r app-release.apk`

---

## 9. Pruebas realizadas

| # | Caso | Resultado esperado |
|---|---|---|
| 1 | Agregar producto desde el catálogo | Aparece en el carrito y aumenta el contador del menú |
| 2 | Agregar más unidades que el stock | El botón cambia a "Sin stock" |
| 3 | Recargar la página | El carrito se mantiene (localStorage) |
| 4 | Abrir `/productos/3` y `/productos/99` | Muestra el detalle / mensaje "no existe" |
| 5 | Ir a `/pedido` sin sesión | Redirige a `/login` |
| 6 | Enviar el formulario vacío | Muestra todos los mensajes de error en español |
| 7 | Adjuntar un archivo de más de 2 MB | Muestra error y no permite enviar |
| 8 | Enviar pedido válido | Se crea el documento en Firestore, se sube el comprobante y se vacía el carrito |
| 9 | Cambiar foto en Perfil | Se sube a Storage y se muestra |
| 10 | Instalar el APK en Android | La app abre, permite iniciar sesión y hacer un pedido |

---

## 10. Informe de respaldo

En lugar del video se entrega un informe escrito con la explicación de cada ejercicio y capturas de pantalla como evidencia.
