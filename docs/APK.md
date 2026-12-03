# Guía: exportar TecnoMarket a APK firmado (Cordova + Android Studio + Gradle)

## 1. Instalar y configurar las herramientas

| Herramienta | Versión recomendada | Para qué sirve |
|---|---|---|
| Node.js | 18 o 20 | Ejecutar Vite y Cordova |
| JDK (Java) | **17** | Lo exige Gradle 8 / cordova-android 13 |
| Android Studio | Última estable | Instala el SDK, emulador y herramientas |
| Android SDK Platform | API **34** | Plataforma objetivo (`android-targetSdkVersion`) |
| Android SDK Build-Tools | 34.x | Compilar, `zipalign` y `apksigner` |
| Android SDK Command-line Tools | Última | `sdkmanager`, `avdmanager` |
| Gradle | 8.x | Compilación del proyecto Android |
| Cordova CLI | 12 | Se instala con `npm install` dentro de `cordova/` |

### 1.1 Android Studio
1. Descargar desde <https://developer.android.com/studio> e instalar.
2. Abrir **More Actions → SDK Manager**:
   - Pestaña **SDK Platforms**: marcar **Android 14.0 (API 34)**.
   - Pestaña **SDK Tools**: marcar **Android SDK Build-Tools 34**, **Android SDK Command-line Tools (latest)**, **Android SDK Platform-Tools** y **Android Emulator**.
3. Anotar la ruta del SDK (ej. `C:\Users\TU_USUARIO\AppData\Local\Android\Sdk`).

### 1.2 Gradle
- Descargar Gradle 8 desde <https://gradle.org/releases/> (binary-only) y descomprimir, por ejemplo, en `C:\Gradle\gradle-8.7`.
- En Windows también puede instalarse con `choco install gradle`, y en macOS con `brew install gradle`.

### 1.3 Variables de entorno (Windows)
**Panel de control → Sistema → Configuración avanzada → Variables de entorno**:

| Variable | Valor de ejemplo |
|---|---|
| `JAVA_HOME` | `C:\Program Files\Eclipse Adoptium\jdk-17` |
| `ANDROID_HOME` | `C:\Users\TU_USUARIO\AppData\Local\Android\Sdk` |
| `ANDROID_SDK_ROOT` | (igual que `ANDROID_HOME`) |
| `Path` (agregar) | `%JAVA_HOME%\bin`, `%ANDROID_HOME%\platform-tools`, `%ANDROID_HOME%\cmdline-tools\latest\bin`, `%ANDROID_HOME%\build-tools\34.0.0`, `C:\Gradle\gradle-8.7\bin` |

