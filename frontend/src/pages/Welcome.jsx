const Welcome = () => (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h1 style={{ fontSize: '3rem', color: '#00ff88' }}>Protection Anti-Scraping</h1>
        <p style={{ color: '#a0a0a0', maxWidth: '600px', margin: '20px auto' }}>
            Cette application démontre des mécanismes avancés de détection de bots : 
            Rate Limiting, Analyse de User-Agent et Honeypots.
        </p>
        <div style={{ marginTop: '40px' }}>
            <span className="badge">React 18</span>
            <span className="badge">Node.js 22</span>
            <span className="badge">MongoDB</span>
        </div>
    </div>
);
export default Welcome;