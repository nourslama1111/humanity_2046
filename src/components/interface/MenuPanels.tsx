import { useGameStore } from '../../store/gameStore';
import { AboutContent } from './AboutContent';
import { ConfirmNewGame } from './ConfirmNewGame';
import { ControlsList } from './ControlsList';
import { Modal } from './Modal';

export function MenuPanels() {
  const panel = useGameStore((s) => s.menuPanel);
  const closePanel = useGameStore((s) => s.closePanel);
  const startNewGame = useGameStore((s) => s.startNewGame);

  switch (panel) {
    case 'controls':
      return (
        <Modal title="Controls" onClose={closePanel}>
          <ControlsList />
        </Modal>
      );
    case 'about':
      return (
        <Modal title="About the museum" onClose={closePanel}>
          <AboutContent />
        </Modal>
      );
    case 'confirm-new':
      return (
        <Modal title="New exploration" onClose={closePanel}>
          <ConfirmNewGame onConfirm={startNewGame} onCancel={closePanel} />
        </Modal>
      );
    case 'none':
      return null;
  }
}
