function initApp() {
  const saved = localStorage.getItem('rumbo_app_data');
  if (saved) {
    appData = JSON.parse(saved);
  }
  showDashboard();
}

function saveState() {
  localStorage.setItem('rumbo_app_data', JSON.stringify(appData));
}

async function fetchRealTimeWeather() {
  const trip = getActiveTrip();
  if (!trip) return;

  for (let day of trip.days) {
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${day.lat}&longitude=${day.lon}&current_weather=true`);
      const data = await res.json();
      if (data && data.current_weather) {
        const temp = Math.round(data.current_weather.temperature);
        day.weather = `${temp}°C Live`;
      }
    } catch (e) {
      console.warn("Weather fetch fallback", e);
    }
  }
  renderItinerary();
}
