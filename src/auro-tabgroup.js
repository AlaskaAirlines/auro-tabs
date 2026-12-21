/* eslint-disable no-magic-numbers, max-lines, id-length, no-plusplus */
// Copyright (c) 2023 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import { html, LitElement } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { ChildItemService } from "./child-service";

// Import styles
import styleCss from "./styles/style.scss";

import { TabIndexUtil } from "./tabindexUtil.js";

// Import icon

const KEYCODE = {
  LEFT: "ArrowLeft",
  RIGHT: "ArrowRight",
  HOME: "Home",
  END: "End",
};

/**
 * Groups tabs and panels so that one panel shows at a time.
 *
 * **Key capabilities**
 * - **Selects on focus**: Set `selectonfocus` to select a tab as soon as the arrow keys, `Home`, or `End` move focus to it.
 * - **Adapts to dark backgrounds**: Set `appearance="inverse"` to give the sliding indicator and the focus outline their dark-background colors, while the tab text keeps the color it inherits.
 * - **Keyboard navigation**: Always on. The left and right arrow keys, `Home`, and `End` move between tabs.
 *
 * **Example**
 * ```html
 * <auro-tabgroup>
 *   <div slot="tabs">
 *     <auro-tab>First tab</auro-tab>
 *     <auro-tab>Second tab</auro-tab>
 *   </div>
 *   <div slot="panels">
 *     <auro-tabpanel>First panel</auro-tabpanel>
 *     <auro-tabpanel>Second panel</auro-tabpanel>
 *   </div>
 * </auro-tabgroup>
 * ```
 *
 * @summary An accessible group of tabs and panels, with keyboard navigation and a sliding indicator.
 * @customElement auro-tabgroup
 * @slot tabs - The `auro-tab` elements for the tab list, wrapped in one element with `slot="tabs"`. {@category ui}
 * @slot panels - The `auro-tabpanel` elements, one per tab, in the same order as the tabs. {@category ui}
 * @csspart tabgroup__root - The container that holds the tab list and the panels.
 * @csspart tabgroup__tabs - The wrapper element for the tabs, with the `tablist` role.
 * @csspart tabgroup__panels - The element that holds the panels, below the tab list.
 * @csspart slider-positioner - The wrapper that the tab group sizes and positions under the selected tab, and that centers the `slider` part.
 * @csspart slider - The bar under the selected tab that marks it as selected.
 */
export class AuroTabgroup extends LitElement {
  static get properties() {
    return {
      /**
       * Sets the color scheme for the background the tabs sit on. Use `inverse` on dark backgrounds to give the sliding indicator and the focus outline their dark-background colors. The tab text keeps the color it inherits.
       * @type {"default" | "inverse"}
       * @property {String} appearance
       * @default 'default'
       * @category ui
       */
      appearance: {
        type: String,
        reflect: true,
      },

      /**
       * The current scroll position of the tab group container.
       * @type {number}
       * @default 0
       * @private
       */
      scrollPosition: {
        type: Number,
        attribute: false,
      },

      /**
       * Selects a tab as soon as the arrow keys, `Home`, or `End` move focus to it. Without it, people press `Enter` or `Space` to select.
       * @type {boolean}
       * @category behavior
       */
      selectOnFocus: {
        type: Boolean,
        attribute: "selectonfocus",
        reflect: true,
      },

      /**
       * The inline `width` and `left` styles that place the slider positioner under the selected tab.
       * @type {{ width?: string | number, left?: string }}
       * @default {}
       * @private
       */
      sliderStyles: {
        type: Object,
        attribute: false,
      },

      /**
       * @property {Boolean} rightChevronIsVisible - Tracks whether the tab group's content overflows and isn't scrolled to its end. Nothing in the component renders from it today.
       * @private
       */
      rightChevronIsVisible: {
        type: Boolean,
        attribute: false,
        reflect: false,
        default: true,
      },

      /**
       * @property {Boolean} leftChevronIsVisible - Tracks whether the tab group's content overflows and is scrolled away from its start. Nothing in the component renders from it today.
       * @private
       */
      leftChevronIsVisible: {
        type: Boolean,
        attribute: false,
        reflect: false,
      },
    };
  }

