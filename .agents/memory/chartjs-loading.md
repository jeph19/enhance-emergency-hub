---
name: Chart.js loading in module script
description: How Chart.js must be loaded to avoid "Chart is not defined" errors
---

## Rule
Load Chart.js as a regular `<script>` tag (NOT as an ES module import inside `<script type="module">`). Regular `<script>` tags always execute before `<script type="module">` in the browser, so `window.Chart` is guaranteed to be defined by the time the module runs.

## Correct pattern in `<head>`
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script>window.Chart||document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js"><\/script>')</script>
```
After the first script tag, a second inline script checks if `Chart` is defined. If not, `document.write` injects the fallback synchronously during page parse — this is the only reliable way to do CDN fallback for `<script>` elements.

**Important:** The `onerror="this.src='...'"` pattern does NOT work for script elements (only works for `<img>`). Changing `this.src` on a failed script element does nothing.

## Guard in renderStatistics
Always include this guard before calling `new Chart(...)`:
```javascript
if (typeof Chart === 'undefined') {
  document.querySelectorAll('.chart-container').forEach(el => {
    el.innerHTML = '<p style="color:#b30000;padding:12px">⚠️ Charts loading… please wait and click Statistics again.</p>';
  });
  return;
}
```

## What NOT to do
- Do NOT `import { Chart, registerables } from "https://esm.sh/chart.js@4.4.0"` — esm.sh is unreliable in the Replit environment and can silently fail or cause the entire module to fail to load.
- Do NOT add Chart.js as an ES module import inside the Firebase `<script type="module">` block.

## Why
`<script type="module">` is deferred and runs after all regular `<script>` tags finish. A CDN `<script>` tag for a UMD library runs synchronously and sets `window.Chart` before any module code executes. The esm.sh approach broke because named exports from esm.sh for chart.js are unreliable, causing the whole module import to fail.
