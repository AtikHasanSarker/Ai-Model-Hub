import { useState } from 'react'
import './App.css'
import Carts from './components/Carts'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Models from './components/Models'
import Navbar from './components/Navbar'

const getModels = async () =>{
 const res = await fetch("/models.json")
  return res.json();
}
const modelsPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("models");
  const [carts, setCarts] = useState([]);

  return (
    <>
      <Navbar />
      <Hero />
      <hr className="border-[#f2f2f2]" />
      <div className="tabs justify-center tabs-box bg-transparent">
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab w-40 rounded-full text-xl ${
            activeTab === "models"
              ? "bg-linear-to-r from-[#f5339b] to-[#fa2d37] text-white"
              : ""
          }`}
          aria-label="Models"
          onClick={() => setActiveTab("models")}
          defaultChecked
        />
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab w-40 rounded-full text-xl ${
            activeTab === "cart"
              ? "bg-linear-to-r from-[#f5339b] to-[#fa2d37] text-white"
              : ""
          }`}
          aria-label={`Cart (${carts.length})`}
          onClick={() => setActiveTab("cart")}
        />
      </div>
      {activeTab === "models" && (
        <Models
          modelsPromise={modelsPromise}
          carts={carts}
          setCarts={setCarts}
        />
      )}
      {activeTab === "cart" && <Carts carts={carts} setCarts={setCarts} />}
      <Footer />
    </>
  );
}

export default App



