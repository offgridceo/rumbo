function getActiveTrip() {
  return appData.trips.find(tr => tr.id === activeTripId);
}

function promptEditBudget() {
  if (isReadOnly) return;
  const trip = getActiveTrip();
  const newBudget = prompt("Enter total trip budget ($):", trip.budget);
  if (newBudget !== null) {
    const val = parseFloat(newBudget);
    if (!isNaN(val) && val >= 0) {
      trip.budget = val;
      saveState();
      renderItinerary();
    }
  }
}

function logExpense(amount) {
  const parsed = parseFloat(amount);
  if (!isNaN(parsed) && parsed > 0) {
    const trip = getActiveTrip();
    trip.spent += parsed;
    saveState();
    renderItinerary();
  }
}

function toggleCheck(dayId, anchorId, checkIdx) {
  if (isReadOnly) return;
  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === dayId);
  if (day) {
    const anchor = day.anchors.find(a => a.id === anchorId);
    if (anchor && anchor.checklist[checkIdx]) {
      anchor.checklist[checkIdx].done = !anchor.checklist[checkIdx].done;
      saveState();
      renderItinerary();
    }
  }
}

function openAddModal(dayId) {
  document.getElementById('formDayId').value = dayId;
  document.getElementById('formAnchorId').value = '';
  document.getElementById('modalTitle').innerText = "Add Location";
  document.getElementById('locationForm').reset();
  document.getElementById('modalOverlay').style.display = 'flex';
}

function openEditModal(dayId, anchorId) {
  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === dayId);
  const anchor = day.anchors.find(a => a.id === anchorId);
  if (!anchor) return;

  document.getElementById('formDayId').value = dayId;
  document.getElementById('formAnchorId').value = anchorId;
  document.getElementById('modalTitle').innerText = "Edit Location";
  document.getElementById('formTitle').value = anchor.title;
  document.getElementById('formMapUrl').value = anchor.mapUrl || '';
  document.getElementById('formChecklist').value = anchor.checklist.map(c => c.text).join(', ');
  document.getElementById('formFood').value = anchor.food.map(f => (f.type === 'spot' ? `[spot] ${f.name}` : f.name)).join(', ');
  document.getElementById('formNotes').value = anchor.notes || '';

  document.getElementById('modalOverlay').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modalOverlay').style.display = 'none';
}

function saveLocation(e) {
  e.preventDefault();
  const dayId = parseInt(document.getElementById('formDayId').value);
  const anchorId = document.getElementById('formAnchorId').value;
  const title = document.getElementById('formTitle').value;
  const mapUrl = document.getElementById('formMapUrl').value;
  const rawCheck = document.getElementById('formChecklist').value;
  const rawFood = document.getElementById('formFood').value;
  const notes = document.getElementById('formNotes').value;

  const checklist = rawCheck.split(',').filter(s => s.trim()).map(text => ({ text: text.trim(), done: false }));
  const food = rawFood.split(',').filter(s => s.trim()).map(item => {
    let trimmed = item.trim();
    if (trimmed.toLowerCase().startsWith('[spot]')) {
      return { name: trimmed.replace(/\[spot\]/i, '').trim(), type: 'spot' };
    }
    return { name: trimmed, type: 'food' };
  });

  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === dayId);
  if (day) {
    if (anchorId) {
      const anchor = day.anchors.find(a => a.id === anchorId);
      anchor.title = title;
      anchor.mapUrl = mapUrl;
      anchor.checklist = checklist;
      anchor.food = food;
      anchor.notes = notes;
    } else {
      day.anchors.push({
        id: 'a_' + Date.now(),
        title, mapUrl, checklist, food, notes
      });
    }
    saveState();
    closeModal();
    renderItinerary();
  }
}

function deleteAnchor(dayId, anchorId) {
  if (isReadOnly) return;
  if (confirm("Delete this location?")) {
    const trip = getActiveTrip();
    const day = trip.days.find(d => d.id === dayId);
    if (day) {
      day.anchors = day.anchors.filter(a => a.id !== anchorId);
      saveState();
      renderItinerary();
    }
  }
}

