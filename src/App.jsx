import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MusicGrid from "./components/MusicGrid";
import BrandingPanel from "./components/BrandingPanel";

function App() {
  const [brand, setBrand] = useState({
    color: "#1DB954",
    tagline: "Music for Everyone",
  });

  return (
    <div>
      <Header brand={brand} />
      <Hero brand={brand} />
      <MusicGrid />
      <BrandingPanel onBrandUpdate={setBrand} />
    </div>
  );
}

export default App;
