import { Link } from "react-router-dom";
import { BrandLink } from "../components/Brand";
import { wedding } from "../seed";

export function Landing() {
  return (
    <main className="wrap">
      <header className="topbar">
        <BrandLink />
        <Link className="btn primary" to={`/w/${wedding.slug}`}>
          Open the sample wedding
        </Link>
      </header>
      <section className="hero-landing">
        <p className="kicker">Koodal · a meeting</p>
        <h1>One wedding. The gifts they asked for. Every camera they didn’t hire.</h1>
        <p className="lede">
          Most registries stop at a list, and most albums stop at the photographer.
          Koodal keeps the wishlist, the money guests pool for the big things, and
          the photographs from every phone — then files them by face.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to={`/w/${wedding.slug}/registry`}>
            See a registry
          </Link>
          <Link className="btn" to={`/w/${wedding.slug}/album`}>
            Open the album
          </Link>
        </div>
      </section>
      <section className="usp-grid" aria-label="What makes Koodal different">
        <article className="usp lead">
          <span className="num">01</span>
          <h2>A list with a pool for the expensive yes.</h2>
          <p>
            Couples put up what they actually want. A guest can buy the linen.
            A vacation, a honeymoon, a machine — those stay open so many people
            can fund one gift.
          </p>
        </article>
        <article className="usp">
          <span className="num">02</span>
          <h2>The guest’s point of view.</h2>
          <p>
            The official camera faces the couple. Yours faces the aunties, the
            first bite, the joke told at the wrong table. That roll belongs in
            the wedding too.
          </p>
        </article>
        <article className="usp">
          <span className="num">03</span>
          <h2>Every camera, gathered by face.</h2>
          <p>
            Photographer, photo booth, fourteen guest phones. Koodal reads the
            frame and files the same person together, so nobody hunts through
            a shared drive.
          </p>
        </article>
      </section>
      <section className="panel sample">
        <img
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80"
          alt="Couple walking outdoors at a wedding celebration"
        />
        <div>
          <p className="kicker">Live sample</p>
          <h2 style={{ margin: "10px 0 12px" }}>{wedding.short}</h2>
          <p className="lede">
            {wedding.weekday}, {wedding.date} · {wedding.venue}, {wedding.city}.
            Their registry is already filling up, and the mehendi photos are in
            from phones as well as the studio.
          </p>
          <div className="hero-actions">
            <Link className="btn dark" to={`/w/${wedding.slug}`}>
              Enter as a guest
            </Link>
          </div>
          <p className="meta" style={{ marginTop: 16 }}>
            Switch to “Couple” inside to add a wish and see who gave what.
            Everything stays in this browser.
          </p>
        </div>
      </section>
    </main>
  );
}
