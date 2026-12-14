export type InvestigationEvidenceId =
  | 'a1'
  | 'a2'
  | 'a3'
  | 'a4'
  | 'a5'
  | 'o1'
  | 'o2'
  | 'o3'
  | 'o4'
  | 'o5'
  | 'o6'
  | 'o7'
  | 'o8'
  | 'z1'
  | 'z2'
  | 'z3'
  | 'z4'
  | 'z5'
  | 'u1'
  | 'u2'
  | 'u3'
  | 'u4'
  | 'u5'
  | 'v1'
  | 'v2'
  | 'v3'
  | 'v4'
  | 'v5'
  | 'v6'
  | 'e1'
  | 'e2'
  | 'e3'
  | 'e4'
  | 'e5'
  | 'obs-tower-figure-0002'
  | 'obs-cafe-detective-departure'
  | 'obs-maintenance-s'
  | 'obs-maintenance-l'
  | 'obs-maintenance-k'
  | 'obs-maintenance-h'
  | 'obs-fragment-fracture'
  | 'raw-record-a'
  | 'raw-record-b'
  | 'raw-record-c'
  | 'raw-record-d'
  | 'raw-record-e'
  | 'raw-record-g';

export type InvestigationEvidenceKind = 'evidence' | 'observation';

export type DiscoveredInvestigationEvidence = {
  id: InvestigationEvidenceId;
  sources: string[];
};

export type InvestigationEvidenceDiscovery = {
  id: InvestigationEvidenceId;
  source: string;
};

export type InvestigationEvidenceDefinition = {
  id: InvestigationEvidenceId;
  kind: InvestigationEvidenceKind;
  title: string;
  text: string;
  resolveText?: (sources: string[]) => string;
};

export type InvestigationEvidenceDisplay = {
  id: InvestigationEvidenceId;
  kind: InvestigationEvidenceKind;
  title: string;
  text: string;
  sources: string[];
};

const EVIDENCE_ORDER: InvestigationEvidenceId[] = [
  'obs-tower-figure-0002',
  'obs-cafe-detective-departure',
  'raw-record-a',
  'raw-record-b',
  'raw-record-c',
  'raw-record-d',
  'raw-record-e',
  'raw-record-g',
  'obs-maintenance-s',
  'obs-maintenance-l',
  'obs-maintenance-k',
  'obs-maintenance-h',
  'obs-fragment-fracture',
  'a1',
  'a2',
  'a3',
  'a4',
  'a5',
  'o1',
  'o2',
  'o3',
  'o4',
  'o5',
  'o6',
  'o7',
  'o8',
  'z1',
  'z2',
  'z3',
  'z4',
  'z5',
  'u1',
  'u2',
  'u3',
  'u4',
  'u5',
  'v1',
  'v2',
  'v3',
  'v4',
  'v5',
  'v6',
  'e1',
  'e2',
  'e3',
  'e4',
  'e5',
];

function resolveE3Text(sources: string[]): string {
  const hasMama = sources.includes('Mama');
  const hasSchwester = sources.includes('Schwester');

  if (hasMama && hasSchwester) {
    return 'Mama und Schwester waren beim Blitz gemeinsam im Postamt.';
  }

  if (hasMama) {
    return 'Mama sagt, sie war beim Lichtblitz im Postamt bei der Schwester. Sie hatten gerade die Gebäcklieferung gebracht und standen noch zusammen dort.';
  }

  if (hasSchwester) {
    return 'Schwester sagt, sie war beim Lichtblitz wieder im Postamt. Mama hatte Gebäck gebracht und sie haben noch geredet, als es passiert ist.';
  }

  return 'Mama und Schwester waren beim Blitz gemeinsam im Postamt.';
}

export const INVESTIGATION_EVIDENCE: Record<
  InvestigationEvidenceId,
  InvestigationEvidenceDefinition
