// Keep established product URLs when the atelier reclassifies a piece.
export const readyWearSubtypes: Readonly<Record<string, string | undefined>> = {
  "dima-midnight-jumpsuit": "sets",
  "sama-cobalt-jumpsuit": "sets",
  "hala-ivory-dress-with-cape": "dresses",
  "hala-ivory-dress": "dresses",
  "nahr-cobalt-robe": "abayas",
  "salma-ember-trouser-set": "jumpsuits",
  "rima-floral-trouser-set": "jumpsuits",
  "fayrouz-floral-column-dress": "sets",
};

export const capeAlternatives: Readonly<Record<string, { slug: string; withCape: boolean } | undefined>> = {
  "dima-midnight-jumpsuit": { slug: "sama-cobalt-jumpsuit", withCape: true },
  "sama-cobalt-jumpsuit": { slug: "dima-midnight-jumpsuit", withCape: false },
  "hala-ivory-dress": { slug: "hala-ivory-dress-with-cape", withCape: true },
  "hala-ivory-dress-with-cape": { slug: "hala-ivory-dress", withCape: false },
};
