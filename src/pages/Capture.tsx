import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { moments, wedding } from "../seed";
import { useStore } from "../store";
import type { Frame, Moment } from "../types";

type Box = { x: number; y: number; w: number; h: number };

type Draft = {
  src: string;
  boxes: Box[];
  found: number | null;
  scanning: boolean;
  detector: "ready" | "missing" | "failed";
  caption: string;
  moment: Moment;
  faces: string[];
  newbie: string;
  frame: Frame;
};

async function compress(file: File): Promise<{ src: string; frame: Frame }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not read that photograph.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const ratio = canvas.width / canvas.height;
  const frame: Frame = ratio > 1.15 ? "wide" : ratio < 0.9 ? "tall" : "square";
  return { src: canvas.toDataURL("image/jpeg", 0.72), frame };
}

async function findFaces(src: string): Promise<{ boxes: Box[]; found: number | null; detector: Draft["detector"] }> {
  if (!window.FaceDetector) return { boxes: [], found: null, detector: "missing" };
  try {
    const image = await createImageBitmap(await (await fetch(src)).blob());
    const detector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 8 });
    const faces = await detector.detect(image);
    return {
      found: faces.length,
      detector: "ready",
      boxes: faces.map((face) => ({
        x: (face.boundingBox.x / image.width) * 100,
        y: (face.boundingBox.y / image.height) * 100,
        w: (face.boundingBox.width / image.width) * 100,
        h: (face.boundingBox.height / image.height) * 100,
      })),
    };
  } catch {
    return { boxes: [], found: null, detector: "failed" };
  }
}

export function Capture() {
  const store = useStore();
  const [name, setName] = useState(store.guestName);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const mine = store.photos.filter((photo) => photo.by && photo.by === store.guestName && photo.source === "guest");

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a photograph.");
      return;
    }
    setError("");
    const packed = await compress(file);
    setDraft({
      src: packed.src,
      boxes: [],
      found: null,
      scanning: true,
      detector: "ready",
      caption: "",
      moment: "Reception",
      faces: [],
      newbie: "",
      frame: packed.frame,
    });
    const scan = await findFaces(packed.src);
    setDraft((current) =>
      current && current.src === packed.src
        ? { ...current, ...scan, scanning: false }
        : current,
    );
  }

  function toggleFace(id: string) {
    setDraft((current) =>
      current
        ? {
            ...current,
            faces: current.faces.includes(id)
              ? current.faces.filter((face) => face !== id)
              : [...current.faces, id],
          }
        : current,
    );
  }

  function publish(event: FormEvent) {
    event.preventDefault();
    if (!draft) return;
    if (!name.trim()) {
      setError("Sign the photograph with your name.");
      return;
    }
    try {
      store.publishPhoto({
        src: draft.src,
        caption: draft.caption,
        by: name.trim(),
        moment: draft.moment,
        faces: draft.faces,
        newPeople: draft.newbie ? [draft.newbie] : [],
        frame: draft.frame,
      });
      setDraft(null);
    } catch {
      setError("This browser could not store another photograph. Try a smaller one.");
    }
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <p className="kicker">Guest point of view</p>
          <h2>The photograph only you were close enough to take.</h2>
        </div>
      </div>
      <p className="lede" style={{ marginBottom: 16 }}>
        The studio faces the couple. Point yours at the table, the dance, the
        look between two people. Koodal reads faces on this device when the
        browser allows it, then you confirm who is in the frame.
      </p>
      <section className="camera">
        <div>
          <div className={`finder corners ${draft?.scanning ? "scanning" : ""}`}>
            {draft ? (
              <>
                <img className="preview" src={draft.src} alt="Photograph ready to file" />
                {draft.boxes.map((box, index) => (
                  <span
                    key={`${box.x}-${index}`}
                    className="face-box"
                    style={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%` }}
                  />
                ))}
                {draft.scanning ? <span className="scan" /> : null}
              </>
            ) : (
              <div className="empty">
                <p className="kicker" style={{ color: "#e4c7a4" }}>
                  Viewfinder
                </p>
                <h3>Drop a photograph, or open the camera.</h3>
                <p>It joins the same album as Arun Studio and the photo booth.</p>
              </div>
            )}
            {!draft ? (
              <input
                className="drop"
                type="file"
                accept="image/*"
                aria-label="Add a photograph"
                onChange={(event) => void onFile(event.target.files?.[0])}
              />
            ) : null}
          </div>
          <div className="toolbar">
            <label className="btn primary">
              {draft ? "Replace" : "Choose photograph"}
              <input
                className="hidden-input"
                type="file"
                accept="image/*"
                onChange={(event) => void onFile(event.target.files?.[0])}
              />
            </label>
            <label className="btn">
              Use camera
              <input
                className="hidden-input"
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(event) => void onFile(event.target.files?.[0])}
              />
            </label>
          </div>
        </div>
        <form className="panel pad stack" onSubmit={publish}>
          <label>
            <span>Your name on the photograph</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Divya Krishnan" />
          </label>
          <label>
            <span>Moment</span>
            <select
              value={draft?.moment ?? "Reception"}
              onChange={(e) =>
                setDraft((current) => (current ? { ...current, moment: e.target.value as Moment } : current))
              }
              disabled={!draft}
            >
              {moments.map((moment) => (
                <option key={moment}>{moment}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Caption</span>
            <textarea
              disabled={!draft}
              value={draft?.caption ?? ""}
              placeholder="Appa laughing before the toast."
              onChange={(e) =>
                setDraft((current) => (current ? { ...current, caption: e.target.value } : current))
              }
            />
          </label>
          <div>
            <span className="meta">Who is in the frame?</span>
            <p className="meta" style={{ margin: "4px 0 8px" }}>
              {draft?.scanning
                ? "Reading faces…"
                : draft?.detector === "missing"
                  ? "This browser has no face detector. Tag people yourself and they still land in the right albums."
                  : draft?.detector === "failed"
                    ? "Face detection could not run. Tag people yourself."
                    : draft?.found === 0
                      ? "No face in this frame — still worth keeping. Tag anyone you know is just out of view, or leave it as a scene."
                      : draft
                        ? `Found ${draft.found} ${draft.found === 1 ? "face" : "faces"}. Confirm who they are.`
                        : "Add a photograph to scan it."}
            </p>
            <div className="chips">
              {store.people.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  disabled={!draft}
                  className={draft?.faces.includes(person.id) ? "on" : ""}
                  onClick={() => toggleFace(person.id)}
                >
                  {person.name}
                </button>
              ))}
            </div>
          </div>
          <label>
            <span>Someone new</span>
            <input
              disabled={!draft}
              value={draft?.newbie ?? ""}
              placeholder="A name not on the list yet"
              onChange={(e) =>
                setDraft((current) => (current ? { ...current, newbie: e.target.value } : current))
              }
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <button className="btn dark" type="submit" disabled={!draft || draft.scanning}>
            File it in the album
          </button>
        </form>
      </section>
      {mine.length > 0 ? (
        <>
          <div className="section-head" style={{ marginTop: 28 }}>
            <h2>Your roll</h2>
            <Link to={`/w/${wedding.slug}/album`}>See them with everyone else’s</Link>
          </div>
          <div className="masonry">
            {mine.map((photo) => (
              <figure className="panel shot" key={photo.id}>
                <img src={photo.src} alt={photo.caption} />
                <figcaption>
                  <span>{photo.caption}</span>
                  <strong>{photo.moment}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : null}
    </main>
  );
}
