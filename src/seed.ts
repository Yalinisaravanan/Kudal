import type { AppState, Gift, Person, Photo } from "./types";

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const face = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=480&h=480&crop=faces&q=80`;

export const wedding = {
  slug: "meera-and-karthik",
  bride: "Meera Iyer",
  groom: "Karthik Raman",
  short: "Meera & Karthik",
  date: "28 November 2026",
  weekday: "Saturday",
  city: "Chennai",
  venue: "The Leela Palace",
  hashtag: "#MeeraAndKarthik",
  line: "Dinner at dusk. Wear something you can dance in.",
};

export const moments = [
  "Engagement",
  "Mehendi",
  "Sangeet",
  "Muhurtham",
  "Reception",
] as const;

const people: Person[] = [
  {
    id: "meera",
    name: "Meera",
    role: "Bride",
    avatar: face("photo-1583939003579-730e3918a45a"),
  },
  {
    id: "karthik",
    name: "Karthik",
    role: "Groom",
    avatar: face("photo-1591604466107-ec97de577aff"),
  },
  {
    id: "lakshmi",
    name: "Lakshmi",
    role: "Mother of the bride",
    avatar: face("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "ramesh",
    name: "Ramesh",
    role: "Father of the groom",
    avatar: face("photo-1506794778202-cad84cf45f1d"),
  },
  {
    id: "ananya",
    name: "Ananya",
    role: "Sister",
    avatar: face("photo-1531123897727-8f129e1688ce"),
  },
  {
    id: "rahul",
    name: "Rahul",
    role: "Best man",
    avatar: face("photo-1500648767791-00dcc994a43e"),
  },
];

const gifts: Gift[] = [
  {
    id: "udaipur",
    title: "Four slow days in Udaipur",
    story:
      "A lake-facing room, one boat at dusk, and no agenda. Too much for one person — chip in whatever you would have spent on a vase.",
    price: 240000,
    kind: "pool",
    image: img("photo-1599661046289-e31897846e41", 1400),
    status: "open",
    contributions: [
      {
        id: "c1",
        name: "Priya Natarajan",
        amount: 25000,
        note: "For the boat. Go at sunset.",
        at: "2026-11-18T09:12:00.000Z",
      },
      {
        id: "c2",
        name: "The Raman cousins",
        amount: 40000,
        note: "From all of us at the Friday dinner.",
        at: "2026-11-20T14:40:00.000Z",
      },
      {
        id: "c3",
        name: "Asha Menon",
        amount: 21400,
        note: "Breakfast is on me. Order the extra chai.",
        at: "2026-11-22T04:05:00.000Z",
      },
    ],
  },
  {
    id: "espresso",
    title: "A proper espresso machine",
    story:
      "Karthik has opinions about coffee and a kettle that has given up. This replaces every mug we would have registered for.",
    price: 68000,
    kind: "pool",
    image: img("photo-1495474472287-4d71bcdd2085", 1400),
    status: "open",
    contributions: [
      {
        id: "c4",
        name: "Dev & Shruti",
        amount: 15000,
        note: "We expect a cup when we visit Besant Nagar.",
        at: "2026-11-21T11:20:00.000Z",
      },
      {
        id: "c5",
        name: "Office team",
        amount: 7000,
        note: "From the people who survived his Monday brew.",
        at: "2026-11-23T08:15:00.000Z",
      },
    ],
  },
  {
    id: "pot",
    title: "The Sunday Dutch oven",
    story:
      "Meera cooks one long lunch most Sundays. A heavy pot is the gift that will actually get used.",
    price: 18500,
    kind: "purchase",
    image: img("photo-1556909114-f6e7ad7d3136", 1400),
    status: "open",
    contributions: [],
  },
  {
    id: "linen",
    title: "Linen from a Pondicherry atelier",
    story:
      "A tablecloth and eight napkins, undyed, the kind that look better after a few washes.",
    price: 7400,
    kind: "purchase",
    image: img("photo-1616486338812-3dadae4b4ace", 1400),
    status: "open",
    contributions: [],
  },
  {
    id: "class",
    title: "A cooking class for two",
    story:
      "Chettinad, hands-on, in a kitchen that is older than both of us. An evening, not a thing to dust.",
    price: 8500,
    kind: "purchase",
    image: img("photo-1556910103-1c02745aae4d", 1400),
    status: "gifted",
    giftedBy: "Asha Menon",
    giftNote: "Booked for January. Don't peek at the menu.",
    contributions: [],
  },
  {
    id: "map",
    title: "The street where they met",
    story:
      "A letterpress map of Besant Nagar, marked at the cafe with the blue tiles. Small, and exactly right.",
    price: 4200,
    kind: "purchase",
    image: img("photo-1524661135-423995f22d0b", 1400),
    status: "open",
    contributions: [],
  },
  {
    id: "vinyl",
    title: "A record player for the new flat",
    story:
      "They asked for music they can put on while people stay late. This one is already covered.",
    price: 32000,
    kind: "pool",
    image: img("photo-1511671782779-c97d3d27a1d4", 1400),
    status: "funded",
    contributions: [
      {
        id: "c6",
        name: "Nikhil",
        amount: 12000,
        note: "Start with Ilaiyaraaja. Obviously.",
        at: "2026-11-12T10:00:00.000Z",
      },
      {
        id: "c7",
        name: "College group",
        amount: 20000,
        note: "Pooled after the reunion. Play it loud.",
        at: "2026-11-15T16:30:00.000Z",
      },
    ],
  },
];

const photos: Photo[] = [
  {
    id: "p1",
    src: img("photo-1519741497674-611481863552"),
    caption: "The walk back up the aisle, still holding on.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Muhurtham",
    at: "2026-11-02T06:40:00.000Z",
    frame: "tall",
    faces: ["meera", "karthik"],
  },
  {
    id: "p2",
    src: img("photo-1583939003579-730e3918a45a"),
    caption: "Before the mirror. Jasmine, and a steadying breath.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Muhurtham",
    at: "2026-11-02T04:10:00.000Z",
    frame: "tall",
    faces: ["meera"],
  },
  {
    id: "p3",
    src: img("photo-1591604466107-ec97de577aff"),
    caption: "Karthik, five minutes before he was supposed to be ready.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Muhurtham",
    at: "2026-11-02T04:28:00.000Z",
    frame: "square",
    faces: ["karthik"],
  },
  {
    id: "p4",
    src: img("photo-1511285560929-80b456fea0bc"),
    caption: "Engagement evening on the lawn. Nobody sat for this one.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Engagement",
    at: "2026-08-16T13:20:00.000Z",
    frame: "wide",
    faces: ["meera", "karthik", "lakshmi"],
  },
  {
    id: "p5",
    src: img("photo-1529636798458-92182e662485"),
    caption: "A quiet second between the two of them.",
    by: "Divya's phone",
    source: "guest",
    moment: "Engagement",
    at: "2026-08-16T14:05:00.000Z",
    frame: "tall",
    faces: ["meera", "karthik"],
  },
  {
    id: "p6",
    src: img("photo-1465495976277-4387d4b0b4c6"),
    caption: "The flowers, slightly crushed, which is how you know it was real.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Mehendi",
    at: "2026-11-24T08:50:00.000Z",
    frame: "wide",
    faces: ["meera"],
  },
  {
    id: "p7",
    src: img("photo-1606800052052-a08af7148866"),
    caption: "Hands. Mehendi still drying.",
    by: "Ananya's phone",
    source: "guest",
    moment: "Mehendi",
    at: "2026-11-24T10:15:00.000Z",
    frame: "square",
    faces: ["meera", "ananya"],
  },
  {
    id: "p8",
    src: img("photo-1519225421980-715cb0215aed"),
    caption: "The room, just before people arrived.",
    by: "Arun Studio",
    source: "photographer",
    moment: "Reception",
    at: "2026-11-02T12:00:00.000Z",
    frame: "wide",
    faces: [],
  },
  {
    id: "p9",
    src: img("photo-1478146896981-b80fe463b330"),
    caption: "Parents' table, mid-story.",
    by: "Rahul's phone",
    source: "guest",
    moment: "Reception",
    at: "2026-11-02T14:40:00.000Z",
    frame: "wide",
    faces: ["lakshmi", "ramesh"],
  },
  {
    id: "p10",
    src: img("photo-1492684223066-81342ee5ff30"),
    caption: "Sangeet, the song nobody planned to dance to.",
    by: "Photo booth",
    source: "booth",
    moment: "Sangeet",
    at: "2026-11-23T16:22:00.000Z",
    frame: "wide",
    faces: ["ananya", "rahul", "karthik"],
  },
  {
    id: "p11",
    src: img("photo-1520854221256-17451cc331bf"),
    caption: "Plates cleared, people still talking.",
    by: "Divya's phone",
    source: "guest",
    moment: "Reception",
    at: "2026-11-02T15:10:00.000Z",
    frame: "tall",
    faces: ["lakshmi", "ramesh", "rahul"],
  },
  {
    id: "p12",
    src: img("photo-1522673607200-164d1b6ce486"),
    caption: "Forehead to forehead. Guest camera, three feet away.",
    by: "Nikhil's phone",
    source: "guest",
    moment: "Sangeet",
    at: "2026-11-23T17:02:00.000Z",
    frame: "square",
    faces: ["meera", "karthik"],
  },
  {
    id: "p13",
    src: img("photo-1464366400600-7168b8af9bc3"),
    caption: "Reception entrance. The photographer was on the other side.",
    by: "Photo booth",
    source: "booth",
    moment: "Reception",
    at: "2026-11-02T13:05:00.000Z",
    frame: "tall",
    faces: ["meera", "karthik"],
  },
  {
    id: "p14",
    src: img("photo-1502635385003-ee1e6a1a742d"),
    caption: "Ananya fixing a pin that did not need fixing.",
    by: "Lakshmi's phone",
    source: "guest",
    moment: "Mehendi",
    at: "2026-11-24T09:30:00.000Z",
    frame: "tall",
    faces: ["ananya", "meera", "lakshmi"],
  },
];

export const giftPresets = [
  img("photo-1579783902614-a3fb3927b6a5", 1200),
  img("photo-1483985988355-763728e1935b", 1200),
  img("photo-1466978913421-dad2ebd01d17", 1200),
  img("photo-1500530855697-b586d89ba3ee", 1200),
];

export function freshState(): AppState {
  return {
    role: "guest",
    guestName: "",
    gifts: structuredClone(gifts),
    photos: structuredClone(photos),
    people: structuredClone(people),
  };
}

export function raised(gift: Gift): number {
  return gift.contributions.reduce((sum, item) => sum + item.amount, 0);
}
