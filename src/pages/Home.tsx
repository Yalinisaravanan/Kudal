import { Link } from "react-router-dom";
import { inr, sourceLabel } from "../format";
import { raised, wedding } from "../seed";
import { useStore } from "../store";

export function WeddingHome() {
  const { gifts, photos, people } = useStore();
  const pools = gifts.filter((gift) => gift.kind === "pool");
  const given = gifts.filter((gift) => gift.status !== "open").length;
  const guestShots = photos.filter((photo) => photo.source !== "photographer").length;
  const collected = pools.reduce((sum, gift) => sum + raised(gift), 0);

  return (
    <main className="page">
      <section className="wedding-hero">
        <div>
          <p className="kicker">{wedding.hashtag}</p>
          <h1>{wedding.short}</h1>
        </div>
        <div className="date-block">
          <p className="kicker">The wedding</p>
          <p>
            {wedding.weekday}, {wedding.date}
          </p>
          <p className="meta">
            {wedding.venue}, {wedding.city}
          </p>
          <p style={{ marginTop: 10 }}>{wedding.line}</p>
        </div>
      </section>
      <section className="stat-row">
        <article className="stat">
          <b>{gifts.length}</b>
          <span>wishes on the list</span>
        </article>
        <article className="stat">
          <b>{inr(collected)}</b>
          <span>already pooled</span>
        </article>
        <article className="stat">
          <b>{photos.length}</b>
          <span>photographs filed</span>
        </article>
        <article className="stat">
          <b>{guestShots}</b>
          <span>from guests & the booth</span>
        </article>
      </section>
      <section className="path-grid">
        <Link className="panel path" to="registry">
          <strong>Registry</strong>
          <h3>Give the thing they named, or add to a bigger one.</h3>
          <p>{given} already spoken for. The honeymoon is still open.</p>
          <em>Open the list</em>
        </Link>
        <Link className="panel path" to="capture">
          <strong>Guest camera</strong>
          <h3>Photograph the wedding from where you are sitting.</h3>
          <p>Your name stays on the frame. The couple gets the angle they missed.</p>
          <em>Take a photograph</em>
        </Link>
        <Link className="panel path" to="album">
          <strong>Album</strong>
          <h3>Studio, booth, and phones, sorted by person.</h3>
          <p>{people.length} people already recognised across the cameras.</p>
          <em>Browse by face</em>
        </Link>
      </section>
      <div className="section-head">
        <h2>Just filed</h2>
        <Link to="album">Whole album</Link>
      </div>
      <div className="masonry">
        {photos.slice(0, 6).map((photo) => (
          <figure className="panel shot" key={photo.id}>
            <img className={`frame ${photo.frame}`} src={photo.src} alt={photo.caption} />
            <figcaption>
              <span>{photo.caption}</span>
              <strong>
                {sourceLabel(photo.source)} · {photo.by}
              </strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
