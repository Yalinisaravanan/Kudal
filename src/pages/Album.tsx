import { Link, useParams } from "react-router-dom";
import { sourceLabel, when } from "../format";
import { wedding } from "../seed";
import { useStore } from "../store";
import type { Person, Photo } from "../types";

function PhotoGrid({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) {
    return <p className="quiet">No photographs have been filed here yet.</p>;
  }

  return (
    <div className="masonry">
      {photos.map((photo) => (
        <figure className="panel shot" key={photo.id}>
          <img className={`frame ${photo.frame}`} src={photo.src} alt={photo.caption} />
          <figcaption>
            <span>{photo.caption}</span>
            <strong>
              {sourceLabel(photo.source)} · {photo.by}
            </strong>
            <span className="quiet">{photo.moment} · {when(photo.at)}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function PersonCard({ person, count }: { person: Person; count: number }) {
  return (
    <Link
      className="panel person-card"
      to={`/w/${wedding.slug}/album/person/${person.id}`}
    >
      {person.avatar ? (
        <img src={person.avatar} alt="" />
      ) : (
        <span className="avatar" aria-hidden="true">
          {person.name.charAt(0).toUpperCase()}
        </span>
      )}
      <strong>{person.name}</strong>
      <span className="quiet">{count} {count === 1 ? "photograph" : "photographs"}</span>
    </Link>
  );
}

export function Album() {
  const { people, photos } = useStore();
  const sortedPeople = [...people].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <p className="kicker">Every camera, one place</p>
          <h2>The wedding album</h2>
        </div>
        <Link to={`/w/${wedding.slug}/capture`}>Add a photograph</Link>
      </div>
      <p className="lede" style={{ marginBottom: 18 }}>
        Browse the photographs together, or open a person’s album to see every frame they’re tagged in.
      </p>
      <div className="people-row" style={{ display: "grid" }}>
        {sortedPeople.map((person) => (
          <PersonCard
            key={person.id}
            person={person}
            count={photos.filter((photo) => photo.faces.includes(person.id)).length}
          />
        ))}
      </div>
      <div className="section-head" style={{ marginTop: 28 }}>
        <h2>All photographs</h2>
        <span className="quiet">{photos.length} filed</span>
      </div>
      <PhotoGrid photos={photos} />
    </main>
  );
}

export function PersonAlbum() {
  const { personId } = useParams();
  const { people, photos } = useStore();
  const person = people.find((entry) => entry.id === personId);

  if (!person) {
    return (
      <main className="page">
        <p>This person isn’t in the album.</p>
        <Link to={`/w/${wedding.slug}/album`}>Back to everyone</Link>
      </main>
    );
  }

  const personPhotos = photos.filter((photo) => photo.faces.includes(person.id));

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <p className="kicker">Filed by face</p>
          <h2>{person.name}’s album</h2>
          <p className="quiet">{person.role}</p>
        </div>
        <Link to={`/w/${wedding.slug}/album`}>Back to everyone</Link>
      </div>
      <PhotoGrid photos={personPhotos} />
    </main>
  );
}
