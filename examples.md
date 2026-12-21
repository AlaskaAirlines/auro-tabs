## API examples

### Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-tabgroup>
<div slot="tabs">
<auro-tab>
        Baggage info
</auro-tab>
<auro-tab>
        Help
</auro-tab>
<auro-tab>
        More
</auro-tab>
<auro-tab>
        No panel
</auro-tab>
</div>
<div slot="panels">
<auro-tabpanel>
<span>Tab 1 content</span>
</auro-tabpanel>
<auro-tabpanel><span>Tab 2 content</span></auro-tabpanel>
<auro-tabpanel><span>Tab 3 content</span></auro-tabpanel>
</div>
</auro-tabgroup>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion lowProfile justifyRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-tabgroup&gt;
  &lt;div slot="tabs"&gt;
    &lt;auro-tab&gt;
      Baggage info
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      Help
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      More
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      No panel
    &lt;/auro-tab&gt;
  &lt;/div&gt;
  &lt;div slot="panels"&gt;
    &lt;auro-tabpanel&gt;
      &lt;span&gt;Tab 1 content&lt;/span&gt;
    &lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 2 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 3 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
  &lt;/div&gt;
&lt;/auro-tabgroup&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Method examples

#### `selectTab`

Pass an `auro-tab` to `selectTab` to select it in code.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/selectTab.html) -->
<!-- The below content is automatically added from ./../apiExamples/selectTab.html -->
<div style="margin-bottom: 36px;">
<button onClick="selectFirstTab()">Select first tab</button>
<button onClick="selectSecondTab()">Select second tab</button>
<button onClick="selectLastTab()">Select last tab</button>
</div>
<auro-tabgroup id="select-tab-example">
<div slot="tabs">
<auro-tab>
        Baggage info
</auro-tab>
<auro-tab>
        Help
</auro-tab>
<auro-tab>
        More
</auro-tab>
<auro-tab>
        No panel
</auro-tab>
</div>
<div slot="panels">
<auro-tabpanel>
<span>Tab 1 content</span>
</auro-tabpanel>
<auro-tabpanel><span>Tab 2 content</span></auro-tabpanel>
<auro-tabpanel><span>Tab 3 content</span></auro-tabpanel>
</div>
</auro-tabgroup>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion lowProfile justifyRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/selectTab.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/selectTab.html -->

<pre class="language-html"><code class="language-html">&lt;div style="margin-bottom: 36px;"&gt;
  &lt;button onClick="selectFirstTab()"&gt;Select first tab&lt;/button&gt;
  &lt;button onClick="selectSecondTab()"&gt;Select second tab&lt;/button&gt;
  &lt;button onClick="selectLastTab()"&gt;Select last tab&lt;/button&gt;
&lt;/div&gt;
&#10;&lt;auro-tabgroup id="select-tab-example"&gt;
  &lt;div slot="tabs"&gt;
    &lt;auro-tab&gt;
      Baggage info
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      Help
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      More
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      No panel
    &lt;/auro-tab&gt;
  &lt;/div&gt;
  &lt;div slot="panels"&gt;
    &lt;auro-tabpanel&gt;
      &lt;span&gt;Tab 1 content&lt;/span&gt;
    &lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 2 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 3 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
  &lt;/div&gt;
&lt;/auro-tabgroup&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../demo/utils/selectTabExample.js) -->
<!-- The below code snippet is automatically added from ./../demo/utils/selectTabExample.js -->

<pre class="language-js"><code class="language-js">function getTabs() {
  const tabGroup = document.querySelector("#select-tab-example");
  return { tabGroup, tabs: [...tabGroup.querySelectorAll("auro-tab")] };
}
&#10;export function selectFirstTab() {
  const { tabGroup, tabs } = getTabs();
  tabGroup.selectTab(tabs[0]);
}
&#10;export function selectSecondTab() {
  const { tabGroup, tabs } = getTabs();
  tabGroup.selectTab(tabs[1]);
}
&#10;export function selectLastTab() {
  const { tabGroup, tabs } = getTabs();
  tabGroup.selectTab(tabs[tabs.length - 1]);
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Event examples

#### `tab-selected`

A tab fires `tab-selected` when it's selected.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/tab-selected.html) -->
<!-- The below content is automatically added from ./../apiExamples/tab-selected.html -->
<div style="margin-bottom: 36px;">
<button onClick="addListener()">Add event listener</button>
<button onClick="removeListener()">Remove event listener</button>
</div>
<auro-tabgroup id="tab-selected-example">
<div slot="tabs">
<auro-tab>
        Baggage info
</auro-tab>
<auro-tab>
        Select me!
</auro-tab>
<auro-tab>
        More
</auro-tab>
<auro-tab disabled>
        Disabled
</auro-tab>
<auro-tab>
        No panel
