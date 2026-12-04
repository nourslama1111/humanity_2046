export const PLAYER = {
  /** Metres. */
  radius: 0.35,
  height: 1.8,
  eyeHeight: 1.7,
  /** Highest ledge the player walks up without jumping. */
  stepHeight: 0.25,
  /** Metres per second: a brisk museum walk. */
  walkSpeed: 3.2,
  /** Higher values start and stop more sharply. */
  responsiveness: 12,
  gravity: 18,
} as const;

export const HEAD_BOB = {
  amplitude: 0.035,
  /** Metres walked per footstep. */
  strideLength: 0.75,
} as const;
