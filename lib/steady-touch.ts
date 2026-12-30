/**
 * Call this first when a finger goes down on something that is dragged. Phones treat a quick drag as a page
 * flick and then ignore the next tap for half a second; this stops that. It also stops the browser's own click on
 * the element, so a tap must be handled on pointer up (keyboard clicks still arrive).
 */
export function steadyTouch(e: { pointerType: string; currentTarget: EventTarget }) {
  if (e.pointerType === 'touch') e.currentTarget.addEventListener('touchstart', (touch) => touch.preventDefault(), { once: true, passive: false });
}
