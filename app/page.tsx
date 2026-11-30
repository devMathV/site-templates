const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const templates = [
  {
    id: 'barbearia',
    name: 'Barbearia',
    tagline: 'Barbearia de família — corte bom, conversa melhor.',
    domain: 'Barbearia / Salão / Estética',
    description: 'Template para barbearia, salão de beleza ou estúdio de estética. Foco em agendamento via WhatsApp, serviços, galeria de cortes e avaliações.',
    features: ['Agendamento WhatsApp', 'Catálogo de serviços', 'Depoimentos', 'Horários e localização', 'Identidade visual própria'],
    preview: `${basePath}/template-barbearia/`,
    tech: 'Next.js 15 · React 19 · TypeScript · Export estático',
    color: '#12304a',
    accent: '#f0a840',
  },
  {
    id: 'tech-computer',
    name: 'Tech Computer',
    tagline: 'Tecnologia que descomplica — assistência em Recife.',
    domain: 'Assistência técnica / Informática / Suporte TI',
    description: 'Template para assistência de computadores, redes e software. Atendimento próximo para casa e empresa, com fluxo de contato, serviços, processo e mapa.',
    features: ['Contato WhatsApp direto', '3 serviços principais', 'Passo a passo do atendimento', 'Mapa ilustrado da loja', 'Depoimentos ilustrativos'],
    preview: `${basePath}/template-tech-computer/`,
    tech: 'Next.js 15 · React 19 · TypeScript · Export estático',
    color: '#17344a',
    accent: '#b8ddcf',
  },
  {
    id: 'fresh-hair',
    name: 'Fresh Hair',
    tagline: 'Seu cabelo, cuidado com intenção.',
    domain: 'Salão de beleza / Cabelo / Estética',
    description: 'Template elegante para salão de beleza. Cortes, coloração, mechas, tratamentos e penteados com tabela de preços, depoimentos e agendamento WhatsApp.',
    features: ['Agendamento WhatsApp', '6 serviços capilares', 'Tabela de preços', 'Depoimentos', 'Identidade visual editorial'],
    preview: `${basePath}/template-fresh-hair/`,
    tech: 'Next.js 15 · React 19 · TypeScript · Export estático',
    color: '#321F2D',
    accent: '#B99A68',
  },
] as const;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-brand">
          <svg className="logo" viewBox="0 0 48 48" aria-hidden="true" fill="none">
            <rect x="6" y="10" width="36" height="28" rx="6" stroke="currentColor" strokeWidth="3"/>
            <path d="M16 22h16M16 29h12M16 36h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="36" cy="32" r="3" fill="currentColor"/>
          </svg>
          <div>
            <h1 className="site-title">Site Templates</h1>
            <p className="site-subtitle">Modelos prontos para Next.js + GitHub Pages</p>
          </div>
        </div>
        <nav className="header-nav" aria-label="Navegação principal">
          <a href="https://github.com/devMathV/site-templates" target="_blank" rel="noreferrer">Repositório</a>
          <a href="#templates">Templates</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">COLEÇÃO DE TEMPLATES</p>
          <h1 id="hero-title">Sites que <em>funcionam</em> para negócios reais.</h1>
          <p className="hero-description">Templates com identidade visual própria, SEO configurado, acessibilidade e exportação estática. Cada template resolve um domínio específico — sem composição genérica.</p>
          <a className="button button-primary" href="#templates">Ver templates <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-stats" aria-label="Estatísticas da coleção">
          <div className="stat"><span className="stat-value">3</span><span className="stat-label">Templates</span></div>
          <div className="stat"><span className="stat-value">100%</span><span className="stat-label">TypeScript</span></div>
          <div className="stat"><span className="stat-value">Estático</span><span className="stat-label">GitHub Pages</span></div>
          <div className="stat"><span className="stat-value">A11y</span><span className="stat-label">Acessível</span></div>
        </div>
      </section>

      <section id="templates" className="templates-section" aria-labelledby="templates-title">
        <div className="section-head">
          <h2 id="templates-title">Templates disponíveis</h2>
          <p>Cada template é um projeto Next.js independente, com sua própria identidade, dependências e build.</p>
        </div>
        <div className="templates-grid">
          {templates.map((t) => (
            <article key={t.id} className="template-card" style={{ '--card-color': t.color, '--card-accent': t.accent } as React.CSSProperties}>
              <div className="card-badge">{t.domain}</div>
              <div className="card-header">
                <h3>{t.name}</h3>
                <p className="card-tagline">{t.tagline}</p>
              </div>
              <p className="card-description">{t.description}</p>
              <ul className="card-features">
                {t.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <div className="card-tech">{t.tech}</div>
              <a className="card-cta" href={t.preview} target="_blank" rel="noreferrer">
                Ver preview <span aria-hidden="true">→</span>
              </a>
              <a className="card-code" href={`https://github.com/devMathV/site-templates/tree/main/template-${t.id}`} target="_blank" rel="noreferrer">
                Código no GitHub <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="guidelines" aria-labelledby="guidelines-title">
        <div className="section-head">
          <h2 id="guidelines-title">Como usar</h2>
        </div>
        <div className="guidelines-grid">
          <article className="guideline">
            <h3>1. Escolha o template</h3>
            <p>Cada pasta <code>template-*</code> é um projeto Next.js completo.</p>
          </article>
          <article className="guideline">
            <h3>2. Instale e desenvolva</h3>
            <pre><code>cd template-barbearia
npm install
npm run dev</code></pre>
          </article>
          <article className="guideline">
            <h3>3. Personalize o conteúdo</h3>
            <p>Edite <code>app/page.tsx</code>, <code>app/layout.tsx</code> e <code>app/globals.css</code>. Substitua textos, cores, imagens e dados de contato.</p>
          </article>
          <article className="guideline">
            <h3>4. Publique no GitHub Pages</h3>
            <pre><code>cd template-barbearia
GITHUB_PAGES=true npm run build
# saída em out/</code></pre>
          </article>
        </div>
      </section>

      <section className="stack" aria-labelledby="stack-title">
        <div className="section-head">
          <h2 id="stack-title">Stack compartilhada</h2>
        </div>
        <ul className="stack-list">
          <li><strong>Next.js 15</strong> App Router com Server Components por padrão</li>
          <li><strong>React 19</strong> + TypeScript strict</li>
          <li><strong>Exportação estática</strong> (<code>output: &apos;export&apos;</code>) para GitHub Pages</li>
          <li><strong>ESLint</strong> (next/core-web-vitals + next/typescript) + <strong>typecheck</strong> (tsc --noEmit)</li>
          <li><strong>Fonts</strong> Google Fonts (DM Sans + Space Grotesk) com <code>display: swap</code></li>
          <li><strong>SEO dos templates</strong> metadata tipada, Open Graph, sitemap.xml, robots.txt e JSON-LD</li>
          <li><strong>Acessibilidade</strong> HTML semântico, foco visível, contraste, prefers-reduced-motion</li>
          <li><strong>Responsivo</strong> mobile-first, breakpoints em 940px, 680px, 380px</li>
        </ul>
      </section>

      <footer className="footer">
        <p>Feito para ser copiado, adaptado e publicado.</p>
        <p><a href="https://github.com/devMathV/site-templates" target="_blank" rel="noreferrer">devMathV/site-templates</a> · MIT License</p>
      </footer>
    </main>
  );
}