import type { ChestSymbolId } from '../data/chestLock';
import { getVisibleCharacterPlacements } from '../data/characterPlacements';
import { CHARACTERS } from '../data/characters';
import { DIALOGUES, type DialogueTopicId } from '../data/dialogues';
import { DOCUMENTS, type DocumentId } from '../data/documents';
import type { HintGroup } from '../data/hints';
import type { ItemId } from '../data/items';
import { getJournalContent } from '../data/journal';
import {
  getVisibleMapLocations,
  type MapLocationDefinition,
} from '../data/map';
import type { Scene } from '../data/types';
import type { InspectionAction } from '../game/interactions';
import type { ActiveOverlay, ProgressFlags } from '../game/types';
import { BottomNav } from './BottomNav';
import { ChapterTransitionOverlay } from './ChapterTransitionOverlay';
import { ChestLockOverlay } from './ChestLockOverlay';
import { DevResetControl } from './DevResetControl';
import { DialoguePanel } from './DialoguePanel';
import { DocumentOverlay } from './DocumentOverlay';
import { DoorLockOverlay } from './DoorLockOverlay';
import { GameHeader } from './GameHeader';
import { HintOverlay } from './HintOverlay';
import { InspectionPanel } from './InspectionPanel';
import { InventoryBar } from './InventoryBar';
import { JournalOverlay } from './JournalOverlay';
import { MapOverlay } from './MapOverlay';
import { SceneView } from './SceneView';
import { VillageDetailOverlay } from './VillageDetailOverlay';
import { VillageIntroOverlay } from './VillageIntroOverlay';

type GameScreenProps = {
  scene: Scene;
  chapter: number;
  showClock: boolean;
  mapUnlocked: boolean;
  journalUnlocked: boolean;
  progressFlags: ProgressFlags;
  discussedDialogueTopics: DialogueTopicId[];
  inspectionText: string;
  inspectionAction: InspectionAction | null;
  inventory: ItemId[];
  selectedItemId: ItemId | null;
  activeOverlay: ActiveOverlay | null;
  chestWheels: ChestSymbolId[];
  chestFeedback: string | null;
  chestSolved: boolean;
  crankTaken: boolean;
  doorUnlocked: boolean;
  doorDigits: string;
  doorFeedback: string | null;
  activeHintGroup: HintGroup | null;
  revealedHintCount: number;
  dialogueShowFirstExchange: boolean;
  activeDialogueTopicId: DialogueTopicId | null;
  onHotspotActivate: (hotspotId: string) => void;
  onToggleInventoryItem: (itemId: ItemId) => void;
  onInspectionAction: (actionId: InspectionAction['id']) => void;
  onCloseOverlay: () => void;
  onStepChestWheel: (index: number, direction: -1 | 1) => void;
  onTryOpenChest: () => void;
  onTakeCrank: () => void;
  onReadRouteNote: () => void;
  onDoorDigit: (digit: string) => void;
  onDoorBackspace: () => void;
  onTryOpenDoor: () => void;
  onLeaveCabin: () => void;
  onCompleteVillageIntro: () => void;
  onOpenMap: () => void;
  onOpenJournal: () => void;
  onTravelToMapLocation: (location: MapLocationDefinition) => void;
  onContinueMamaIntro: () => void;
  onSelectDialogueTopic: (topicId: DialogueTopicId) => void;
  onCompleteChapterTransition: () => void;
  onOpenHelp: () => void;
  onRevealNextHint: () => void;
  onResetProgress: () => void;
};

