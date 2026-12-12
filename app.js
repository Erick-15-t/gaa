// ==========================================================================
// CONECTA EMPLEO — Interactividad UX, Accesibilidad y Control de IA
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  // 1. Navegación entre las tres interfaces de segmento
  const segButtons = document.querySelectorAll('.seg-btn');
  const segViews = document.querySelectorAll('.segment-view');

  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.segment;

      segButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      segViews.forEach((view) => {
        const isMatch = view.id === target;
        view.hidden = !isMatch;
        view.classList.toggle('active', isMatch);
      });

      showToast(`Vista cambiada: ${btn.textContent.trim()}`);
    });
  });

  // 2. Controles Globales de Accesibilidad (Tamaño de texto y Alto Contraste)
  let currentFontSize = 16;
  const htmlEl = document.documentElement;

  document.getElementById('font-inc').addEventListener('click', () => {
    if (currentFontSize < 21) {
      currentFontSize += 1;
      htmlEl.style.setProperty('--base-font-size', `${currentFontSize}px`);
    }
  });

  document.getElementById('font-dec').addEventListener('click', () => {
    if (currentFontSize > 14) {
      currentFontSize -= 1;
      htmlEl.style.setProperty('--base-font-size', `${currentFontSize}px`);
    }
  });

  document.getElementById('font-reset').addEventListener('click', () => {
    currentFontSize = 16;
    htmlEl.style.setProperty('--base-font-size', '16px');
  });

  const contrastBtn = document.getElementById('contrast-toggle');
  contrastBtn.addEventListener('click', () => {
    const active = document.body.classList.toggle('high-contrast');
    contrastBtn.setAttribute('aria-pressed', String(active));
    showToast(active ? 'Modo Alto Contraste activado' : 'Modo Visual Estándar activado');
  });

  // 3. Segmento 1: Postulación única con comprobante + Recordatorios + Control IA
  document.querySelectorAll('.apply-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const jobId = btn.dataset.jobId;
      const jobTitle = btn.dataset.jobTitle;
      const receipt = document.getElementById(`receipt-${jobId}`);

      btn.disabled = true;
      btn.textContent = 'Postulación registrada';
      btn.classList.replace('btn-primary', 'btn-disabled');
      if (receipt) receipt.hidden = false;

      showToast(`✓ CV enviado con éxito a "${jobTitle}". Comprobante #CE-8492 generado.`);
    });
  });

  document.querySelectorAll('.reminder-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isActive = btn.classList.toggle('active');
      btn.setAttribute('aria-pressed', String(isActive));
      btn.textContent = isActive ? '🔔 Recordatorio activo' : '🔔 Recordar fecha límite';
      showToast(
        isActive
          ? `Recordatorio activado para "${btn.dataset.job}" (24h antes del cierre).`
          : 'Recordatorio desactivado.'
      );
    });
  });

  document.querySelectorAll('.enroll-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.textContent = '✓ Inscrito';
      btn.disabled = true;
      showToast(`Te inscribiste al micro-curso "${btn.dataset.course}".`);
    });
  });

  document.querySelectorAll('.jump-course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('ai-seg1-panel').scrollIntoView({ behavior: 'smooth' });
      showToast('Revisa el curso "SQL Práctico" en el Copiloto IA.');
    });
  });

  const sliderModalidad = document.getElementById('slider-modalidad');
  const sliderSalario = document.getElementById('slider-salario');
  sliderModalidad.addEventListener('input', (e) => {
    document.getElementById('val-modalidad').textContent = `${e.target.value}%`;
  });
  sliderSalario.addEventListener('input', (e) => {
    document.getElementById('val-salario').textContent = `${e.target.value}%`;
  });

  document.getElementById('toggle-ai-seg1').addEventListener('change', (e) => {
    showToast(
      e.target.checked
        ? 'Recomendaciones del Copiloto IA activadas.'
        : 'Copiloto IA pausado por el usuario.'
    );
  });

  // 4. Segmento 2: Control de Privacidad y Simulador IA de Reconversión
  const privacyToggles = document.querySelectorAll('.privacy-toggle');
  const privacyStatus = document.getElementById('privacy-status');

  privacyToggles.forEach((toggle) => {
    toggle.addEventListener('change', () => {
      const activeCount = Array.from(privacyToggles).filter((t) => t.checked).length;
      privacyStatus.innerHTML = `Estado: <strong>${activeCount} de ${privacyToggles.length}</strong> permisos activos. Tus documentos requieren aprobación explícita para descarga.`;
      showToast(`Permiso "${toggle.dataset.item}" ${toggle.checked ? 'habilitado' : 'restringido'}.`);
    });
  });

  const skillCheckboxes = document.querySelectorAll('#skill-selector input[type="checkbox"]');
  const transferScore = document.getElementById('transfer-score');

  skillCheckboxes.forEach((chk) => {
    chk.addEventListener('change', () => {
      let score = 0;
      skillCheckboxes.forEach((c) => {
        if (c.checked) score += Number(c.value);
      });
      transferScore.textContent = `${Math.min(score, 98)}% afín`;
      showToast(`Compatibilidad de reconversión recalculada: ${Math.min(score, 98)}%`);
    });
  });

  // 5. Segmento 3: Glosario Contextual y Confirmación Explícita de Datos
  const glossaryBox = document.getElementById('glossary-box');
  document.querySelectorAll('.glossary-term').forEach((termBtn) => {
    termBtn.addEventListener('click', () => {
      glossaryBox.innerHTML = `💡 <strong>Significado de "${termBtn.textContent}":</strong> ${termBtn.dataset.def}`;
    });
  });

  document.getElementById('read-aloud-btn').addEventListener('click', () => {
    const text = 'Tu postulación a Coordinador Administrativo está en el paso 3: Entrevista agendada para mañana a las 10 de la mañana.';
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      window.speechSynthesis.speak(utterance);
    }
    showToast('🔊 Leyendo resumen en voz alta...');
  });

  document.getElementById('easy-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('input-nombre').value.trim();
    showToast(`✓ Datos confirmados y guardados correctamente para ${nombre}.`);
  });
});
