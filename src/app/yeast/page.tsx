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
            Divide the space inside an 8.5-liter shoebox into 100 trillion
            equal parts. Each part is <strong>85 µm³</strong>, about the
            volume of a yeast cell.
          </p>
          <p>
            For <i>Saccharomyces cerevisiae</i> in fermentation, we’ll start
            with a working range of <strong>27–270 µm³</strong> per cell.
          </p>

          <figure className="py-3">
            <div className="grid grid-cols-3 gap-2 text-center sm:gap-6">
              {[27, 85, 270].map((volume) => (
                <div key={volume}>
                  <CellInBox volume={volume} />
                  <div className="mt-2 tabular-nums">{volume} µm³</div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-center text-base italic opacity-80">
              Each cube is 10 µm on a side.
            </figcaption>
          </figure>

          <p>
            Any prediction we make from the genome must respect that space. In an 85 µm³ cell, a 20 µm³ vacuole leaves at
            most 65 µm³ for everything outside it.
          </p>

          <details className="border-t border-[#cfc2ab] pt-4 text-base dark:border-[#51483e]">
            <summary className="cursor-pointer underline-offset-4 hover:underline">
              Assumptions and data
            </summary>
            <div className="mt-4 space-y-4 [&_a]:underline [&_a]:underline-offset-4">
              <p>
                The shoebox measures 34 × 25 × 10 cm. The comparison counts
                cell volume alone, with no gaps between cells. The drawings
                use ellipsoids with a length-to-width ratio of 1.25.
              </p>
              <p>
                <strong>How wide a range?</strong> The endpoints are modeling
                choices. We allow roughly a factor of three either side of
                85 µm³. Some of the underlying studies report only averages
                or medians, so the spread depends on assumptions about
                variation within each study. We can’t assign a percentage
                of fermentation cells that will fall inside this range.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong>27–270 µm³</strong> for an initial model of ordinary fermentation.</li>
                <li><strong>10–550 µm³</strong> to test sensitivity to growth phase and stress.</li>
                <li><strong>1–5,000 µm³</strong> as a loose numerical check for implausible model outputs.</li>
              </ul>
              <p>
                <strong>How extreme is the permissive model?</strong> In
                our sample below, the smallest estimate (20 µm³) was 20 times
                the 1 µm³ floor. The largest (116 µm³) was about 1/43 of the
                5,000 µm³ ceiling.
              </p>
              <p>
                Other experiments push closer to both limits. In one{" "}
                <a href="https://doi.org/10.1073/pnas.2531280123">small-cell strain</a>,
                the most common volume was about 9 µm³. In a{" "}
                <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0209301#pone-0209301-g004">giant-cell experiment</a>,
                the group of largest mother cells averaged over 1,200 µm³,
                about a quarter of our ceiling. Neither study establishes
                a record for an individual cell.
              </p>
              <p>
                For scale, a{" "}
                <a href="https://doi.org/10.3390/s24196271">laser diffraction study</a>{" "}
                reported median diameters of 4.61 and 5.73 µm in two yeast
                suspensions, equivalent to spheres of 51 and 99 µm³. In{" "}
                <a href="https://doi.org/10.1093/femsyr/foy052">cold fermentation</a>,
                the reported critical diameter reached 10.2 µm, about 556 µm³
                for a sphere. These measurements describe different stages
                and populations.
              </p>
              <p>
                <strong>One laboratory sample.</strong> For comparison, we used the{" "}
                <a href="https://doi.org/10.7488/ds/3427">microscopy data</a>{" "}
                from{" "}
                <a href="https://doi.org/10.7554/eLife.79812">Pietsch et al. (2023)</a>,
                figure 4. The authors estimated volumes from two-dimensional
                outlines using a geometric model.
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
                end leaves 195 (95.1%), from 43.17 to 101.94 µm³. The median
                was 62.61 µm³. This interval describes the spread in this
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
  // Orthographic projection of a 10 µm cube at 12.8 SVG units per µm.
  // The long axis lies in the image plane. V = 4πab²/3, a = 1.25b.
  const radius = 12.8 * Math.cbrt((3 * volume) / (4 * Math.PI * 1.25));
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
  // Counts in 5 µm³ bins, starting at 20 and ending just below 120.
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
      <figcaption className="text-center italic">Number of cells by volume (5 µm³ per bar)</figcaption>
    </figure>
  );
}
