import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { freshState, raised } from "./seed";
import type { AppState, Gift, Moment, Photo, Role } from "./types";

const KEY = "koodal-wedding-v1";

type NewGift = {
  title: string;
  story: string;
  price: number;
  kind: Gift["kind"];
  image: string;
};

type PublishPhoto = {
  src: string;
  caption: string;
  by: string;
  moment: Moment;
  faces: string[];
  newPeople: string[];
  frame: Photo["frame"];
};

type Store = AppState & {
  toast: string;
  setRole: (role: Role) => void;
  setGuestName: (name: string) => void;
  contribute: (
    giftId: string,
    input: { name: string; amount: number; note: string },
  ) => void;
  claimGift: (giftId: string, input: { name: string; note: string }) => void;
  addGift: (input: NewGift) => void;
  publishPhoto: (input: PublishPhoto) => void;
  reset: () => void;
  dismissToast: () => void;
};

const StoreContext = createContext<Store | null>(null);

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.gifts || !parsed.photos || !parsed.people) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      setToast("This browser is out of room for more photographs.");
    }
  }, [state]);

  const api = useMemo<Store>(() => {
    const notify = (message: string) => {
      setToast(message);
      window.setTimeout(() => {
        setToast((current) => (current === message ? "" : current));
      }, 3200);
    };

    return {
      ...state,
      toast,
      dismissToast: () => setToast(""),
      setRole: (role) => setState((current) => ({ ...current, role })),
      setGuestName: (guestName) =>
        setState((current) => ({ ...current, guestName })),
      contribute: (giftId, input) => {
        setState((current) => ({
          ...current,
          guestName: input.name,
          gifts: current.gifts.map((gift) => {
            if (gift.id !== giftId || gift.kind !== "pool" || gift.status === "funded") {
              return gift;
            }
            const next: Gift = {
              ...gift,
              contributions: [
                {
                  id: crypto.randomUUID(),
                  name: input.name.trim(),
                  amount: input.amount,
                  note: input.note.trim(),
                  at: new Date().toISOString(),
                },
                ...gift.contributions,
              ],
            };
            if (raised(next) >= next.price) next.status = "funded";
            return next;
          }),
        }));
        notify("Added to the pool. They'll see your note.");
      },
      claimGift: (giftId, input) => {
        setState((current) => ({
          ...current,
          guestName: input.name,
          gifts: current.gifts.map((gift) =>
            gift.id === giftId && gift.kind === "purchase" && gift.status === "open"
              ? {
                  ...gift,
                  status: "gifted",
                  giftedBy: input.name.trim(),
                  giftNote: input.note.trim(),
                }
              : gift,
          ),
        }));
        notify("It's yours to give. Thank you.");
      },
      addGift: (input) => {
        const gift: Gift = {
          id: crypto.randomUUID(),
          title: input.title.trim(),
          story: input.story.trim(),
          price: input.price,
          kind: input.kind,
          image: input.image,
          status: "open",
          contributions: [],
        };
        setState((current) => ({ ...current, gifts: [gift, ...current.gifts] }));
        notify("Added to the registry.");
      },
      publishPhoto: (input) => {
        setState((current) => {
          let people = current.people;
          const faces = [...input.faces];
          for (const raw of input.newPeople) {
            const name = raw.trim();
            if (!name) continue;
            const person = {
              id: crypto.randomUUID(),
              name,
              role: "Guest",
              avatar: "",
            };
            people = [...people, person];
            faces.push(person.id);
          }
          const photo: Photo = {
            id: crypto.randomUUID(),
            src: input.src,
            caption: input.caption.trim() || "From a guest camera",
            by: input.by.trim(),
            source: "guest",
            moment: input.moment,
            at: new Date().toISOString(),
            frame: input.frame,
            faces,
          };
          return {
            ...current,
            guestName: input.by.trim(),
            people,
            photos: [photo, ...current.photos],
          };
        });
        notify("Filed into the wedding album.");
      },
      reset: () => {
        localStorage.removeItem(KEY);
        setState(freshState());
        notify("Sample wedding restored.");
      },
    };
  }, [state, toast]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
