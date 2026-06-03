(function () {
  const STORAGE_KEY  = 'concreta_popup_dismissed';
  const LEADS_KEY    = 'concreta_leads';
  const DELAY_MS     = 60000; // 1 minuto
  const COOLDOWN_DAYS = 7;    // no mostrar de nuevo por 7 días tras cerrar

  // ▼ REEMPLAZA ESTA URL con la tuya de Google Apps Script ▼
  const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxwJKfDl-NXNTh8s29jtSsW4gx-3Ht0A0x9SSsuSDxeTB-bmf2nynpoSp16oEJ2SouO/exec';

  function shouldShow() {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) return true;
    const daysSince = (Date.now() - parseInt(dismissed)) / (1000 * 60 * 60 * 24);
    return daysSince >= COOLDOWN_DAYS;
  }

  function saveLead(nombre, email) {
    const entry = {
      nombre,
      email,
      fecha: new Date().toLocaleString('es-MX'),
      pagina: window.location.pathname
    };

    // 1. Guardar en localStorage (respaldo local)
    const leads = JSON.parse(localStorage.getItem(LEADS_KEY) || '[]');
    leads.push(entry);
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));

    // 2. Enviar a Google Sheets (si la URL está configurada)
    if (GOOGLE_SHEET_URL && GOOGLE_SHEET_URL !== 'PEGA_AQUI_TU_URL_DE_APPS_SCRIPT') {
      fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      }).catch(() => {}); // silencioso — el localStorage ya tiene el backup
    }
  }

  function closePopup(overlay) {
    overlay.classList.remove('visible');
    localStorage.setItem(STORAGE_KEY, Date.now().toString());
  }

  function buildPopup() {
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.id = 'lead-popup';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Oferta exclusiva');

    overlay.innerHTML = `
      <div class="popup-card">
        <button class="popup-close" id="popup-close-btn" aria-label="Cerrar">✕</button>

        <div class="popup-header">
          <div class="popup-badge">🎁 Oferta Exclusiva</div>
          <h2>¡Obtén tu<br>Descuento Especial!</h2>
          <p>Déjanos tus datos y un asesor te contactará<br>con una oferta personalizada para ti.</p>
        </div>

        <div class="popup-body" id="popup-form-wrap">
          <p class="popup-subtext">Solo disponible por tiempo limitado</p>

          <form id="lead-form" novalidate>
            <div class="popup-field">
              <label for="lead-nombre">Tu nombre</label>
              <input type="text" id="lead-nombre" name="nombre" placeholder="¿Cómo te llamas?" required autocomplete="given-name" />
            </div>
            <div class="popup-field">
              <label for="lead-email">Correo electrónico</label>
              <input type="email" id="lead-email" name="email" placeholder="tucorreo@email.com" required autocomplete="email" />
            </div>
            <button type="submit" class="popup-submit">Quiero mi descuento →</button>
            <p class="popup-privacy">🔒 Tu información está segura. Sin spam, prometido.</p>
          </form>
        </div>

        <div class="popup-success" id="popup-success">
          <div class="popup-success-icon">🎉</div>
          <h3>¡Listo, ${''}<span id="success-name"></span>!</h3>
          <p>Un asesor de Concreta te contactará pronto<br>con tu oferta especial personalizada.</p>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Close on backdrop click
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closePopup(overlay);
    });

    // Close button
    document.getElementById('popup-close-btn').addEventListener('click', () => closePopup(overlay));

    // ESC key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('visible')) closePopup(overlay);
    });

    // Form submit
    document.getElementById('lead-form').addEventListener('submit', e => {
      e.preventDefault();
      const nombre = document.getElementById('lead-nombre').value.trim();
      const email  = document.getElementById('lead-email').value.trim();

      if (!nombre || !email) return;

      saveLead(nombre, email);

      // Show success
      document.getElementById('popup-form-wrap').style.display = 'none';
      const success = document.getElementById('popup-success');
      document.getElementById('success-name').textContent = nombre.split(' ')[0];
      success.classList.add('show');

      // Auto-close after 3 seconds
      setTimeout(() => closePopup(overlay), 3000);

      // Optional: send to WhatsApp notification
      // Uncomment to notify via WhatsApp when a new lead arrives:
      // const msg = encodeURIComponent(`Nuevo lead: ${nombre} — ${email}`);
      // window.open(`https://wa.me/528128740060?text=${msg}`, '_blank');
    });

    return overlay;
  }

  // Init: show popup after DELAY_MS if conditions met
  document.addEventListener('DOMContentLoaded', () => {
    if (!shouldShow()) return;
    const overlay = buildPopup();
    setTimeout(() => overlay.classList.add('visible'), DELAY_MS);
  });

})();
