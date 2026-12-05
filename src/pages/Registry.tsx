import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { inr, when } from "../format";
import { giftPresets, raised, wedding } from "../seed";
import { useStore } from "../store";
import type { Gift } from "../types";

function percent(gift: Gift): number {
  if (gift.kind === "purchase") return gift.status === "gifted" ? 100 : 0;
  return Math.min(100, Math.round((raised(gift) / gift.price) * 100));
}

export function Registry() {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [price, setPrice] = useState("12000");
  const [kind, setKind] = useState<Gift["kind"]>("purchase");
  const [image, setImage] = useState(giftPresets[0]);
  const [error, setError] = useState("");

  function addWish(event: FormEvent) {
    event.preventDefault();
    const amount = Number(price);
    if (!title.trim() || !story.trim() || !Number.isFinite(amount) || amount <= 0) {
      setError("Add a name, a reason, and a price.");
      return;
    }
    store.addGift({ title, story, price: amount, kind, image });
    setTitle("");
    setStory("");
    setOpen(false);
    setError("");
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <p className="kicker">The list</p>
          <h2>
            What {wedding.short.split(" & ")[0]} and {wedding.groom.split(" ")[0]} actually want.
          </h2>
        </div>
        {store.role === "couple" ? (
          <button className="btn primary" type="button" onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Add a wish"}
          </button>
        ) : null}
      </div>
      <p className="lede" style={{ marginBottom: 16 }}>
        Buy a single gift, or add any amount toward one the whole room can share — the honeymoon,
        the machine, the thing that is too much for one envelope.
      </p>
      {open ? (
        <form className="panel pad stack" onSubmit={addWish} style={{ marginBottom: 16 }}>
          <label>
            <span>Wish</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="A week in Galle" />
          </label>
          <label>
            <span>Why this</span>
            <textarea value={story} onChange={(event) => setStory(event.target.value)} />
          </label>
          <div className="split">
            <label>
              <span>Price in rupees</span>
              <input inputMode="numeric" value={price} onChange={(event) => setPrice(event.target.value)} />
            </label>
            <label>
              <span>How guests give</span>
              <select value={kind} onChange={(event) => setKind(event.target.value as Gift["kind"])}>
                <option value="purchase">One guest buys it</option>
                <option value="pool">Many guests pool it</option>
              </select>
            </label>
          </div>
          <div className="chips">
            {giftPresets.map((src) => (
              <button
                key={src}
                type="button"
                className={image === src ? "on" : ""}
                onClick={() => setImage(src)}
              >
                <img src={src} alt="" style={{ width: 72, height: 48, objectFit: "cover", borderRadius: 8 }} />
              </button>
            ))}
          </div>
          {error ? <p className="error">{error}</p> : null}
          <button className="btn dark" type="submit">
            Put it on the list
          </button>
        </form>
      ) : null}
      <section className="gift-grid">
        {store.gifts.map((gift) => {
          const total = raised(gift);
          return (
            <Link className="gift-card" key={gift.id} to={gift.id}>
              <img src={gift.image} alt="" />
              <div className="body">
                <div className="row">
                  <span className={`pill ${gift.kind === "pool" ? "pool" : ""} ${gift.status !== "open" ? "done" : ""}`}>
                    {gift.status === "funded"
                      ? "Funded"
                      : gift.status === "gifted"
                        ? "Gifted"
                        : gift.kind === "pool"
                          ? "Pool"
                          : "To buy"}
                  </span>
                  <span className="meta">{percent(gift)}%</span>
                </div>
                <h3 style={{ margin: "10px 0 6px" }}>{gift.title}</h3>
                <div className="progress" aria-hidden="true">
                  <span style={{ width: `${percent(gift)}%` }} />
                </div>
                <div className="row">
                  <b className="price">{inr(gift.kind === "pool" ? total : gift.price)}</b>
                  <span className="meta">
                    {gift.kind === "pool" ? `of ${inr(gift.price)}` : gift.giftedBy ? gift.giftedBy : "one giver"}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}

export function GiftDetail() {
  const { giftId } = useParams();
  const store = useStore();
  const gift = store.gifts.find((item) => item.id === giftId);
  const [name, setName] = useState(store.guestName);
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState(2500);
  const [custom, setCustom] = useState("");
  const [error, setError] = useState("");

  if (!gift) {
    return (
      <main className="page">
        <p>That wish is not on the list.</p>
        <Link to={`/w/${wedding.slug}/registry`}>Back to the registry</Link>
      </main>
    );
  }

  const total = raised(gift);
  const remaining = Math.max(gift.price - total, 0);
  const guest = store.role === "guest";

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!gift) return;
    if (!name.trim()) {
      setError("Add your name, so they know who to thank.");
      return;
    }
    if (gift.kind === "pool") {
      const value = custom ? Number(custom) : amount;
      if (!Number.isFinite(value) || value <= 0) {
        setError("Enter an amount.");
        return;
      }
      store.contribute(gift.id, { name, amount: value, note });
      setNote("");
      setCustom("");
      return;
    }
    store.claimGift(gift.id, { name, note });
    setNote("");
  }

  return (
    <main className="page">
      <Link className="back" to={`/w/${wedding.slug}/registry`}>
        ← Registry
      </Link>
      <div className="split" style={{ marginTop: 12 }}>
        <div className="cover" style={{ backgroundImage: `url(${gift.image})` }} role="img" aria-label="" />
        <div className="stack">
          <p className="kicker">{gift.kind === "pool" ? "Pooled gift" : "Single gift"}</p>
          <h2>{gift.title}</h2>
          <p className="lede">{gift.story}</p>
          <div className="progress">
            <span style={{ width: `${percent(gift)}%` }} />
          </div>
          <p className="meta">
            {gift.kind === "pool"
              ? `${inr(total)} in · ${inr(remaining)} still open`
              : gift.status === "gifted"
                ? `Gifted by ${gift.giftedBy}`
                : "Waiting for one guest"}
          </p>
          {gift.kind === "purchase" && gift.status === "gifted" ? (
            <div className="note">
              <strong>{gift.giftedBy}</strong> is giving this.
              {gift.giftNote ? <p>{gift.giftNote}</p> : null}
            </div>
          ) : null}
          {gift.kind === "pool" && gift.status === "funded" ? (
            <div className="note">This one is fully funded. Anything extra stays with the couple.</div>
          ) : null}
          {guest && gift.status === "open" ? (
            <form className="panel pad stack" onSubmit={submit}>
              <label>
                <span>Your name</span>
                <input value={name} onChange={(event) => setName(event.target.value)} placeholder="How they know you" />
              </label>
              {gift.kind === "pool" ? (
                <>
                  <span className="meta">Add toward the {inr(gift.price)}</span>
                  <div className="chips">
                    {[1000, 2500, 5000, 10000].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={!custom && amount === value ? "on" : ""}
                        onClick={() => {
                          setAmount(value);
                          setCustom("");
                        }}
                      >
                        {inr(value)}
                      </button>
                    ))}
                  </div>
                  <label>
                    <span>Or another amount</span>
                    <input
                      inputMode="numeric"
                      value={custom}
                      placeholder="7500"
                      onChange={(event) => setCustom(event.target.value)}
                    />
                  </label>
                </>
              ) : null}
              <label>
                <span>A note</span>
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder={gift.kind === "pool" ? "For the sunset boat." : "I'll bring it to the reception."}
                />
              </label>
              {error ? <p className="error">{error}</p> : null}
              <button className="btn primary" type="submit">
                {gift.kind === "pool" ? "Add to the gift" : "I'll give this"}
              </button>
            </form>
          ) : null}
          {store.role === "couple" && gift.status === "open" ? (
            <p className="note">Guests see the form here. You see every name and note as they come in.</p>
          ) : null}
          {gift.contributions.length > 0 ? (
            <div>
              <h3>In the pool</h3>
              {gift.contributions.map((item) => (
                <article className="contrib" key={item.id}>
                  <strong>{item.name}</strong>
                  <span>{inr(item.amount)}</span>
                  {item.note ? <p>{item.note}</p> : null}
                  <span className="meta">{when(item.at)}</span>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
