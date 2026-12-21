import { useLayoutEffect, useRef, useState } from 'react';
import type { AdjustableClockId, ClockOffsetState } from '../data/clockOffsetPuzzle';
import {
  type InvestigationDocumentId,
  type RawTimeRecordId,
} from '../data/investigationDocuments';
import {
  getInvestigationEvidenceDisplay,
  type DiscoveredInvestigationEvidence,
  type InvestigationEvidenceDisplay,
} from '../data/investigationEvidence';
import type { InvestigationCaseContent } from '../data/journal';
import type { MaintenanceIndicatorId } from '../data/maintenanceBox';
import {
  getDiscoveredTechnicalObservations,
  hasTechnicalReconstructionEvidence,
  type TechnicalReconstructionDraft,
  type TechnicalReconstructionFieldId,
} from '../data/technicalReconstruction';
import {
  areAllTimelineSourcesDiscovered,
  getDiscoveredTimelineEvents,
  type TimelineDraft,
  type TimelineEventId,
} from '../data/timelineReconstruction';
import {
  getSuspectLocationGuidance,
  isSuspectPresentInScene,
} from '../data/confrontationDialogues';
import {
  getInvestigationSuspectCharacter,
  type InvestigationSuspectId,
  type SuspectTheories,
  type TheorySectionId,
} from '../data/suspectTheories';
import { ClockOffsetOverlay } from './ClockOffsetOverlay';
import { CaseIllustration, CaseOverview } from './CaseOverview';
import './case-sections.css';
import { InvestigationDocumentView } from './InvestigationDocumentView';
import { TimelineOverlay, type TimelinePositions } from './TimelineOverlay';
import { TechnicalReconstructionOverlay } from './TechnicalReconstructionOverlay';
import {
  SuspectOverview,
  SuspectTheoryEditor,
  TheoryEvidencePicker,
} from './SuspectTheoryViews';

type HomeScrollState = { scrollTop: number };

type EvidenceViewState = {
  group: 'documents' | 'observations' | 'evidenceEntries';
  scrollTop: number;
  expandedDocumentId: InvestigationDocumentId | null;
};

type TemporalHubState = { scrollTop: number };

type PuzzleViewState = {
  scrollTop: number;
  documentsExpanded: boolean;
};

type SuspectsViewState = { scrollTop: number };

type TheoryViewState = {
  suspectId: InvestigationSuspectId;
  scrollTop: number;
  expandedSections: TheorySectionId[];
};

type PickerViewState = {
  suspectId: InvestigationSuspectId;
  sectionId: TheorySectionId;
  slotIndex: number;
  theoryScrollTop: number;
  expandedSections: TheorySectionId[];
  search: string;
  expandedEvidenceId: string | null;
  scrollTop: number;
};

type DocumentReturnTarget =
  | { screen: 'evidence'; state: EvidenceViewState }
  | { screen: 'clock'; state: PuzzleViewState }
  | { screen: 'timeline'; state: PuzzleViewState }
  | { screen: 'technical'; state: PuzzleViewState };

type DocumentViewState = {
  documentId: InvestigationDocumentId;
  returnTo: DocumentReturnTarget;
  scrollTop: number;
};

type InvestigationScreen =
  | { screen: 'home'; state: HomeScrollState }
  | { screen: 'evidence'; state: EvidenceViewState }
  | { screen: 'temporal'; state: TemporalHubState }
  | { screen: 'clock'; state: PuzzleViewState }
  | { screen: 'timeline'; state: PuzzleViewState }
  | { screen: 'technical'; state: PuzzleViewState }
  | { screen: 'suspects'; state: SuspectsViewState }
  | { screen: 'theory'; state: TheoryViewState }
  | { screen: 'picker'; state: PickerViewState }
  | { screen: 'document'; state: DocumentViewState };

const DEFAULT_THEORY_SECTIONS: TheorySectionId[] = [
  'opportunity',
  'access',
  'cause',
  'connection',
  'contradiction',
];

function formatSources(sources: string[]): string {
  return sources.join(', ');
}

