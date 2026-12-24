let currentLang = 'en';
let isReadOnly = false;
let draggedItem = null;
let activeTripId = 1;

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  document.getElementById('langText').innerText = currentLang.toUpperCase();
  if (document.getElementById('dashboardView').style.display !== 'none') {
    renderDashboard();
  } else {
    renderItinerary();
  }
}

function toggleReadMode() {
  isReadOnly = !isReadOnly;
  document.getElementById('modeText').innerText = isReadOnly ? i18n[currentLang].viewMode : i18n[currentLang].editMode;
  document.getElementById('modeIcon').setAttribute('data-lucide', isReadOnly ? 'eye-off' : 'eye');
  renderItinerary();
}

window.onload = initApp;
