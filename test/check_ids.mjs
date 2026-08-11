import fs from 'node:fs';

const code = fs.readFileSync('worker.js', 'utf8');
const idMatches = Array.from(code.matchAll(/getElementById\(["']([^"']+)["']\)/g)).map(m => m[1]);
const querySelectorMatches = Array.from(code.matchAll(/querySelector\(['"]#([^"'\s.\[>:+~,]+)['"]\)/g)).map(m => m[1]);
const allUsedIds = Array.from(new Set([...idMatches, ...querySelectorMatches]));

const htmlIds = new Set(Array.from(code.matchAll(/id=["']([^"']+)["']/g)).map(m => m[1]));

const missing = allUsedIds.filter(id => !htmlIds.has(id));
console.log('Checked', allUsedIds.length, 'used IDs.');
console.log('Missing IDs:', missing);
