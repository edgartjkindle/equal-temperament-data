// hz-to-note.js — read a frequency as the nearest equal-temperament note name.
// Reference implementation of the formula used by audiotomidiconverter.com.
// A4 = 440 Hz by default. No dependencies: node hz-to-note.js 440 [A4]

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function hzToNote(hz, a4 = 440) {
  if (!(hz > 0)) throw new Error('frequency must be > 0 Hz');
  // MIDI number of the nearest semitone; 69 = A4.
  const midi = Math.round(69 + 12 * Math.log2(hz / a4));
  const note = NAMES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  const exactHz = a4 * Math.pow(2, (midi - 69) / 12);
  const cents = 1200 * Math.log2(hz / exactHz);
  return { note: `${note}${octave}`, midi, hz: +hz.toFixed(4), exactHz: +exactHz.toFixed(4), cents: +cents.toFixed(2) };
}

// Inverse: note name / MIDI number to frequency.
function noteToHz(midi, a4 = 440) {
  return +(a4 * Math.pow(2, (midi - 69) / 12)).toFixed(4);
}

const arg = parseFloat(process.argv[2]);
const a4 = parseFloat(process.argv[3] || '440');
if (!isNaN(arg)) {
  console.log(JSON.stringify(hzToNote(arg, a4)));
} else {
  // Self-check against known anchors.
  for (const [hz, want] of [[261.6256, 'C4'], [440, 'A4'], [82.4069, 'E2'], [1760, 'A6']]) {
    const got = hzToNote(hz).note;
    console.log(`${hz} Hz -> ${got} ${got === want ? 'OK' : 'MISMATCH want ' + want}`);
  }
  console.log('A4 =', noteToHz(69), 'Hz; C4 =', noteToHz(60), 'Hz');
  console.log('usage: node hz-to-note.js 440 [a4=440]');
}

if (typeof module !== 'undefined') module.exports = { hzToNote, noteToHz };
