import React from "react";
import Navbar from "./components/Navbar";
import ProductDetails from "./components/ProductDetails";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Tabs from "./components/Tabs";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <ProductDetails />
      <Tabs />
      <FAQ />
      <Reviews />
      <Footer />
    </>
  );
}

export default App;