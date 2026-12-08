
import { AuroTabgroup } from '../../src/auro-tabgroup.js';

/**
 * Groups tabs and panels so that one panel shows at a time.
 */
export class AuroTabgroupWCA extends AuroTabgroup {}

if (!customElements.get("auro-tabgroup")) {
  customElements.define("auro-tabgroup", AuroTabgroupWCA);
}