/* Day Title Modal Functions */
function openDayTitleModal(dayId) {
  if (isReadOnly) return;
  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === dayId);
  if (!day) return;

  document.getElementById('editDayTitleId').value = dayId;
  document.getElementById('editDayTitleInput').value = currentLang === 'en' ? (day.customTitleEn || '') : (day.customTitleEs || '');
  document.getElementById('dayTitleModalOverlay').style.display = 'flex';
}

function closeDayTitleModal() {
  document.getElementById('dayTitleModalOverlay').style.display = 'none';
}

function saveDayTitle(e) {
  e.preventDefault();
  const dayId = parseInt(document.getElementById('editDayTitleId').value);
  const newTitle = document.getElementById('editDayTitleInput').value.trim();

  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === dayId);
  if (day) {
    if (currentLang === 'en') {
      day.customTitleEn = newTitle;
    } else {
      day.customTitleEs = newTitle;
    }
    saveState();
    closeDayTitleModal();
    renderItinerary();
  }
}

function deleteDay(dayId) {
  if (isReadOnly) return;
  if (confirm("Are you sure you want to delete this entire day?")) {
    const trip = getActiveTrip();
    trip.days = trip.days.filter(d => d.id !== dayId);
    saveState();
    renderItinerary();
  }
}

function addNewDay() {
  if (isReadOnly) return;
  const trip = getActiveTrip();
  trip.days.push({
    id: Date.now(),
    customTitleEn: "",
    customTitleEs: "",
    lat: 19.4326,
    lon: -99.1332,
    weather: "20°C Clear",
    anchors: []
  });
  saveState();
  renderItinerary();
}

// Drag and Drop
function handleDragStart(e, dayId, index) {
  if (isReadOnly) return;
  draggedItem = { dayId, index };
  e.target.classList.add('dragging');
}

function handleDragOver(e) {
  e.preventDefault();
}

function handleDrop(e, targetDayId, targetIndex) {
  e.preventDefault();
  if (!draggedItem || draggedItem.dayId !== targetDayId) return;
  
  const trip = getActiveTrip();
  const day = trip.days.find(d => d.id === targetDayId);
  const movedItem = day.anchors.splice(draggedItem.index, 1)[0];
  day.anchors.splice(targetIndex, 0, movedItem);

  draggedItem = null;
  saveState();
  renderItinerary();
}