En macOS / Linux, agregar a `~/.zshrc` o `~/.bashrc`:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)   # macOS
export ANDROID_HOME=$HOME/Library/Android/sdk       # Linux: $HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/build-tools/34.0.0
```

Cerrar y abrir la terminal, y verificar:

```bash
java -version      # debe decir 17
gradle -v
adb --version
```

## 2. Preparar el proyecto Cordova

El repositorio ya incluye el proyecto Cordova en la carpeta `cordova/` (`config.xml` y `package.json`).

```bash
cd cordova
npm install                        # instala cordova y cordova-android localmente
npx cordova platform add android   # crea cordova/platforms/android
npx cordova requirements android   # verifica Java, SDK y Gradle
cd ..
```

Si `requirements` muestra todo con `installed`, el entorno está listo.

> **Nota:** si se prefiere crear el proyecto desde cero, el equivalente es:
> `npx cordova create cordova cl.iplacex.tecnomarket TecnoMarket` y luego reemplazar su `config.xml` por el del repositorio.

## 3. Generar un APK de prueba (debug)

```bash
npm run apk:debug
```

Esto ejecuta `vite build`, copia `dist/` a `cordova/www/` y compila con Gradle.
Resultado: `cordova/platforms/android/app/build/outputs/apk/debug/app-debug.apk`

## 4. Firmar el APK (release)

### 4.1 Crear el keystore (una sola vez)
Ejecutar en la raíz del proyecto:

```bash
keytool -genkey -v -keystore tecnomarket.keystore -alias tecnomarket -keyalg RSA -keysize 2048 -validity 10000
```

Se piden una contraseña y los datos del certificado (nombre, organización, ciudad, país `CL`).
**Guardar el archivo y la contraseña en un lugar seguro y NO subirlos a GitHub** (ya están en `.gitignore`).

### 4.2 Configurar la firma
Copiar `cordova/build.json.example` a `cordova/build.json` y completar:

```json
{
  "android": {
    "release": {
      "keystore": "../tecnomarket.keystore",
      "storePassword": "CLAVE_DEL_KEYSTORE",
      "alias": "tecnomarket",
      "password": "CLAVE_DEL_ALIAS",
      "keystoreType": "",
      "packageType": "apk"
    }
  }
}
```

`"packageType": "apk"` es necesario porque, por defecto, Cordova genera un `.aab` (formato para Google Play) en modo release.

### 4.3 Compilar firmado

```bash
npm run apk:release
```

Resultado: `cordova/platforms/android/app/build/outputs/apk/release/app-release.apk`

### 4.4 Verificar la firma

```bash
apksigner verify --verbose cordova/platforms/android/app/build/outputs/apk/release/app-release.apk
```

Debe mostrar `Verified using v2 scheme (APK Signature Scheme v2): true`.

### 4.5 Firma manual (alternativa)
Si se generó un APK sin firmar (`app-release-unsigned.apk`):

```bash
zipalign -v -p 4 app-release-unsigned.apk app-release-alineado.apk
apksigner sign --ks tecnomarket.keystore --ks-key-alias tecnomarket --out app-release.apk app-release-alineado.apk
apksigner verify app-release.apk
```

## 5. Probar en un dispositivo

1. En el celular: **Ajustes → Acerca del teléfono →** tocar 7 veces **Número de compilación** para activar las opciones de desarrollador.
2. **Ajustes → Opciones de desarrollador →** activar **Depuración USB**.
3. Conectar por USB y aceptar la huella del computador.
4. Verificar e instalar:

```bash
adb devices
adb install -r cordova/platforms/android/app/build/outputs/apk/release/app-release.apk
```

Otras formas de probar:
- `cd cordova && npx cordova run android` (instala y abre la app directamente).
- Copiar el APK al celular (por cable, Drive o correo) y abrirlo, permitiendo **Instalar apps desconocidas**.
- Usar un emulador creado en **Android Studio → Device Manager**.

### Checklist de prueba en el dispositivo
- [ ] La app abre y muestra el inicio.
- [ ] El menú hamburguesa funciona.
- [ ] Se listan los productos y se agregan al carrito.
- [ ] Se puede crear una cuenta e iniciar sesión.
- [ ] El formulario muestra los errores de validación.
- [ ] El pedido se guarda en Firestore (revisar en la consola de Firebase).
- [ ] Se puede adjuntar una imagen desde la galería y se sube a Storage.

## 6. Problemas frecuentes

| Error | Solución |
|---|---|
| `Failed to find 'JAVA_HOME'` | Revisar la variable `JAVA_HOME` y que apunte al JDK 17 |
| `Could not find an installed version of Gradle` | Instalar Gradle y agregar su carpeta `bin` al `Path` |
| `No installed build tools found` | Instalar Build-Tools 34 desde el SDK Manager |
| Pantalla en blanco en la app | Confirmar que `vite.config.js` tenga `base: './'` y volver a ejecutar `npm run build:cordova` |
| No conecta con Firebase | Revisar que el `.env` exista **antes** de hacer el build y que el celular tenga internet |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Desinstalar la versión anterior (firmada con otra clave) y reinstalar |
