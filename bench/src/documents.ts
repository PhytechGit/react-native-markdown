// Deterministic "AI answer" documents. Every size contains headings, paragraphs with inline
// formatting, bullet and numbered lists, at least one GFM table and fenced code blocks, which is
// what assistant replies typically look like.

const INTRO = `Here is a practical plan for tuning the irrigation schedule. I looked at the **last 14 days** of sensor data, the forecast and the current \`valve-3\` program, and summarised what matters below.

`;

const SECTIONS: ((index: number) => string)[] = [
  (index) => `## ${index}. What the data shows

Soil moisture in the *north block* has been **below the refill point** for most afternoons, while the south block stays wet. The difference comes from two things: the north emitters are spaced wider, and the slope drains faster after each pulse.

- Afternoon stress appears on **9 of 14** days
- Night-time recovery is slower than last season
  - Especially after days above 34°C
  - The trend is clearer on the sandy rows
- The south block never drops below 70% of field capacity

`,
  (index) => `## ${index}. Comparing the blocks

| Block | Area (ha) | Avg. moisture | Stress hours / day | Suggested change |
|:--|--:|:-:|--:|:--|
| North | 12.4 | 18% | 3.5 | Add a second pulse |
| Center | 8.1 | 24% | 1.2 | Keep as is |
| South | 10.7 | 31% | 0.0 | Shorten by 15 min |
| East | 6.3 | 21% | 2.1 | Start 30 min earlier |

The table assumes the [default crop coefficient](https://example.com/kc) for this growth stage; if you changed it manually, the numbers shift by roughly ~10%.

`,
  (index) => `## ${index}. Automating the rule

You can express the rule as a small function and run it every morning before the first program starts:

\`\`\`ts
type Reading = { block: string; moisture: number; stressHours: number };

export const planPulses = (readings: Reading[], refillPoint = 0.2) =>
  readings
    .filter((reading) => reading.moisture < refillPoint || reading.stressHours > 2)
    .map((reading) => ({
      block: reading.block,
      extraPulseMinutes: Math.round((refillPoint - reading.moisture) * 300),
    }));
\`\`\`

Run it with yesterday's readings and compare the output with what the grower actually did.

`,
  (index) => `## ${index}. Step-by-step rollout

1. Apply the new schedule to the **north block** only.
2. Keep the other blocks unchanged for one week as a control.
3. Check the dendrometer curves every morning:
   - shrinkage should drop below \`120 µm\`
   - recovery should finish before 06:00
4. If both hold for 5 days, roll out to the east block.

> **Note:** do not change the fertigation recipe at the same time, otherwise you will not know which change caused the effect.

`,
  (index) => `### ${index}. Quick check from the command line

If you export the readings to CSV you can sanity-check them before importing:

\`\`\`bash
csvcut -c block,moisture readings.csv | csvstat --mean
grep -c "north" readings.csv
\`\`\`

\`\`\`python
import pandas as pd

df = pd.read_csv("readings.csv", parse_dates=["time"])
daily = df.groupby(["block", df.time.dt.date])["moisture"].min()
print(daily.unstack(0).tail(7))
\`\`\`

`,
  (index) => `## ${index}. Risks and trade-offs

Adding a second pulse increases water use by about **6–8%** on the north block, but the yield model predicts a gain that more than covers it. The main risks are:

- ~~Over-irrigating the center block~~ (not affected by this change)
- Leaching nitrogen on the sandy rows if pulses are too long
- Pump capacity: the second pulse overlaps with the *south* program on Tuesdays

Keep an eye on the [pressure dashboard](https://example.com/pressure) during the first week, and set an alert if line pressure drops under \`2.1 bar\`.

`,
];

const SUMMARY = `---

**Summary:** start with the north block, add a short afternoon pulse, keep everything else unchanged for a week, and compare stress hours before rolling out further.
`;

/** Builds a document of roughly `targetLength` characters out of whole sections. */
export const buildDocument = (targetLength: number) => {
  let body = INTRO;
  let index = 0;
  while (body.length + SUMMARY.length < targetLength) {
    const section = SECTIONS[index % SECTIONS.length];
    if (!section) break;
    body += section(index + 1);
    index += 1;
  }
  return body + SUMMARY;
};

export const DOCUMENT_SIZES = [2_000, 8_000, 32_000] as const;

export const DOCUMENTS = DOCUMENT_SIZES.map((size) => ({
  label: `${size / 1000}k`,
  source: buildDocument(size),
}));
