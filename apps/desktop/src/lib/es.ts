// Spanish translations. Keys are the English UI strings; `{0}`, `{1}` are
// placeholders filled by t(). Anything missing here falls back to English.
export const ES: Record<string, string> = {
  // ---- Navigation, header, footer
  Restore: "Restaurar",
  Devices: "Dispositivos",
  Dongles: "Dongles",
  History: "Historial",
  Detail: "Detalle",
  List: "Lista",
  Language: "Idioma",
  "Windows host": "Equipo Windows",
  "DFU-capable host": "Equipo con DFU",
  "Detect-only host": "Solo detección",
  "made by": "hecho por",
  About: "Acerca de",
  Licenses: "Licencias",
  on: "sí",
  off: "no",
  "Automatically enter DFU on a detected booted/recovery Mac": "Poner en DFU automáticamente cualquier Mac encendida o en recuperación que se detecte",
  "{0} cached firmware, {1}": "{0} firmware en caché, {1}",
  "One-time setup.": "Configuración única.",
  "Approve the DFU helper so triggering works without a password.": "Aprueba el asistente DFU para activarlo sin contraseña.",
  "Set up helper": "Configurar asistente",

  // ---- Mascot
  "bryancito is waiting for a Mac…": "bryancito está esperando una Mac…",
  "bryancito is reviving your Mac…": "bryancito está reviviendo tu Mac…",
  "Your Mac is back to life.": "Tu Mac volvió a la vida.",
  "Couldn't finish. Put it back in DFU and retry.": "No se pudo terminar. Vuelve a ponerla en DFU y reintenta.",

  // ---- Roster / targets
  Targets: "Equipos",
  "Targets ({0})": "Equipos ({0})",
  "No devices": "Sin dispositivos",
  Restoring: "Restaurando",
  Done: "Listo",
  Failed: "Falló",
  Canceled: "Cancelado",
  Rebooting: "Reiniciando",
  "No Apple devices connected": "No hay dispositivos Apple conectados",
  "Cable a Mac to this host's DFU port, or an iPhone or iPad to any port. BryancitoHack Restore detects it the moment it enumerates.":
    "Conecta una Mac por su puerto DFU, o un iPhone o iPad a cualquier puerto. BryancitoHack Restore la detecta en cuanto aparece.",
  "No devices connected. Cable a Mac to this host's DFU port, or an iPhone or iPad to any port.":
    "No hay dispositivos conectados. Conecta una Mac por su puerto DFU, o un iPhone o iPad a cualquier puerto.",

  // ---- Job statuses and steps (from the restore engine)
  queued: "en cola",
  running: "en curso",
  done: "listo",
  failed: "falló",
  canceled: "cancelado",
  restoring: "restaurando",
  "detecting device": "detectando dispositivo",
  preparing: "preparando",
  "uploading filesystem": "subiendo sistema de archivos",
  "verifying filesystem": "verificando sistema de archivos",
  "flashing firmware": "grabando firmware",
  "flashing baseband": "grabando baseband",
  "flashing firmware updater": "grabando actualizador de firmware",
  "uploading image": "subiendo imagen",
  "Sending filesystem": "Enviando sistema de archivos",
  "Verifying filesystem": "Verificando sistema de archivos",
  "Flashing firmware": "Grabando firmware",
  "Waiting for NAND": "Esperando la NAND",
  "Restoring, {0}": "Restaurando, {0}",

  // ---- Progress (download)
  "Resolving firmware": "Buscando firmware",
  "Contacting Apple": "Conectando con Apple",
  "Matching the latest signed build for this model.": "Buscando la última versión firmada para este modelo.",
  "Verifying download": "Verificando descarga",
  "Using cached firmware": "Usando firmware en caché",
  "Downloading firmware": "Descargando firmware",
  "Verifying checksum": "Verificando checksum",
  Downloading: "Descargando",
  Downloaded: "Descargado",
  "Firmware ready.": "Firmware listo.",
  "The matching firmware is cached and ready to restore.": "El firmware correcto está en caché y listo para restaurar.",
  "Back to devices": "Volver a dispositivos",
  Back: "Volver",

  // ---- Device modes (label / hint)
  DFU: "DFU",
  "ready to restore": "listo para restaurar",
  "Port DFU": "DFU de puerto",
  "ready to update the port and restore": "listo para actualizar el puerto y restaurar",
  "Debug USB DFU": "DFU por USB de depuración",
  "DFU over Apple's Debug USB interface": "DFU por la interfaz USB de depuración de Apple",
  Recovery: "Recuperación",
  "put in DFU to restore": "ponla en DFU para restaurar",
  "restore in progress": "restauración en curso",
  WTF: "WTF",
  "low-level mode": "modo de bajo nivel",
  Booted: "Encendida",
  "running macOS — put in DFU to restore": "con macOS encendido; ponla en DFU para restaurar",
  Running: "Encendido",
  "normal USB mode": "modo USB normal",
  "restoring takes it to recovery mode": "al restaurar pasa a modo recuperación",
  "ECID unavailable": "ECID no disponible",
  Billboard: "Billboard",
  "USB-C alternate mode failed": "falló el modo alternativo USB-C",
  Connected: "Conectado",
  "not in a restore mode": "no está en un modo de restauración",
  dfu: "dfu",
  recovery: "recuperación",
  booted: "encendida",
  mobile: "encendido",
  other: "otro",

  // ---- Detail spec
  Identifier: "Identificador",
  Serial: "Serie",
  "Chip, board": "Chip, placa",
  Port: "Puerto",
  "DFU port": "Puerto DFU",
  "via dongle": "por dongle",
  "via hub": "por hub",
  "not DFU": "no es DFU",
  Connection: "Conexión",
  "through dongle": "a través del dongle",
  "behind a USB hub, so this computer can't trigger DFU": "detrás de un hub USB, así que este equipo no puede activar DFU",
  State: "Estado",
  "off USB while it reboots into recovery mode": "desconectado del USB mientras reinicia en modo recuperación",
  "disconnected (restoring or rebooting)": "desconectado (restaurando o reiniciando)",
  "Rebooting into recovery mode": "Reiniciando en modo recuperación",

  // ---- Job panel
  "Bar is the current step, not the whole restore. Don't disconnect or reboot the target.":
    "La barra es el paso actual, no toda la restauración. No desconectes ni reinicies el equipo.",
  "Restore failed.": "La restauración falló.",
  "Restored. The target is booting to Setup Assistant.": "Restaurado. El equipo está arrancando al Asistente de configuración.",
  "Canceled.": "Cancelado.",
  "Waiting for log output…": "Esperando el registro…",
  "Jump to live ↓": "Ir a lo último ↓",
  "Cancel restore": "Cancelar restauración",
  Restart: "Reiniciar",
  Clear: "Limpiar",
  Cancel: "Cancelar",

  // ---- Restore options
  "{0} ver.": "Versión de {0}",
  "latest signed": "última firmada",
  "Local IPSW": "IPSW local",
  "— none —": "— ninguno —",
  "Use downloaded firmware instead": "Usar el firmware descargado",
  "clear ×": "quitar ×",
  browse: "buscar",
  Mode: "Modo",
  "Erase & restore": "Borrar y restaurar",
  Revive: "Revivir",
  Obliterate: "Destruir",
  "Destroys the encryption key and stops. The {0} is left wiped with no OS. Fast decommissioning wipe; run Erase & restore afterward to make it usable.":
    "Destruye la clave de cifrado y se detiene. La {0} queda borrada y sin sistema. Es un borrado rápido para dar de baja; luego usa Borrar y restaurar para que vuelva a funcionar.",
  "Download only": "Solo descargar",
  Reboot: "Reiniciar",
  "BryancitoHack Restore needs USB access to this {0} once before it can restore. It binds the WinUSB driver behind a single Windows prompt.":
    "BryancitoHack Restore necesita acceso USB a esta {0} una sola vez antes de restaurar. Instala el driver WinUSB con un solo aviso de Windows.",
  "Set up USB access": "Configurar acceso USB",
  "Restore needs recovery mode. BryancitoHack Restore downloads the firmware first, then asks this {0} to reboot into recovery mode over USB. If it doesn't trust this computer yet, tap Trust on it when asked.":
    "Para restaurar se necesita el modo recuperación. BryancitoHack Restore primero descarga el firmware y luego le pide a este {0} reiniciar en modo recuperación por USB. Si todavía no confía en este equipo, toca Confiar cuando te lo pida.",
  "Only enter recovery mode": "Solo entrar a modo recuperación",
  "Supervised {0}? Skip the Trust prompt": "¿{0} supervisado? Omitir el aviso de Confiar",
  Supervisor: "Supervisor",
  "Pair without a supervision identity": "Emparejar sin identidad de supervisión",
  Password: "Contraseña",
  "PKCS #12 password": "Contraseña PKCS #12",
  "A supervision identity (PEM, or PKCS #12 exported from Apple Configurator) pairs a device it supervises without the Trust prompt.":
    "Una identidad de supervisión (PEM, o PKCS #12 exportado de Apple Configurator) empareja los dispositivos que supervisa sin el aviso de Confiar.",
  "Restore needs DFU mode. This Mac is connected through dongle {0}, so BryancitoHack Restore triggers DFU over the dongle. No password needed.":
    "Para restaurar se necesita el modo DFU. Esta Mac está conectada por el dongle {0}, así que BryancitoHack Restore activa el DFU por el dongle. No hace falta contraseña.",
  "Restore needs DFU mode. Put this Mac into DFU to continue. The trigger asks for permission once, and only that step runs as root.":
    "Para restaurar se necesita el modo DFU. Pon esta Mac en DFU para continuar. El activador pide permiso una vez y solo ese paso corre como administrador.",
  "Triggering…": "Activando…",
  "Authorizing…": "Autorizando…",
  "Enter DFU mode": "Entrar a modo DFU",
  "Enter DFU": "Entrar a DFU",
  "Enter recovery": "Entrar a recuperación",
  "Set up USB": "Configurar USB",
  Open: "Abrir",
  "Full config + log": "Configuración completa + registro",
  "The ECID for this {0} is unavailable. Reconnect it or put it into recovery mode manually.":
    "El ECID de este {0} no está disponible. Vuelve a conectarlo o ponlo en modo recuperación a mano.",
  "This {0} is in restore mode. If a restore is running on it from the command line or another app, leave it until that finishes. Otherwise an interrupted restore left it here: restart it into recovery mode and it shows up ready to restore.":
    "Este {0} está en modo restauración. Si se está restaurando desde la línea de comandos u otra app, déjalo hasta que termine. Si no, quedó así por una restauración interrumpida: reinícialo en modo recuperación y aparecerá listo para restaurar.",
  "This {0} is in {1} mode, which BryancitoHack Restore can't restore from. Restart it into recovery mode and it shows up ready to restore.":
    "Este {0} está en modo {1}, desde el que BryancitoHack Restore no puede restaurar. Reinícialo en modo recuperación y aparecerá listo para restaurar.",
  "Keep it connected to this computer.": "Mantenlo conectado a este equipo.",
  "Without a Home button: press and release volume up, press and release volume down, then hold the side (or top) button until the recovery screen appears.":
    "Sin botón de inicio: presiona y suelta subir volumen, presiona y suelta bajar volumen, y luego mantén el botón lateral (o superior) hasta que aparezca la pantalla de recuperación.",
  "With a Home button: hold the Home button and the side (or top) button together until the recovery screen appears. On iPhone 7, hold volume down and the side button instead.":
    "Con botón de inicio: mantén juntos el botón de inicio y el lateral (o superior) hasta que aparezca la pantalla de recuperación. En el iPhone 7, mantén bajar volumen y el botón lateral.",
  "This Mac is in DFU over Debug USB, but BryancitoHack Restore couldn't read its identity. Usually another app has the device open (Chrome, Apple Configurator). Quit it, then reboot the Mac and put it back into DFU.":
    "Esta Mac está en DFU por USB de depuración, pero BryancitoHack Restore no pudo leer su identidad. Normalmente otra app la tiene abierta (Chrome, Apple Configurator). Ciérrala, reinicia la Mac y vuelve a ponerla en DFU.",
  "This Mac is in DFU over Debug USB, but BryancitoHack Restore couldn't read its identity. Check USB access, then reboot the Mac and put it back into DFU.":
    "Esta Mac está en DFU por USB de depuración, pero BryancitoHack Restore no pudo leer su identidad. Revisa el acceso USB, reinicia la Mac y vuelve a ponerla en DFU.",
  "BryancitoHack Restore doesn't recognize this Apple device as a Mac, iPhone or iPad it can restore.":
    "BryancitoHack Restore no reconoce este dispositivo Apple como una Mac, iPhone o iPad que pueda restaurar.",
  "This host can't trigger DFU. Put the target into DFU by hand:": "Este equipo no puede activar el DFU solo. Pon la Mac en DFU a mano:",
  "Technical instructions (English)": "Instrucciones técnicas (en inglés)",
  "Triggering DFU…": "Activando DFU…",
  "Rebooting…": "Reiniciando…",
  "Asking the {0} to reboot into recovery mode…": "Pidiendo a este {0} que reinicie en modo recuperación…",
  "Tap Trust on the {0} and enter its passcode…": "Toca Confiar en el {0} e ingresa su código…",
  "Waiting for the {0} to show up in recovery mode…": "Esperando que el {0} aparezca en modo recuperación…",
  "This model isn't recognized, so firmware can't be resolved. Pick a local IPSW.":
    "No se reconoce este modelo, así que no se puede buscar su firmware. Elige un IPSW local.",

  // ---- Devices tab
  "Connected ({0})": "Conectados ({0})",
  "All seen ({0})": "Todos los vistos ({0})",
  "Hide QR": "Ocultar QR",
  "Show QR": "Mostrar QR",
  "Export CSV": "Exportar CSV",
  Model: "Modelo",
  "Open in Restore": "Abrir en Restaurar",
  "Copy row": "Copiar fila",
  "No devices connected.": "No hay dispositivos conectados.",
  "Serial capture works for a Mac, iPhone or iPad in recovery mode, and for booted Macs. DFU mode usually doesn't expose the hardware serial.":
    "La captura del número de serie funciona con Mac, iPhone o iPad en modo recuperación y con Macs encendidas. En DFU normalmente no se ve el número de serie.",
  "Last mode": "Último modo",
  "First seen": "Visto por primera vez",
  "Last seen": "Visto por última vez",
  "Every device ever seen, deduped by ECID and enriched as it passes through modes.":
    "Todos los dispositivos vistos, sin duplicados por ECID y con más datos a medida que pasan por distintos modos.",
  "No devices seen yet. Connect a device and it's remembered here.": "Aún no se ha visto ningún dispositivo. Conecta uno y quedará guardado aquí.",
  "serial {0}": "serie {0}",
  "ecid {0}": "ecid {0}",
  ", via dongle": ", por dongle",
  disconnected: "desconectado",
  "Hardware serial": "Número de serie",

  // ---- Dongles tab
  "Dongles ({0})": "Dongles ({0})",
  Dongle: "Dongle",
  Target: "Equipo",
  "PD state": "Estado PD",
  Firmware: "Firmware",
  "attached, but its USB data isn't reaching this computer": "conectado, pero sus datos USB no llegan a este equipo",
  "no target": "sin equipo",
  "updating… {0}%": "actualizando… {0}%",
  "Update to {0}": "Actualizar a {0}",
  Replug: "Reconectar",
  "Cycle the target's USB connection to recover detection. Interrupts USB data. Needs Dongle-Lite/Pro firmware 0.1.3 or later (any Dongle-Pro v2 firmware).":
    "Reinicia la conexión USB del equipo para recuperar la detección. Corta los datos USB. Requiere firmware Dongle-Lite/Pro 0.1.3 o superior (cualquier firmware de Dongle-Pro v2).",
  "Dongles trigger DFU over USB-PD, with no admin approval, from any OS. The target's USB data must reach this host to restore it.":
    "Los dongles activan el DFU por USB-PD, sin permisos de administrador, desde cualquier sistema. Los datos USB del equipo tienen que llegar a este equipo para restaurarlo.",
  "No RecoverKit dongles connected.": "No hay dongles RecoverKit conectados.",

  // ---- History tab
  "History ({0})": "Historial ({0})",
  When: "Cuándo",
  Status: "Estado",
  "No captures yet. Connect a Mac, iPhone or iPad in recovery mode and its serial is logged here automatically.":
    "Aún no hay registros. Conecta una Mac, iPhone o iPad en modo recuperación y su número de serie se guarda aquí automáticamente.",
  "Clear device history?": "¿Borrar el historial de dispositivos?",
  "This permanently deletes all {0} logged {1}.": "Esto borra para siempre {0} {1}.",
  capture: "registro",
  captures: "registros",
  "Clear history": "Borrar historial",

  // ---- Confirm restore modal
  "Revive this {0}?": "¿Revivir esta {0}?",
  "Obliterate this {0}?": "¿Destruir esta {0}?",
  "Erase & restore this {0}?": "¿Borrar y restaurar esta {0}?",
  "Revive reinstalls firmware and keeps existing data. Nothing is erased, and the target reboots when done.":
    "Revivir reinstala el firmware y conserva tus datos. No se borra nada y el equipo se reinicia al terminar.",
  "This destroys the encryption key and stops. The {0} is wiped but no OS is reinstalled, so it will be left unbootable. Run Erase & restore afterward to make it usable. It cannot be undone.":
    "Esto destruye la clave de cifrado y se detiene. La {0} queda borrada sin sistema, así que no arrancará. Luego usa Borrar y restaurar para que vuelva a funcionar. No se puede deshacer.",
  "This erases all data on the target and installs a fresh copy of {0}. It cannot be undone.":
    "Esto borra todos los datos del equipo e instala una copia limpia de {0}. No se puede deshacer.",
  "the operating system": "el sistema operativo",
  "Once the firmware is downloaded, the {0} reboots into recovery mode and the restore starts.":
    "Cuando se descargue el firmware, el {0} se reinicia en modo recuperación y empieza la restauración.",
  "Revive target": "Revivir equipo",

  // ---- Helper / USB modals
  "DFU Helper": "Asistente DFU",
  "Helper enabled": "Asistente activado",
  "Triggering now works without a password.": "Ahora el DFU se activa sin contraseña.",
  "Approve the DFU helper": "Aprueba el asistente DFU",
  "BryancitoHack Restore installs a small privileged helper so it can trigger DFU over USB-PD. Enable":
    "BryancitoHack Restore instala un pequeño asistente con permisos para activar el DFU por USB-PD. Activa",
  "under Login Items, in Allow in the Background, then come back. This window notices on its own.":
    "en Ítems de inicio, dentro de Permitir en segundo plano, y vuelve. Esta ventana lo detecta sola.",
  "Open Login Items": "Abrir Ítems de inicio",
  "Not now": "Ahora no",
  "waiting…": "esperando…",
  "USB Access": "Acceso USB",
  "Driver bound": "Driver instalado",
  "Every Mac, iPhone or iPad in DFU or recovery mode cabled to this PC will just work.":
    "Cualquier Mac, iPhone o iPad en DFU o recuperación conectado a esta PC funcionará directamente.",
  "This binds the WinUSB driver to the target behind a single Windows prompt, once per PC.":
    "Esto instala el driver WinUSB para el equipo con un solo aviso de Windows, una vez por PC.",
  "Binding…": "Instalando…",
  "binding…": "instalando…",
  "Bind WinUSB driver": "Instalar driver WinUSB",
  Cache: "Caché",
  "Clear firmware cache?": "¿Borrar la caché de firmware?",
  "This deletes {0} cached firmware ({1}). You'll re-download it next time.":
    "Esto borra {0} firmware en caché ({1}). Se volverá a descargar la próxima vez.",
  "Clear cache": "Borrar caché",
  "Third-party licenses ({0})": "Licencias de terceros ({0})",
  "BryancitoHack Restore is a fork of restorekit by Frank Chiarulli Jr., modified by Bryan Espejo (bryancitohack) (new name and black-and-white theme). It bundles these open-source components (generated with cargo-about plus the vendored C libraries). The source is Apache-2.0; macOS builds link Apache, LGPL and BSD components, while Linux and Windows builds also bundle GPL-3.0 usbmuxd and are conveyed as a whole under GPL-3.0.":
    "BryancitoHack Restore es un fork de restorekit de Frank Chiarulli Jr., modificado por Bryan Espejo (bryancitohack): nombre nuevo, tema en blanco y negro, mascota Bryancito, español y guía de DFU. Incluye estos componentes de código abierto (generados con cargo-about más las librerías C incluidas). El código es Apache-2.0; las versiones de macOS enlazan componentes Apache, LGPL y BSD, y las de Linux y Windows además incluyen usbmuxd (GPL-3.0), por lo que se distribuyen en conjunto bajo GPL-3.0.",
  Close: "Cerrar",
  "Serial capture": "Número de serie",
  Copied: "Copiado",
  Copy: "Copiar",
  "Copied {0}": "Copiado: {0}",

  // ---- DFU guide
  "How to put your Mac into DFU mode": "Cómo poner tu Mac en modo DFU",
  "Intel MacBook with T2": "MacBook Intel con T2",
  "MacBook Pro / Air 2018–2020": "MacBook Pro / Air 2018–2020",
  "MacBook with Apple silicon": "MacBook con chip Apple",
  "M1, M2, M3, M4…": "M1, M2, M3, M4…",
  "Desktop Mac": "Mac de escritorio",
  "Mac mini, Mac Studio, iMac, Mac Pro": "Mac mini, Mac Studio, iMac, Mac Pro",
  Cable: "Cable",
  "Use an original Apple USB-C cable (or an Apple-certified one) that carries data and charging. Charge-only cables don't work, and Apple advises against Thunderbolt 3 cables for this.":
    "Usa un cable USB-C original de Apple (o certificado por Apple) que pase datos y carga. Los cables de solo carga no funcionan, y Apple recomienda no usar cables Thunderbolt 3 para esto.",
  Power: "Energía",
  "If the battery is fully drained, charge it first with a USB-C PD charger (60 W or more) in another port.":
    "Si la batería está en cero, cárgala primero con un cargador USB-C PD (60 W o más) en otro puerto.",
  "Left side, the port closest to you (front-left), away from the hinge.":
    "Lado izquierdo, el puerto más cercano a ti (adelante a la izquierda), lejos de la bisagra.",
  'Left side, the port closest to the hinge (next to MagSafe on 14"/16"). On a MacBook Air from 2025 or later and a 14" MacBook Pro with M4 or later (not Pro/Max), it\'s the left port closest to you.':
    'Lado izquierdo, el puerto más cercano a la bisagra (junto al MagSafe en las de 14"/16"). En la MacBook Air de 2025 en adelante y la MacBook Pro de 14" con M4 o posterior (no Pro/Max), es el puerto izquierdo más cercano a ti.',
  "Mac mini / Mac Studio: the USB-C port closest to the power button. iMac: the port closest to the edge.":
    "Mac mini / Mac Studio: el puerto USB-C más cercano al botón de encendido. iMac: el puerto más cercano al borde.",
  "Hold the power (Touch ID) button for up to 10 seconds until the Mac turns off. If it turns on instead, repeat.":
    "Mantén presionado el botón de encendido (Touch ID) hasta 10 segundos, hasta que la Mac se apague. Si en vez de eso se prende, repite.",
  "Press and release the power button, then immediately hold Left Control + Left Option + Right Shift + power together.":
    "Presiona y suelta el botón de encendido, e inmediatamente mantén juntos Control izquierdo + Option izquierdo + Shift derecho + encendido.",
  "Keep holding all four for about 3 seconds, then release everything. The screen stays black: that's normal.":
    "Mantén las cuatro unos 3 segundos y suelta todo. La pantalla se queda negra: es normal.",
  "This window should change from Recovery to DFU. If it still says Recovery, repeat with less delay between the press-and-release and the four-key hold.":
    "En esta ventana debería cambiar de Recuperación a DFU. Si sigue diciendo Recuperación, repite con menos pausa entre soltar el botón y presionar las cuatro teclas.",
  "Keep holding all four for about 10 seconds, then release the three keys but keep holding power.":
    "Mantén las cuatro unos 10 segundos; luego suelta las tres teclas pero sigue presionando encendido.",
  "Keep holding power for up to 10 more seconds, until this window shows DFU. The screen stays black: that's normal.":
    "Sigue presionando encendido hasta 10 segundos más, hasta que esta ventana muestre DFU. La pantalla se queda negra: es normal.",
  "Unplug the Mac from power.": "Desconecta la Mac de la corriente.",
  "Press and hold the power button.": "Mantén presionado el botón de encendido.",
  "Keep holding it while you plug the Mac back into power, and for up to 10 more seconds, until this window shows DFU.":
    "Sin soltarlo, vuelve a conectar la Mac a la corriente y sigue presionando hasta 10 segundos más, hasta que esta ventana muestre DFU.",
  "Once it shows DFU: try Revive first (keeps your data). If that fails, put it back in DFU and use Erase & restore.":
    "Cuando muestre DFU: prueba primero Revivir (conserva tus datos). Si falla, vuelve a ponerla en DFU y usa Borrar y restaurar.",
};
