
import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary p-3">
      <div className="container-fluid">
        <h4 className="text-white mb-0">
          <i className="bi bi-truck me-2"></i>
          ShipTrack
        </h4>

        <span className="text-white">
          Real-Time Shipment Tracker
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