function EvidenceList({
  entries,
  emptyText,
}: {
  entries: InvestigationEvidenceDisplay[];
  emptyText: string;
}) {
  if (entries.length === 0) {
    return <p className="investigation-workspace__empty">{emptyText}</p>;
  }

  return (
    <ul className="investigation-workspace__list">
      {entries.map((entry) => (
        <li key={entry.id} className="investigation-workspace__card">
          <p className="investigation-workspace__card-title">{entry.title}</p>
          <p className="investigation-workspace__card-text">{entry.text}</p>
          <p className="investigation-workspace__card-meta">
            Quelle: {formatSources(entry.sources)}
          </p>
        </li>
      ))}
    </ul>
  );
}

type InvestigationWorkspaceProps = {
  investigationCase: InvestigationCaseContent;
  investigationEvidence: DiscoveredInvestigationEvidence[];
  discoveredInvestigationDocuments: readonly InvestigationDocumentId[];
  discoveredRawTimeRecords: readonly RawTimeRecordId[];
  suspectTheories: SuspectTheories;
  clockOffsets: ClockOffsetState;
  clockOffsetSolved: boolean;
  clockOffsetFeedback: string | null;
  timelineDraft: TimelineDraft;
  timelineSolved: boolean;
  timelineFeedback: string | null;
  technicalDraft: TechnicalReconstructionDraft;
  technicalSolved: boolean;
  technicalFeedback: string | null;
  onClose: () => void;
  onDiscoverDocument: (documentId: InvestigationDocumentId) => void;
  onEnterClockView: () => void;
  onEnterTimelineView: () => void;
  onEnterTechnicalView: () => void;
  onStepClockOffset: (clockId: AdjustableClockId, direction: -1 | 1) => void;
  onResetClockOffsets: () => void;
  onSubmitClockOffsetPuzzle: () => void;
  onSelectTimelineTime: (
    eventId: TimelineEventId,
    minutes: number | null,
  ) => void;
  onResetTimelineDraft: () => void;
  onSubmitTimelinePuzzle: () => void;
  onSelectTechnicalField: (
    fieldId: TechnicalReconstructionFieldId,
    value: string,
  ) => void;
  onToggleTechnicalEvidence: (
    fieldId: TechnicalReconstructionFieldId,
    indicatorId: MaintenanceIndicatorId,
  ) => void;
  onResetTechnicalDraft: () => void;
  onSubmitTechnicalPuzzle: () => void;
  onAssignSuspectTheoryEvidence: (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
    evidenceId: InvestigationEvidenceDisplay['id'],
  ) => void;
  onClearSuspectTheoryEvidence: (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
  ) => void;
  focusSuspectId?: InvestigationSuspectId | null;
  confrontationActive?: boolean;
  confessionCompleted?: boolean;
  currentSceneId: string;
  onEnableConfrontation: (suspectId: InvestigationSuspectId) => void;
  onSubmitConfrontation: (suspectId: InvestigationSuspectId) => void;
};

