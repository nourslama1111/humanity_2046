export type Vec3 = [x: number, y: number, z: number];

interface ColliderBase {
  /** Centre on the ground plane. */
  x: number;
  z: number;
  /** Vertical extent. */
  bottom: number;
  top: number;
}

/** A box that may be turned around the vertical axis. */
export interface BoxCollider extends ColliderBase {
  type: 'box';
  halfWidth: number;
  halfDepth: number;
  rotationY: number;
}

export interface CylinderCollider extends ColliderBase {
  type: 'cylinder';
  radius: number;
}

export type Collider = BoxCollider | CylinderCollider;

export interface LevelDefinition {
  /** Where the player's feet start. The player faces -Z. */
  spawn: Vec3;
  colliders: Collider[];
}
