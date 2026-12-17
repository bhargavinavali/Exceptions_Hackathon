
import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet';

function ChangeMapView({ position }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 7);
  }, [position, map]);

  return null;
}

function ShipmentMap({ trackingId }) {

  
const locations = {
  SHIP101: {
    route: [
      [12.9716, 77.5946],
      [13.0827, 78.6569],
      [13.0827, 80.2707]
    ]
  },

  SHIP102: {
    route: [
      [18.5204, 73.8567],
      [19.0000, 73.8000],
      [19.0760, 72.8777]
    ]
  },

  SHIP103: {
    route: [
      [17.3850, 78.4867],
      [19.0000, 79.0000],
      [28.6139, 77.2090]
    ]
  },

  SHIP104: {
    route: [
      [13.0827, 80.2707],
      [12.9000, 77.9000],
      [12.9716, 77.5946]
    ]
  }
};


  const shipment = locations[trackingId];

  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [trackingId]);

  useEffect(() => {
    if (!shipment || step >= shipment.route.length - 1) return;

    const timer = setInterval(() => {
      setStep(old => Math.min(old + 1, shipment.route.length - 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [shipment, step]);

  if (!shipment) {
    return (
      <div className="card p-4 mt-4">
        <h4>Shipment Map</h4>
        <p>Enter SHIP101 to view the sample shipment location.</p>
      </div>
    );
  }

  const currentPosition = shipment.route[step];

  return (
    <div className="card p-4 mt-4 mb-4">
      <h4>Live Shipment Location</h4>
      <p>Tracking ID: {trackingId}</p>

      <MapContainer
        center={currentPosition}
        zoom={7}
        style={{ height: '450px', width: '100%' }}
      >
        <ChangeMapView position={currentPosition} />

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        

        <Marker position={currentPosition}>
          <Popup>Current Shipment Location</Popup>
        </Marker>

        

        <Polyline
          positions={shipment.route}
          color="blue"
          weight={5}
        />
      </MapContainer>

      <p className="mt-3">
        Current location: {step === 0 ? 'Bangalore' : step === 1 ? 'Near Vellore' : 'Chennai'}
      </p>
    </div>
  );
}

export default ShipmentMap;
