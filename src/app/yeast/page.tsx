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
            equal parts. Each part is 85 µm³. That&apos;s approximately the volume of a yeast cell.<sup>
              <a id="ref-statistics" href="#volume-statistics" aria-label="Footnote 1, statistics of yeast volume" className="px-1 underline">1</a>
            </sup>
          </p>
          <p>
            For <i>Saccharomyces cerevisiae</i> in fermentation, we’ll start
            by assigning about 95% probability to a cell volume between{" "}
            <strong>27 and 270 µm³</strong>.<sup>
              <a id="ref-bayes" href="#volume-bayes" aria-label="Footnote 2, Bayesian analysis and constraints" className="px-1 underline">2</a>
            </sup>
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
            Any prediction we make from the genome must respect that space.
          </p>

          <aside aria-label="Footnotes" className="space-y-4 border-t border-[#cfc2ab] pt-4 text-base dark:border-[#51483e] [&_a]:underline [&_a]:underline-offset-4">
            <details>
              <summary className="cursor-pointer font-semibold">1. Statistics of yeast volume</summary>
              <div id="volume-statistics" className="mt-3 scroll-mt-16 space-y-4">
                <p>
                  How big is a typical cell? A{" "}
                  <a href="https://doi.org/10.3390/s24196271">laser diffraction study</a>{" "}
                  reported median diameters of 4.61 and 5.73 µm in two yeast
                  suspensions. Spheres of those diameters occupy 51 and 99 µm³.
                  We use 85 µm³ as a working estimate. The shoebox measures
                  34 × 25 × 10 cm, and the drawings use ellipsoids 1.25 times
                  as long as they are wide.
                </p>
                <p>
                  In one sample of 205 mother cells, the median estimate was
                  62.6 µm³. Setting aside five at each end left 195 cells
                  between 43.2 and 101.9 µm³. That spread describes one strain
                  at one point in time. It tells us little about newborn
                  daughters or other fermentation conditions.
                </p>
                <VolumeDistribution />
                <p>
                  We used the{" "}
                  <a href="https://doi.org/10.7488/ds/3427">microscopy data</a>{" "}
                  from <a href="https://doi.org/10.7554/eLife.79812">Pietsch et al. (2023)</a>,
                  figure 4. The authors inferred depth from cell outlines.
                  In <code className="break-all text-sm">Fig4_glucose_lowglucose_glucose_myo1_whi5.h5</code>,
                  we took one finite estimate per track at hour three in
                  2% glucose (row 36 of <code>/M/vol</code>, counting from zero).
                  We required a bud in rows 0–35 of <code>/M/births</code>{" "}
                  and counted the mother alone.
                </p>
                <p>
                  Our smallest and largest estimates were 20 and 116 µm³.
                  In a <a href="https://doi.org/10.1073/pnas.2531280123">small-cell strain</a>,
                  the most common volume was about 9 µm³. In a{" "}
                  <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0209301#pone-0209301-g004">giant-cell experiment</a>,
                  the largest size group averaged over 1,200 µm³, roughly a
                  quarter of our permissive ceiling. Neither figure establishes
                  a record for an individual cell.{" "}
                  <a href="#ref-statistics" aria-label="Back to footnote 1 reference">↩</a>
                </p>
              </div>
            </details>
            <details>
              <summary className="cursor-pointer font-semibold">2. Bayesian analysis and physical constraints</summary>
              <div id="volume-bayes" className="mt-3 scroll-mt-20 space-y-4">
                <p>
                  Two compartments occupying separate regions of a cell
                  must fit inside it. That rule excludes impossible predictions.
                  A prior tells us how much weight to give the possibilities
                  that remain. A cell larger than 270 µm³ may be surprising,
                  but it still fits our model.
                </p>
                <p>
                  These are our starting probabilities for one cell before
                  we know its strain or phase of fermentation. Each row
                  includes the smaller ranges above it.
                </p>
                <table className="w-full text-left tabular-nums">
                  <thead>
                    <tr className="border-b border-[#cfc2ab] dark:border-[#51483e]">
                      <th scope="col" className="pb-2">Volume (µm³)</th>
                      <th scope="col" className="px-2 pb-2">Use</th>
                      <th scope="col" className="pb-2 text-right">Prior mass</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-1">27–270</td>
                      <td className="px-2">Ordinary fermentation</td>
                      <td className="text-right">94.9%</td>
                    </tr>
                    <tr>
                      <td className="py-1">10–550</td>
                      <td className="px-2">Growth phase and stress</td>
                      <td className="text-right">99.1%</td>
                    </tr>
                    <tr>
                      <td className="py-1">1–5,000</td>
                      <td className="px-2">Permissive check</td>
                      <td className="text-right">≈99.9995%</td>
                    </tr>
                  </tbody>
                </table>
                <p>
                  For volume <i>V</i> in µm³, we model ln(<i>V</i>/85) with
                  two normal distributions centered at zero. We give 80% weight
                  to a standard deviation of 0.36 and 20% to a wider one of 1.0.
                  We chose this mix to put about 95% of the probability in
                  the first range. The roughly six chances in a million
                  outside the last range depend heavily on those assumptions.
                </p>
                <p>
                  We can also let the wider component’s weight vary with a
                  Beta(2, 8) prior. Its mean is 20%, so the table still applies
                  to one cell. Fixing the weight at 10% or 40% moves the
                  first probability to 97.4% or 89.9%, respectively.
                </p>
                <p>
                  Suppose a new microscope image suggests a large cell.
                  We give more weight to volumes that could plausibly produce
                  that image, allowing for measurement error. The resulting
                  distribution is our posterior. The rule that the parts must
                  fit still holds for every possible volume.{" "}
                  <a href="#ref-bayes" aria-label="Back to footnote 2 reference">↩</a>
                </p>
              </div>
            </details>
          </aside>
        </section>
        <section aria-labelledby="surface-area" className="mt-14 space-y-5">
          <h2 id="surface-area" className="text-3xl">2. Surface area</h2>
          <p>
            How much surface does it take to enclose 85 µm³? A sphere does
            it with <strong>93.5 µm²</strong>. Every other shape takes more.
          </p>
          <p>
            Stretch the sphere until it’s twice as long as it is wide,
            keeping the same volume. Its surface area grows by just 7.7%.<sup>
              <a id="ref-geometry" href="#surface-geometry" aria-label="Footnote 3, the geometric minimum" className="px-1 underline">3</a>
            </sup>
          </p>
          <figure className="py-3">
            <div className="grid grid-cols-3 gap-2 text-center sm:gap-6">
              {[1, 1.1324, 2].map((ratio, i) => (
                <div key={ratio}>
                  <CellInBox volume={85} ratio={ratio} />
                  <div className="mt-2 tabular-nums">{spheroidArea(85, ratio).toFixed(1)} µm²</div>
                  <div className="text-base italic opacity-80">{["Sphere", "Median shape", "2 to 1"][i]}</div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-center text-base italic opacity-80">
              Three shapes, each enclosing 85 µm³. Each cube is 10 µm on a side.
            </figcaption>
          </figure>
          <p>
            The mother cells we examined were only slightly elongated.
            At the median length-to-width ratio, a smooth oval cell needs
            just <strong>0.27% more surface</strong> than a sphere.<sup>
              <a id="ref-shape" href="#surface-shape" aria-label="Footnote 4, estimating cell shape" className="px-1 underline">4</a>
            </sup>
          </p>
          <p>
            A genome can encode many kinds of transport proteins. How many
            can fit on the cell at once? Volume gives us a lower bound on
            the surface area. To set an upper bound on the number of
            proteins, we still need to know how much membrane is folded
            into that surface and how much space each protein occupies.
          </p>
          <aside aria-label="Surface area footnotes" className="space-y-4 border-t border-[#cfc2ab] pt-4 text-base dark:border-[#51483e] [&_a]:underline [&_a]:underline-offset-4">
            <details>
              <summary className="cursor-pointer font-semibold">3. The geometric minimum</summary>
              <div id="surface-geometry" className="mt-3 scroll-mt-16 space-y-4">
                <p>
                  The isoperimetric inequality applies to any closed surface of
                  area <i>A</i> enclosing a volume <i>V</i>. Equality holds
                  for a sphere.
                </p>
                <p className="text-center text-xl italic">A³ ≥ 36πV²</p>
                <p>
                  For each volume in our prior, we can calculate the minimum
                  area by taking the cube root of 36πV². The range
                  27–270 µm³ maps to minima of 43.5–202.0 µm². Its 94.9%
                  prior probability carries over to those minima. An actual
                  surface can exceed 202 µm² even within that volume range.{" "}
                  <a href="#ref-geometry" aria-label="Back to footnote 3 reference">↩</a>
                </p>
              </div>
            </details>
            <details>
              <summary className="cursor-pointer font-semibold">4. Estimating shape from cell outlines</summary>
              <div id="surface-shape" className="mt-3 scroll-mt-20 space-y-4">
                <p>
                  We used the manually curated outlines in{" "}
                  <a href="https://doi.org/10.7488/ds/3427">Pietsch et al.’s image archive</a>{" "}
                  (<code className="break-all text-sm">cnn_training_data.zip</code>).
                  We kept mothers with a labeled bud and measured each mother
                  separately. We excluded outlines that touched the image edge,
                  failed to enclose an area or had disconnected pieces.
                </p>
                <p>
                  For each filled outline, we found the ellipse with matching
                  second moments. We took the median axis ratio for each
                  tracked mother, giving 152 tracks from 1,161 outlines.
                  The median ratio was 1.13. The 5th and 95th percentiles
                  were 1.04 and 1.26.
                </p>
                <p>
                  To estimate surface area, we assumed the long axis lay
                  in the image plane and the depth equaled the width.
                  For each resulting spheroid, we divided its area by the
                  area of a sphere of equal volume. The 5th, 50th and 95th
                  percentiles of this ratio were 1.0003, 1.0027 and 1.0089.
                </p>
                <p>
                  For a provisional shape prior, give each track equal weight
                  and multiply the minimum area by its ratio. Pairing these
                  ratios at random with volumes assumes shape and size are
                  independent. The images leave tilt, depth and fine membrane
                  folds unresolved, so this prior describes the smooth cell
                  body alone.{" "}
                  <a href="#ref-shape" aria-label="Back to footnote 4 reference">↩</a>
                </p>
              </div>
            </details>
          </aside>
        </section>
        <section aria-labelledby="mass" className="mt-14 space-y-5">
          <h2 id="mass" className="text-3xl">3. Mass</h2>
          <p>
            How much would the 100 trillion yeast cells from our shoebox
            weigh? About <strong>9.4 kilograms</strong>. The same volume of
            water weighs 8.5 kilograms.<sup>
              <a id="ref-density" href="#mass-density" aria-label="Footnote 5, measuring yeast density" className="px-1 underline">5</a>
            </sup>
          </p>
          <p>
            A single 85 µm³ cell has a mass of about <strong>94 picograms</strong>,
            including the water inside it.
          </p>
          <MassBalance />
          <p>
            Suppose we predict a mass of 170 pg from a yeast genome.
            That’s plausible for a cell of 153 µm³. For a cell of 85 µm³,
            the same prediction would make it twice as dense as water.
            We can use density to check whether our predictions of mass
            and volume make sense together.<sup>
              <a id="ref-mass" href="#mass-prior" aria-label="Footnote 6, predicting mass from volume" className="px-1 underline">6</a>
            </sup>
          </p>
          <aside aria-label="Mass footnotes" className="space-y-4 border-t border-[#cfc2ab] pt-4 text-base dark:border-[#51483e] [&_a]:underline [&_a]:underline-offset-4">
            <details>
              <summary className="cursor-pointer font-semibold">5. Measuring yeast density</summary>
              <div id="mass-density" className="mt-3 scroll-mt-16 space-y-4">
                <p>
                  <a href="https://doi.org/10.1128/jb.158.2.701-704.1984">Baldwin and Kubitschek (1984)</a>{" "}
                  found an average density of 1.1126 g/mL for growing
                  <i> S. cerevisiae</i> in a density gradient.{" "}
                  <a href="https://doi.org/10.1073/pnas.0901851107">Bryan et al. (2010)</a>{" "}
                  combined measurements of buoyant mass and volume. They
                  reported 1.1029 g/mL for a different strain, W303.
                  Both studies found that density varies over the cell cycle.
                </p>
                <p>
                  We use 1.11 g/mL for the cell and approximately 1 g/mL
                  for water. A cubic micrometer of water weighs about one
                  picogram, a trillionth of a gram. The shoebox comparison
                  adds up the cells alone, excluding any liquid between them.{" "}
                  <a href="#ref-density" aria-label="Back to footnote 5 reference">↩</a>
                </p>
              </div>
            </details>
            <details>
              <summary className="cursor-pointer font-semibold">6. Predicting mass from volume</summary>
              <div id="mass-prior" className="mt-3 scroll-mt-16 space-y-4">
                <p>
                  Mass equals density times volume. For each possible cell,
                  we draw its volume once and use that same value to calculate
                  both mass and minimum surface area.
                </p>
                <p className="text-center text-xl italic">m = ρV</p>
                <p>
                  As a first approximation, we treat density and volume as
                  independent. For density ρ in g/mL we give ln(ρ/1.11) a
                  normal distribution with mean zero and standard deviation
                  0.02. This puts the middle 95% between 1.07 and 1.15 g/mL.
                  We chose that spread to allow more variation than the
                  difference between the two study averages. The studies
                  alone can’t establish the spread across fermentations.
                </p>
                <p>
                  With the <a href="#volume-bayes">volume prior</a>, the
                  middle 95% of predicted wet masses spans about 29–302 pg.
                  Fix the volume at 85 µm³ and that interval shrinks to
                  91–98 pg. Most of our uncertainty about mass comes from
                  the size of the cell.{" "}
                  <a href="#ref-mass" aria-label="Back to footnote 6 reference">↩</a>
                </p>
              </div>
            </details>
          </aside>
        </section>
      </article>
    </main>
  );
}

function spheroidArea(volume: number, ratio: number) {
  const b = Math.cbrt((3 * volume) / (4 * Math.PI * ratio));
  const e = Math.sqrt(1 - 1 / (ratio * ratio));
  const angleFactor = e === 0 ? 1 : Math.asin(e) / e;
  return 2 * Math.PI * b * b * (1 + ratio * angleFactor);
}

function CellInBox({ volume, ratio = 1.25 }: { volume: number; ratio?: number }) {
  // Orthographic projection of a 10 µm cube at 12.8 SVG units per µm.
  // The long axis lies in the image plane. V = 4πab²/3, a = ratio × b.
  const radius = 12.8 * Math.cbrt((3 * volume) / (4 * Math.PI * ratio));
  const shade = `cell-${volume}-${String(ratio).replace(".", "-")}`;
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
      <g transform={`rotate(-24) scale(${radius * ratio} ${radius})`}>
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

function MassBalance() {
  return (
    <figure className="py-2">
      <svg viewBox="0 0 580 225" className="mx-auto w-full max-w-xl"
        role="img" aria-label="An equal-arm balance. One 94 picogram yeast cell balances 85 picograms of water plus a 9 picogram weight.">
        <defs>
          <radialGradient id="water" cx="33%" cy="25%" r="78%">
            <stop stopColor="#edf4ef" />
            <stop offset=".65" stopColor="#99bfbd" />
            <stop offset="1" stopColor="#497b81" />
          </radialGradient>
          <linearGradient id="brass">
            <stop stopColor="#9b6030" />
            <stop offset=".35" stopColor="#ffda93" />
            <stop offset="1" stopColor="#aa6d33" />
          </linearGradient>
        </defs>
        <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" fill="none">
          <path d="M215 180H365M245 180L283 158H297L335 180M283 158L288 32H292L297 158" strokeWidth="2" />
          <path d="M106 36L290 20L474 36L290 31Z" fill="currentColor" strokeWidth="2" />
          <circle cx="290" cy="26" r="9" fill="url(#brass)" strokeWidth="2" />
          {[106, 474].map((x) => (
            <g key={x} transform={`translate(${x},36)`}>
              <path d="M-92 118L0 0L92 118" strokeWidth="1.6" />
              <circle r="4" fill="currentColor" />
              <path d="M-92 118H92Q80 136 0 136T-92 118Z" strokeWidth="2" />
            </g>
          ))}
        </g>
        <g transform="translate(106,119.1) rotate(-24)">
          <ellipse rx="41.77" ry="33.42" fill="url(#cell-85-1-25)" stroke="#824126" strokeWidth="1.4" />
          <ellipse rx="39" ry="31" fill="none" stroke="#ffe2a1" />
        </g>
        <circle cx="468" cy="118" r="36" fill="url(#water)" stroke="#497b81" strokeWidth="1.3" />
        <path d="M442 109Q447 94 463 92" stroke="white" strokeWidth="4" opacity=".6" fill="none" strokeLinecap="round" />
        <g fill="url(#brass)" stroke="#75431d" strokeWidth="1.5">
          <circle cx="531" cy="119" r="6" />
          <path d="M514 154L519 125H543L548 154Z" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontSize="23">
          <text x="106" y="208">94 pg</text>
          <text x="474" y="208">85 pg + 9 pg</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-center text-base italic opacity-80">
        One cell balances its volume of water plus 9 pg.
      </figcaption>
    </figure>
  );
}
