export default function LegalPage({ title, intro, updated, children }) {
  return (
    <>
      <section className="band--ink" style={{ paddingBlock: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <div className="wrap">
          <h1 style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3rem)', marginBottom: '.75rem', maxWidth: '20ch' }}>
            {title}
          </h1>
          {intro && (
            <p className="text-soft" style={{ fontSize: '1.05rem', maxWidth: '62ch', margin: '0 0 .75rem', lineHeight: 1.7 }}>
              {intro}
            </p>
          )}
          <p className="text-soft" style={{ fontSize: '.85rem', margin: 0 }}>Last updated: {updated}</p>
        </div>
      </section>
      <section className="band" style={{ paddingBlock: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <div className="wrap">
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  )
}
