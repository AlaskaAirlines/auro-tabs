
import { AuroTabpanel } from '../../src/auro-tabpanel.js';

/**
 * The content that shows when its matching tab is selected. Use it only inside an `auro-tabgroup`.
 */
class AuroTabpanelWCA extends AuroTabpanel {}

if (!customElements.get("auro-tabpanel")) {
  customElements.define("auro-tabpanel", AuroTabpanelWCA);
}
