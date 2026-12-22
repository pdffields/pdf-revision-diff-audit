#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

function summarizePdf(buf, fileName) {
  const text = buf.toString('latin1');
  if (!text.startsWith('%PDF-')) throw new Error(`Not a valid PDF file: ${fileName}`);
  return {
    file: path.basename(fileName),
    bytes: buf.byteLength,
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    pages: (text.match(/\/Type\s*\/Page\b(?!s)/g) || []).length,
    eofRevisions: (text.match(/%%EOF/g) || []).length,
    fonts: (text.match(/\/Type\s*\/Font\b/g) || []).length,
    images: (text.match(/\/Subtype\s*\/Image\b/g) || []).length
  };
}

function comparePdfRevisions(bufA, nameA, bufB, nameB) {
  const a = summarizePdf(bufA, nameA);
  const b = summarizePdf(bufB, nameB);
  return {
    identicalBytes: a.sha256 === b.sha256,
    pageDelta: b.pages - a.pages,
    byteDelta: b.bytes - a.bytes,
    revisionDelta: b.eofRevisions - a.eofRevisions,
    original: a,
    revised: b,
    webTool: 'https://www.pdffields.com/compare-pdf'
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const asJson = args.includes('--json');
  const files = args.filter((a) => !a.startsWith('--'));
  if (files.length < 2) {
    console.error('Usage: pdf-revision-diff-audit <original.pdf> <revised.pdf> [--json]');
    process.exit(1);
  }
  const r = comparePdfRevisions(fs.readFileSync(files[0]), files[0], fs.readFileSync(files[1]), files[1]);
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`Identical: ${r.identicalBytes} | Page Delta: ${r.pageDelta} | Byte Delta: ${r.byteDelta} | Revision Delta: ${r.revisionDelta}`);
    console.log(`Visual & semantic PDF diff locally: ${r.webTool}`);
  }
}

module.exports = { comparePdfRevisions, summarizePdf };