export function GameScreen({
  scene,
  chapter,
  showClock,
  mapUnlocked,
  journalUnlocked,
  progressFlags,
  discussedDialogueTopics,
  inspectionText,
  inspectionAction,
  inventory,
  selectedItemId,
  activeOverlay,
  chestWheels,
  chestFeedback,
  chestSolved,
  crankTaken,
  doorUnlocked,
  doorDigits,
  doorFeedback,
  activeHintGroup,
  revealedHintCount,
  dialogueShowFirstExchange,
  activeDialogueTopicId,
  onHotspotActivate,
  onToggleInventoryItem,
  onInspectionAction,
  onCloseOverlay,
  onStepChestWheel,
  onTryOpenChest,
  onTakeCrank,
  onReadRouteNote,
  onDoorDigit,
  onDoorBackspace,
  onTryOpenDoor,
  onLeaveCabin,
  onCompleteVillageIntro,
  onOpenMap,
  onOpenJournal,
  onTravelToMapLocation,
  onContinueMamaIntro,
  onSelectDialogueTopic,
  onCompleteChapterTransition,
  onOpenHelp,
  onRevealNextHint,
  onResetProgress,
}: GameScreenProps) {
  const overlayOpen = activeOverlay !== null;
  const conversationActive = activeOverlay?.type === 'dialogue';
  const mapLocations = getVisibleMapLocations(progressFlags);
  const journalContent = getJournalContent(chapter, progressFlags);
  const activeDialogue =
    activeOverlay?.type === 'dialogue'
      ? DIALOGUES[activeOverlay.npcId]
      : undefined;
  const dialogueCharacter =
    conversationActive && activeDialogue
      ? (CHARACTERS[activeDialogue.npcId] ?? null)
      : null;
  const explorationPlacements = conversationActive
    ? []
    : getVisibleCharacterPlacements(scene.id, progressFlags);

  return (
    <div
      className={
        conversationActive
          ? 'game-screen game-screen--conversation'
          : 'game-screen'
      }
    >
      <GameHeader sceneName={scene.name} showClock={showClock} />
      <main className="game-main">
        <SceneView
          scene={scene}
          dialogueCharacter={dialogueCharacter}
          explorationPlacements={explorationPlacements}
          interactionDisabled={overlayOpen}
          onHotspotActivate={onHotspotActivate}
        />
        <div
          className="explore-chrome"
          aria-hidden={conversationActive}
          inert={conversationActive ? true : undefined}
        >
          <InspectionPanel
            text={inspectionText}
            action={overlayOpen ? null : inspectionAction}
            onAction={onInspectionAction}
          />
          <div className="inventory-row">
            <InventoryBar
              itemIds={inventory}
              selectedItemId={selectedItemId}
              onToggleItem={onToggleInventoryItem}
            />
            <DevResetControl onReset={onResetProgress} />
          </div>
        </div>
      </main>
      <div
        className="bottom-nav-slot"
        aria-hidden={conversationActive}
        inert={conversationActive ? true : undefined}
      >
        <BottomNav
          mapUnlocked={mapUnlocked}
          journalUnlocked={journalUnlocked}
          onOpenHelp={onOpenHelp}
          onOpenMap={onOpenMap}
          onOpenJournal={onOpenJournal}
          helpActive={activeOverlay?.type === 'hints'}
          mapActive={activeOverlay?.type === 'map'}
          journalActive={activeOverlay?.type === 'journal'}
        />
      </div>

      {conversationActive && activeDialogue ? (
        <DialoguePanel
          dialogue={activeDialogue}
          showFirstExchange={dialogueShowFirstExchange}
          discussedTopicIds={discussedDialogueTopics}
          activeTopicId={activeDialogueTopicId}
          onContinuePastIntro={onContinueMamaIntro}
          onSelectTopic={onSelectDialogueTopic}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'document' ? (
        <DocumentOverlay
          document={DOCUMENTS[activeOverlay.documentId as DocumentId]}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'chest-lock' ? (
        <ChestLockOverlay
          solved={chestSolved}
          crankTaken={crankTaken}
          wheels={chestWheels}
          feedback={chestFeedback}
          onClose={onCloseOverlay}
          onStepWheel={onStepChestWheel}
          onTryOpen={onTryOpenChest}
          onTakeCrank={onTakeCrank}
          onReadRouteNote={onReadRouteNote}
        />
      ) : null}

      {activeOverlay?.type === 'village-detail' ? (
        <VillageDetailOverlay onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'door-lock' ? (
        <DoorLockOverlay
          unlocked={doorUnlocked}
          digits={doorDigits}
          feedback={doorFeedback}
          onClose={onCloseOverlay}
          onDigit={onDoorDigit}
          onBackspace={onDoorBackspace}
          onTryOpen={onTryOpenDoor}
          onLeaveCabin={onLeaveCabin}
        />
      ) : null}

      {activeOverlay?.type === 'hints' ? (
        <HintOverlay
          group={activeHintGroup}
          revealedCount={revealedHintCount}
          onRevealNext={onRevealNextHint}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'map' ? (
        <MapOverlay
          locations={mapLocations}
          currentSceneId={scene.id}
          isLocationAccessible={(location) => location.isAccessible(progressFlags)}
          onClose={onCloseOverlay}
          onTravel={onTravelToMapLocation}
        />
      ) : null}

      {activeOverlay?.type === 'journal' ? (
        <JournalOverlay content={journalContent} onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'village-intro' ? (
        <VillageIntroOverlay onLookAround={onCompleteVillageIntro} />
      ) : null}

      {activeOverlay?.type === 'chapter-transition' ? (
        <ChapterTransitionOverlay onContinue={onCompleteChapterTransition} />
      ) : null}
    </div>
  );
}