> = {
  'obs-tower-figure-0002': {
    id: 'obs-tower-figure-0002',
    kind: 'observation',
    title: 'Gestalt am Wartungskasten',
    text: 'Kurz vor dem Lichtblitz zeigte die Postamtsuhr 00:02. Eine unbekannte Gestalt machte sich am kleinen Kasten am Glockenturm zu schaffen.',
  },
  'obs-cafe-detective-departure': {
    id: 'obs-cafe-detective-departure',
    kind: 'observation',
    title: 'Abgang aus dem Café',
    text: 'Der Meisterdetektiv bezahlte im Café und verließ es danach direkt Richtung Dorfplatz.',
  },
  'raw-record-a': {
    id: 'raw-record-a',
    kind: 'observation',
    title: 'Rohdaten A · Wartungsbuch',
    text: 'Werkstattuhr: 23:40 Glockenprobe; 23:46 Rückkehr in die Werkstatt. Offene Aufgabe: Dorfuhren synchronisieren.',
  },
  'raw-record-b': {
    id: 'raw-record-b',
    kind: 'observation',
    title: 'Rohdaten B · Tagesprotokoll',
    text: 'Postuhr: 23:44 Glockenschlag; 23:49 Telefonat Café wegen P-64; 23:55 Nachricht am Turm; 23:57 Gebäcklieferung.',
  },
  'raw-record-c': {
    id: 'raw-record-c',
    kind: 'observation',
    title: 'Rohdaten C · Aufzeichnungen des Abends',
    text: 'Caféuhr: 23:43 Anruf Postamt; 23:45 Anruf Fitnessstudio; 23:53 Meisterdetektiv bezahlt; 23:54 Bruder bestellt.',
  },
  'raw-record-d': {
    id: 'raw-record-d',
    kind: 'observation',
    title: 'Rohdaten D · Notizen & Ausleihen',
    text: 'Fitnessstudiouhr: 23:48 Caféreservierung; 23:54 W-03 unbeschädigt an Meisterdetektiv; Rückgabe nach dem Lichtblitz mit abgebrochener Spitze.',
  },
  'raw-record-e': {
    id: 'raw-record-e',
    kind: 'observation',
    title: 'Rohdaten E · Abholbestätigung Nr. 018',
    text: 'Werkstattuhr 23:57: Köchin holte die reparierte Küchenuhr des Gasthauses ab.',
  },
  'raw-record-g': {
    id: 'raw-record-g',
    kind: 'observation',
    title: 'Rohdaten G · Mechanischer Ereignisstreifen',
    text: 'Zentrales Uhrwerk: 23:56 Innerer Umschaltimpuls; 23:58 Äußere Wartungsklappe geöffnet; 23:59 Sicherheitsabschaltung. AUFZEICHNUNG UNTERBROCHEN.',
  },
  'obs-maintenance-s': {
    id: 'obs-maintenance-s',
    kind: 'observation',
    title: 'Zustandsanzeige Sperrklinke',
    text: 'S — Sperrklinke: Ausgelöst.',
  },
  'obs-maintenance-l': {
    id: 'obs-maintenance-l',
    kind: 'observation',
    title: 'Zustandsanzeige Lastanzeige',
    text: 'L — Lastanzeige: Neutral.',
  },
  'obs-maintenance-k': {
    id: 'obs-maintenance-k',
    kind: 'observation',
    title: 'Zustandsanzeige Hauptkanal',
    text: 'K — Hauptkanal: Markiert.',
  },
  'obs-maintenance-h': {
    id: 'obs-maintenance-h',
    kind: 'observation',
    title: 'Zustandsanzeige Handimpuls',
    text: 'H — Handimpuls: Markiert.',
  },
  'obs-fragment-fracture': {
    id: 'obs-fragment-fracture',
    kind: 'observation',
    title: 'Bruchkante des Metallfragments',
    text: 'Das Metallfragment zeigt eine unregelmäßige Bruchkante und eine kleine eingefräste Linie.',
  },
  a1: {
    id: 'a1',
    kind: 'evidence',
    title: 'Alibi des Meisterdetektivs',
    text: 'Meisterdetektiv behauptet, beim Blitz in seiner Detektei am Schreibtisch gearbeitet zu haben.',
  },
  a2: {
    id: 'a2',
    kind: 'evidence',
    title: 'Diplominschrift',
    text: 'Diplom wurde anlässlich der Eröffnung der Detektei ausgestellt.',
  },
  a3: {
    id: 'a3',
    kind: 'evidence',
    title: 'Auftrag für Diplom und Türschild',
    text: 'Auftrag für Diplom/Türschild erst nach dem Blitz geschrieben.',
  },
  a4: {
    id: 'a4',
    kind: 'evidence',
    title: 'Schlüssel zur Detektei',
    text: 'Wirt übergab alleinigen Schlüssel zum vorher verschlossenen Lagerraum ohne Schreibtisch erst nach dem Blitz.',
  },
  a5: {
    id: 'a5',
    kind: 'evidence',
    title: 'Ankündigung der Detektei',
    text: 'Detektiv kündigte erst nach dem Blitz seine geplante Detektei an.',
  },
  o1: {
    id: 'o1',
    kind: 'evidence',
    title: 'Café und Dorfplatz',
    text: 'Meisterdetektiv bezahlte um 23:55 und verließ anschließend das Café Richtung Dorfplatz.',
  },
  o2: {
    id: 'o2',
    kind: 'evidence',
    title: 'Gestalt am Wartungskasten',
    text: 'Um 23:58 befand sich eine unbekannte Gestalt am äußeren Wartungskasten.',
  },
  o3: {
    id: 'o3',
    kind: 'evidence',
    title: 'Aus Richtung Glockenturm',
    text: 'Unmittelbar nach dem Lichtblitz kam Meisterdetektiv aus Richtung Glockenturm.',
  },
  o4: {
    id: 'o4',
    kind: 'evidence',
    title: 'Bestellung des Bruders',
    text: 'Bruder bestellte um 23:56 Proteinshake und Kuchen.',
  },
  o5: {
    id: 'o5',
    kind: 'evidence',
    title: 'Rückkehr in die Werkstatt',
    text: 'Papa kehrte um 23:46 in die Werkstatt zurück.',
  },
  o6: {
    id: 'o6',
    kind: 'evidence',
    title: 'Nachricht am Turm',
    text: 'Schwester hinterlegte um 23:51 eine Nachricht am Glockenturm.',
  },
  o7: {
    id: 'o7',
    kind: 'evidence',
    title: 'Abholung der Küchenuhr',
    text: 'Köchin holte um 23:57 Küchenuhr ab.',
  },
  o8: {
    id: 'o8',
    kind: 'evidence',
    title: 'Gebäcklieferung',
    text: 'Mama brachte um 23:53 Gebäck ins Postamt.',
  },
  z1: {
    id: 'z1',
    kind: 'evidence',
    title: 'Ausleihe von W-03',
    text: 'Meisterdetektiv lieh W-03 um 23:53 unbeschädigt aus.',
  },
  z2: {
    id: 'z2',
    kind: 'evidence',
    title: 'Besitzer von W-03',
    text: 'W-03 gehört dem Bruder.',
  },
  z3: {
    id: 'z3',
    kind: 'evidence',
    title: 'Papas Wartungsschlüssel',
    text: 'Papa besitzt eigene Wartungsschlüssel.',
  },
  z4: {
    id: 'z4',
    kind: 'evidence',
    title: 'Zugang zum äußeren Turmbereich',
    text: 'Schwester hatte Zugang zum äußeren Bereich des Glockenturms.',
  },
  z5: {
    id: 'z5',
    kind: 'evidence',
    title: 'Äußerer Startmechanismus',
    text: 'Äußerer Startmechanismus benötigt passenden Wartungsschlüssel.',
  },
  u1: {
    id: 'u1',
    kind: 'evidence',
    title: 'Technische Unfallursache',
    text: 'Äußerer Startimpuls während Wartungsbetrieb; Getriebe frei beweglich.',
  },
  u2: {
    id: 'u2',
    kind: 'evidence',
    title: 'Sicherheitsabschaltung',
    text: 'Sicherheitsabschaltung um 23:59.',
  },
  u3: {
    id: 'u3',
    kind: 'evidence',
    title: 'Innerer Umschaltimpuls',
    text: 'Innerer Umschaltimpuls um 23:56.',
  },
  u4: {
    id: 'u4',
    kind: 'evidence',
    title: 'Äußere Wartungsklappe geöffnet',
    text: 'Äußere Wartungsklappe um 23:58 geöffnet.',
  },
  u5: {
    id: 'u5',
    kind: 'evidence',
    title: 'Warnung vor Startproben',
    text: 'Papa warnte vor vorzeitigen Startproben.',
  },
  v1: {
    id: 'v1',
    kind: 'evidence',
    title: 'Passendes Metallfragment',
    text: 'Metallfragment aus Schlüsselaufnahme passt exakt zu W-03.',
  },
  v2: {
    id: 'v2',
    kind: 'evidence',
    title: 'Rückgabe laut Ausleihbuch',
    text: 'Meisterdetektiv gab W-03 nach dem Blitz mit abgebrochener Spitze zurück.',
  },
  v3: {
    id: 'v3',
    kind: 'evidence',
    title: 'Rückgabe von W-03',
    text: 'Bruder bestätigt unbeschädigte Ausleihe und beschädigte Rückgabe durch Meisterdetektiv nach dem Blitz.',
  },
  v4: {
    id: 'v4',
    kind: 'evidence',
    title: 'Beschädigter Schraubenschlüssel',
    text: 'An Papas Schraubenschlüssel fehlt ein kleines Metallstück.',
  },
  v5: {
    id: 'v5',
    kind: 'evidence',
    title: 'Nicht passendes Werkzeug',
    text: 'Papas beschädigtes Werkzeug passt nicht zum Fragment.',
  },
  v6: {
    id: 'v6',
    kind: 'evidence',
    title: 'Abgebrochene Spitze von W-03',
    text: 'W-03 hat eine abgebrochene Spitze.',
  },
  e1: {
    id: 'e1',
    kind: 'evidence',
    title: 'Papa und Köchin in der Werkstatt',
    text: 'Köchin unterhielt sich beim Blitz mit Papa in der Werkstatt.',
  },
  e2: {
    id: 'e2',
    kind: 'evidence',
    title: 'Bruder im Café',
    text: 'Bruder saß beim Blitz im Café.',
  },
  e3: {
    id: 'e3',
    kind: 'evidence',
    title: 'Mama und Schwester im Postamt',
    text: 'Mama und Schwester waren beim Blitz gemeinsam im Postamt.',
    resolveText: resolveE3Text,
  },
  e4: {
    id: 'e4',
    kind: 'evidence',
    title: 'Inhalt der vertraulichen Nachricht',
    text: 'Nachricht der Schwester betraf Geschenkvorbereitungen, keine Uhrbedienung.',
  },
  e5: {
    id: 'e5',
    kind: 'evidence',
    title: 'Wirt im Gasthaus',
    text: 'Wirt war beim Blitz im Gasthaus und blickte danach aus dem Fenster.',
  },
};