</auro-tab>
</div>
<div slot="panels">
<auro-tabpanel>
<span>Tab 1 content</span>
</auro-tabpanel>
<auro-tabpanel><span><a>Tab 2 content</a></span></auro-tabpanel>
<auro-tabpanel><span>Tab 3 content</span></auro-tabpanel>
<auro-tabpanel><span>Disabled content</span></auro-tabpanel>
</div>
</auro-tabgroup>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion lowProfile justifyRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/tab-selected.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/tab-selected.html -->

<pre class="language-html"><code class="language-html">&lt;div style="margin-bottom: 36px;"&gt;
  &lt;button onClick="addListener()"&gt;Add event listener&lt;/button&gt;
  &lt;button onClick="removeListener()"&gt;Remove event listener&lt;/button&gt;
&lt;/div&gt;
&#10;&lt;auro-tabgroup id="tab-selected-example"&gt;
  &lt;div slot="tabs"&gt;
    &lt;auro-tab&gt;
      Baggage info
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      Select me!
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      More
    &lt;/auro-tab&gt;
    &lt;auro-tab disabled&gt;
      Disabled
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      No panel
    &lt;/auro-tab&gt;
  &lt;/div&gt;
  &lt;div slot="panels"&gt;
    &lt;auro-tabpanel&gt;
      &lt;span&gt;Tab 1 content&lt;/span&gt;
    &lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;&lt;a&gt;Tab 2 content&lt;/a&gt;&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 3 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Disabled content&lt;/span&gt;&lt;/auro-tabpanel&gt;
  &lt;/div&gt;
&lt;/auro-tabgroup&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../demo/utils/onTabSelected.js) -->
<!-- The below code snippet is automatically added from ./../demo/utils/onTabSelected.js -->

<pre class="language-js"><code class="language-js">export function onTabSelected(e) {
  console.info(`Tab selected: ${e.target.innerText}`);
}
export function addListener() {
  window.addEventListener("tab-selected", onTabSelected);
}
export function removeListener() {
  window.removeEventListener("tab-selected", onTabSelected);
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Slot examples

#### `tabs` and `panels`

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-tabgroup>
<div slot="tabs">
<auro-tab>
        Baggage info
</auro-tab>
<auro-tab>
        Help
</auro-tab>
<auro-tab>
        More
</auro-tab>
<auro-tab>
        No panel
</auro-tab>
</div>
<div slot="panels">
<auro-tabpanel>
<span>Tab 1 content</span>
</auro-tabpanel>
<auro-tabpanel><span>Tab 2 content</span></auro-tabpanel>
<auro-tabpanel><span>Tab 3 content</span></auro-tabpanel>
</div>
</auro-tabgroup>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion lowProfile justifyRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-tabgroup&gt;
  &lt;div slot="tabs"&gt;
    &lt;auro-tab&gt;
      Baggage info
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      Help
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      More
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      No panel
    &lt;/auro-tab&gt;
  &lt;/div&gt;
  &lt;div slot="panels"&gt;
    &lt;auro-tabpanel&gt;
      &lt;span&gt;Tab 1 content&lt;/span&gt;
    &lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 2 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 3 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
  &lt;/div&gt;
&lt;/auro-tabgroup&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Visual state on dark background

Use `appearance="inverse"` when the tab group sits on a dark background.

<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/inverseAppearance.html) -->
<!-- The below content is automatically added from ./../apiExamples/inverseAppearance.html -->
<div style="color: white;">
<auro-tabgroup appearance="inverse">
<div slot="tabs">
<auro-tab>
        Baggage info
</auro-tab>
<auro-tab>
        Help
</auro-tab>
<auro-tab>
        More
</auro-tab>
<auro-tab>
        No panel
</auro-tab>
</div>
<div slot="panels">
<auro-tabpanel>
<span>Tab 1 content</span>
</auro-tabpanel>
<auro-tabpanel><span>Tab 2 content</span></auro-tabpanel>
<auro-tabpanel><span>Tab 3 content</span></auro-tabpanel>
</div>
</auro-tabgroup>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion lowProfile justifyRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/inverseAppearance.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/inverseAppearance.html -->

<pre class="language-html"><code class="language-html">&lt;div style="color: white;"&gt;
  &lt;auro-tabgroup appearance="inverse"&gt;
  &lt;div slot="tabs"&gt;
    &lt;auro-tab&gt;
      Baggage info
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      Help
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      More
    &lt;/auro-tab&gt;
    &lt;auro-tab&gt;
      No panel
    &lt;/auro-tab&gt;
  &lt;/div&gt;
  &lt;div slot="panels"&gt;
    &lt;auro-tabpanel&gt;
      &lt;span&gt;Tab 1 content&lt;/span&gt;
    &lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 2 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
    &lt;auro-tabpanel&gt;&lt;span&gt;Tab 3 content&lt;/span&gt;&lt;/auro-tabpanel&gt;
  &lt;/div&gt;
&lt;/auro-tabgroup&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
