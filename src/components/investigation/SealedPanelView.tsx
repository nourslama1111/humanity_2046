import { DocumentDialog } from '../interactions/anomalies/DocumentDialog';
import { ConnectEvidence } from './ConnectEvidence';

/** The sealed wall: the final puzzle is solved here. */
export function SealedPanelView() {
  return (
    <DocumentDialog title="Sealed panel" subtitle="Connect the evidence">
      <ConnectEvidence />
    </DocumentDialog>
  );
}