export function isInvestigationEvidenceId(
  value: unknown,
): value is InvestigationEvidenceId {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(INVESTIGATION_EVIDENCE, value)
  );
}

export function mergeInvestigationEvidence(
  current: DiscoveredInvestigationEvidence[],
  discoveries: readonly InvestigationEvidenceDiscovery[],
): DiscoveredInvestigationEvidence[] {
  if (discoveries.length === 0) {
    return current;
  }

  const byId = new Map<InvestigationEvidenceId, string[]>();
  for (const entry of current) {
    byId.set(entry.id, [...entry.sources]);
  }

  let changed = false;
  for (const discovery of discoveries) {
    if (!isInvestigationEvidenceId(discovery.id)) {
      continue;
    }

    const existing = byId.get(discovery.id);
    if (!existing) {
      byId.set(discovery.id, [discovery.source]);
      changed = true;
      continue;
    }

    if (!existing.includes(discovery.source)) {
      existing.push(discovery.source);
      changed = true;
    }
  }

  if (!changed) {
    return current;
  }

  return EVIDENCE_ORDER.filter((id) => byId.has(id)).map((id) => ({
    id,
    sources: byId.get(id) ?? [],
  }));
}

export function getInvestigationEvidenceDisplay(
  discovered: readonly DiscoveredInvestigationEvidence[],
): InvestigationEvidenceDisplay[] {
  return EVIDENCE_ORDER.flatMap((id) => {
    const entry = discovered.find((item) => item.id === id);
    if (!entry || entry.sources.length === 0) {
      return [];
    }

    const definition = INVESTIGATION_EVIDENCE[id];
    return [
      {
        id,
        kind: definition.kind,
        title: definition.title,
        text: definition.resolveText
          ? definition.resolveText(entry.sources)
          : definition.text,
        sources: [...entry.sources],
      },
    ];
  });
}

export function normalizeDiscoveredInvestigationEvidence(
  value: unknown,
): DiscoveredInvestigationEvidence[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const discoveries: InvestigationEvidenceDiscovery[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }

    const record = entry as Record<string, unknown>;
    if (!isInvestigationEvidenceId(record.id)) {
      continue;
    }

    const sources = Array.isArray(record.sources)
      ? record.sources.filter(
          (source): source is string =>
            typeof source === 'string' && source.trim().length > 0,
        )
      : typeof record.source === 'string' && record.source.trim().length > 0
        ? [record.source]
        : [];

    for (const source of sources) {
      discoveries.push({ id: record.id, source });
    }
  }

  return mergeInvestigationEvidence([], discoveries);
}
