/**
 * Phrases such as "Year 5", "28 January 2027" and "50 minutes" never split across two
 * lines, on any page or screen size. Works on the rendered text, so new copy is covered.
 */
const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
const KEEP = new RegExp(
  [
    "\\bYears? \\d(?:(?:, \\d)*,? (?:and|or|to) \\d)?",
    `\\b\\d{1,2} (?:${MONTH})(?: \\d{4})?`,
    "\\$\\d+(?: (?:a|per) (?:month|week))?",
    "(?<!Year )(?<!Year\u00a0)\\b\\d+ (?:minutes?|questions?|days?|families|tests?|hours?|marks|weeks?|months?|sessions?)\\b",
    "\\bABN [\\d ]*\\d",
    "\\bPty Ltd\\b",
  ].join("|"),
  "g"
);
const SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/;

function fix(node: Text) {
  if (!node.parentElement || SKIP.test(node.parentElement.tagName)) return;
  const next = node.data.replace(KEEP, m => m.replace(/ /g, "\u00a0"));
  if (next !== node.data) node.data = next;
}

function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return fix(root as Text);
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (it.nextNode()) fix(it.currentNode as Text);
}

/** Tidies an element now and as it changes. Returns the clean-up. */
export function keepTogether(root: HTMLElement): () => void {
  walk(root);
  const seen = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "characterData") fix(m.target as Text);
      else m.addedNodes.forEach(walk);
    }
  });
  seen.observe(root, { childList: true, characterData: true, subtree: true });
  return () => seen.disconnect();
}
