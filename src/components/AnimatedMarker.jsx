// src/AnimatedMarker.jsx
import { useEffect } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";

const AnimatedMarker = ({ position, icon }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo(position, { animate: true, duration: 1 }); // optional: auto-pan
    }
  }, [position, map]);

  return <Marker position={position} icon={icon} />;
};

export default AnimatedMarker;
