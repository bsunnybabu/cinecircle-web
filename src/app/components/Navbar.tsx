
export default function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="brand">
        CINE<span>CIRCLE</span>
      </a>

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="#discover">Discover</a>
        <a href="#community">Community</a>
        <a href="#watchlist">Watchlist</a>
      </nav>

      <a href="#discover" className="nav-cta">
        Explore Movies
      </a>
    </header>
  );
}
