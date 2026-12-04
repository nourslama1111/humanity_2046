export type AnomalyId =
  | 'missing-room'
  | 'impossible-date'
  | 'strange-visitor'
  | 'contradictory-statistics'
  | 'suspicious-guide'
  | 'deleted-archive';

export interface AnomalyDefinition {
  id: AnomalyId;
  number: number;
  title: string;
  location: string;
  /** What was observed, shown on the connection board. */
  evidence: string;
  /** The investigator's own question, tying the observation to the others. */
  question: string;
}
