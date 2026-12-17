
import React from 'react';

function Dashboard() {
  const stats = [
    {
      title: 'Total Shipments',
      count: 120,
      icon: 'bi-box',
      color: 'primary'
    },
    {
      title: 'In Transit',
      count: 45,
      icon: 'bi-truck',
      color: 'info'
    },
    {
      title: 'Delivered',
      count: 60,
      icon: 'bi-check-circle',
      color: 'success'
    },
    {
      title: 'Pending',
      count: 15,
      icon: 'bi-clock',
      color: 'warning'
    }
  ];

  return (
    <div className="row mt-4">
      {stats.map((item) => (
        <div className="col-md-3 mb-3" key={item.title}>
          <div className="card dashboard-card">
            <div className="d-flex justify-content-between">
              <h6>{item.title}</h6>
              <i className={`bi ${item.icon} text-${item.color} fs-3`}></i>
            </div>

            <h2 className={`text-${item.color}`}>
              {item.count}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
