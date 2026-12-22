# pdf-revision-diff-audit

Zero-dependency Node.js CLI to compare two PDF documents locally before running a visual or semantic redline diff: compares SHA-256 file hashes, page counts, `%%EOF` revision counts, `/MediaBox` geometry, and font/image counts.

## Usage

```bash
node index.js original.pdf revised.pdf [--json]
```

## Browser-Local Visual & Semantic PDF Comparison Tool

Compare two PDF contracts side by side with pixel-level overlay and word-level redline diff locally in your browser with zero file uploads:
https://www.pdffields.com/compare-pdf

## License

MIT
