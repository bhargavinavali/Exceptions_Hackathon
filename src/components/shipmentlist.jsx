
import React from 'react';

function ShipmentList() {
  const shipments = [
    {
      id: 'SHIP101',
      customer: 'Rahul',
      destination: 'Chennai',
      status: 'In Transit'
    },
    {
      id: 'SHIP102',
      customer: 'Priya',
      destination: 'Mumbai',
      status: 'Delivered'
    },
    {
      id: 'SHIP103',
      customer: 'Arun',
      destination: 'Delhi',
      status: 'Pending'
    },
    {
      id: 'SHIP104',
      customer: 'Sneha',
      destination: 'Bangalore',
      status: 'In Transit'
    }
  ];

  return (
    <div className="card p-4 mt-4 mb-5">
      <h4>Shipment Details</h4>

      <div className="table-responsive">
        <table className="table table-bordered table-hover mt-3">

          <thead className="table-primary">
            <tr>
              <th>Tracking ID</th>
              <th>Customer</th>
              <th>Destination</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.customer}</td>
                <td>{item.destination}</td>
                <td>
                  <span className={
                    item.status === 'Delivered'
                      ? 'badge bg-success'
                      : item.status === 'Pending'
                      ? 'badge bg-warning text-dark'
                      : 'badge bg-primary'
                  }>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default ShipmentList;
