/* eslint-disable no-unused-vars */
import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./dashboard.css";
import API from "../api/axios";
import ProfileHeader from "../layouts/profile-header";

import AIMSNav from "../layouts/aims-nav";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    item_count: 1,
    low_stock: 2,
    recent_stocks: 3,
    expired_items: 4,
  });
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // use the real URL path, not the route name
        const res = await API.get("/aims");
        setCounts(res.data.counts);
        setSummary(res.data.summary);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <AIMSNav />

      {/* Main content */}
      <main className="main">
        {/* Header */}
        <ProfileHeader />

        {/* Action buttons */}
        <div className="action-buttons">
          <button>Add New Item</button>
          <button>Print QR Code</button>
          <button>Manage Stock Room</button>
          <button>Generate Reports</button>
        </div>

        {/* Cards */}
        <section className="cards">
          <div className="card">
            <h2>Total Inventory Items</h2>
            <span className="count orange">{counts.item_count}</span>
          </div>
          <div className="card">
            <h2>Low Stocks</h2>
            <span className="count green">{counts.low_stock}</span>
          </div>
          <div className="card">
            <h2>Recent Stocks Movement</h2>
            <span className="count blue">{counts.recent_stocks}</span>
          </div>
          <div className="card">
            <h2>Expired Items</h2>
            <span className="count red">{counts.expired_items}</span>
          </div>
        </section>

        {/* Table */}
        <section className="table-container">
          <table>
            <thead>
              <tr>
                <th>Asset Category</th>
                <th>Item Count</th>
                <th>Expired</th>
                <th>Total Quantity</th>
              </tr>
            </thead>
            <tbody>
              {summary.length > 0 ? (
                summary.map((row, i) => (
                  <tr key={row.name ?? i}>
                    <td>{row.name}</td>
                    <td>{row.total_items ?? 0}</td>
                    <td>{row.expired_items ?? 0}</td>
                    <td>{row.total_quantity ?? 0}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No data</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
