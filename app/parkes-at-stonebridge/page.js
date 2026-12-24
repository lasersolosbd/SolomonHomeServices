import Link from "next/link";

export const metadata = {
  title: "Selling a House in the Parkes at Stonebridge, Longmont",
  description:
    "Thinking about selling your house in the Parkes at Stonebridge in Longmont, Colorado? Mark Solomon, a REALTOR® who has lived in the neighborhood since 2019, explains how he prices and markets a Parkes house.",
  alternates: { canonical: "/parkes-at-stonebridge" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.solomonhomeservices.com/parkes-at-stonebridge#page",
  url: "https://www.solomonhomeservices.com/parkes-at-stonebridge",
  name: "Selling a House in the Parkes at Stonebridge, Longmont",
  about: { "@type": "Place", name: "The Parkes at Stonebridge, Longmont, Colorado" },
  provider: { "@id": "https://www.solomonhomeservices.com/#business" },
};

const steps = [
  {
    title: "A no-obligation house valuation",
    text: "Mark looks at recent sales of the same floor plans in the Parkes first, then nearby Longmont townhomes, and adjusts for condition, upgrades and any concessions the sellers gave. You see every sale he used, with full addresses, including the ones that argue for a lower price.",
  },
  {
    title: "A written pricing and timing plan",
    text: "You get a recommended list price, the reasons behind it, and what to fix or leave alone before listing, so you don't spend money on updates buyers won't pay for.",
  },
  {
    title: "Alerts on every nearby change",
    text: "Once you list, you get an automatic email whenever a house in the neighborhood comes on the market, goes under contract or sells, so you always know what buyers are comparing yours to.",
  },
  {
    title: "Marketing and negotiation",
    text: "Your house goes on the MLS and the major home search sites with professional photos, and Mark negotiates every offer to protect your equity, from the first offer through closing.",
  },
];

const questions = [
  {
    q: "What is the Parkes at Stonebridge?",
    a: "The Parkes at Stonebridge is a townhome community on about 18 acres in Longmont, Colorado. It is built around a central pocket park with landscaping, walking paths and a picnic area, sits next to the Dry Creek Trail, and is close to Meadow Village Park.",
  },
  {
    q: "Which schools serve the Parkes at Stonebridge?",
    a: "The neighborhood is in the St. Vrain Valley School District. Assigned schools can change, so check the district's school finder for a specific address before you rely on it.",
  },
  {
    q: "How long does it take to sell a house in the Parkes?",
    a: "It depends on price, condition and the time of year. Mark will show you how long the most recent Parkes sales took and how many similar houses are for sale right now, so your plan is based on current numbers.",
  },
  {
    q: "Do you charge for a house valuation?",
    a: "No. The valuation is no obligation, and you can use it whether or not you list with Mark.",
  },
];

export default function ParkesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <section className="pt-36 pb-16 bg-[#f5f1eb]">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-[#c9a84c] text-xs font-semibold tracking-[0.3em] uppercase block mb-3">Longmont, Colorado</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0f172a] leading-tight mb-6" style={{ fontFamily: "var(--font-display)" }}>
            Selling Your House in the Parkes at Stonebridge
          </h1>
          <p className="text-lg text-slate-700 leading-relaxed mb-4">
            Mark Solomon is a Longmont REALTOR® with Real Broker, LLC who has lived in the Parkes at Stonebridge since 2019 and has listed and sold houses in the neighborhood. If you are thinking about selling, he can tell you what your house is likely to sell for and what buyers here pay attention to.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link href="/#contact" className="inline-flex items-center justify-center px-8 py-4 bg-[#0f172a] text-white text-sm font-semibold tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#0f172a] transition-colors rounded-sm">
              Get My No-Obligation House Valuation
            </Link>
            <a href="tel:+18168535467" className="inline-flex items-center justify-center px-8 py-4 border border-[#0f172a] text-[#0f172a] text-sm font-semibold tracking-widest uppercase hover:bg-white transition-colors rounded-sm">
              Call Mark: (816) 853-5467
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            How Mark sells a house in the Parkes
          </h2>
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="text-[#c9a84c] font-bold text-xl w-6 shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-[#0f172a] mb-1">{s.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-[#f5f1eb]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Questions Parkes sellers ask
          </h2>
          <div className="divide-y divide-stone-300">
            {questions.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-semibold text-[#0f172a] mb-2">{item.q}</h3>
                <p className="text-stone-700 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0f172a] text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Find out what your Parkes house is worth
          </h2>
          <p className="text-stone-300 mb-8">A no-obligation house valuation from a neighbor who knows these floor plans.</p>
          <Link href="/#contact" className="inline-flex items-center justify-center px-8 py-4 bg-[#c9a84c] text-[#0f172a] text-sm font-semibold tracking-widest uppercase hover:bg-white transition-colors rounded-sm">
            Request My House Valuation
          </Link>
        </div>
      </section>
    </>
  );
}
