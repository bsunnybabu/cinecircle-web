
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">
          ✦ YOUR NEXT CINEMATIC OBSESSION
        </span>

        <h1>
          Every movie.
          <br />
          Every feeling.
          <br />
          <span>One place.</span>
        </h1>

        <p>
          Discover stories, share your opinions and
          connect with people who love cinema as much
          as you do.
        </p>

        <div className="hero-actions">
          <a href="#discover" className="primary-btn">
            Explore Movies →
          </a>

          <a href="#community" className="secondary-btn">
            Join the Community
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>10K+</strong>
            <small>Movie lovers</small>
          </div>

          <div>
            <strong>50K+</strong>
            <small>Reviews</small>
          </div>

          <div>
            <strong>100K+</strong>
            <small>Ratings</small>
          </div>
        </div>
      </div>

      <div className="hero-note">
        <span>NOW SHOWING</span>
        <strong>Stories worth remembering.</strong>
      </div>
    </section>
  );
}
