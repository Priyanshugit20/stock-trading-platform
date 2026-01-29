import React from "react";

import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import Homepage from "./Landing page/home/Homepage";
import Signup from "./Landing page/signup/Signup";
import Aboutpage from "./Landing page/about/Aboutpage";
import Productpage from "./Landing page/products/Productpage";
import Pricingpage from "./Landing page/pricing/Pricingpage";
import Supportpage from "./Landing page/support/Supportpage";

import Notfound from "./Landing page/Notfound";
import Navbar from "./Landing page/Navbar";
import Footer from "./Landing page/Footer";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/products" element={<Productpage />} />
      <Route path="/pricing" element={<Pricingpage />} />
      <Route path="/support" element={<Supportpage />} />
      <Route path="*" element={<Notfound />} />
    </Routes>
    <Footer />
  </BrowserRouter>,
);
