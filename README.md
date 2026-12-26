# ListMitra

Compare two lists of numeric references without uploading them to a server. Designed for people reconciling register entries, ticket numbers or spreadsheet exports across English and Marathi or Hindi workflows.

## Run it

Download the repository ZIP from **Code → Download ZIP**, extract it and open **index.html** in a modern browser. Keep the JavaScript files beside it. No installation, account or internet connection is needed after downloading.

1. Choose **Try example** with both boxes empty, or paste one number per line.
2. Choose **Only A** for missing entries in B, **Only B** for additions, or **Both** for matches. **Repeated** finds numbers occurring twice or more within either list.
3. Check the original line numbers in the table. Correct any skipped lines before relying on the results.
4. **Save results** downloads all unique numbers in the selected filter as plain text, including rows beyond the visible page. Import them as text in spreadsheets to preserve leading zeros.

## Example

| Reference | A lines | B lines |
| --- | --- | --- |
| 0012 | 1 | 1 |
| 0013 | 2, 3 | — |
| 0034 | 4 | 3 |
| 0014 | — | 2 |

The built-in example matches ००१२ with 0012. It finds two shared references, one unique to each list and one repeated in A.

## Rules and privacy

The comparison trims surrounding whitespace, ignores blank lines and converts Devanagari digits to ASCII. It rejects other characters, including commas, signs and internal spaces. References are strings, so 12 and 012 stay distinct. Results follow first appearance in A, then new entries in B.

The app uses no network calls, analytics or browser storage APIs. Browser session recovery, clipboard history and downloaded files can retain data. Use fictional or authorized data and clear both lists when finished.

## Development

Run `node --test` with Node.js 20 or newer. No third-party packages are needed. The comparison logic lives in compare.js and the browser controls in ui.js. For bug reports, include a minimal fictional input and the expected result. Avoid posting real identifiers.

Potential contributions include translations and support for additional numeral systems with test cases.

## License

MIT. See [LICENSE](LICENSE).
