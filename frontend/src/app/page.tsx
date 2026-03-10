export default function LandingPage() {
  return (
    <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
      {/* Ambient glowing background element */}
      <div className="ambient-glow animate-fade-in stagger-1"></div>

      <div style={{ zIndex: 1, maxWidth: '800px' }}>
        <h1 className="animate-fade-in stagger-1" style={{ marginBottom: '1.5rem', lineHeight: 1.1 }}>
          <span className="text-gradient">Design to Code</span>
          <br />
          <span style={{ color: 'var(--foreground)' }}>in Seconds</span>
        </h1>
        
        <p className="text-muted animate-fade-in stagger-2" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
          Upload your UI screenshots and our AI model instantly generates clean, semantic GUI syntax. Say goodbye to manual layout coding.
        </p>

        <div className="animate-fade-in stagger-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a href="/login" className="glass-button primary" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
            Start Generating
          </a>
          <a href="#how-it-works" className="glass-button" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
            View Demo
          </a>
        </div>
      </div>

      {/* Feature showcase preview */}
      <div 
        className="glass-panel animate-fade-in stagger-3" 
        style={{ 
          marginTop: '4rem', 
          width: '100%', 
          maxWidth: '1000px', 
          height: '400px', 
          display: 'flex',
          overflow: 'hidden',
          zIndex: 1
        }}
      >
        <div style={{ flex: 1, borderRight: '1px solid var(--border)', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
           <div style={{ width: '224px', height: '224px', borderRadius: 'var(--radius-md)', border: '2px dashed var(--border-focus)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--text-muted)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              <span>Screenshot.png</span>
           </div>
        </div>
        <div style={{ flex: 1, padding: '2rem', background: 'rgba(0,0,0,0.2)', overflowY: 'auto' }}>
           <pre style={{ 
               fontFamily: 'monospace', 
               color: 'var(--accent)', 
               fontSize: '0.9rem',
               textAlign: 'left'
             }}>
             <code>
{`[GUI_START]
<Container layout="vertical" padding="large">
  <Header>
    <Logo size="medium" />
    <Navigation>
      <NavItem label="Home" />
      <NavItem label="About" />
    </Navigation>
  </Header>
  <MainContent>
    <Card theme="dark">
      <Title text="Welcome" />
    </Card>
  </MainContent>
</Container>
[GUI_END]`}
             </code>
           </pre>
        </div>
      </div>
    </div>
  )
}
