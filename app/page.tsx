export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: 840, width: '100%' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>Agentic Builder</h1>
        <p style={{ color: '#555', marginBottom: '1.5rem' }}>
          Share your code next. This app will scaffold and deploy it.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href="https://agentic-b7c0a4ea.vercel.app"
            style={{
              padding: '0.75rem 1rem',
              background: 'black',
              color: 'white',
              borderRadius: 8,
              textDecoration: 'none',
            }}
          >
            Production URL
          </a>
          <a
            href="https://nextjs.org/docs"
            style={{
              padding: '0.75rem 1rem',
              background: '#efefef',
              color: '#111',
              borderRadius: 8,
              textDecoration: 'none',
            }}
          >
            Next.js Docs
          </a>
        </div>
      </div>
    </main>
  );
}

