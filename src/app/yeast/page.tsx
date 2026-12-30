import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Notes on Yeast · Zak King",
  description: "A science report on yeast by Zak King.",
};

export default function YeastPage() {
  return (
    <main className="min-h-screen bg-[#f8f2e5] px-6 py-16 font-serif text-[#382b20] dark:bg-[#1c1916] dark:text-[#f1e7d5] sm:py-24">
      <article className="mx-auto max-w-2xl text-lg leading-relaxed">
        <header className="mb-10 border-b border-[#cfc2ab] dark:border-[#51483e] pb-8">
          <h1 className="text-6xl tracking-tight sm:text-7xl">Notes on Yeast</h1>
          <p className="mt-4">
            Zak King
            <span className="mx-3" aria-hidden="true">·</span>
            <time dateTime="2026-12-30">December 30, 2026</time>
          </p>
        </header>
        <section aria-labelledby="volume" className="space-y-5">
          <h2 id="volume" className="text-3xl">1. Volume</h2>
          <p>
            Imagine a single baker’s yeast cell in a transparent box, eight
            micrometers on a side. How much of the box does it fill?
          </p>
          <p>
            We looked at 205 <i>Saccharomyces cerevisiae</i>{" "}
            mother cells that had formed a bud by the three-hour mark in a
            microscopy experiment. At that point the median cell occupied <strong>63 µm³</strong>,
            about one eighth of the box. The middle 95% spanned roughly{" "}
            <strong>43 to 102 µm³</strong>.
          </p>

          <figure className="py-3">
            <div className="grid grid-cols-3 gap-2 text-center sm:gap-6">
              {[43, 63, 102].map((volume) => (
                <div key={volume}>
                  <CellInBox volume={volume} />
                  <div className="mt-2 tabular-nums">{volume} µm³</div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-center text-base italic opacity-80">
              Three volumes at the same scale. Each cube is 8 µm across.
            </figcaption>
          </figure>

          <p>
            These estimates come from the outlines of living cells. We can
            see their length and width in the images. We have to infer their
            depth. The smallest and largest estimates were 20 and 116 µm³.
            A different strain, a newborn daughter or even the same cell an
            hour later could fall outside this range.
          </p>
          <p>
            Suppose a model reads the yeast genome and predicts the size of
            each compartment in the cell. In a 63 µm³ cell, a vacuole
            occupying 20 µm³ would leave at most 43 µm³ for everything
            outside it. Even a model that predicts each size well on its
            own can fail this test when we put the cell together.
          </p>

          <details className="border-t border-[#cfc2ab] pt-4 text-base dark:border-[#51483e]">
            <summary className="cursor-pointer underline-offset-4 hover:underline">
              Data and calculation
            </summary>
            <div className="mt-4 space-y-4 [&_a]:underline [&_a]:underline-offset-4">
              <p>
                We used the{" "}
                <a href="https://doi.org/10.7488/ds/3427">microscopy data</a>{" "}
                from{" "}
                <a href="https://doi.org/10.7554/eLife.79812">Pietsch et al. (2023)</a>,
                figure 4. The authors estimated volumes from two-dimensional
                outlines using a geometric model. The drawings above use
                simplified ellipsoids with a length-to-width ratio of 1.25.
              </p>
              <p>
                In <code className="break-all text-sm">Fig4_glucose_lowglucose_glucose_myo1_whi5.h5</code>,
                we took one finite mother-cell volume per track from row 36
                of <code>/M/vol</code> (counting from zero), about three
                hours into the recording in 2% glucose. We included only
                tracks with a bud previously detected in rows 0–35 of{" "}
                <code>/M/births</code>. Bud volume is separate.
              </p>
              <VolumeDistribution />
              <p>
                Sorting the 205 estimates and setting aside five at each
                end leaves 195 (95.1%), from 43.17 to 101.94 µm³. The median
                was 62.61 µm³. This interval describes the spread in this
                sample. It gives no guarantee that another sample will have the same range.
              </p>
            </div>
          </details>
        </section>
      </article>
    </main>
  );
}

function CellInBox({ volume }: { volume: number }) {
  // Orthographic projection of an 8 µm cube at 16 SVG units per µm.
  // The long axis lies in the image plane. V = 4πab²/3, a = 1.25b.
  const radius = 16 * Math.cbrt((3 * volume) / (4 * Math.PI * 1.25));
  const shade = `cell-${volume}`;
  return (
    <svg viewBox="-100 -96 200 192" aria-hidden="true" className="w-full">
      <defs>
        <radialGradient id={shade} cx="34%" cy="27%" r="76%">
          <stop stopColor="#ffedb8" />
          <stop offset=".55" stopColor="#e8b66c" />
          <stop offset=".88" stopColor="#b46a39" />
          <stop offset="1" stopColor="#824126" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M-28 -87V35L-86 70M-28 35L86 52" strokeDasharray="4 4" opacity=".36" />
        <path d="M-86 -52L-28 -87L86 -70V52L28 87L-86 70Z" opacity=".65" />
      </g>
      <g transform={`rotate(-24) scale(${radius * 1.25} ${radius})`}>
        <ellipse rx="1" ry="1" fill={`url(#${shade})`} stroke="#824126" strokeWidth=".028" />
        <ellipse rx=".93" ry=".93" fill="none" stroke="#ffe2a1" strokeWidth=".017" opacity=".8" />
      </g>
      <path d="M-86 -52L28 -35L86 -70M28 -35V87" stroke="currentColor" strokeWidth="1.4" fill="none" opacity=".8" />
    </svg>
  );
}

function VolumeDistribution() {
  // Counts in 5 µm³ bins, starting at 20 and ending just below 120.
  const counts = [2, 0, 0, 1, 5, 16, 35, 26, 31, 28, 23, 14, 11, 5, 1, 1, 4, 1, 0, 1];
  return (
    <figure>
      <svg viewBox="-23 -9 565 170" className="w-full" role="img"
        aria-label="Histogram of 205 mother cells. The most common volume bin was 50 to under 55 cubic micrometers, with 35 cells.">
        {[10, 20, 30].map((count) => (
          <g key={count}>
            <text x="9" y={127 - 3 * count} textAnchor="end" fontSize="20" fill="currentColor">{count}</text>
            <path d={`M20 ${120 - 3 * count}H520`} stroke="currentColor" opacity=".25" />
          </g>
        ))}
        {counts.map((count, i) => (
          <rect key={i} x={21 + i * 25} y={120 - 3 * count} width="23"
            height={3 * count} className="fill-[#98512a] dark:fill-[#e2ae70]">
            <title>{`${20 + 5 * i} to under ${25 + 5 * i} µm³ · ${count} cells`}</title>
          </rect>
        ))}
        <path d="M20 120H520" stroke="currentColor" />
        {[20, 40, 60, 80, 100, 120].map((value) => (
          <text key={value} x={20 + (value - 20) * 5} y="147" textAnchor="middle" fontSize="21" fill="currentColor">{value}</text>
        ))}
      </svg>
      <figcaption className="text-center italic">Number of cells by volume (5 µm³ per bar)</figcaption>
    </figure>
  );
}
