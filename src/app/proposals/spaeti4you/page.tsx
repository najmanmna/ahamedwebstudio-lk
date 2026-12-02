import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";

import s from "@/components/proposals/spaeti4you/spaeti.module.css";
import { TocMobile, TocRail } from "@/components/proposals/spaeti4you/ProposalToc";
import ArchitectureDiagram from "@/components/proposals/spaeti4you/ArchitectureDiagram";
import NavPreview from "@/components/proposals/spaeti4you/NavPreview";
import {
  BRAND_OWN,
  BRAND_SHARED,
  BRANDS,
  CLIENT_OWNED,
  CLIENT_SUPPLIES,
  DELIVERY,
  DESIGN_PROCESS,
  eur,
  FUTURE_NOT_INCLUDED,
  HANDOVER,
  HIGHLIGHTS,
  INFRA,
  INFRA_NOTES,
  INVEST_EXCLUDED,
  INVEST_INCLUDED,
  MILESTONES,
  MONOREPO_ROLES,
  NEXT_STEPS,
  PHASE1_INCLUDED,
  PORTFOLIO,
  PROJECT_FEE,
  PROPOSAL_DATE,
  QUALITY,
  SCOPE,
  SECTIONS,
  STACK,
  SUPPORT_EXCLUDED,
  SUPPORT_INCLUDED,
  TIMELINE,
} from "@/components/proposals/spaeti4you/data";

