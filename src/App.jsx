/* eslint-disable no-unused-vars */
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./login/loginPage";
import Home from "./Home";
import "./login/loginPage.css";
import "./App.css";
import AIMS from "./aims/dashboard";
import StaffOptionPage from "./staff-option-page";
import UserManagement from"./aims/user-management";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />

      // AIMS routes
      <Route path="/aims" element={<AIMS />} />
      <Route path="/aims/user-management" element={<UserManagement />} />

      <Route path="/aims/add-item" element={<Title text="Add Item" />} />
      <Route path="/aims/inventory" element={<Title text="Print QR Code"/>}/>
      <Route path="/staff-option" element={<StaffOptionPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Title({ text }) {
  return (
    <>
      <h1>{text}</h1>
    </>
  );
}

export default App;
