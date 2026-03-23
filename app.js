// Obtiene referencias a los elementos de la interfaz
const clockElement = document.getElementById('clock');
const dateElement = document.getElementById('date');
const installBtn = document.getElementById('installBtn');

let deferredPrompt = null;

// Formatea la fecha y hora actual del sistema
function updateClock() {
  const now = new Date();

  const formattedTime = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const formattedDate = now.toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  clockElement.textContent = formattedTime;
  dateElement.textContent = formattedDate;
}

// Actualiza inmediatamente al cargar
updateClock();

// Actualiza la hora automáticamente cada segundo
setInterval(updateClock, 1000);

// Registra el service worker si el navegador lo soporta
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./service-worker.js');
      console.log('Service Worker registrado correctamente.');
    } catch (error) {
      console.error('Error al registrar el Service Worker:', error);
    }
  });
}

// Captura el evento de instalación de la PWA
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;

  if (installBtn) {
    installBtn.hidden = false;
  }
});

// Acción del botón para instalar la aplicación
if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const choiceResult = await deferredPrompt.userChoice;
    console.log('Resultado de instalación:', choiceResult.outcome);

    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

// Oculta el botón si la app ya fue instalada
window.addEventListener('appinstalled', () => {
  console.log('La aplicación fue instalada correctamente.');
  deferredPrompt = null;

  if (installBtn) {
    installBtn.hidden = true;
  }
});