// Self-hosted, like the rest of the site (see src/app/layout.tsx).
const manrope = localFont({
  src: "../../../fonts/manrope-latin-var.woff2",
  weight: "400 600",
  variable: "--sp-font",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const URL = "https://www.ahamedwebstudio.lk/proposals/spaeti4you";
const DESCRIPTION =
  "Phase 1 proposal for Späti 4 You / 24U: a bilingual Next.js and Sanity website built on a reusable multi-brand foundation. €4,500 fixed price, 6–8 weeks.";

export const metadata: Metadata = {
  title: "Späti 4 You / 24U · Phase 1 Proposal",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  // A client proposal: reachable by link, kept out of search results.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Ahamed Web Studio",
    title: "Späti 4 You / 24U · Phase 1 Proposal",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: "Späti 4 You / 24U · Phase 1 Proposal", description: DESCRIPTION },
};

function num(id: string) {
  return String(SECTIONS.findIndex((x) => x.id === id) + 1).padStart(2, "0");
}

function Head({ id, title, lead }: { id: string; title: React.ReactNode; lead?: React.ReactNode }) {
  const label = SECTIONS.find((x) => x.id === id)?.label;
  return (
    <header className={s.head}>
      <p className={s.kicker}>
        <span className={s.kickerNum}>{num(id)}</span>
        {label}
      </p>
      <h2 id={`h-${id}`} className={s.h2}>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </header>
  );
}

function List({ items, cols = 1, tone }: { items: string[]; cols?: 1 | 2; tone?: "muted" | "x" }) {
  return (
    <ul className={`${s.list} ${cols === 2 ? s.list2 : ""} ${tone === "muted" ? s.listMuted : ""} ${tone === "x" ? s.listX : ""}`}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function SpaetiProposal() {
  const total = MILESTONES.reduce((a, m) => a + m.amount, 0);

  return (
    <div className={`${manrope.variable} ${s.page}`}>
      {/* ── COVER ───────────────────────────────────────────────────────── */}
      <header className={s.cover}>
        <div className={s.wrap}>
          <div className={s.coverBar}>
            <a href="https://www.ahamedwebstudio.lk" className={s.studio}>
              <Image src="/icon.png" alt="" width={26} height={26} />
              Ahamed Web Studio
            </a>
            <p className={s.coverDate}>Proposal · {PROPOSAL_DATE}</p>
          </div>

          <div className={s.coverMain}>
            <p className={s.coverEyebrow}>Späti 4 You – Phase 1 of the 24U Digital Ecosystem</p>
            <h1 className={s.h1}>Digital Platform Foundation &amp; Website Development Proposal</h1>
          </div>

          <dl className={s.coverMeta}>
            <div>
              <dt>Prepared for</dt>
              <dd>
                Späti 4 You / 24U
                <span>Berlin, Germany · spaeti4you.de</span>
              </dd>
            </div>
            <div>
              <dt>Prepared by</dt>
              <dd>Ahamed Web Studio</dd>
            </div>
            <div>
              <dt>Investment</dt>
              <dd className={s.coverFig}>
                {eur(PROJECT_FEE)}
                <span>Fixed project price</span>
              </dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd className={s.coverFig}>
                {DELIVERY}
                <span>Estimated</span>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <TocMobile />

      <div className={`${s.wrap} ${s.layout}`}>
        <aside className={s.aside}>
          <TocRail />
        </aside>

        <main className={s.main}>
          {/* ── 01 SUMMARY ──────────────────────────────────────────────── */}
          <section id="summary" className={s.section} aria-labelledby="h-summary">
            <header className={s.head}>
              <p className={s.kicker}>
                <span className={s.kickerNum}>{num("summary")}</span>
                Summary
              </p>
              <h2 id="h-summary" className={s.h2}>
                One website now. <span className={s.accent}>A platform for every brand that follows.</span>
              </h2>
              <p className={s.lead}>
                Späti 4 You will launch as the first live implementation of a shared 24U digital platform: a premium
                bilingual website managed independently by your team, built on a foundation that future 24U brands can
                reuse instead of rebuilding.
              </p>
            </header>
            <dl className={s.facts}>
              {HIGHLIGHTS.map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>
                    {h.value}
                    <span>{h.note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── 02 UNDERSTANDING ────────────────────────────────────────── */}
          <section id="understanding" className={s.section} aria-labelledby="h-understanding">
            <Head
              id="understanding"
              title="From one Späti to a retail group."
              lead="Five Späti 4 You stores operate in Berlin today, with two more locations planned. The long-term vision is a family of brands under 24U, so Phase 1 establishes reusable foundations rather than a standalone website that would later need replacing."
            />
            <figure className={s.eco}>
              <div className={s.ecoRoot}>24U</div>
              <ul className={s.ecoBrands}>
                {BRANDS.map((b) => (
                  <li key={b.name} className={b.phase1 ? s.ecoPhase1 : s.ecoFuture}>
                    <span className={s.ecoName}>{b.name}</span>
                    <span className={s.ecoTag}>{b.phase1 ? "Phase 1 · this proposal" : "Future brand"}</span>
                  </li>
                ))}
              </ul>
              <figcaption className={s.caption}>
                The 24U brand family. Only Späti 4 You is part of this proposal; the other brands are future phases.
              </figcaption>
            </figure>
          </section>

          {/* ── 03 ARCHITECTURE ─────────────────────────────────────────── */}
          <section id="architecture" className={s.section} aria-labelledby="h-architecture">
            <Head
              id="architecture"
              title="Recommended technical architecture."
              lead="Sanity manages the content, Next.js renders the website, Vercel hosts it, and Turborepo allows multiple brands to reuse shared technical foundations."
            />
            <ArchitectureDiagram />
            <details className={s.details}>
              <summary>Full technology stack</summary>
              <dl className={s.stack}>
                {STACK.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </section>

          {/* ── 04 SCOPE ────────────────────────────────────────────────── */}
          <section id="scope" className={s.section} aria-labelledby="h-scope">
            <Head id="scope" title="Everything Späti 4 You needs to launch." />

            <figure className={s.sitemap}>
              <NavPreview />
              <figcaption className={s.caption}>
                Proposed website navigation: seven main items, with Expansion, Partnerships and News grouped under
                Company. Social links and selected social content sit in the footer and relevant sections. Every page
                and feature below remains part of the scope.
              </figcaption>
            </figure>

            <div className={s.scope}>
              {SCOPE.map((item) => (
                <article key={item.letter} className={`${s.scopeItem} ${item.letter === "A" ? s.scopeWide : ""}`}>
                  <h3 className={s.h3}>
                    <span className={s.scopeLetter}>{item.letter}</span>
                    {item.title}
                  </h3>
                  <List items={item.items} cols={item.letter === "A" ? 2 : 1} />
                  {item.note && <p className={s.scopeNote}>{item.note}</p>}
                </article>
              ))}
            </div>
          </section>

          {/* ── 05 DESIGN & QUALITY ─────────────────────────────────────── */}
          <section id="quality" className={s.section} aria-labelledby="h-quality">
            <Head id="quality" title="Designed first. Built to perform." />

            <div className={s.split}>
              <div>
                <h3 className={s.h3}>UI/UX design in Figma</h3>
                <p className={s.body}>
                  The complete website is designed and approved in Figma before development begins. Animations, scroll
                  interactions and transitions are implemented during Next.js development rather than fully reproduced
                  in Figma.
                </p>
              </div>
              <List items={DESIGN_PROCESS} />
            </div>

            <div className={s.quality}>
              {QUALITY.map((q) => (
                <div key={q.title}>
                  <h3 className={s.h3}>{q.title}</h3>
                  <List items={q.items} />
                </div>
              ))}
            </div>

            <div className={s.notes}>
              <div>
                <h3 className={s.h4}>Client provides</h3>
                <p>Approved German and English translations, and legal texts including the Privacy Policy, Cookie Policy and Impressum.</p>
              </div>
              <div>
                <h3 className={s.h4}>What we don&apos;t promise</h3>
                <p>Guaranteed search rankings, specific performance scores or blanket GDPR compliance.</p>
              </div>
            </div>
          </section>

          {/* ── 06 MULTI-BRAND ──────────────────────────────────────────── */}
          <section id="multi-brand" className={s.section} aria-labelledby="h-multi-brand">
            <Head
              id="multi-brand"
              title="Shared underneath. Distinct on the surface."
              lead="Each future brand can have its own Next.js application within the same monorepo, while a centralised Sanity CMS foundation supports brand-aware content models."
            />

            <div className={s.repo}>
              <figure className={s.tree} aria-label="Monorepo structure">
                <p className={s.treeRoot}>24u-platform/</p>
                <ul>
                  <li>
                    apps/
                    <ul>
                      <li className={s.treeHot}>spaeti4you/</li>
                      <li>studio/</li>
                    </ul>
                  </li>
                  <li>
                    packages/
                    <ul>
                      <li>ui/</li>
                      <li>design-tokens/</li>
                      <li>cms/</li>
                      <li>types/</li>
                      <li>config/</li>
                      <li>utils/</li>
                    </ul>
                  </li>
                </ul>
              </figure>
              <dl className={s.roles}>
                {MONOREPO_ROLES.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={s.twoCol}>
              <div>
                <h3 className={s.h4}>Each brand keeps its own</h3>
                <List items={BRAND_OWN} />
              </div>
              <div>
                <h3 className={s.h4}>Shared foundations</h3>
                <List items={BRAND_SHARED} />
              </div>
            </div>
            <p className={s.callout}>
              Future brand websites are not part of the current {eur(PROJECT_FEE)} project. Phase 1 builds the foundation
              they can reuse.
            </p>
          </section>

          {/* ── 07 PHASES ───────────────────────────────────────────────── */}
          <section id="phases" className={s.section} aria-labelledby="h-phases">
            <Head id="phases" title="What Phase 1 includes, and what comes later." />
            <div className={s.phases}>
              <div className={s.phaseIn}>
                <p className={s.phaseLabel}>Phase 1 · included</p>
                <List items={PHASE1_INCLUDED} />
              </div>
              <div className={s.phaseOut}>
                <p className={s.phaseLabel}>Future phases · not included in the current fee</p>
                <List items={FUTURE_NOT_INCLUDED} cols={2} tone="x" />
              </div>
            </div>
            <p className={s.caption}>
              Additional brand applications and advanced functionality are scoped and quoted separately when needed.
            </p>
          </section>

          {/* ── 08 EXPERIENCE ───────────────────────────────────────────── */}
          <section id="experience" className={s.section} aria-labelledby="h-experience">
            <Head id="experience" title="Who builds it, and when." />
            <div className={s.portfolio}>
              {PORTFOLIO.map((p) => (
                <article key={p.name} className={s.work}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.workShot} aria-label={`${p.name} website (opens in a new tab)`}>
                    <Image src={p.image} alt={`${p.name} homepage`} width={1200} height={750} sizes="(max-width: 760px) 100vw, 420px" />
                  </a>
                  <p className={s.workKind}>{p.kind}</p>
                  <h3 className={s.h3}>{p.name}</h3>
                  <List items={p.points} />
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.link}>
                    {p.host}
                  </a>
                </article>
              ))}
            </div>
            <p className={s.caption}>
              These projects show relevant retail and premium website experience. They are not previous multi-brand
              monorepo implementations.
            </p>

            <div className={s.lead2}>
              <Image src="/najman.jpeg" alt="Ahamed, founder of Ahamed Web Studio" width={112} height={112} className={s.portrait} />
              <div>
                <p className={s.workKind}>Project lead</p>
                <h3 className={s.h3}>Ahamed – Founder &amp; Lead Developer</h3>
                <p className={s.body}>
                  A founder-led studio with direct communication and accountability throughout planning, Figma,
                  development, integrations, testing, deployment and handover.
                </p>
              </div>
            </div>
          </section>

          {/* ── 09 TIMELINE ─────────────────────────────────────────────── */}
          <section id="timeline" className={s.section} aria-labelledby="h-timeline">
            <Head id="timeline" title={`An estimated ${DELIVERY}.`} />
            <div className={s.timeline}>
              <div className={s.weeks} aria-hidden="true">
                <span />
                <div>
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i}>W{i + 1}</span>
                  ))}
                </div>
              </div>
              <ol>
                {TIMELINE.map((t, i) => (
                  <li key={t.title} className={s.tlRow}>
                    <div className={s.tlText}>
                      <p className={s.tlTitle}>
                        <span className={s.tlNum}>{i + 1}</span>
                        {t.title}
                      </p>
                      <p className={s.tlDetail}>{t.detail}</p>
                    </div>
                    <div className={s.tlTrack}>
                      <span
                        className={`${s.tlBar} ${i === TIMELINE.length - 1 ? s.tlBarLast : ""}`}
                        style={{ left: `${(t.start / 8) * 100}%`, width: `${((t.end - t.start) / 8) * 100}%` }}
                        aria-label={`Around weeks ${t.start + 1} to ${t.end}`}
                      />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className={s.caption}>
              Week ranges are indicative, not fixed dates. Development starts after Figma approval. Timing depends on
              client content, account access, feedback and approvals.
            </p>
          </section>

          {/* ── 10 INVESTMENT ───────────────────────────────────────────── */}
          <section id="investment" className={s.section} aria-labelledby="h-investment">
            <Head id="investment" title="Investment." />

            <div className={s.price}>
              <div className={s.priceMain}>
                <p className={s.priceProject}>Phase 1 – Website &amp; Digital Foundation</p>
                <p className={s.priceFig}>{eur(PROJECT_FEE)}</p>
                <p className={s.priceMeta}>
                  <span className={s.priceBadge}>Fixed project price</span>
                  <span>Estimated delivery: {DELIVERY}</span>
                </p>
              </div>
              <div className={s.priceLists}>
                <div>
                  <h3 className={s.priceH}>Included</h3>
                  <List items={INVEST_INCLUDED} cols={2} />
                </div>
                <div>
                  <h3 className={s.priceH}>Excluded</h3>
                  <List items={INVEST_EXCLUDED} cols={2} tone="x" />
                </div>
              </div>
            </div>

            <div className={s.money}>
              <div>
                <h3 className={s.h3}>Payment schedule</h3>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th scope="col">Milestone</th>
                      <th scope="col" className={s.num}>Share</th>
                      <th scope="col" className={s.num}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MILESTONES.map((m, i) => (
                      <tr key={m.label}>
                        <td>
                          <span className={s.mNum}>{i + 1}</span>
                          {m.label}
                        </td>
                        <td className={s.num}>{m.pct}%</td>
                        <td className={s.num}>{eur(m.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row">Total</th>
                      <td className={s.num}>100%</td>
                      <td className={s.num}>{eur(total)}</td>
                    </tr>
                  </tfoot>
                </table>
                <p className={s.caption}>Ordering and payments are handled through Fiverr&apos;s supported order and payment arrangements.</p>
              </div>

              <div>
                <h3 className={s.h3}>Infrastructure costs</h3>
                <p className={s.body}>Indicative third-party costs, separate from the project fee and paid by the client to each provider.</p>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th scope="col">Service</th>
                      <th scope="col">Starting with</th>
                      <th scope="col" className={s.num}>Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INFRA.map((r) => (
                      <tr key={r.service}>
                        <td>
                          <a href={r.href} target="_blank" rel="noopener noreferrer" className={s.link}>
                            {r.service}
                          </a>
                        </td>
                        <td>{r.plan}</td>
                        <td className={s.num}>{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={2}>Indicative baseline</th>
                      <td className={s.num}>≈ $20/month · $240/year</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <details className={s.details} open>
              <summary>Notes on infrastructure costs</summary>
              <List items={INFRA_NOTES} tone="muted" />
              <p className={s.caption}>
                All third-party accounts remain client-owned. The baseline is an indicative estimate, not a guaranteed
                all-inclusive cost. Pricing checked {PROPOSAL_DATE}.
              </p>
            </details>
          </section>

          {/* ── 11 OWNERSHIP ────────────────────────────────────────────── */}
          <section id="ownership" className={s.section} aria-labelledby="h-ownership">
            <Head id="ownership" title="Everything we build is yours." />
            <div className={s.twoCol}>
              <div>
                <h3 className={s.h4}>Client-owned</h3>
                <List items={CLIENT_OWNED} />
              </div>
              <div>
                <h3 className={s.h4}>Handover package</h3>
                <List items={HANDOVER} />
              </div>
            </div>
            <p className={s.callout}>
              The client creates and owns all primary accounts and grants access. Project-specific code and deliverables
              transfer upon completion of the agreed payments. Third-party libraries remain under their respective licences.
            </p>
          </section>

          {/* ── 12 SUPPORT & RESPONSIBILITIES ───────────────────────────── */}
          <section id="support" className={s.section} aria-labelledby="h-support">
            <Head id="support" title="After launch, and what we need from you." />
            <div className={s.twoCol}>
              <div>
                <h3 className={s.h4}>30 days complimentary support</h3>
                <p className={s.subLabel}>Included</p>
                <List items={SUPPORT_INCLUDED} />
                <p className={s.subLabel}>Excluded</p>
                <List items={SUPPORT_EXCLUDED} tone="x" />
                <p className={s.caption}>Ongoing maintenance is available under a separate agreement.</p>
              </div>
              <div>
                <h3 className={s.h4}>The client supplies</h3>
                <List items={CLIENT_SUPPLIES} />
                <p className={s.caption}>
                  Delays in content, assets, approvals or access may affect the timeline. Changes outside Phase 1 will be
                  assessed and quoted separately.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* ── 13 NEXT STEPS ───────────────────────────────────────────────── */}
      <section id="next-steps" className={s.closing} aria-labelledby="h-next-steps">
        <div className={s.wrap}>
          <div className={s.closingGrid}>
            <div>
              <p className={s.kickerDark}>
                <span className={s.kickerNum}>{num("next-steps")}</span>
                Next steps
              </p>
              <h2 id="h-next-steps" className={s.closingTitle}>
                Späti 4 You becomes the first live part of the 24U ecosystem — a foundation to grow on, not a website to
                replace.
              </h2>
            </div>
            <ol className={s.steps}>
              {NEXT_STEPS.map((st, i) => (
                <li key={st}>
                  <span className={s.stepNum}>{i + 1}</span>
                  <p>{st}</p>
                </li>
              ))}
            </ol>
          </div>

          <footer className={s.footer}>
            <p className={s.footerStudio}>
              <Image src="/icon.png" alt="" width={22} height={22} />
              Ahamed Web Studio
            </p>
            <p>Custom Digital Experiences</p>
            <a href="https://ahamedwebstudio.lk" className={s.footerLink}>
              ahamedwebstudio.lk
            </a>
          </footer>
        </div>
      </section>
    </div>
  );
}
