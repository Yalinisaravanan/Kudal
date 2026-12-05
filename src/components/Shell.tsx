import { NavLink, Outlet } from "react-router-dom";
import { BrandLink } from "./Brand";
import { wedding } from "../seed";
import { useStore } from "../store";

export function Shell() {
  const store = useStore();
  return (
    <div className="wrap">
      <header className="shell-bar">
        <BrandLink />
        <nav className="nav" aria-label="Wedding">
          <NavLink to={`/w/${wedding.slug}`} end>
            The day
          </NavLink>
          <NavLink to={`/w/${wedding.slug}/registry`}>Registry</NavLink>
          <NavLink to={`/w/${wedding.slug}/capture`}>Guest camera</NavLink>
          <NavLink to={`/w/${wedding.slug}/album`}>Album</NavLink>
        </nav>
        <div className="role" role="group" aria-label="Who is viewing">
          <button
            className={store.role === "guest" ? "on" : ""}
            onClick={() => store.setRole("guest")}
            type="button"
          >
            Guest
          </button>
          <button
            className={store.role === "couple" ? "on" : ""}
            onClick={() => store.setRole("couple")}
            type="button"
          >
            Couple
          </button>
        </div>
      </header>
      <Outlet />
      <footer className="foot">
        <span>
          {wedding.short} · {wedding.city}
        </span>
        <button type="button" onClick={store.reset}>
          Reset sample wedding
        </button>
      </footer>
      {store.toast ? (
        <div className="toast" role="status">
          {store.toast}
        </div>
      ) : null}
    </div>
  );
}
