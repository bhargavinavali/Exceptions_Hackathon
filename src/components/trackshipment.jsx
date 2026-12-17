
import React, { useState } from 'react';

function TrackShipment({ onTrack })  {
  const [trackingId, setTrackingId] = useState('');
  const [result, setResult] = useState(null);

  const shipments = {
    SHIP101: {
      status: 'In Transit',
      location: 'Bangalore',
      destination: 'Chennai'
    },

    SHIP102: {
      status: 'Delivered',
      location: 'Mumbai',
      destination: 'Mumbai'
    },

    SHIP103: {
      status: 'Pending',
      location: 'Hyderabad',
      destination: 'Delhi'
    }
  };

  function trackOrder() {
    const id = trackingId.trim().toUpperCase();

    if (!id) {
        
      alert('Please enter Tracking ID');
      return;
    }
    onTrack(id);

    setResult(
      shipments[id] || { status: 'Not Found' }
    );
  }

  return (
    <div className="card p-4 mt-4">
      <h4>
        <i className="bi bi-search me-2"></i>
        Track Your Shipment
      </h4>

      <div className="row mt-3">

        <div className="col-md-9 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Tracking ID (Example: SHIP101)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button
            className="btn btn-primary w-100"
            onClick={trackOrder}
          >
            Track Shipment
          </button>
        </div>

      </div>

      {result && (
        <div className="alert alert-info mt-3">
          <h5>Shipment Status: {result.status}</h5>

          {result.location && (
            <>
              <p>Current Location: {result.location}</p>
              <p>Destination: {result.destination}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TrackShipment;
