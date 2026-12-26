import React from "react";

const NB = "\u00a0";
const glue = (s: string) => s.replace(/ /g, NB);

/** Phrases that must stay on one line, on every screen width. */
const KEEP = [
  /\bYears? \d(?: and \d)?/g,
  /\bABN [\d ]*\d/g,
  /\b\d{1,2} (?:January|February|March)(?: \d{4})?/g,
  /(?:\$\d+|\b\d+)(?:-day)? (?:days?|minutes?|tests?|questions?|cm|a (?:week|month))\b/g,
  /\bQuestion \d+(?: of \d+)?/g,
  /\bUp to \d+/gi,
  /\d+ × \$?\d+(?: = \$?\d+)?/g,
  /\$\d+ − \$\d+(?: = \$\d+)?/g,
];

/** Keeps phrases whole and stops a short last word sitting alone on its own line. */
export function tidyString(text: string, heading = false): string {
  // A word joiner after the hyphen stops "7-day" breaking into "7-" and "day".
  let out = KEEP.reduce((s, re) => s.replace(re, glue), text).replace(
    /(\d)-(?=[a-z])/g,
    "$1-\u2060"
  );
  // Headings are balanced by CSS instead. Last two words stay together when the pair is short enough not to force an ugly gap.
  if (!heading && out.trim().split(/ +/).length > 3) {
    out = out.replace(/ (\S{1,16})(\s*)$/, (m, last: string, end: string) =>
      last.includes("@") ? m : `${NB}${last}${end}`
    );
  }
  return out;
}

/** Applies tidyString to all the text inside an element. Wrap what a component returns. */
export function tidy(node: React.ReactNode, heading = false): React.ReactNode {
  if (typeof node === "string") return tidyString(node, heading);
  if (Array.isArray(node))
    return React.Children.map(node, k => tidy(k, heading));
  if (!React.isValidElement<{ children?: React.ReactNode }>(node)) return node;
  const kids = node.props.children;
  if (kids === undefined || typeof kids === "function") return node;
  const inHeading = heading || /^h\d$/.test(String(node.type));
  return Array.isArray(kids)
    ? React.cloneElement(node, undefined, ...kids.map(k => tidy(k, inHeading)))
    : React.cloneElement(node, undefined, tidy(kids, inHeading));
}
