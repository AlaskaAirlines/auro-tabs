
import { AuroTab } from '../../src/auro-tab.js';

/**
 * A tab that shows its matching panel when selected. Use it only inside an `auro-tabgroup`.
 */
export class AuroTabWCA extends AuroTab {}

if (!customElements.get("auro-tab")) {
  customElements.define("auro-tab", AuroTabWCA);
}
