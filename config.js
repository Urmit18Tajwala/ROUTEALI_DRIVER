// Copy the Web app configuration from Firebase Project settings.
export const firebaseConfig = {
  apiKey: "AIzaSyAAfb5463JfRkrBcm4V52pBty6GWNqLvaE",
  authDomain: "dear-today-journal-app.firebaseapp.com",
  databaseURL: "https://dear-today-journal-app-default-rtdb.firebaseio.com",
  projectId: "dear-today-journal-app",
  storageBucket: "dear-today-journal-app.firebasestorage.app",
  messagingSenderId: "471599854806",
  appId: "1:471599854806:web:c0669c2e07ea8b71a40577",
  measurementId: "G-FGWZHWQK6S"
};

// Use approved HTTPS endpoints that allow requests from your GitHub Pages origin.
// Leave the two URLs empty to use the sample run, or use verified coordinates for estimates.
export const routingConfig = {
  geocoderUrl: '',
  routerUrl: '',
  depotCoordinates: null, // Optionally set to {lat: number, lon: number} after verifying the depot pin.
  mapTiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  mapAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
};

// Optional. Paste the deployed trackFoodBox HTTPS URL after setting up customer email.
export const trackingEndpoint = '';
