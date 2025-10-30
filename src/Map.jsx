// src/Map.js
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from './Navbar';
import MetadataPanel from './components/MetadataPanel';
import SimulationControls from './components/SimulationControls';
import AnimatedMarker from './components/AnimatedMarker';

// 🧭 Car icon
const carIcon = new L.Icon({
  iconUrl:
    'https://images.vexels.com/media/users/3/154573/isolated/preview/bd08e000a449288c914d851cb9dae110-hatchback-car-top-view-silhouette-by-vexels.png',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const Map = () => {
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [currentPosition, setCurrentPosition] = useState(null);
  const [routeIndex, setRouteIndex] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  // Metadata
  const [speed, setSpeed] = useState(0);
  const [timestamp, setTimestamp] = useState('');

  // ✅ Fetch route data from JSON
  useEffect(() => {
    fetch('/dummy-route.json')
      .then((res) => res.json())
      .then((data) => {
        const coords = data.map((p) => [p.latitude, p.longitude]);
        setRouteCoordinates(coords);
        setCurrentPosition(coords[0]);
      })
      .catch((err) => console.error('Error loading route data:', err));
  }, []);

  // 🎬 Start Simulation
  const startSimulation = () => {
    if (routeCoordinates.length === 0) return;
    setRouteIndex(0);
    setCurrentPosition(routeCoordinates[0]);
    setIsMoving(true);
    setPaused(false);
  };

  // ⏸ Pause
  const pauseSimulation = () => {
    setPaused(true);
    if (intervalId) clearInterval(intervalId);
  };

  // ▶ Resume
  const resumeSimulation = () => setPaused(false);

  // 🔄 Reset
  const resetSimulation = () => {
    if (intervalId) clearInterval(intervalId);
    setPaused(false);
    setIsMoving(false);
    setRouteIndex(0);
    if (routeCoordinates.length > 0) {
      setCurrentPosition(routeCoordinates[0]);
    }
    setSpeed(0);
    setTimestamp('');
  };

  // 🚗 Move Vehicle
  useEffect(() => {
    if (isMoving && !paused && routeCoordinates.length > 0) {
      const id = setInterval(() => {
        setRouteIndex((prevIndex) => {
          if (prevIndex < routeCoordinates.length - 1) {
            const nextIndex = prevIndex + 1;
            const [lat, lng] = routeCoordinates[nextIndex];
            setCurrentPosition({ lat, lng });

            // Random speed simulation
            const randomSpeed = (Math.random() * 40 + 20).toFixed(2);
            setSpeed(randomSpeed);
            setTimestamp(new Date().toLocaleTimeString());

            return nextIndex;
          } else {
            clearInterval(id);
            setIsMoving(false);
            return prevIndex;
          }
        });
      }, 1000);

      setIntervalId(id);
      return () => clearInterval(id);
    }
  }, [isMoving, paused, routeCoordinates]);

  return (
    <div style={{ position: 'relative' }}>
      <Navbar />

      {routeCoordinates.length > 0 && currentPosition ? (
        <>
          <MapContainer
            center={routeCoordinates[0]}
            zoom={16}
            style={{ height: '500px', width: '100%' }}
          >
            <TileLayer
  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
  attribution='&copy; <a href="https://carto.com/">CARTO</a>'
/>




            {/* Route line */}
            <Polyline positions={routeCoordinates} color="red" />

            {/* Animated Marker (auto pans the map) */}
            <AnimatedMarker position={currentPosition} icon={carIcon} />
          </MapContainer>

          {/* Metadata + Controls */}
          <MetadataPanel
            currentPosition={currentPosition}
            speed={speed}
            timestamp={timestamp}
          />
          <SimulationControls
            isMoving={isMoving}
            paused={paused}
            startSimulation={startSimulation}
            pauseSimulation={pauseSimulation}
            resumeSimulation={resumeSimulation}
            resetSimulation={resetSimulation}
          />
        </>
      ) : (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          Loading route data...
        </p>
      )}
    </div>
  );
};

export default Map;
