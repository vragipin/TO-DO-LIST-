import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./components/SignIn";
import UsersList from "./components/UsersList";
import "./styles.css"; // Import global styles

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Router>
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/users" element={<UsersList />} />
    </Routes>
  </Router>
);