  /**
   * @description Gets the `auro-tab` elements in the tab group.
   * @returns {Array<AuroTab>}
   * @private
   * @readonly
   */
  get allTabs() {
    return this.tabs.current;
  }

  /**
   * @description Gets the `auro-tabpanel` elements in the tab group.
   * @returns {Array<AuroTabpanel>}
   * @private
   * @readonly
   */
  get allPanels() {
    return this.panels.current;
  }

  /**
   * @description Gets the index of the tab that has focus, or -1 if none does. This is the selected tab unless the arrow keys moved focus without selecting.
   * @returns {number}
   * @private
   * @readonly
   */
  get currentTabIndex() {
    return this.focusedTabIdx;
  }

  /**
   * @description Gets the `auro-tab` that has focus. This is the selected tab unless the arrow keys moved focus without selecting.
   * @returns {HTMLElement}
   * @private
   * @readonly
   */
  get currentTab() {
    return this.allTabs[this.focusedTabIdx];
  }

  /**
   * @description Gets how far the tab group container can scroll, in pixels. Returns 0 when the content fits or the container doesn't exist yet.
   * @returns {Number}
   * @private
   * @readonly
   */
  get scrollSize() {
    if (this.tabGroupContainer) {
      return (
        this.tabGroupContainer.scrollWidth - this.tabGroupContainer.clientWidth
      );
    }
    return 0;
  }

  /**
   * @description Checks whether the tab group is updating its tabs and panels. Reflects the `aria-busy` attribute.
   * @returns {Boolean} True if the tab group is updating its tabs and panels; false otherwise.
   */
  get busy() {
    return this.getAttribute("aria-busy") === "true";
  }

  set busy(isBusy) {
    this.setAttribute("aria-busy", String(isBusy));
  }

  static get styles() {
    return [styleCss];
  }

  constructor() {
    super();

    this.handleTagName();
    this.setInitialValues();
    this.bindMethods();

    this.tabs = new ChildItemService();
    this.panels = new ChildItemService();

    this.tabs.subscribe(this.#handleTabPanelConnections);
    this.panels.subscribe(this.#handleTabPanelConnections);
  }

  /**
   * @description Handles any custom tag naming of the component.
   * @method handleTagName
   * @private
   */
  handleTagName() {
    AuroLibraryRuntimeUtils.prototype.handleComponentTagRename(
      this,
      "auro-tabgroup",
    );
  }

  /**
   * @description Sets the initial values for the component.
   * @method setInitialValues
   * @private
   */
  setInitialValues() {
    // Dynamic Properties
    this.scrollPosition = 0;
    this.sliderStyles = {};
    this.selectOnFocus = false;
    this.appearance = "default";

    // Static Properties
    /**
     * @property {number} focusedTabIdx - The index of the currently focused tab.
     * @default -1
     * @private
     */
    this.focusedTabIdx = -1;

    /**
     * @property {ResizeObserver} resizeObserver - The resize observer for the tab group.
     * @default undefined
     * @private
     */
    this.resizeObserver = undefined;
  }

  /**
   * @description Binds methods to the class instance where required (do NOT bind all methods).
   * @method bindMethods
   * @private
   */
  bindMethods() {
    this.handleTabSelected = this.handleTabSelected.bind(this);
    this.handleTabFocused = this.handleTabFocused.bind(this);
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-tabgroup"] - The tag name to register the element under.
   *
   * @example
   * AuroTabgroup.register("custom-tabgroup") // registers the element as <custom-tabgroup>
   *
   */
  static register(name = "auro-tabgroup") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroTabgroup);
  }

  /**
   * @description Sets the `appearance` attribute on every tab to match the tab group.
   * @method propagateAppearanceToTabs
   * @private
   */
  propagateAppearanceToTabs() {
    this.allTabs.forEach((tab) => {
      tab.setAttribute("appearance", this.appearance);
    });
  }

  /**
   * Pairs each tab with the panel at the same index, hides that panel, and links the two with `aria-controls` and `aria-labelledby`. Selects the tab if it has `selected` set.
   * @private
   * @returns {void}
   */
  #associateTabsWithPanels() {
    this.allTabs.forEach((currentTab, i) => {
      const matchingPanel = this.panels.getItemByIndex(i);

      if (!matchingPanel) {
        return;
      }

      // Hide panel
      matchingPanel.hidden = true;

      // Associate tab with the panel, and vice versa
      currentTab.panel = matchingPanel;
      currentTab.setAttribute("aria-controls", matchingPanel.id);
      matchingPanel.setAttribute("aria-labelledby", currentTab.id);

      if (currentTab.selected) {
        this.selectTab(currentTab);
      }
    });
  }

