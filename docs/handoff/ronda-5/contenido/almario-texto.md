# Almario: texto para el portafolio de Kardenum

Líneas: Desarrollo y Diseño. Año: 2026. Cliente: proyecto propio.

## Español

**Almario.** Gestor de contraseñas de escritorio, local y compatible con KeePass.

**Tarjeta:** Gestor de contraseñas de escritorio: diseño y desarrollo

### El reto
Guardar contraseñas sin entregarlas a una nube ni a una cuenta, en una aplicación que se entienda desde el primer día y sin quedar atado a ella: el archivo también abre en KeePass y KeePassXC.

### Qué hicimos
- Identidad e interfaz propias: el símbolo del cajón, el tema Coral en claro y oscuro, y hasta seis temas creados por el usuario.
- Núcleo en Rust para bases KDBX 4 cifradas, con clave maestra, archivo llave o ambos.
- Generador de contraseñas y de frases, con medidor de fuerza.
- Historial de cambios por entrada: fecha, hora y campo, nunca el valor.
- Portapapeles que se limpia a los 10 segundos, bloqueo automático y papelera.
- Importación por CSV desde navegadores, Bitwarden y KeePass.
- Aplicación para Windows, con instalador o portable, en español e inglés.

### Resultado
La aplicación ya funciona en Windows. La versión 1.0.0 está en preparación y será software libre, con licencia GPL-3.0.

## English

**Almario.** Local desktop password manager, compatible with KeePass.

**Card:** Desktop password manager: design and development

### The challenge
Keep passwords without handing them to a cloud or an account, in an app that makes sense from day one and never locks you in: the file also opens in KeePass and KeePassXC.

### What we did
- Its own identity and interface: the drawer symbol, the Coral theme in light and dark, and up to six themes made by the user.
- Rust core for encrypted KDBX 4 databases, with a master password, a key file or both.
- Password and passphrase generator, with a strength meter.
- Change history for each entry: date, time and field, never the value.
- Clipboard that clears after 10 seconds, automatic locking and a recycle bin.
- CSV import from browsers, Bitwarden and KeePass.
- Windows app, installed or portable, in Spanish and English.

### Result
The app already works on Windows. Version 1.0.0 is in preparation and will be free software under the GPL-3.0 license.
