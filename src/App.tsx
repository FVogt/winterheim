import { useEffect, useState } from 'react';
import { publicUrl } from './assets/publicUrl';
import { CompletionScreen } from './components/CompletionScreen';
import { GameScreen } from './components/GameScreen';
import { IntroScreen } from './components/IntroScreen';
import { TitleScreen } from './components/TitleScreen';
import type { MapLocationDefinition } from './data/map';
import { isPostMidnightTravelLocked } from './data/midnight';
import { useGameState } from './game/useGameState';

type AppPhase = 'title' | 'intro' | 'game' | 'explore';

function App() {
  const [phase, setPhase] = useState<AppPhase>('title');
  /** Presentation-only cabin fade when leaving intro; never gates gameplay. */
  const [introExitVisible, setIntroExitVisible] = useState(false);

  useEffect(() => {
    if (!introExitVisible) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reducedMotion) {
      setIntroExitVisible(false);
      return;
    }

    // DOM cleanup only — gameplay already active; never blocks progression.
    const timeoutId = window.setTimeout(() => {
      setIntroExitVisible(false);
    }, 900);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [introExitVisible]);
  const {
    progress,
    currentScene,
    hasStartedGame,
    selectedItemId,
    inspectionText,
    inspectionAction,
    inspectionSecondaryAction,
    activeOverlay,
    chestWheels,
    chestFeedback,
    doorDigits,
    doorFeedback,
    combinationFeedback,
    orderFeedback,
    pickupFeedback,
    pickupPuzzleClues,
    routePuzzleClues,
    deductionFeedback,
    routeFeedback,
    contactPlateFeedback,
    clockOffsetFeedback,
    clockOffsetDocumentsExpanded,
    clockOffsetScrollTop,
    setClockOffsetDocumentsExpanded,
    setClockOffsetScrollTop,
    maintenanceBoxFeedback,
    maintenanceBoxScrollTop,
    setMaintenanceBoxScrollTop,
    timelineFeedback,
    timelineDocumentsExpanded,
    timelineScrollTop,
    setTimelineDocumentsExpanded,
    setTimelineScrollTop,
    technicalFeedback,
    technicalDocumentsExpanded,
    technicalScrollTop,
    setTechnicalDocumentsExpanded,
    setTechnicalScrollTop,
    activeHintGroup,
    revealedHintCount,
    dialogueShowFirstExchange,
    activeDialogueTopicId,
    storySequenceLineIndex,
    beginNewAdventure,
    completeIntro,
    completeVillageIntro,
    prepareGameEntry,
    activateHotspot,
    toggleInventoryItem,
    openInventory,
    useInventoryItemFromOverlay,
    combineInventoryItems,
    clearCombinationFeedback,
    grantDevSampleItems,
    runInspectionAction,
    closeOverlay,
    openHints,
    openJournal,
    openMap,
    travelToMapLocation,
    revealNextHint,
    stepChestWheel,
    tryOpenChest,
    openDocument,
    openDocumentFromLetterTray,
    openClockTowerNoteFromDesk,
    openInvestigationDocumentFromFolder,
    openInvestigation,
    closeInvestigationToJournal,
    discoverInvestigationDocument,
    prepareInvestigationClockView,
    prepareInvestigationTimelineView,
    prepareInvestigationTechnicalView,
    openInvestigationDocumentFromClockOffset,
    openInvestigationDocumentFromTimeline,
    openInvestigationDocumentFromTechnical,
    enterDoorDigit,
    backspaceDoorDigit,
    tryOpenDoor,
    leaveCabin,
    continueNpcIntro,
    selectDialogueTopic,
    selectDeductionSuspect,
    toggleDeductionEvidence,
    clearDeductionEvidence,
    submitDeduction,
    selectRouteNode,
    undoRouteNode,
    resetRouteDraft,
    submitRouteReconstruction,
    submitGearOrder,
    assignPickupPerson,
    cyclePickupScratch,
    acceptPickupScratch,
    submitPickupList,
    completeChapterTransition,
    advanceStorySequence,
    openStorySequenceReplay,
    collectSecondLetterHalfFromCabinet,
    collectBrassStencilFromCabinet,
    rotateFloorPlanStencil,
    removeFloorPlanStencil,
    placeFloorPlanStencil,
    revealTavernSymbolLock,
    stepTavernSymbolLock,
    confirmTavernSymbolLock,
    swapContactPlate,
    rotateContactPlate,
    submitContactPlatePuzzle,
    openContactPlatePuzzleForDevReplay,
    stepClockOffsetValue,
    resetClockOffsets,
    submitClockOffsetPuzzle,
    selectTimelineTime,
    resetTimelineDraft,
    submitTimelinePuzzle,
    selectTechnicalReconstructionField,
    toggleTechnicalReconstructionEvidence,
    resetTechnicalReconstructionDraft,
    submitTechnicalReconstructionPuzzle,
    assignSuspectTheoryEvidence,
    clearSuspectTheoryEvidence,
    evaluateTheoryConfrontation,
    enableInvestigationConfrontation,
    submitSuspectConfrontation,
    activateMaintenanceBoxCover,
    inspectMaintenanceEventStrip,
    inspectMaintenanceIndicator,
    inspectMaintenanceKeySocket,
    takeMetalFragmentFromMaintenanceBox,
    takeLeftHeartHalfFromMaintenanceBox,
    activateEmergencyReleaseMechanism,
    stepEmergencyReleaseWheel,
    undoEmergencyReleaseMove,
    resetEmergencyReleasePuzzle,
    submitEmergencyReleasePuzzle,
    openEmergencyReleaseInstructions,
    emergencyReleaseFeedback,
    christmasClockFeedback,
    activateChristmasClockSocket,
    openRhythmMechanism,
    rhythmFeedback,
    selectedRhythmGeneratorId,
    selectRhythmGenerator,
    moveRhythmGenerator,
    resetRhythmMechanism,
    submitRhythmMechanism,
    canMoveRhythmLeft,
    canMoveRhythmRight,
    fifthSocketFeedback,
    setFifthSocketLeverPosition,
    submitFifthSocketLever,
    openClockTowerNoteFromFifthSocket,
    startChristmasClockTime,
    socketVLabel,
    socketVCaption,
    centralClockDisplay,
    openWinterheimMessage,
    continueWinterheimMessage,
    resetProgress,
  } = useGameState();

  const enterGame = (resuming = false) => {
    prepareGameEntry(resuming);
    setPhase('game');
  };

  const handleBegin = () => {
    beginNewAdventure();
    setPhase('intro');
  };

  const handleContinue = () => {
    if (!progress.flags.introCompleted) {
      setPhase('intro');
      return;
    }

    enterGame(true);
  };

  const handleNewGame = () => {
    const confirmed = window.confirm(
      'Neues Spiel starten und den bisherigen Fortschritt löschen?',
    );

    if (!confirmed) {
      return;
    }

    beginNewAdventure();
    setPhase('intro');
  };

  const handleLookAround = () => {
    completeIntro();
    setIntroExitVisible(true);
    enterGame();
  };

  const handleTravel = (location: MapLocationDefinition) => {
    if (!location.sceneId) {
      return;
    }

    travelToMapLocation(location.sceneId);
  };

  if (phase === 'title') {
    return (
      <TitleScreen
        hasStartedGame={hasStartedGame}
        onBegin={handleBegin}
        onContinue={handleContinue}
        onNewGame={handleNewGame}
      />
    );
  }

  if (phase === 'intro') {
    return <IntroScreen onLookAround={handleLookAround} />;
  }

  if (progress.flags.gameCompleted && phase !== 'explore') {
    return (
      <CompletionScreen
        onExplore={() => {
          if (progress.sceneId === 'clock-tower') {
            travelToMapLocation('village-square');
          } else {
            prepareGameEntry();
          }
          setPhase('explore');
        }}
        onReturnToTitle={() => setPhase('title')}
      />
    );
  }

  return (
    <>
      {introExitVisible ? (
        <div
          className="intro-exit-transition"
          aria-hidden="true"
          onAnimationEnd={() => setIntroExitVisible(false)}
        >
          <img
            className="intro-exit-transition__art"
            src={publicUrl('scenes/start-cabin.png')}
            alt=""
            draggable={false}
          />
        </div>
      ) : null}
      <div className="app-shell">
      <GameScreen
        scene={currentScene}
        chapter={progress.chapter}
        showClock={progress.flags.cabinCompleted}
        clockTime={centralClockDisplay}
        mapUnlocked={
          progress.flags.cabinCompleted && !isPostMidnightTravelLocked(progress.flags)
        }
        journalUnlocked={progress.flags.cabinCompleted}
        progressFlags={progress.flags}
        discussedDialogueTopics={progress.discussedDialogueTopics}
        investigationEvidence={progress.investigationEvidence}
        discoveredInvestigationDocuments={
          progress.discoveredInvestigationDocuments
        }
        discoveredClockTowerNotes={progress.discoveredClockTowerNotes}
        inspectionText={inspectionText}
        inspectionAction={inspectionAction}
        inspectionSecondaryAction={inspectionSecondaryAction}
        inventory={progress.inventory}
        selectedItemId={selectedItemId}
        installedMemories={progress.installedMemories}
        rhythmStarts={progress.rhythmStarts}
        fifthSocketLever={progress.fifthSocketLever}
        activeOverlay={activeOverlay}
        chestWheels={chestWheels}
        chestFeedback={chestFeedback}
        chestSolved={progress.flags.chestSolved}
        crankTaken={progress.flags.crankTaken}
        doorUnlocked={progress.flags.doorUnlocked}
        doorDigits={doorDigits}
        doorFeedback={doorFeedback}
        activeHintGroup={activeHintGroup}
        revealedHintCount={revealedHintCount}
        dialogueShowFirstExchange={dialogueShowFirstExchange}
        activeDialogueTopicId={activeDialogueTopicId}
        storySequenceLineIndex={storySequenceLineIndex}
        combinationFeedback={combinationFeedback}
        orderFeedback={orderFeedback}
        pickupFeedback={pickupFeedback}
        pickupAssignments={progress.pickupAssignments}
        pickupScratchpad={progress.pickupScratchpad}
        pickupPuzzleClues={pickupPuzzleClues}
        routePuzzleClues={routePuzzleClues}
        deductionSuspectId={progress.deductionDraft?.suspectId ?? null}
        deductionEvidenceIds={progress.deductionDraft?.evidenceIds ?? []}
        deductionFeedback={deductionFeedback}
        routeDraft={progress.routeDraft}
        routeFeedback={routeFeedback}
        stencilOrientation={progress.stencilOrientation}
        tavernSymbolLockWheels={progress.tavernSymbolLockWheels}
        contactPlateBoard={progress.contactPlatePuzzle.board}
        contactPlateFeedback={contactPlateFeedback}
        clockOffsets={progress.clockOffsets}
        clockOffsetFeedback={clockOffsetFeedback}
        clockOffsetDocumentsExpanded={clockOffsetDocumentsExpanded}
        clockOffsetScrollTop={clockOffsetScrollTop}
        maintenanceBoxFeedback={maintenanceBoxFeedback}
        maintenanceBoxScrollTop={maintenanceBoxScrollTop}
        timelineDraft={progress.timelineDraft}
        timelineFeedback={timelineFeedback}
        timelineDocumentsExpanded={timelineDocumentsExpanded}
        timelineScrollTop={timelineScrollTop}
        technicalReconstructionDraft={progress.technicalReconstructionDraft}
        technicalFeedback={technicalFeedback}
        technicalDocumentsExpanded={technicalDocumentsExpanded}
        technicalScrollTop={technicalScrollTop}
        suspectTheories={progress.suspectTheories}
        discoveredRawTimeRecords={progress.discoveredRawTimeRecords}
        emergencyReleaseWheels={progress.emergencyReleaseWheels}
        emergencyReleaseHistoryLength={progress.emergencyReleaseHistory.length}
        emergencyReleaseFeedback={emergencyReleaseFeedback}
        christmasClockFeedback={christmasClockFeedback}
        onHotspotActivate={activateHotspot}
        onToggleInventoryItem={toggleInventoryItem}
        onOpenInventory={openInventory}
        onUseInventoryItem={useInventoryItemFromOverlay}
        onCombineInventoryItems={combineInventoryItems}
        onClearCombinationFeedback={clearCombinationFeedback}
        onGrantDevSampleItems={grantDevSampleItems}
        onInspectionAction={runInspectionAction}
        onCloseOverlay={closeOverlay}
        onStepChestWheel={stepChestWheel}
        onTryOpenChest={tryOpenChest}
        onReadRouteNote={() => openDocument('route-note')}
        onDoorDigit={enterDoorDigit}
        onDoorBackspace={backspaceDoorDigit}
        onTryOpenDoor={tryOpenDoor}
        onLeaveCabin={leaveCabin}
        onCompleteVillageIntro={completeVillageIntro}
        onOpenMap={openMap}
        onOpenJournal={openJournal}
        onTravelToMapLocation={handleTravel}
        onContinueNpcIntro={continueNpcIntro}
        onSelectDialogueTopic={selectDialogueTopic}
        onSelectDeductionSuspect={selectDeductionSuspect}
        onToggleDeductionEvidence={toggleDeductionEvidence}
        onClearDeductionEvidence={clearDeductionEvidence}
        onSubmitDeduction={submitDeduction}
        onSelectRouteNode={selectRouteNode}
        onUndoRouteNode={undoRouteNode}
        onResetRouteDraft={resetRouteDraft}
        onSubmitRouteReconstruction={submitRouteReconstruction}
        onSubmitGearOrder={submitGearOrder}
        onAssignPickupPerson={assignPickupPerson}
        onCyclePickupScratch={cyclePickupScratch}
        onAcceptPickupScratch={acceptPickupScratch}
        onSubmitPickupList={submitPickupList}
        onOpenDocumentFromLetterTray={openDocumentFromLetterTray}
        onOpenClockTowerNoteFromDesk={openClockTowerNoteFromDesk}
        onOpenInvestigationDocumentFromFolder={
          openInvestigationDocumentFromFolder
        }
        onOpenInvestigation={() => openInvestigation()}
        onCloseInvestigationToJournal={closeInvestigationToJournal}
        onEnableInvestigationConfrontation={enableInvestigationConfrontation}
        onSubmitSuspectConfrontation={submitSuspectConfrontation}
        onDiscoverInvestigationDocument={discoverInvestigationDocument}
        onPrepareInvestigationClockView={prepareInvestigationClockView}
        onPrepareInvestigationTimelineView={prepareInvestigationTimelineView}
        onPrepareInvestigationTechnicalView={
          prepareInvestigationTechnicalView
        }
        onOpenInvestigationDocumentFromClockOffset={
          openInvestigationDocumentFromClockOffset
        }
        onOpenInvestigationDocumentFromTimeline={
          openInvestigationDocumentFromTimeline
        }
        onOpenInvestigationDocumentFromTechnical={
          openInvestigationDocumentFromTechnical
        }
        onStepClockOffset={stepClockOffsetValue}
        onResetClockOffsets={resetClockOffsets}
        onSubmitClockOffsetPuzzle={submitClockOffsetPuzzle}
        onClockOffsetDocumentsExpandedChange={setClockOffsetDocumentsExpanded}
        onClockOffsetScrollTopChange={setClockOffsetScrollTop}
        onSelectTimelineTime={selectTimelineTime}
        onResetTimelineDraft={resetTimelineDraft}
        onSubmitTimelinePuzzle={submitTimelinePuzzle}
        onTimelineDocumentsExpandedChange={setTimelineDocumentsExpanded}
        onTimelineScrollTopChange={setTimelineScrollTop}
        onSelectTechnicalReconstructionField={selectTechnicalReconstructionField}
        onToggleTechnicalReconstructionEvidence={
          toggleTechnicalReconstructionEvidence
        }
        onResetTechnicalReconstructionDraft={resetTechnicalReconstructionDraft}
        onSubmitTechnicalReconstructionPuzzle={
          submitTechnicalReconstructionPuzzle
        }
        onTechnicalDocumentsExpandedChange={setTechnicalDocumentsExpanded}
        onTechnicalScrollTopChange={setTechnicalScrollTop}
        onAssignSuspectTheoryEvidence={assignSuspectTheoryEvidence}
        onClearSuspectTheoryEvidence={clearSuspectTheoryEvidence}
        onActivateMaintenanceBoxCover={activateMaintenanceBoxCover}
        onInspectMaintenanceEventStrip={inspectMaintenanceEventStrip}
        onInspectMaintenanceIndicator={inspectMaintenanceIndicator}
        onInspectMaintenanceKeySocket={inspectMaintenanceKeySocket}
        onTakeMetalFragmentFromMaintenanceBox={
          takeMetalFragmentFromMaintenanceBox
        }
        onTakeLeftHeartHalfFromMaintenanceBox={
          takeLeftHeartHalfFromMaintenanceBox
        }
        onActivateEmergencyReleaseMechanism={
          activateEmergencyReleaseMechanism
        }
        onMaintenanceBoxScrollTopChange={setMaintenanceBoxScrollTop}
        onStepEmergencyReleaseWheel={stepEmergencyReleaseWheel}
        onUndoEmergencyReleaseMove={undoEmergencyReleaseMove}
        onResetEmergencyReleasePuzzle={resetEmergencyReleasePuzzle}
        onSubmitEmergencyReleasePuzzle={submitEmergencyReleasePuzzle}
        onOpenEmergencyReleaseInstructions={openEmergencyReleaseInstructions}
        onActivateChristmasClockSocket={activateChristmasClockSocket}
        onOpenRhythmMechanism={openRhythmMechanism}
        rhythmFeedback={rhythmFeedback}
        selectedRhythmGeneratorId={selectedRhythmGeneratorId}
        canMoveRhythmLeft={canMoveRhythmLeft}
        canMoveRhythmRight={canMoveRhythmRight}
        onSelectRhythmGenerator={selectRhythmGenerator}
        onMoveRhythmGenerator={moveRhythmGenerator}
        onResetRhythmMechanism={resetRhythmMechanism}
        onSubmitRhythmMechanism={submitRhythmMechanism}
        fifthSocketFeedback={fifthSocketFeedback}
        socketVLabel={socketVLabel}
        socketVCaption={socketVCaption}
        onSetFifthSocketLeverPosition={setFifthSocketLeverPosition}
        onSubmitFifthSocketLever={submitFifthSocketLever}
        onOpenClockTowerNoteFromFifthSocket={openClockTowerNoteFromFifthSocket}
        onStartChristmasClockTime={startChristmasClockTime}
        onCompleteChapterTransition={completeChapterTransition}
        onAdvanceStorySequence={advanceStorySequence}
        onReplayStorySequence={openStorySequenceReplay}
        onTakeSecondLetterFromCabinet={collectSecondLetterHalfFromCabinet}
        onTakeBrassStencilFromCabinet={collectBrassStencilFromCabinet}
        onRotateFloorPlanStencil={rotateFloorPlanStencil}
        onRemoveFloorPlanStencil={removeFloorPlanStencil}
        onPlaceFloorPlanStencil={placeFloorPlanStencil}
        onRevealTavernSymbolLock={revealTavernSymbolLock}
        onStepTavernSymbolLock={stepTavernSymbolLock}
        onConfirmTavernSymbolLock={confirmTavernSymbolLock}
        onSwapContactPlate={swapContactPlate}
        onRotateContactPlate={rotateContactPlate}
        onSubmitContactPlatePuzzle={submitContactPlatePuzzle}
        onOpenContactPlatePuzzleForDevReplay={
          openContactPlatePuzzleForDevReplay
        }
        onReadWinterheimMessage={openWinterheimMessage}
        onContinueWinterheimMessage={continueWinterheimMessage}
        onOpenHelp={phase === 'explore' ? () => setPhase('game') : openHints}
        onRevealNextHint={revealNextHint}
        onResetProgress={resetProgress}
        onEvaluateTheoryConfrontation={evaluateTheoryConfrontation}
      />
      </div>
    </>
  );
}

export default App;
