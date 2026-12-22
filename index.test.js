const test = require('node:test');
const assert = require('node:assert/strict');
const { comparePdfRevisions } = require('./index.js');

test('detects identical PDFs and counts page/revision deltas between versions', () => {
  const v1 = Buffer.from('%PDF-1.7\n1 0 obj<</Type/Page>>endobj\n%%EOF');
  const v2 = Buffer.from('%PDF-1.7\n1 0 obj<</Type/Page>>endobj\n2 0 obj<</Type/Page>>endobj\n%%EOF\n%%EOF');
  assert.equal(comparePdfRevisions(v1, 'a.pdf', v1, 'a.pdf').identicalBytes, true);
  const d = comparePdfRevisions(v1, 'v1.pdf', v2, 'v2.pdf');
  assert.equal(d.identicalBytes, false);
  assert.equal(d.pageDelta, 1);
  assert.equal(d.revisionDelta, 1);
});
