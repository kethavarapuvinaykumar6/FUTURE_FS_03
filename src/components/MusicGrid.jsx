const mockAlbums = [
  { title: "Chill Vibes", img: "https://picsum.photos/200?1" },
  { title: "Workout Beats", img: "https://picsum.photos/200?2" },
  { title: "Top Hits", img: "https://picsum.photos/200?3" },
  { title: "Indie Mood", img: "https://picsum.photos/200?4" },
];

export default function MusicGrid() {
  return (
    <section className="p-8">
      <h3 className="text-2xl font-semibold mb-6">Featured Playlists</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {mockAlbums.map((album, idx) => (
          <div key={idx} className="bg-spotifyGray p-4 rounded-lg shadow hover:scale-105 transition">
            <img src={album.img} alt={album.title} className="rounded-md mb-3" />
            <p>{album.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
