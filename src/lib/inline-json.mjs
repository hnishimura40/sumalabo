// Script elements use the HTML raw-text parser, including JSON data blocks.
export function inlineJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
