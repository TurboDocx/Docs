// Turns the "## Step 1: Open TurboSign" sections of a short guide into numbered steps (.dx-step in
// src/css/guide.scss). The heading keeps its words and its anchor. A guide whose steps have their own
// sub-sections is a long read and keeps plain headings. Tests: scripts/step-sections.test.mjs
const STEP = /^Step (\d+):\s*/;
const level = (node) => (node.type === 'element' && /^h[1-6]$/.test(node.tagName) ? Number(node.tagName[1]) : 0);
const stepOf = (node) => (level(node) === 2 && node.children[0]?.type === 'text' ? node.children[0].value.match(STEP) : null);

export default function stepSections() {
  return (tree) => {
    const out = [];
    let step = null;
    for (const node of tree.children) {
      const match = stepOf(node);
      if (match) {
        const [first, ...rest] = node.children;
        const label = { type: 'element', tagName: 'span', properties: { className: ['dx-sr-only'] }, children: [{ type: 'text', value: match[0] }] };
        const heading = { ...node, children: [label, { ...first, value: first.value.slice(match[0].length) }, ...rest] };
        step = { type: 'element', tagName: 'section', properties: { className: ['dx-step'], 'data-step': match[1] }, children: [heading] };
        out.push(step);
        continue;
      }
      if (step && level(node) > 2) return; // a long guide
      if (level(node)) step = null;
      (step ? step.children : out).push(node);
    }
    tree.children = out;
  };
}
