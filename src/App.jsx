import React from "react";
import { BrowserRouter, Router, Routes, Route } from "react-router";
import Home from "./Components/Home";
import "./App.css";
import Signup from "./Components/Signup";
import DashboardPartner from "./Components/DashboardPartner";
import DashboardCustomer from "./Components/DashboardCustomer";
import Login from "./Components/Login";
import DashboardAdmin from "./Components/DashboardAdmin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signup/:ref" element={<Signup />} />
      <Route path="/partner/:id" element={<DashboardPartner />} />
      <Route path="/customer/:id" element={<DashboardCustomer />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<DashboardAdmin />} />
    </Routes>
  );
}

export default App;
