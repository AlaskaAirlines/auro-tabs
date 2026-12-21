// Wires up the interactive examples on the Examples page. It doesn't register
// auro-tabs: the page that loads it does (demo/examples.html imports
// index.min.js), so the docs site can load this with its own copy of the
// component. Call initExamples() after the examples are in the page.
// demo/api.js does the same and also registers the component; it stays until
// the old docs site, which imports it, is retired.
import { addListener, onTabSelected } from "./utils/onTabSelected";
import {
  selectFirstTab,
  selectLastTab,
  selectSecondTab,
} from "./utils/selectTabExample";

export function initExamples() {
  // Logs the selected tab for the tab-selected event example
  addListener();

  // The select tab example's buttons call these from inline onClick handlers
  window.onTabSelected = onTabSelected;
  window.selectFirstTab = selectFirstTab;
  window.selectLastTab = selectLastTab;
  window.selectSecondTab = selectSecondTab;
}

export * from "./utils/onTabSelected";
export * from "./utils/selectTabExample";
