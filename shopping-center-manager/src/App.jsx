import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ShopDetail from "./pages/ShopDetail";
import ShopList from "./components/ShopList";
import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <h1>Shopping Center Manager</h1>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shops" element={<ShopList />} />
            <Route path="/shop/:id" element={<ShopDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
