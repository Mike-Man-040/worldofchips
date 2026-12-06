// Small shared blocks for engagement (Dec 2026):
//  - xmasStrip(): a slim Christmas gift-guide link at the top of busy pages. It removes itself
//    in the browser after XMAS_UNTIL, and the builders stop printing it once that date has passed.
//  - nextSteps(): three "where next" cards at the end of the reading part of a page.
export const XMAS_UNTIL = '2026-12-25';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function xmasStrip(indent = '    ') {
  if (new Date().toISOString().slice(0, 10) >= XMAS_UNTIL) return '';
  return `${indent}<p class="xmas-strip" data-until="${XMAS_UNTIL}"><span aria-hidden="true">&#127876;</span> Buying for a chip lover? <a href="/christmas-chip-gifts-2026/">Christmas chip gift guide &#8594;</a></p>
${indent}<script>(function(s){if(s&&new Date().toISOString().slice(0,10)>=s.getAttribute('data-until'))s.remove()})(document.currentScript.previousElementSibling)</script>
`;
}

// items: [[href, icon, title, line], ...] (3 recommended)
export function nextSteps(items, indent = '    ') {
  return `${indent}<nav class="next-steps" aria-label="Where next">
${indent}  <h2>Where next?</h2>
${indent}  <div class="next-steps-grid">
${items.map(([href, icon, title, line]) => `${indent}    <a href="${href}" class="next-step"><span class="next-step-icon" aria-hidden="true">${icon}</span><span class="next-step-title">${esc(title)}</span><span class="next-step-line">${esc(line)}</span></a>`).join('\n')}
${indent}  </div>
${indent}</nav>
`;
}
