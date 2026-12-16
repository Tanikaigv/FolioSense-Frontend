import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import Brand from '../components/Brand';

function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <Brand light />
        <div className="nav-links">
          <a href="#about">Our approach</a>
          <a href="#features">Features</a>
        </div>
        <div className="nav-actions">
          <Link to="/admin-login" className="admin-link">
            Access Admin <ArrowUpRight size={15} />
          </Link>
          <Link to="/login" className="nav-login">
            Log in
          </Link>
          <Link to="/signup" className="btn btn-lime">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> A BETTER WAY TO LIBRARY
            </div>
            <h1>
              A little more
              <br />
              <em>space</em> for
              <br />
              your next story<span>.</span>
            </h1>
            <p>
              Meet the thoughtful home for your library. Connect people, books, and possibilities in one beautifully
              simple place.
            </p>
            <div className="hero-buttons">
              <Link className="btn btn-lime large" to="/signup">
                Get started <ArrowRight size={18} />
              </Link>
              <a href="#about" className="discover">
                Discover FolioSense <span>↗</span>
              </a>
            </div>
            <div className="hero-foot">
              <div className="stack">
                <span>A</span>
                <span>M</span>
                <span>J</span>
              </div>
              <p>
                Made for curious minds
                <br />
                <strong>and the communities around them.</strong>
              </p>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-label">
              <span>THE READING LIFE</span>
              <ArrowUpRight size={16} />
            </div>
            <div className="art-image"></div>
            <div className="art-card">
              <div className="art-card-icon">
                <BookOpen size={19} />
              </div>
              <div>
                <b>Good stories live here.</b>
                <small>A little inspiration, every day.</small>
              </div>
              <span>✳</span>
            </div>
            <div className="art-bottom">
              <span>YOUR NEXT CHAPTER STARTS HERE</span>
              <span>01 / 03</span>
            </div>
          </div>
        </section>
        <section className="intro" id="about">
          <span className="section-kicker">A MORE HUMAN LIBRARY</span>
          <h2>
            More than a collection.
            <br />
            <em>A place to belong.</em>
          </h2>
          <p>
            FolioSense brings your library community together with a calm, intuitive space made for the way you read and
            manage.
          </p>
        </section>
        <section className="features" id="features">
          <div>
            <span>01 / SIMPLE BY DESIGN</span>
            <h3>Everything in its place.</h3>
            <p>A clearer, more connected way to manage your library experience.</p>
          </div>
          <div>
            <span>02 / PEOPLE FIRST</span>
            <h3>Made for community.</h3>
            <p>Thoughtful tools for readers and the people behind the shelves.</p>
          </div>
          <div>
            <span>03 / ROOM TO GROW</span>
            <h3>Ready for the next chapter.</h3>
            <p>A foundation built to grow with your library and its people.</p>
          </div>
        </section>
      </main>
      <footer>
        <Brand light />
        <span>Make space for a good story.</span>
        <span>© {new Date().getFullYear()} FolioSense</span>
      </footer>
    </div>
  );
}

export default Landing;
