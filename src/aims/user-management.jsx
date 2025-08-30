/* eslint-disable no-unused-vars */
import React, { useMemo, useState, useEffect } from "react";
import "./user-management.css";
import { Link } from "react-router-dom";
import AIMSNav from "../layouts/aims-nav";
import API from "../api/axios";
import ProfileHeader from "../layouts/profile-header";

export default function UserManagement() {
  // --- demo data (replace with API data) ---
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/aims/user-management");
        const arr = Array.isArray(res.data)
          ? res.data
          : res.data?.data ?? res.data?.users ?? [];
        setUsers(arr);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchData();
  }, [])

  return (
    <div className="layout">
      {/* Sidebar (same structure/classes as your Dashboard) */}
      <AIMSNav />

      {/* Main */}
      <main className="content">
        {/* Top bar (same feel as Dashboard header) */}
        <ProfileHeader />

        {/* Page title banner */}
        <div className="page-banner">
          <h1>USER MANAGEMENT</h1>
        </div>

        <section className="panel">
          {/* Toolbar */}
          <div className="toolbar">
            <div className="search">
              <input type="text" placeholder="Search..." />
            </div>
            <div className="filters">
              <label className="role-filter">
                <span>Role</span>
                <select>
                  <option>All</option>
                  <option>Admin</option>
                  <option>Staff</option>
                  <option>User</option>
                </select>
              </label>
              <button className="btn primary">Add User</button>
            </div>
          </div>

          {/* Table */}
          <div className="table-wrap">
            <table className="user-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email Address</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th className="actions-col">Action</th>
                </tr>
              </thead>
              <tbody>
                {users &&
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        {user.first_name} {user.last_name}
                      </td>
                      <td>{user.email}</td>
                      <td>{user.account_status}</td>
                      <td>
                        <button>edit</button>
                        <button>delete</button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* Footer / pagination (static demo) */}
          <div className="table-footer">
            <div className="pager">
              <label>
                Page
                <select defaultValue="1">
                  <option>1</option>
                </select>
                <span>of 1</span>
              </label>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
