/** Book-specific settings — the only file that differs between mecmath editions. */
export default {
  srcRoot: 'mecmath-elementary-calculus',
  masterTex: 'calc12book.tex',
  masterBase: 'calc12book',
  bookTitle: 'Elementary Calculus',
  keywords: 'Elementary Calculus, Calculus, Mathematics, Open Textbook, Michael Corral',
  tagline: 'An Open Textbook (Michael Corral)',
  description:
    'Elementary Calculus by Michael Corral covers single-variable calculus ' +
    '(Calculus I and II): limits, derivatives, integrals, series, and applications.',
  pdfPrefix: 'calc12',
  pageFloor: 45,
  // Known renderer gaps tolerated by scripts/verify-build.js.
  maxWarnings: 10,
  maxUnknownConstructs: 40,
  sourceUrl: 'https://www.mecmath.net/calculus/',
  sourceLabel: 'mecmath.net/calculus',
  libreTextsUrl:
    'https://math.libretexts.org/Bookshelves/Calculus/Elementary_Calculus_2e_(Corral)',
  libreTextsLabel: 'LibreTexts (Elementary Calculus 2e)',
  license: 'GFDL-1.3',
  licenseUrl: 'https://www.gnu.org/licenses/fdl-1.3.html',
  licenseLabel: 'GNU Free Documentation License 1.3',
};