function renderItinerary() {
  const t = i18n[currentLang];
  const trip = getActiveTrip();
  if (!trip) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.innerText = t[key];
  });

  document.getElementById('displayBudget').innerText = `$${trip.budget}`;
  document.getElementById('displaySpent').innerText = `$${trip.spent}`;
  const remain = trip.budget - trip.spent;
  const remainEl = document.getElementById('displayRemain');
  remainEl.innerText = `$${remain}`;
  remainEl.style.color = remain < 0 ? 'var(--accent-coral)' : 'var(--accent-teal)';

  const timelineEl = document.getElementById('timeline');
  timelineEl.innerHTML = '';

  trip.days.forEach((day, index) => {
    const dayNumberLabel = currentLang === 'en' ? `Day ${index + 1}` : `Día ${index + 1}`;
    const customTitle = currentLang === 'en' ? day.customTitleEn : day.customTitleEs;
    const fullDayTitle = customTitle ? `${dayNumberLabel} - ${customTitle}` : dayNumberLabel;

    let anchorsHtml = day.anchors.map((anchor, aIndex) => {
      let checklistHtml = anchor.checklist.map((item, idx) => `
        <li class="check-item ${item.done ? 'done' : ''}">
          <input type="checkbox" ${item.done ? 'checked' : ''} ${isReadOnly ? 'disabled' : ''} onclick="toggleCheck(${day.id}, '${anchor.id}', ${idx})">
          <span>${item.text}</span>
        </li>
      `).join('');

      let foodHtml = anchor.food.map(f => {
        const iconName = f.type === 'spot' ? 'landmark' : 'utensils';
        return `<div class="check-item"><i data-lucide="${iconName}" size="14"></i> ${f.name}</div>`;
      }).join('');

      return `
        <div class="anchor-card" 
             draggable="${!isReadOnly}" 
             ondragstart="handleDragStart(event, ${day.id}, ${aIndex})"
             ondragover="handleDragOver(event)"
             ondrop="handleDrop(event, ${day.id}, ${aIndex})">
          
          <div class="anchor-top">
            <span class="anchor-title">
              ${!isReadOnly ? `<span class="drag-handle"><i data-lucide="grip-vertical" size="16"></i></span>` : ''}
              <i data-lucide="map-pin" size="18" style="color:var(--accent-coral)"></i> 
              ${anchor.title}
            </span>
            
            <div style="display:flex; gap:8px; align-items:center;">
              ${anchor.mapUrl ? `
                <a href="${anchor.mapUrl}" target="_blank" rel="noopener" class="map-link-btn">
                  <i data-lucide="navigation" size="12"></i> ${t.mapLink}
                </a>
              ` : ''}
              ${!isReadOnly ? `
                <button class="action-icon-btn" onclick="openEditModal(${day.id}, '${anchor.id}')"><i data-lucide="pencil" size="14"></i></button>
                <button class="action-icon-btn" onclick="deleteAnchor(${day.id}, '${anchor.id}')"><i data-lucide="trash-2" size="14"></i></button>
              ` : ''}
            </div>
          </div>
          
          ${anchor.checklist.length ? `
            <div class="card-section">
              <ul class="checklist">${checklistHtml}</ul>
            </div>
          ` : ''}

          ${anchor.food.length ? `
            <div class="card-section">
              <span class="section-label"><i data-lucide="compass" size="12"></i> ${t.mustTry}</span>
              ${foodHtml}
            </div>
          ` : ''}

          ${anchor.notes ? `
            <div class="card-section">
              <span class="section-label"><i data-lucide="info" size="12"></i> ${t.logistics}</span>
              <div class="note-box">${anchor.notes}</div>
            </div>
          ` : ''}

          ${!isReadOnly ? `
            <div class="card-section">
              <div class="spend-logger">
                <input type="number" id="spend-${anchor.id}" class="spend-input" placeholder="${t.spendPlaceholder}">
                <button class="spend-btn" onclick="logExpense(document.getElementById('spend-${anchor.id}').value)">${t.addBtn}</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const dayHtml = `
      <div class="day-block">
        <div class="day-node"></div>
        <div class="day-header">
          <div class="day-title-container">
            <span class="day-title">${fullDayTitle}</span>
            ${!isReadOnly ? `
              <button class="action-icon-btn" onclick="openDayTitleModal(${day.id})" title="Edit Day Title"><i data-lucide="pencil" size="14"></i></button>
              <button class="action-icon-btn" onclick="deleteDay(${day.id})" title="Delete Day"><i data-lucide="trash-2" size="14"></i></button>
            ` : ''}
          </div>
          <span class="weather-badge"><i data-lucide="cloud-sun" size="14"></i> ${day.weather || t.weatherLoading}</span>
        </div>
        ${anchorsHtml}
        ${!isReadOnly ? `
          <button class="add-location-btn" onclick="openAddModal(${day.id})">
            <i data-lucide="plus-circle" size="18"></i> ${t.addLocation}
          </button>
        ` : ''}
      </div>
    `;

    timelineEl.innerHTML += dayHtml;
  });

  if (!isReadOnly) {
    timelineEl.innerHTML += `
      <button class="add-day-btn" onclick="addNewDay()">
        <i data-lucide="plus" size="20"></i> ${t.addDay}
      </button>
    `;
  }

  lucide.createIcons();
}
