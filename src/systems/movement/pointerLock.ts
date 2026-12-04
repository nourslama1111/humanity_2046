/** Lets the HTML interface lock the mouse onto the 3D canvas, which lives in another tree. */
let target: HTMLElement | null = null;

export function setPointerLockTarget(element: HTMLElement | null) {
  target = element;
}

/** Must be called from a click or key press. */
export async function requestPointerLock() {
  if (!target) return;
  try {
    // Raw mouse input avoids the sudden camera jumps some browsers produce.
    await target.requestPointerLock({ unadjustedMovement: true });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'NotSupportedError') {
      await target.requestPointerLock()?.catch(() => {});
    }
    // Otherwise the browser refused (for example, right after Esc). The player can click again.
  }
}

export function releasePointerLock() {
  if (document.pointerLockElement) document.exitPointerLock();
}
