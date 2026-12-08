import { useState } from 'react';
import { GameScreen } from './components/GameScreen';
import { IntroScreen } from './components/IntroScreen';
import { TitleScreen } from './components/TitleScreen';
import type { MapLocationDefinition } from './data/map';
import { useGameState } from './game/useGameState';

type AppPhase = 'title' | 'intro' | 'game';

function App() {
  const [phase, setPhase] = useState<AppPhase>('title');
  const {
    progress,
    currentScene,
    hasStartedGame,
    selectedItemId,
    inspectionText,
    inspectionAction,
    activeOverlay,
    chestWheels,
    chestFeedback,
    doorDigits,
    doorFeedback,
    activeHintGroup,
    revealedHintCount,
    dialogueShowFirstExchange,
    activeDialogueTopicId,
    beginNewAdventure,
    completeIntro,
    completeVillageIntro,
    prepareGameEntry,
    activateHotspot,
    toggleInventoryItem,
    runInspectionAction,
    closeOverlay,
    openHints,
    openJournal,
    openMap,
    travelToMapLocation,
    revealNextHint,
    stepChestWheel,
    tryOpenChest,
    collectCrankFromChest,
    openDocument,
    enterDoorDigit,
    backspaceDoorDigit,
    tryOpenDoor,
    leaveCabin,
    continueMamaIntro,
    selectDialogueTopic,
    completeChapterTransition,
    resetProgress,
  } = useGameState();

  const enterGame = () => {
    prepareGameEntry();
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

    enterGame();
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

  return (
    <div className="app-shell">
      <GameScreen
        scene={currentScene}
        chapter={progress.chapter}
        showClock={progress.flags.cabinCompleted}
        mapUnlocked={progress.flags.cabinCompleted}
        journalUnlocked={progress.flags.cabinCompleted}
        progressFlags={progress.flags}
        discussedDialogueTopics={progress.discussedDialogueTopics}
        inspectionText={inspectionText}
        inspectionAction={inspectionAction}
        inventory={progress.inventory}
        selectedItemId={selectedItemId}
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
        onHotspotActivate={activateHotspot}
        onToggleInventoryItem={toggleInventoryItem}
        onInspectionAction={runInspectionAction}
        onCloseOverlay={closeOverlay}
        onStepChestWheel={stepChestWheel}
        onTryOpenChest={tryOpenChest}
        onTakeCrank={collectCrankFromChest}
        onReadRouteNote={() => openDocument('route-note')}
        onDoorDigit={enterDoorDigit}
        onDoorBackspace={backspaceDoorDigit}
        onTryOpenDoor={tryOpenDoor}
        onLeaveCabin={leaveCabin}
        onCompleteVillageIntro={completeVillageIntro}
        onOpenMap={openMap}
        onOpenJournal={openJournal}
        onTravelToMapLocation={handleTravel}
        onContinueMamaIntro={continueMamaIntro}
        onSelectDialogueTopic={selectDialogueTopic}
        onCompleteChapterTransition={completeChapterTransition}
        onOpenHelp={openHints}
        onRevealNextHint={revealNextHint}
        onResetProgress={resetProgress}
      />
    </div>
  );
}

export default App;
