import fs from 'node:fs';

const code = fs.readFileSync('worker.js', 'utf8');

// Find all document.querySelector / document.querySelectorAll calls
const qsMatches = Array.from(code.matchAll(/(?:document|element|container|empty|card|stage)\.querySelector(?:All)?\(['"]([^"']+)['"]\)/g)).map(m => m[1]);

console.log('Found querySelectors:', qsMatches.length);
const classesInJs = new Set();
for (const sel of qsMatches) {
  const classes = sel.match(/\.([a-zA-Z0-9_-]+)/g);
  if (classes) {
    classes.forEach(c => classesInJs.add(c.slice(1)));
  }
}

const htmlClasses = new Set();
const classAttrMatches = Array.from(code.matchAll(/class=["']([^"']+)["']/g));
for (const m of classAttrMatches) {
  m[1].split(/\s+/).forEach(c => {
    if (c) htmlClasses.add(c);
  });
}

const missingClasses = Array.from(classesInJs).filter(c => !htmlClasses.has(c));
console.log('Checked', classesInJs.size, 'classes used in JS selectors.');
console.log('Classes not found in base HTML template (may be dynamically created or SVG):', missingClasses);
