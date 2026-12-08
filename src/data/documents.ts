export type DocumentId = 'letter' | 'puzzle-note' | 'route-note';

export type GameDocument = {
  id: DocumentId;
  title: string | null;
  body: string;
};

export const DOCUMENTS: Record<DocumentId, GameDocument> = {
  letter: {
    id: 'letter',
    title: null,
    body: `Hey mein Schatz,

wahrscheinlich fragst du dich gerade, wo du bist und was ich schon wieder angestellt habe.

Ausnahmsweise habe ich mir etwas ganz Besonderes für dich überlegt.

Was genau, verrate ich dir natürlich noch nicht. Das wäre ja langweilig.

Aber bevor du herausfindest, was draußen auf dich wartet, musst du erst einmal aus dieser Hütte entkommen.

Einen kleinen Tipp gebe ich dir: Wer bei diesem Wetter nach draußen möchte, sollte vielleicht zuerst in seiner Winterjacke nachsehen.

Und nein, du musst vorher nicht die Wäsche machen.

Viel Spaß beim Rätseln. Wir sehen uns gleich!

Ich liebe dich. ❤️`,
  },
  'puzzle-note': {
    id: 'puzzle-note',
    title: 'Die vier Weihnachtssymbole',
    body: `Die Tanne steht vor der Glocke.
Der Stern steht direkt rechts neben der Tanne.
Die Kerze steht nicht am Rand.
Jedes Symbol kommt genau einmal vor.`,
  },
  'route-note': {
    id: 'route-note',
    title: 'Der Weg nach draußen',
    body: `Beginne dort, wo deine Reise angefangen hat.

Gehe nach Norden, dann nach Osten und schließlich nach Süden.

Die drei Stationen weisen dir den Weg nach draußen.`,
  },
};
