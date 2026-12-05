export type Role = "guest" | "couple";

export type GiftKind = "purchase" | "pool";

export type GiftStatus = "open" | "gifted" | "funded";

export type CameraSource = "photographer" | "guest" | "booth";

export type Frame = "tall" | "wide" | "square";

export type Moment =
  | "Engagement"
  | "Mehendi"
  | "Sangeet"
  | "Muhurtham"
  | "Reception";

export interface Contribution {
  id: string;
  name: string;
  amount: number;
  note: string;
  at: string;
}

export interface Gift {
  id: string;
  title: string;
  story: string;
  price: number;
  kind: GiftKind;
  image: string;
  status: GiftStatus;
  giftedBy?: string;
  giftNote?: string;
  contributions: Contribution[];
}

export interface Person {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Photo {
  id: string;
  src: string;
  caption: string;
  by: string;
  source: CameraSource;
  moment: Moment;
  at: string;
  frame: Frame;
  faces: string[];
}

export interface AppState {
  role: Role;
  guestName: string;
  gifts: Gift[];
  photos: Photo[];
  people: Person[];
}
