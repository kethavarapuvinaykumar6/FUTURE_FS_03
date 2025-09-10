export default function Header() {
  return (
    <header className="bg-spotifyGray p-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2">
        {/* Using logo from /public */}
        <img src="/logo.png" alt="Logo" className="w-8 h-8" />
        <h1 className="text-xl font-bold">Spotify Rebrand</h1>
      </div>
      <nav className="flex gap-6">
        <a href="#" className="hover:text-spotifyGreen">Home</a>
        <a href="#" className="hover:text-spotifyGreen">Browse</a>
        <a href="#" className="hover:text-spotifyGreen">Premium</a>
      </nav>
    </header>
  );
}
