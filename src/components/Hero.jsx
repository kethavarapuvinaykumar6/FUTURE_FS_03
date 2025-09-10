export default function Hero({ brand }) {
  return (
    <section
      className="text-black text-center py-20"
      style={{ backgroundColor: brand.color }}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold">
        {brand.tagline || "Feel the Music"}
      </h2>
      <p className="mt-4 text-lg">A modern reimagining of Spotify’s brand.</p>
      <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800">
        Get Started
      </button>
    </section>
  );
}
