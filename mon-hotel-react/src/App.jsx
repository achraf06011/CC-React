import { useState } from "react";
import Header from "./components/Header";
import Accueil from "./components/Accueil";
import Services from "./components/Services";
import Chambres from "./components/Chambres";
import Contact from "./components/Contact";
import "./App.css";

// ── DATA (props passées aux composants) ────────────────────────────────────────

const servicesData = [
  { nom: "Spa", image: "" },
  { nom: "Restaurant", image: "" },
  { nom: "Wi-Fi", image: "" },
  { nom: "Piscine", image: "" },
  { nom: "Parking", image: "" },
  { nom: "Room Service", image: "" },
];

const chambresData = [
  {
    nom: "Suite Deluxe",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    prix: "€160",
    description: "Vue sur la Seine, lit king-size, salle de bain marbre.",
  },
  {
    nom: "Chambre Standard",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
    prix: "€129",
    description: "Vue sur cour, lit king-size, salle de bain moderne.",
  },
  {
    nom: "Suite Familiale",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
    prix: "€197",
    description: "Vue sur le jardin, lit king-size, salle de bain marbre.",
  },
];

// ── APP ────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Accueil />
        <Services services={servicesData} />
        <Chambres chambres={chambresData} />
        <Contact />
      </main>
    </div>
  );
}