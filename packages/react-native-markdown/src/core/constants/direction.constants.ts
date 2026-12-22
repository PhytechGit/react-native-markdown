export const RTL_CHAR_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x0590, 0x08ff],
  [0xfb1d, 0xfdff],
  [0xfe70, 0xfeff],
  [0x10800, 0x10fff],
  [0x1e800, 0x1efff],
];

// Share of words with RTL letters below which text is LTR, and above which it is RTL.
// Between the two, the first word decides. Counting words, not letters, keeps short
// unvoweled Hebrew words from being outweighed, and the low bound keeps a Hebrew
// sentence RTL when it lists English names, as in "ב-Block 7 וב-Block 9".
export const RTL_WORD_SHARE_LTR_BELOW = 0.4;

export const RTL_WORD_SHARE_RTL_ABOVE = 0.6;

export const LTR_CHAR_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x0041, 0x005a],
  [0x0061, 0x007a],
  [0x00c0, 0x00d6],
  [0x00d8, 0x00f6],
  [0x00f8, 0x02b8],
  [0x0370, 0x03ff],
  [0x0400, 0x052f],
  [0x0900, 0x1fff],
  [0x2c00, 0x2dff],
  [0x3040, 0x9fff],
  [0xac00, 0xd7af],
];
