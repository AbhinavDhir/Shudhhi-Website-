import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Downloads from "./pages/Downloads";
import FeaturesPage from "./pages/FeaturesPage";
import Dash from "./Dashboard/Dashboard";
import './index.css';
export default function App() {
  return (
    <div className="text-gray-800 font-inter">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<><Hero /><Features /></>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/dash" element={<Dash />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
