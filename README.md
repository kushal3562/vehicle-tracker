🚗 Vehicle Movement Simulation on a Map (React + Leaflet)

This project demonstrates a vehicle movement simulation on a live map using React and Leaflet.
It shows a car icon moving along a dynamic route (fetched from a JSON file), with smooth animation and map customization options.

✨ Features

🗺️ Interactive Map powered by Leaflet
.

🚘 Real-time Vehicle Simulation — the car moves along the route smoothly.

📍 Dynamic Route Loading — route coordinates are fetched from a JSON file (public/dummy-route.json).

❤️ Custom Shapes Simulation — can simulate letters or words like “LOVE” on the map.

🔁 Start / Restart Button to control the simulation.

🧭 Polyline Route Display with the full vehicle path.

🚗 Custom Car Icon that updates its position in real time.

⚡ Responsive UI — works on all screen sizes.

🗺️ Map Provider Switch (Optional) — can switch from Leaflet to Google Maps using @react-google-maps/api.

🧩 Project Structure
vehicle-movement/
├── public/
│   ├── dummy-route.json        # JSON file containing route coordinates
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── components/             # Reusable UI and logic components
│   │   ├── AnimatedMarker.jsx      # Handles smooth car animation
│   │   ├── MetadataPanel.jsx       # Displays vehicle info (speed, distance, etc.)
│   │   └── SimulationControls.jsx  # Start/Stop simulation controls
│   │
│   ├── App.js                  # Main entry point rendering the map and controls
│   ├── App.css                 # Global styles
│   ├── Map.jsx                 # Core map logic with Leaflet setup
│   ├── Navbar.js               # Top navigation bar
│   ├── Navbar.css              # Navbar styles
│   ├── index.js                # React app root
│   ├── index.css               # Global CSS
│   └── logo.svg
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

⚙️ Getting Started
Prerequisites

Node.js >= 14.x

npm >= 6.x or yarn >= 1.x

Installation

Clone the repository:

git clone https://github.com/YOUR_USERNAME/vehicle-movement
cd vehicle-movement


Install dependencies:

npm install
# or
yarn install


Start the app:

npm start
# or
yarn start


Open your browser at:

http://localhost:3000

🛠️ Customization
1. Change the Route

Edit public/dummy-route.json with your own coordinates:

[
  { "latitude": 17.385044, "longitude": 78.486671 },
  { "latitude": 17.385200, "longitude": 78.486800 }
]


You can create routes forming letters or shapes (like “LOVE”) using coordinate generators or manual plotting.

2. Change the Vehicle Icon

Update the carIcon configuration in src/Map.js:

const carIcon = new L.Icon({
  iconUrl: '/images/car-icon.png',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

3. Adjust Simulation Speed

Modify the interval in useEffect:

setInterval(() => {
  setRouteIndex((prev) => prev + 1);
}, 500); // Adjust speed in ms

4. Switch Map Type (Optional)

To switch from Leaflet to Google Maps, install:

npm install @react-google-maps/api


Then import and configure GoogleMap in a new component.

📦 Dependencies

React — Frontend framework

React Leaflet — Map rendering

Leaflet — Mapping library

@react-google-maps/api — Optional Google Maps integration

🧠 Future Enhancements

⏱️ Live GPS data integration

📡 WebSocket-based real-time tracking

📱 Mobile-friendly dashboard with speed indicators

🧭 Vehicle rotation animation for direction accuracy

🪪 License

This project is licensed under the MIT License.
Feel free to modify and use it for your own educational or demo purposes.

👨‍💻 Author

Karthik Anaboina
🌐 Portfolio 
    https://kushal3562.github.io/portfolio/

📧 anaboinaKarthik5555@gmail.com

📍 Hyderabad, India