# equal-temperament-data

Small, dependency-free data and reference code for equal-temperament pitch work at A4 = 440 Hz.

The frequency table and the note-boundary table were transcribed from the public reference tables on [Audio to MIDI Converter](https://audiotomidiconverter.com/note-to-frequency), which documents the exact frequencies and the boundaries at which its own pitch detector changes output. Values here are the site's published numbers; the reference implementation below was checked against them.

## Contents

- `note-frequencies.csv` — ten note anchors: note name, MIDI number, exact frequency (Hz), width of one semitone in Hz, and the detector's read-back MIDI number.
- `midi-note-boundaries.csv` — eight flip points where the site's `DSP.midiOf` changes its result, beside the closed-form geometric-mean boundary.
- `hz-to-note.js` — zero-dependency Node reference for frequency -> note name (and the inverse). Self-checks against the CSV anchors.

## Reference implementation

```js
const midi = Math.round(69 + 12 * Math.log2(hz / a4));      // 69 = A4
const hz  = a4 * Math.pow(2, (midi - 69) / 12);            // inverse
```

Run the self-check:

```
node hz-to-note.js
```

Expected output: `261.6256 Hz -> C4`, `440 Hz -> A4`, `82.4069 Hz -> E2`, `1760 Hz -> A6`, `A4 = 440 Hz`, `C4 = 261.6256 Hz`.

## Notes

Rounding in the CSV follows the source tables (four decimals for frequencies, five for boundaries). The JavaScript reports `cents` as the signed deviation from the nearest equal-temperament pitch; a pure anchor returns 0.00.

MIT licensed.
