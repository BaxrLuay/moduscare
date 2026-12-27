import PageHero from './PageHero'

export default function LegalPage({ title, intro, updated, children }) {
  return (
    <>
      <PageHero crumb={title} title={title} titleWidth="20ch" lede={intro} compact>
        <p className="text-soft" style={{ fontSize: '.85rem', margin: 0 }}>Last updated {updated}</p>
      </PageHero>
      <section className="band" style={{ paddingBlock: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <div className="wrap">
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  )
}
