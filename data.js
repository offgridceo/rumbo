const i18n = {
  en: {
    dashboard: "Dashboard",
    pinnedTrip: "Pinned Active Trip",
    myTrips: "My Saved Trips",
    travelToolkit: "Travel Companion Apps",
    openTrip: "Open Itinerary",
    newTrip: "Create New Trip",
    totalBudget: "Total Budget",
    totalSpent: "Total Spent",
    remaining: "Remaining",
    editMode: "Edit Mode",
    viewMode: "View Only",
    mapLink: "Map",
    mustTry: "Spots & Eats",
    logistics: "Transit & Notes",
    addExpense: "Log Spend",
    spendPlaceholder: "$ Amount",
    addBtn: "Add",
    weatherLoading: "Checking weather...",
    addLocation: "Add Location",
    addDay: "Add New Day"
  },
  es: {
    dashboard: "Panel Base",
    pinnedTrip: "Viaje Fijado Principal",
    myTrips: "Mis Viajes Guardados",
    travelToolkit: "Herramientas de Viaje",
    openTrip: "Abrir Itinerario",
    newTrip: "Crear Nuevo Viaje",
    totalBudget: "Presupuesto Total",
    totalSpent: "Total Gastado",
    remaining: "Restante",
    editMode: "Modo Edición",
    viewMode: "Solo Lectura",
    mapLink: "Mapa",
    mustTry: "Lugares y Comida",
    logistics: "Tránsito y Notas",
    addExpense: "Registrar Gasto",
    spendPlaceholder: "$ Monto",
    addBtn: "Añadir",
    weatherLoading: "Consultando clima...",
    addLocation: "Añadir Lugar",
    addDay: "Añadir Nuevo Día"
  }
};

let appData = {
  pinnedTripId: 1,
  trips: [
    {
      id: 1,
      name: "Mexico City 7 Day Trip",
      daysCount: 7,
      budget: 1500,
      spent: 120,
      days: [
        {
          id: 1,
          customTitleEn: "Arrival & Historic Center",
          customTitleEs: "Llegada y Centro Histórico",
          lat: 19.4326,
          lon: -99.1332,
          weather: "22°C Clear",
          anchors: [
            {
              id: "a1",
              title: "Palacio de Bellas Artes",
              mapUrl: "https://maps.google.com/?q=Palacio+de+Bellas+Artes",
              checklist: [
                { text: "Buy tickets for murals deck", done: true },
                { text: "Photo stop at Alameda Central", done: false }
              ],
              food: [
                { name: "Café Tacuba (Lunch)", type: "food" },
                { name: "Churrería El Moro", type: "food" },
                { name: "Alameda Central Walk", type: "spot" }
              ],
              notes: "Take Metro Line 2 to Bellas Artes. Exit Gate 3."
            }
          ]
        },
        {
          id: 2,
          customTitleEn: "Coyoacán & Frida Kahlo Museum",
          customTitleEs: "Coyoacán y Museo Frida Kahlo",
          lat: 19.3497,
          lon: -99.1625,
          weather: "20°C Clouds",
          anchors: [
            {
              id: "a2",
              title: "Museo Frida Kahlo (Casa Azul)",
              mapUrl: "https://maps.google.com/?q=Museo+Frida+Kahlo",
              checklist: [
                { text: "Arrive 15 min early for security line", done: false },
                { text: "Camera permit fee at entrance", done: false }
              ],
              food: [
                { name: "Tacos de Coyoacán", type: "food" },
                { name: "Mercado de Coyoacán tostadas", type: "food" }
              ],
              notes: "Uber from stay takes ~25 mins depending on traffic."
            }
          ]
        }
      ]
    }
  ]
};
