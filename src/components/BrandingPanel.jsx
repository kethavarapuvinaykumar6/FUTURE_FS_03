import { useState, useEffect } from "react";

export default function BrandingPanel({ onBrandUpdate }) {
  const [brand, setBrand] = useState({
    color: "#1DB954",
    tagline: "Music for Everyone",
  });

  const [savedMessage, setSavedMessage] = useState("");

  // ✅ Load branding if it exists in localStorage
  useEffect(() => {
    const saved = localStorage.getItem("branding");
    if (saved) {
      const parsed = JSON.parse(saved);
      setBrand(parsed);

      // also update parent (like Hero/Header)
      if (onBrandUpdate) onBrandUpdate(parsed);
    }
  }, []);

  // ✅ Save branding to localStorage
  const saveBrand = () => {
    localStorage.setItem("branding", JSON.stringify(brand));
    setSavedMessage("✅ Branding Saved!");

    // also notify parent instantly
    if (onBrandUpdate) onBrandUpdate(brand);

    // hide message after 2 seconds
    setTimeout(() => setSavedMessage(""), 2000);
  };

  return (
    <section className="p-8 bg-black text-white">
      <h3 className="text-xl font-semibold mb-4">Branding Panel</h3>

      <div className="flex flex-col gap-4">
        {/* Theme Color Picker */}
        <label>
          Theme Color:
          <input
            type="color"
            value={brand.color}
            onChange={(e) => setBrand({ ...brand, color: e.target.value })}
            className="ml-2"
          />
        </label>

        {/* Tagline Input */}
        <label>
          Tagline:
          <input
            type="text"
            value={brand.tagline}
            onChange={(e) => setBrand({ ...brand, tagline: e.target.value })}
            className="ml-2 p-2 rounded text-black"
          />
        </label>

        {/* Save Button */}
        <button
          onClick={saveBrand}
          className="bg-spotifyGreen px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Save Branding
        </button>

        {/* ✅ Show feedback only after saving */}
        {savedMessage && <p className="text-green-400 mt-2">{savedMessage}</p>}
      </div>
    </section>
  );
}
