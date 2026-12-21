import { useMemo } from 'react';
import type { InvestigationEvidenceDisplay } from '../data/investigationEvidence';
import {
  collectAssignedEvidenceIds,
  countFilledTheorySlots,
  getInvestigationSuspectCharacter,
  INVESTIGATION_SUSPECT_IDS,
  THEORY_SECTION_DEFINITIONS,
  type InvestigationSuspectId,
  type SuspectTheories,
  type TheorySectionId,
} from '../data/suspectTheories';

function formatSources(sources: string[]): string {
  return sources.join(', ');
}

function matchesEvidenceSearch(
  entry: InvestigationEvidenceDisplay,
  query: string,
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  const haystack = [entry.title, entry.text, ...entry.sources]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalized);
}

type SuspectOverviewProps = {
  theories: SuspectTheories;
  onSelectSuspect: (suspectId: InvestigationSuspectId) => void;
};

export function SuspectOverview({
  theories,
  onSelectSuspect,
}: SuspectOverviewProps) {
  return (
    <div className="suspect-overview">
      <p className="investigation-workspace__lede">
        Lege für jede Person eine eigene Theorie an. Die Auswahl gilt nur für
        diese Person und bleibt erhalten.
      </p>
      <ul className="suspect-overview__grid" aria-label="Verdächtige">
        {INVESTIGATION_SUSPECT_IDS.map((suspectId) => {
          const character = getInvestigationSuspectCharacter(suspectId);
          const filled = countFilledTheorySlots(theories[suspectId]);
          return (
            <li key={suspectId}>
              <button
                type="button"
                className="suspect-overview__card"
                data-started={filled > 0}
                onClick={() => onSelectSuspect(suspectId)}
              >
                <span className="suspect-overview__portrait" aria-hidden="true">
                  <img
                    src={character.imageSrc}
                    alt=""
                    className="suspect-overview__portrait-image"
                  />
                </span>
                <span className="suspect-overview__name">
                  {character.displayName}
                </span>
                <span className="suspect-overview__status">
                  {filled > 0
                    ? `${filled} Hinweis${filled === 1 ? '' : 'e'}`
                    : 'Noch leer'}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type SuspectTheoryEditorProps = {
  suspectId: InvestigationSuspectId;
  theories: SuspectTheories;
  evidenceEntries: InvestigationEvidenceDisplay[];
  expandedSections: readonly TheorySectionId[];
  onExpandedSectionsChange: (sections: TheorySectionId[]) => void;
  onOpenPicker: (sectionId: TheorySectionId, slotIndex: number) => void;
  onClearSlot: (sectionId: TheorySectionId, slotIndex: number) => void;
};

export function SuspectTheoryEditor({
  suspectId,
  theories,
  evidenceEntries,
  expandedSections,
  onExpandedSectionsChange,
  onOpenPicker,
  onClearSlot,
}: SuspectTheoryEditorProps) {
  const character = getInvestigationSuspectCharacter(suspectId);
  const theory = theories[suspectId];
  const evidenceById = useMemo(() => {
    const map = new Map<string, InvestigationEvidenceDisplay>();
    for (const entry of evidenceEntries) {
      map.set(entry.id, entry);
    }
    return map;
  }, [evidenceEntries]);

  const toggleSection = (sectionId: TheorySectionId) => {
    if (expandedSections.includes(sectionId)) {
      onExpandedSectionsChange(
        expandedSections.filter((id) => id !== sectionId),
      );
      return;
    }
    onExpandedSectionsChange([...expandedSections, sectionId]);
  };

  return (
    <div className="suspect-theory">
      <div className="suspect-theory__header">
        <span className="suspect-theory__portrait" aria-hidden="true">
          <img
            src={character.imageSrc}
            alt=""
            className="suspect-theory__portrait-image"
          />
        </span>
        <div className="suspect-theory__header-copy">
          <h3 className="suspect-theory__title">{character.displayName}</h3>
          <p className="suspect-theory__subtitle">
            {countFilledTheorySlots(theory)} von {Object.values(theory).flat().length} Plätzen belegt
          </p>
        </div>
      </div>

      <div className="suspect-theory__sections">
        {THEORY_SECTION_DEFINITIONS.map((section) => {
          const expanded = expandedSections.includes(section.id);
          const slots = theory[section.id];

          return (
            <section
              key={section.id}
              className={[
                'suspect-theory__section',
                section.optional ? 'suspect-theory__section--optional' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={section.title}
            >
              <button
                type="button"
                className="suspect-theory__section-toggle"
                aria-expanded={expanded}
                onClick={() => toggleSection(section.id)}
              >
                <span className="suspect-theory__section-heading">
                  {section.title}
                  {section.optional ? ' · optional' : ''}
                </span>
                <span className="suspect-theory__section-hint">
                  {slots.filter(Boolean).length}/{slots.length} {expanded ? '−' : '+'}
                </span>
              </button>
              <p className="suspect-theory__section-prompt">{section.prompt}</p>

              {expanded ? (
                <div className="suspect-theory__slots">
                  {slots.map((evidenceId, slotIndex) => {
                    const assigned = evidenceId
                      ? evidenceById.get(evidenceId)
                      : null;
                    const hasAssignment = evidenceId != null;

                    return (
                      <div
                        key={`${section.id}-${slotIndex}`}
                        className="suspect-theory__slot"
                      >
                        {hasAssignment ? (
                          <>
                            <p className="suspect-theory__slot-title">
                              {assigned?.title ??
                                'Hinweis nicht mehr verfügbar'}
                            </p>
                            {assigned ? (
                              <>
                                <p className="suspect-theory__slot-text">
                                  {assigned.text}
                                </p>
                                <p className="suspect-theory__slot-meta">
                                  Quelle: {formatSources(assigned.sources)}
                                </p>
                              </>
                            ) : (
                              <p className="suspect-theory__slot-meta">
                                Dieser Eintrag ist nicht mehr im Beweiskatalog.
                              </p>
                            )}
                            <div className="suspect-theory__slot-actions">
                              <button
                                type="button"
                                className="investigation-workspace__action"
                                onClick={() =>
                                  onOpenPicker(section.id, slotIndex)
                                }
                              >
                                Ersetzen
                              </button>
                              <button
                                type="button"
                                className="investigation-workspace__action investigation-workspace__action--quiet"
                                onClick={() =>
                                  onClearSlot(section.id, slotIndex)
                                }
                              >
                                Entfernen
                              </button>
                            </div>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="suspect-theory__slot-empty"
                            onClick={() =>
                              onOpenPicker(section.id, slotIndex)
                            }
                          >
                            Hinweis zuweisen
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}

type TheoryEvidencePickerProps = {
  suspectId: InvestigationSuspectId;
  sectionId: TheorySectionId;
  slotIndex: number;
  theories: SuspectTheories;
  evidenceEntries: InvestigationEvidenceDisplay[];
  search: string;
  expandedEvidenceId: string | null;
  onSearchChange: (search: string) => void;
  onExpandedEvidenceIdChange: (id: string | null) => void;
  onAssign: (
    sectionId: TheorySectionId,
    slotIndex: number,
    evidenceId: InvestigationEvidenceDisplay['id'],
  ) => void;
};

export function TheoryEvidencePicker({
  suspectId,
  sectionId,
  slotIndex,
  theories,
  evidenceEntries,
  search,
  expandedEvidenceId,
  onSearchChange,
  onExpandedEvidenceIdChange,
  onAssign,
}: TheoryEvidencePickerProps) {
  const theory = theories[suspectId];
  const currentId = theory[sectionId][slotIndex] ?? null;
  const assignedElsewhere = collectAssignedEvidenceIds(theory, {
    sectionId,
    slotIndex,
  });
  const section = THEORY_SECTION_DEFINITIONS.find(
    (entry) => entry.id === sectionId,
  );
  const character = getInvestigationSuspectCharacter(suspectId);

  const filtered = useMemo(
    () =>
      evidenceEntries.filter((entry) => matchesEvidenceSearch(entry, search)),
    [evidenceEntries, search],
  );

  return (
    <div className="theory-picker">
      <p className="suspect-theory__subtitle">
        {character.displayName}
        {section ? ` · ${section.title}` : ''}
      </p>
      {section ? (
        <p className="suspect-theory__section-prompt">{section.prompt}</p>
      ) : null}

      <label className="theory-picker__search">
        <span className="theory-picker__search-label">Suche</span>
        <input
          type="search"
          className="theory-picker__search-input"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Titel, Text oder Quelle"
          autoComplete="off"
        />
      </label>

      {evidenceEntries.length === 0 ? (
        <p className="investigation-workspace__empty">
          Noch keine Aussagen oder Hinweise entdeckt.
        </p>
      ) : filtered.length === 0 ? (
        <p className="investigation-workspace__empty">
          Keine Treffer für diese Suche.
        </p>
      ) : (
        <ul className="investigation-workspace__list">
          {filtered.map((entry) => {
            const usedElsewhere = assignedElsewhere.has(entry.id);
            const isCurrent = currentId === entry.id;
            const expanded = expandedEvidenceId === entry.id;

            return (
              <li
                key={entry.id}
                className={[
                  'investigation-workspace__card',
                  usedElsewhere ? 'theory-picker__item--used' : '',
                  isCurrent ? 'theory-picker__item--current' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <button
                  type="button"
                  className="investigation-workspace__expand"
                  aria-expanded={expanded}
                  onClick={() =>
                    onExpandedEvidenceIdChange(expanded ? null : entry.id)
                  }
                >
                  <span>
                    <span className="investigation-workspace__card-title">
                      {entry.title}
                    </span>
                    {usedElsewhere ? (
                      <span className="theory-picker__badge">
                        Bereits in dieser Theorie
                      </span>
                    ) : null}
                    {isCurrent ? (
                      <span className="theory-picker__badge theory-picker__badge--current">
                        Aktuell zugewiesen
                      </span>
                    ) : null}
                  </span>
                  <span className="investigation-workspace__expand-hint">
                    {expanded ? 'Weniger' : 'Mehr'}
                  </span>
                </button>

                {expanded ? (
                  <div className="investigation-workspace__expand-body">
                    <p className="investigation-workspace__card-text">
                      {entry.text}
                    </p>
                    <p className="investigation-workspace__card-meta">
                      Quelle: {formatSources(entry.sources)}
                    </p>
                    {usedElsewhere ? (
                      <p className="investigation-workspace__empty">
                        Dieser Hinweis ist bereits einem anderen Platz dieser
                        Theorie zugewiesen.
                      </p>
                    ) : (
                      <button
                        type="button"
                        className="investigation-workspace__action"
                        onClick={() =>
                          onAssign(sectionId, slotIndex, entry.id)
                        }
                      >
                        {isCurrent ? 'Behalten' : 'Zuweisen'}
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="investigation-workspace__card-meta">
                    Quelle: {formatSources(entry.sources)}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