  /**
   * @description Adds the `tab-selected`, `tab-focused`, `keydown`, and `click` listeners to the tab group.
   * @method addEventListeners
   * @private
   */
  addEventListeners() {
    this.addEventListener("tab-selected", this.handleTabSelected);
    this.addEventListener("tab-focused", this.handleTabFocused);
    this.addEventListener("keydown", this.onKeyDown);
    this.addEventListener("click", this.onClick);
  }

  /**
   * @description Removes the `keydown` and `click` listeners from the tab group and stops the resize observer.
   * @method removeEventListeners
   * @private
   */
  removeEventListeners() {
    this.removeEventListener("keydown", this.onKeyDown);
    this.removeEventListener("click", this.onClick);
    this.resizeObserver?.disconnect();
  }

  /**
   * @description Called when tabs or panels are added or removed. Pairs each tab with its panel, gives each tab the tab group's `appearance`, and selects the first tab when no tab is selected yet and that tab has a panel. Sets `aria-busy` on the tab group while it works.
   * @private
   */
  #handleTabPanelConnections = () => {
    // Update busy state to reflect changes are happening in the DOM
    this.busy = true;

    this.#associateTabsWithPanels();
    this.propagateAppearanceToTabs();

    // If none of the tabs were set to be focused, focus the first tab
    if (this.focusedTabIdx === -1 && this.allTabs[0]?.panel) {
      this.selectTab(this.allTabs[0]);
    }

