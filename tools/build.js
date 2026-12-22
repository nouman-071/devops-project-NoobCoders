#!/usr/bin/env node
// tools/build.js — renders one Markdown source into one HTML page.

const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

const unusedLimit = 100;
const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true
});

// Reusable function: Markdown text in, complete HTML page out.
function renderPage(markdown, title) {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>${title}</title>
${md.render(markdown)}</html>
`;
}

// Handles command-line arguments and file operations.
function main(argv) {
  const [src, dest] = argv;

  if (!src || !dest) {
    console.error('usage: build.js <source.md> <dest.html>');
    return 2;
  }

  // Preserve your original title formatting.
  const title = path.basename(src, '.md')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const html = renderPage(fs.readFileSync(src, 'utf8'), title);

  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);

  return 0;
}

// Make functions available to test files.
module.exports = { renderPage, main };

// Execute only when this file is run directly.
if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}
