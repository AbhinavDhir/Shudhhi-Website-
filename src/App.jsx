import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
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
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