export function InvestigationWorkspace({
  investigationCase,
  investigationEvidence,
  discoveredInvestigationDocuments,
  discoveredRawTimeRecords,
  suspectTheories,
  clockOffsets,
  clockOffsetSolved,
  clockOffsetFeedback,
  timelineDraft,
  timelineSolved,
  timelineFeedback,
  technicalDraft,
  technicalSolved,
  technicalFeedback,
  onClose,
  onDiscoverDocument,
  onEnterClockView,
  onEnterTimelineView,
  onEnterTechnicalView,
  onStepClockOffset,
  onResetClockOffsets,
  onSubmitClockOffsetPuzzle,
  onSelectTimelineTime,
  onResetTimelineDraft,
  onSubmitTimelinePuzzle,
  onSelectTechnicalField,
  onToggleTechnicalEvidence,
  onResetTechnicalDraft,
  onSubmitTechnicalPuzzle,
  onAssignSuspectTheoryEvidence,
  onClearSuspectTheoryEvidence,
  focusSuspectId = null,
  confrontationActive = false,
  confessionCompleted = false,
  currentSceneId,
  onEnableConfrontation,
  onSubmitConfrontation,
}: InvestigationWorkspaceProps) {
  const [nav, setNav] = useState<InvestigationScreen>(() =>
    focusSuspectId
      ? {
          screen: 'theory',
          state: {
            suspectId: focusSuspectId,
            scrollTop: 0,
            expandedSections: DEFAULT_THEORY_SECTIONS,
          },
        }
      : { screen: 'home', state: { scrollTop: 0 } },
  );
  const [locationGuidance, setLocationGuidance] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const restoreScrollTopRef = useRef(0);
  const suspectsScroll = useRef(0);
  const technicalSheet = useRef(0);
  const timelinePositions = useRef<TimelinePositions>({ events: 0, preview: 0, documents: 0 });

  const technicalEvidenceGranted = hasTechnicalReconstructionEvidence(
    investigationEvidence,
  );
  const technicalObservations = getDiscoveredTechnicalObservations(
    investigationEvidence,
  );
  const discoveredTimelineEvents = getDiscoveredTimelineEvents(
    discoveredRawTimeRecords,
    investigationEvidence,
  );
  const timelineSourcesReady = areAllTimelineSourcesDiscovered(
    discoveredRawTimeRecords,
    investigationEvidence,
  );
  const witnessObservations = getInvestigationEvidenceDisplay(
    investigationEvidence,
  ).filter(
    (entry) =>
      entry.id === 'obs-tower-figure-0002' ||
      entry.id === 'obs-cafe-detective-departure',
  );

  const usesParentScroll =
    nav.screen === 'home' ||
    nav.screen === 'evidence' ||
    nav.screen === 'temporal' ||
    nav.screen === 'suspects' ||
    nav.screen === 'theory' ||
    nav.screen === 'picker' ||
    nav.screen === 'document';

  useLayoutEffect(() => {
    if (!usesParentScroll) {
      return;
    }
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    node.scrollTop = restoreScrollTopRef.current;
  }, [nav.screen, usesParentScroll, nav.screen === 'theory' ? nav.state.suspectId : null, nav.screen === 'document' ? nav.state.documentId : null, nav.screen === 'picker' ? `${nav.state.suspectId}-${nav.state.sectionId}-${nav.state.slotIndex}` : null]);

  const captureParentScroll = () => scrollRef.current?.scrollTop ?? 0;

  const goHome = (scrollTop = 0) => {
    restoreScrollTopRef.current = scrollTop;
    setNav({ screen: 'home', state: { scrollTop } });
  };

  const openDocumentView = (
    documentId: InvestigationDocumentId,
    returnTo: DocumentReturnTarget,
  ) => {
    onDiscoverDocument(documentId);
    restoreScrollTopRef.current = 0;
    setNav({
      screen: 'document',
      state: { documentId, returnTo, scrollTop: 0 },
    });
  };

  const titleForScreen = (): string => {
    switch (nav.screen) {
      case 'home':
        return investigationCase.title;
      case 'evidence':
        return 'Beweismaterial';
      case 'temporal':
        return 'Zeitliche Rekonstruktion';
      case 'clock':
        return 'Uhrabweichungen';
      case 'timeline':
        return 'Zeitleiste';
      case 'technical':
        return 'Technische Rekonstruktion';
      case 'suspects':
        return 'Verdächtige';
      case 'theory':
        return 'Theorie';
      case 'picker':
        return 'Hinweis wählen';
      case 'document':
        return 'Fallakte';
      default:
        return investigationCase.title;
    }
  };

  const handleBack = () => {
    switch (nav.screen) {
      case 'home':
        onClose();
        return;
      case 'evidence':
      case 'temporal':
      case 'technical':
      case 'suspects':
        goHome(0);
        return;
      case 'clock':
      case 'timeline':
        restoreScrollTopRef.current = 0;
        setNav({ screen: 'temporal', state: { scrollTop: 0 } });
        return;
      case 'theory':
        restoreScrollTopRef.current = suspectsScroll.current;
        setNav({ screen: 'suspects', state: { scrollTop: suspectsScroll.current } });
        return;
      case 'picker': {
        const theoryState: TheoryViewState = {
          suspectId: nav.state.suspectId,
          scrollTop: nav.state.theoryScrollTop,
          expandedSections: nav.state.expandedSections,
        };
        restoreScrollTopRef.current = theoryState.scrollTop;
        setNav({ screen: 'theory', state: theoryState });
        return;
      }
      case 'document': {
        const { returnTo } = nav.state;
        restoreScrollTopRef.current =
          returnTo.screen === 'evidence' ||
          returnTo.screen === 'clock' ||
          returnTo.screen === 'timeline' ||
          returnTo.screen === 'technical'
            ? returnTo.state.scrollTop
            : 0;
        setNav({ screen: returnTo.screen, state: returnTo.state } as InvestigationScreen);
        return;
      }
      default:
        goHome(0);
    }
  };

  return (
    <div
      className="investigation-workspace"
      data-screen={nav.screen}
      role="dialog"
      aria-modal="true"
      aria-label={investigationCase.title}
    >
      {nav.screen === 'home' ? (
        <button type="button" className="case-close" onClick={onClose} aria-label="Fallakte schließen">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      ) : (
        <header className="investigation-workspace__header">
          <div className="investigation-workspace__header-start">
            <button
              type="button"
              className="investigation-workspace__back"
              aria-label="Zurück"
              onClick={handleBack}
            >
              <span aria-hidden="true">‹</span>
            </button>
          </div>
          <h2 className="investigation-workspace__title">{titleForScreen()}</h2>
          <div className="investigation-workspace__header-end">
            <button
              type="button"
              className="investigation-workspace__close"
              onClick={onClose}
              aria-label="Fallakte schließen"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </header>
      )}

      {usesParentScroll ? (
        <div
          ref={scrollRef}
          className="investigation-workspace__scroll"
          onScroll={(event) => {
            const scrollTop = event.currentTarget.scrollTop;
            setNav((current) => {
              if (
                current.screen === 'home' ||
                current.screen === 'evidence' ||
                current.screen === 'temporal' ||
                current.screen === 'suspects' ||
                current.screen === 'theory' ||
                current.screen === 'picker' ||
                current.screen === 'document'
              ) {
                return {
                  ...current,
                  state: { ...current.state, scrollTop },
                } as InvestigationScreen;
              }
              return current;
            });
          }}
        >
          {nav.screen === 'home' ? (
            <CaseOverview
              title={investigationCase.title}
              documents={investigationCase.documents.length}
              theories={suspectTheories}
              temporalDone={clockOffsetSolved && timelineSolved}
              technicalDone={technicalSolved}
              onOpen={(screen) => {
                restoreScrollTopRef.current = 0;
                if (screen === 'technical') {
                  technicalSheet.current = 0;
                  onEnterTechnicalView();
                  setNav({ screen, state: { scrollTop: 0, documentsExpanded: false } });
                } else if (screen === 'evidence') {
                  setNav({ screen, state: { group: 'documents', scrollTop: 0, expandedDocumentId: null } });
                } else {
                  setNav({ screen, state: { scrollTop: 0 } });
                }
              }}
            />
          ) : null}

          {nav.screen === 'evidence' ? (
            <div className="investigation-workspace__section-stack">
              <div className="case-register" role="group" aria-label="Beweismaterial anzeigen">
                {([
                  ['documents', 'Unterlagen'],
                  ['observations', 'Beobachtungen'],
                  ['evidenceEntries', 'Hinweise'],
                ] as const).map(([group, label]) => (
                  <button
                    key={group}
                    type="button"
                    aria-pressed={nav.state.group === group}
                    onClick={() => {
                      scrollRef.current?.scrollTo(0, 0);
                      setNav({ screen: 'evidence', state: { ...nav.state, group, scrollTop: 0 } });
                    }}
                  >
                    {label}
                    <span>{investigationCase[group].length}</span>
                  </button>
                ))}
              </div>
              <section aria-label="Unterlagen" hidden={nav.state.group !== 'documents'}>
                <h3 className="investigation-workspace__section-title">
                  Unterlagen
                </h3>
                {investigationCase.documents.length > 0 ? (
                  <ul className="investigation-workspace__list">
                    {investigationCase.documents.map((doc) => {
                      const expanded =
                        nav.state.expandedDocumentId === doc.id;
                      return (
                        <li
                          key={doc.id}
                          className="investigation-workspace__card"
                        >
                          <button
                            type="button"
                            className="investigation-workspace__expand"
                            aria-expanded={expanded}
                            onClick={() =>
                              setNav({
                                screen: 'evidence',
                                state: {
                                  ...nav.state,
                                  expandedDocumentId: expanded
                                    ? null
                                    : doc.id,
                                },
                              })
                            }
                          >
                            <span className="investigation-workspace__card-title">
                              {doc.title}
                            </span>
                            <span className="investigation-workspace__expand-hint">
                              {expanded ? 'Weniger' : 'Mehr'}
                            </span>
                          </button>
                          {expanded ? (
                            <div className="investigation-workspace__expand-body">
                              <p className="investigation-workspace__card-text">
                                {doc.summary}
                              </p>
                              {doc.clockBasis ? (
                                <p className="investigation-workspace__card-meta">
                                  Zeitbasis: {doc.clockBasis}
                                </p>
                              ) : null}
                              <p className="investigation-workspace__card-meta">
                                Quelle: {doc.source}
                              </p>
                              <button
                                type="button"
                                className="investigation-workspace__action"
                                onClick={() =>
                                  openDocumentView(doc.id, {
                                    screen: 'evidence',
                                    state: {
                                      ...nav.state,
                                      scrollTop: captureParentScroll(),
                                    },
                                  })
                                }
                              >
                                Lesen
                              </button>
                            </div>
                          ) : (
                            <p className="investigation-workspace__card-meta">
                              Quelle: {doc.source}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="investigation-workspace__empty">
                    Noch keine Unterlagen gelesen.
                  </p>
                )}
              </section>

              <section aria-label="Beobachtungen" hidden={nav.state.group !== 'observations'}>
                <h3 className="investigation-workspace__section-title">
                  Beobachtungen
                </h3>
                <EvidenceList
                  entries={investigationCase.observations}
                  emptyText="Noch keine Beobachtungen notiert."
                />
              </section>

              <section aria-label="Aussagen und Hinweise" hidden={nav.state.group !== 'evidenceEntries'}>
                <h3 className="investigation-workspace__section-title">
                  Aussagen und Hinweise
                </h3>
                <EvidenceList
                  entries={investigationCase.evidenceEntries}
                  emptyText="Noch keine Aussagen oder Hinweise notiert."
                />
              </section>
            </div>
          ) : null}

          {nav.screen === 'temporal' ? (
            <div className="investigation-workspace__section-stack">
              <div className="case-timepiece">
                <CaseIllustration section="temporal" />
              </div>
              <p className="investigation-workspace__lede">
                Rekonstruiere zuerst die Abweichungen der Dorfuhren und ordne
                danach die Ereignisse der Unfallnacht zeitlich zu.
              </p>
              <div className="investigation-workspace__action-stack">
                <button
                  type="button"
                  className="investigation-workspace__action investigation-workspace__action--block"
                  onClick={() => {
                    onEnterClockView();
                    setNav({
                      screen: 'clock',
                      state: {
                        scrollTop: 0,
                        documentsExpanded: false,
                      },
                    });
                  }}
                >
                  <span className="case-step" aria-hidden="true">I</span>
                  {clockOffsetSolved
                    ? 'Uhrabweichungen ansehen'
                    : 'Uhrabweichungen rekonstruieren'}
                </button>
                {clockOffsetSolved ? (
                  <button
                    type="button"
                    className="investigation-workspace__action investigation-workspace__action--block"
                    onClick={() => {
                      onEnterTimelineView();
                      timelinePositions.current = { events: 0, preview: 0, documents: 0 };
                      setNav({
                        screen: 'timeline',
                        state: {
                          scrollTop: 0,
                          documentsExpanded: false,
                        },
                      });
                    }}
                  >
                    <span className="case-step" aria-hidden="true">II</span>
                    {timelineSolved
                      ? 'Zeitleiste ansehen'
                      : 'Zeitleiste rekonstruieren'}
                  </button>
                ) : (
                  <div className="case-time-locked">
                    <span className="case-step" aria-hidden="true">II</span>
                    <span>Zeitleiste<small>Nach den Uhrabweichungen verfügbar</small></span>
                  </div>
                )}
              </div>
              {clockOffsetSolved ? (
                <p className="investigation-workspace__card-meta">
                  Alle Zeitabweichungen sind schlüssig rekonstruiert.
                </p>
              ) : null}
              {timelineSolved ? (
                <p className="investigation-workspace__card-meta">
                  Alle Ereignisse wurden zeitlich korrekt rekonstruiert.
                </p>
              ) : null}
            </div>
          ) : null}

          {nav.screen === 'suspects' ? (
            <SuspectOverview
              theories={suspectTheories}
              onSelectSuspect={(suspectId) => {
                suspectsScroll.current = captureParentScroll();
                restoreScrollTopRef.current = 0;
                setLocationGuidance(null);
                setNav({
                  screen: 'theory',
                  state: {
                    suspectId,
                    scrollTop: 0,
                    expandedSections: DEFAULT_THEORY_SECTIONS,
                  },
                });
              }}
            />
          ) : null}

          {nav.screen === 'theory' ? (
            <>
              <SuspectTheoryEditor
                suspectId={nav.state.suspectId}
                theories={suspectTheories}
                evidenceEntries={investigationCase.evidenceEntries}
                expandedSections={nav.state.expandedSections}
                onExpandedSectionsChange={(sections) =>
                  setNav({
                    screen: 'theory',
                    state: { ...nav.state, expandedSections: sections },
                  })
                }
                onOpenPicker={(sectionId, slotIndex) => {
                  setNav({
                    screen: 'picker',
                    state: {
                      suspectId: nav.state.suspectId,
                      sectionId,
                      slotIndex,
                      theoryScrollTop: captureParentScroll(),
                      expandedSections: nav.state.expandedSections,
                      search: '',
                      expandedEvidenceId: null,
                      scrollTop: 0,
                    },
                  });
                  restoreScrollTopRef.current = 0;
                }}
                onClearSlot={(sectionId, slotIndex) =>
                  onClearSuspectTheoryEvidence(
                    nav.state.suspectId,
                    sectionId,
                    slotIndex,
                  )
                }
              />
              {!confessionCompleted ? (
                <div className="investigation-workspace__action-stack">
                  {confrontationActive &&
                  (focusSuspectId == null ||
                    focusSuspectId === nav.state.suspectId) ? (
                    <button
                      type="button"
                      className="investigation-workspace__action investigation-workspace__action--block"
                      onClick={() =>
                        onSubmitConfrontation(nav.state.suspectId)
                      }
                    >
                      Argumentation vorbringen
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="investigation-workspace__action investigation-workspace__action--block"
                      onClick={() => {
                        const suspectId = nav.state.suspectId;
                        if (isSuspectPresentInScene(suspectId, currentSceneId)) {
                          setLocationGuidance(null);
                          onEnableConfrontation(suspectId);
                          return;
                        }
                        const guidance = getSuspectLocationGuidance(suspectId);
                        setLocationGuidance(
                          `Du findest ${guidance.characterName} in: ${guidance.sceneName}.`,
                        );
                      }}
                    >
                      {`${getInvestigationSuspectCharacter(nav.state.suspectId).displayName} konfrontieren`}
                    </button>
                  )}
                  {locationGuidance &&
                  (!focusSuspectId ||
                    focusSuspectId === nav.state.suspectId) ? (
                    <p className="investigation-workspace__lede">
                      {locationGuidance}
                    </p>
                  ) : null}
                </div>
              ) : (
                <p className="investigation-workspace__card-meta">
                  Der Fall ist abgeschlossen. Die Theorien bleiben als Archiv
                  einsehbar.
                </p>
              )}
            </>
          ) : null}

          {nav.screen === 'picker' ? (
            <TheoryEvidencePicker
              suspectId={nav.state.suspectId}
              sectionId={nav.state.sectionId}
              slotIndex={nav.state.slotIndex}
              theories={suspectTheories}
              evidenceEntries={investigationCase.evidenceEntries}
              search={nav.state.search}
              expandedEvidenceId={nav.state.expandedEvidenceId}
              onSearchChange={(search) =>
                setNav({
                  screen: 'picker',
                  state: { ...nav.state, search },
                })
              }
              onExpandedEvidenceIdChange={(expandedEvidenceId) =>
                setNav({
                  screen: 'picker',
                  state: { ...nav.state, expandedEvidenceId },
                })
              }
              onAssign={(sectionId, slotIndex, evidenceId) => {
                onAssignSuspectTheoryEvidence(
                  nav.state.suspectId,
                  sectionId,
                  slotIndex,
                  evidenceId,
                );
                restoreScrollTopRef.current = nav.state.theoryScrollTop;
                setNav({
                  screen: 'theory',
                  state: {
                    suspectId: nav.state.suspectId,
                    scrollTop: nav.state.theoryScrollTop,
                    expandedSections: nav.state.expandedSections,
                  },
                });
              }}
            />
          ) : null}

          {nav.screen === 'document' ? (
            <InvestigationDocumentView documentId={nav.state.documentId} />
          ) : null}
        </div>
      ) : (
        <div className="investigation-workspace__embed">
          {nav.screen === 'technical' && (
            <div className="case-workshop">
              <CaseIllustration section="technical" />
              <span>Werkstattprotokoll</span>
            </div>
          )}
          {nav.screen === 'clock' ? (
            <ClockOffsetOverlay
              embedded
              offsets={clockOffsets}
              solved={clockOffsetSolved}
              feedback={clockOffsetFeedback}
              discoveredDocumentIds={discoveredInvestigationDocuments}
              documentsExpanded={nav.state.documentsExpanded}
              scrollTop={nav.state.scrollTop}
              onClose={handleBack}
              onStepOffset={onStepClockOffset}
              onResetOffsets={onResetClockOffsets}
              onSubmit={onSubmitClockOffsetPuzzle}
              onOpenDocument={(documentId) =>
                openDocumentView(documentId, {
                  screen: 'clock',
                  state: {
                    ...nav.state,
                    scrollTop: nav.state.scrollTop,
                  },
                })
              }
              onDocumentsExpandedChange={(documentsExpanded) =>
                setNav({
                  screen: 'clock',
                  state: { ...nav.state, documentsExpanded },
                })
              }
              onScrollTopChange={(scrollTop) =>
                setNav({
                  screen: 'clock',
                  state: { ...nav.state, scrollTop },
                })
              }
            />
          ) : null}

          {nav.screen === 'timeline' ? (
            <TimelineOverlay
              embedded
              savedPositions={timelinePositions}
              draft={timelineDraft}
              solved={timelineSolved}
              feedback={timelineFeedback}
              discoveredEvents={discoveredTimelineEvents}
              allSourcesDiscovered={timelineSourcesReady}
              discoveredDocumentIds={discoveredInvestigationDocuments}
              witnessObservations={witnessObservations}
              documentsExpanded={nav.state.documentsExpanded}
              scrollTop={nav.state.scrollTop}
              onClose={handleBack}
              onSelectTime={onSelectTimelineTime}
              onResetDraft={onResetTimelineDraft}
              onSubmit={onSubmitTimelinePuzzle}
              onOpenDocument={(documentId) =>
                openDocumentView(documentId, {
                  screen: 'timeline',
                  state: {
                    ...nav.state,
                    scrollTop: nav.state.scrollTop,
                  },
                })
              }
              onDocumentsExpandedChange={(documentsExpanded) =>
                setNav({
                  screen: 'timeline',
                  state: { ...nav.state, documentsExpanded },
                })
              }
              onScrollTopChange={(scrollTop) =>
                setNav({
                  screen: 'timeline',
                  state: { ...nav.state, scrollTop },
                })
              }
            />
          ) : null}

          {nav.screen === 'technical' ? (
            <TechnicalReconstructionOverlay
              embedded
              savedSheet={technicalSheet}
              draft={technicalDraft}
              solved={technicalSolved}
              evidenceGranted={technicalEvidenceGranted}
              feedback={technicalFeedback}
              observations={technicalObservations}
              discoveredDocumentIds={discoveredInvestigationDocuments}
              documentsExpanded={nav.state.documentsExpanded}
              scrollTop={nav.state.scrollTop}
              onClose={handleBack}
              onSelectField={onSelectTechnicalField}
              onToggleEvidence={onToggleTechnicalEvidence}
              onResetDraft={onResetTechnicalDraft}
              onSubmit={onSubmitTechnicalPuzzle}
              onOpenDocument={(documentId) =>
                openDocumentView(documentId, {
                  screen: 'technical',
                  state: {
                    ...nav.state,
                    scrollTop: nav.state.scrollTop,
                  },
                })
              }
              onDocumentsExpandedChange={(documentsExpanded) =>
                setNav({
                  screen: 'technical',
                  state: { ...nav.state, documentsExpanded },
                })
              }
              onScrollTopChange={(scrollTop) =>
                setNav({
                  screen: 'technical',
                  state: { ...nav.state, scrollTop },
                })
              }
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
