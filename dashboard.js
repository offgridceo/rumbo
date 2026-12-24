function showDashboard() {
  document.getElementById('dashboardView').style.display = 'block';
  document.getElementById('itineraryView').style.display = 'none';
  document.getElementById('dashBackBtn').style.display = 'none';
  document.getElementById('modeToggle').style.display = 'none';
  renderDashboard();
}

function openTrip(tripId) {
  activeTripId = tripId;
  document.getElementById('dashboardView').style.display = 'none';
  document.getElementById('itineraryView').style.display = 'block';
  document.getElementById('dashBackBtn').style.display = 'flex';
  document.getElementById('modeToggle').style.display = 'flex';
  renderItinerary();
  fetchRealTimeWeather();
}

function renderDashboard() {
  const t = i18n[currentLang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.innerText = t[key];
  });

  // Pinned Trip Card
  const pinnedTrip = appData.trips.find(tr => tr.id === appData.pinnedTripId) || appData.trips[0];
  const pinnedEl = document.getElementById('pinnedCard');
  pinnedEl.innerHTML = `
    <span class="pinned-badge">PINNED</span>
    <div class="pinned-title">${pinnedTrip.name}</div>
    <div class="pinned-sub">
      <span><i data-lucide="calendar" size="14"></i> ${pinnedTrip.days.length} Days</span>
      <span><i data-lucide="wallet" size="14"></i> $${pinnedTrip.budget} Budget</span>
    </div>
    <button class="open-trip-btn" onclick="openTrip(${pinnedTrip.id})">
      <i data-lucide="arrow-right-circle" size="18"></i> ${t.openTrip}
    </button>
  `;

  // Saved Trips Grid
  const tripsGrid = document.getElementById('tripsGrid');
  let gridHtml = appData.trips.map(tr => `
    <div class="trip-card" onclick="openTrip(${tr.id})">
      <div>
        <div class="trip-card-title">${tr.name}</div>
        <div class="trip-card-meta">${tr.days.length} Days • $${tr.budget}</div>
      </div>
      <div style="font-size: 0.75rem; color: var(--accent-teal); font-weight:700; margin-top:12px;">
        ${t.openTrip} →
      </div>
    </div>
  `).join('');

  gridHtml += `
    <div class="add-trip-card" onclick="openNewTripModal()">
      <i data-lucide="plus-circle" size="24"></i>
      <span>${t.newTrip}</span>
    </div>
  `;

  tripsGrid.innerHTML = gridHtml;
  lucide.createIcons();
}

function openNewTripModal() {
  document.getElementById('newTripModalOverlay').style.display = 'flex';
}

function closeNewTripModal() {
  document.getElementById('newTripModalOverlay').style.display = 'none';
}

function createNewTrip(e) {
  e.preventDefault();
  const title = document.getElementById('newTripTitle').value;
  const budget = parseFloat(document.getElementById('newTripBudget').value) || 1000;

  const newId = Date.now();
  appData.trips.push({
    id: newId,
    name: title,
    budget: budget,
    spent: 0,
    days: [
      {
        id: Date.now(),
        customTitleEn: "",
        customTitleEs: "",
        lat: 19.4326,
        lon: -99.1332,
        weather: "20°C Clear",
        anchors: []
      }
    ]
  });

  saveState();
  closeNewTripModal();
  openTrip(newId);
}