    // We are no longer busy making changes
    this.busy = false;
  };

  /**
   * @description Selects a tab and shows its panel.
   * @param {HTMLElement} newTab The `auro-tab` to select.
   */
  selectTab(newTab) {
    const tabs = this.allTabs;
    this.focusedTabIdx = -1;

    // Deselect all tabs and hide all panels.
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      if (tab === newTab) {
        this.focusedTabIdx = i;
      }
      tab.selected = tab === newTab;

      if (tab.panel) {
        tab.panel.hidden = tab !== newTab;
      }
    }

    // This will scroll the container to selected tab to nearly centered
    // of the relative viewport if possible.
    if (this.scrollSize > 0) {
      const tabBounding = newTab.getBoundingClientRect();
      const halfWidth = this.tabGroupContainer.clientWidth / 2;
      this.tabGroupContainer.scrollBy({
        left: tabBounding.x - halfWidth,
        behavior: "smooth",
      });
    }

    // If that panel doesn’t exist, abort.
    if (!newTab.panel) {
      // eslint-disable-next-line no-console
      console.warn(`No panel with id ${newTab.id}`);
    }
  }

  /**
   * @description Selects the tab at the given index. Does nothing if no tab is at that index.
   * @param {number} index - The index of the tab to select.
   */
  selectTabByIndex(index) {
    const tab = this.tabs.current[index];
    if (tab) {
      this.selectTab(tab);
    }
  }

  /**
   * @description Called when a key is pressed on a tab or the tab list. Moves focus with the left and right arrow keys, `Home`, and `End`, and also selects the tab when `selectonfocus` is set. Ignores keys pressed with `Alt` held.
   * @private
   * @param {KeyboardEvent} event The keydown event.
   */
  onKeyDown(event) {
    // Don’t handle modifier shortcuts typically used by assistive technology.
    if (event.altKey) {
      return;
    }

    // Ignore events from non-tab elements and/or non tablist elements
    const role = event.target.getAttribute("role");
    if (role !== "tab" && role !== "tablist") {
      return;
    }

    // The switch-case will determine which tab should be marked as focused
    // depending on the key that was pressed.
    const tabs = this.allTabs;
    let newIdx = 0;
    // keyboard support
    // https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
    switch (event.key) {
      case KEYCODE.LEFT:
        newIdx = TabIndexUtil.getPreviousNotDisabledIndex(
          this.focusedTabIdx,
          tabs,
        );
        break;
      case KEYCODE.RIGHT:
        newIdx = TabIndexUtil.findNextNotDisabledIndex(
          this.focusedTabIdx,
          tabs,
        );
        break;
      case KEYCODE.HOME:
        newIdx = 0;
        break;
      case KEYCODE.END:
        newIdx = tabs.length - 1;
        break;
      default:
        // Any other key press is ignored and passed back to the browser.
        return;
    }

    this.focusedTabIdx = newIdx;

    // The browser might have some native functionality bound to the arrow
    // keys, home or end. The element calls `preventDefault()` to prevent the
    // browser from taking any actions.
    event.preventDefault();

    // Focus to the new tab, that has been determined in the switch-case.
    const newTab = tabs[newIdx];

    if (newTab) {
      // Set focus states for tabs
      this.tabs.current.forEach((tab, _index) => {
        tab.setFocused(tab === newTab);
      });

      if (this.selectOnFocus) {
        this.selectTab(newTab);
      }
    }
  }

  /**
   * @description Called when the tab group is clicked. Selects the clicked tab, and does nothing when the click isn't on a tab.
   * @method onClick
   * @param {Event} event The click event.
   * @private
   */
  onClick(event) {
    const roleIsNotTab = event.target.getAttribute("role") !== "tab";
    const closestTab = event.target.closest("[role=tab]");

    // If the click was not targeted on a tab element itself,
    // it was a click inside the a panel or on empty space. Nothing to do.
    // actually this is going to be a known issue for custom auro-tab component name in the future
    if (roleIsNotTab && !closestTab && event.target.localName !== "auro-tab") {
      return;
    }

    if (closestTab) {
      this.selectTab(closestTab);
    } else {
      this.selectTab(event.target);
    }
  }

  /**
   * @description Called when a tab fires `tab-selected`. Selects that tab, then sizes and positions the slider under it.
   * @param {Event<tab-selected>} event The `tab-selected` event from an `auro-tab`.
   * @private
   */
  handleTabSelected(event) {
    // Set the slider width to zero by default
    this.sliderStyles.width = 0;

    // Get the tab that was focused
    const tab = event.target;

    // Guard Clause: ensure we have a tab to work with
    if (!tab) {
      return;
    }

    // Update the selected tab if it was set externally
    this.selectTab(tab);

    // Update the slider styles based on the tab that was focused
    this.sliderStyles = {
      width: `${tab.clientWidth}px`,
      left: `${tab.offsetLeft - 0.5}px`,
    };
  }

  /**
   * Called when a tab fires `tab-focused`. Records which tab has focus.
   * @param {CustomEvent} event - The `tab-focused` event from an `auro-tab`.
   * @private
   */
  handleTabFocused(event) {
    const tab = event.target;
    this.focusedTabIdx = this.tabs.current.indexOf(tab) || 0;
  }

  /**
   * @description Creates an element from the SVG markup in the `svg` property of an icon object.
   * @param {{ svg: string }} icon - The icon object whose `svg` property holds the SVG markup.
   * @returns {ChildNode} The first node of the parsed markup.
   * @private
   */
  generateIcon(icon) {
    const dom = new DOMParser().parseFromString(icon.svg, "text/html");
    return dom.body.firstChild;
  }

  /**
   * @description Saves the tab group container's horizontal scroll position in `scrollPosition`.
   * @method onTabGroupScroll
   * @private
   */
  onTabGroupScroll() {
    this.scrollPosition = this.tabGroupContainer.scrollLeft;
  }

  /**
   * @description Scrolls the tab group container by its visible width, toward the start for `prev` or the end for `next`. Does nothing when it's already at that end.
   * @method scrollTab
   * @param {string} direction The direction to scroll, either `prev` or `next`.
   * @private
   */
  scrollTab(direction) {
    if (this.tabGroupContainer) {
      switch (direction) {
        case "prev":
          if (this.tabGroupContainer.scrollLeft > 0) {
            this.tabGroupContainer.scrollBy({
              left: -this.tabGroupContainer.clientWidth,
              behavior: "smooth",
            });
          }
          break;
        case "next":
          if (this.tabGroupContainer.scrollLeft < this.scrollSize) {
            this.tabGroupContainer.scrollBy({
              left: this.tabGroupContainer.clientWidth,
              behavior: "smooth",
            });
          }
          break;
        default:
      }
    }
  }

  /**
   * @description Creates a resize observer that repositions the slider under the current tab when the tab group's size changes, and starts observing the `.tabgroup` element.
   * @method setResizeObserver
   * @param {HTMLElement} tabGroupContainer The tab group container element.
   * @private
   */
  setResizeObserver(tabGroupContainer) {
    this.resizeObserver = new ResizeObserver(() => {
      this.handleTabSelected({ target: this.currentTab });
    });

    const tabGroup = tabGroupContainer.querySelector(".tabgroup");
    this.resizeObserver.observe(tabGroup, { box: "border-box" });
  }

  /**
   * @description Finds the tab group container in the shadow DOM and starts tracking its scroll position.
   * @method setupTabGroupContainer
   * @private
   */
  setupTabGroupContainer() {
    this.tabGroupContainer =
      this.shadowRoot.querySelector(".tabgroupContainer");
    this.tabGroupContainer.addEventListener("scroll", () =>
      this.onTabGroupScroll(),
    );
  }

  /**
   * @description Updates `leftChevronIsVisible` and `rightChevronIsVisible` from the container's scroll position and size.
   * @method updateChevronVisibility
   * @private
   */
  updateChevronVisibility() {
    this.leftChevronIsVisible =
      (this.scrollPosition >= this.scrollSize || this.scrollPosition !== 0) &&
      this.scrollSize > 0;
    this.rightChevronIsVisible =
      (this.scrollPosition === 0 || this.scrollPosition < this.scrollSize) &&
      this.scrollSize > 0;
  }

  firstUpdated() {
    this.setupTabGroupContainer();
    this.setResizeObserver(this.tabGroupContainer);
  }

  updated(changedProperties) {
    this.updateChevronVisibility();

    if (changedProperties.has("appearance")) {
      this.propagateAppearanceToTabs();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListeners();
  }

  disconnectedCallback() {
    this.removeEventListeners();
  }

  /**
   * @private
   */
  #onSlotChange = () => {
    const tabs = this.querySelectorAll("auro-tab, [auro-tab]");
    const panels = this.querySelectorAll("auro-tabpanel, [auro-tabpanel]");

    // Clear previous state
    this.tabs.clear();
    this.panels.clear();

    // Populate new state
    this.tabs.addMany(tabs);
    this.panels.addMany(panels);

    // Connect tabs with panels using child service registrations
    this.#handleTabPanelConnections();
  };

  // function that renders the HTML and CSS into the scope of the component
  render() {
    const sliderStyles = styleMap(this.sliderStyles);

    return html`
      <div part="tabgroup__root" class="tabgroupContainer">
        <div part="tabgroup__tabs" class="tabgroup" role="tablist">
          <slot name="tabs" @slotchange="${this.#onSlotChange}"></slot>
          <div part="slider-positioner" class="sliderPositioner" style=${sliderStyles}>
            <div part="slider" class="slider"></div>
          </div>
        </div>

        <div part="tabgroup__panels">
            <slot name="panels" @slotchange="${this.#onSlotChange}"></slot>
        </div>
      </div>
    `;
  }
}
