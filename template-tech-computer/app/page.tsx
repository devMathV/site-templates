import type { Metadata } from 'next';

const phone = '5581999999999';
const phoneLabel = '(81) 99999-9999';
const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent('Oi, Tech Computer! Quero conversar sobre um atendimento para meu computador.')}`;
const getServiceWhatsAppLink = (service: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(`Oi, Tech Computer! Quero saber sobre ${service}.`)}`;
const address = 'Av. Conde da Boa Vista, 1270, Soledade, Recife - PE';

export const metadata: Metadata = {
  title: 'Tech Computer | Assistência de computadores em Recife',
  description:
    'Manutenção de computadores, redes e software em Recife. Atendimento próximo para sua casa ou empresa. Agende pelo WhatsApp ou venha à loja.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Tech Computer | Tecnologia sem complicação',
    description: 'Manutenção, redes e software com atendimento próximo em Recife.',
    locale: 'pt_BR',
    type: 'website',
  },
};

const services = [
  {
    number: '01',
    icon: 'computer',
    title: 'Manutenção de computadores',
    description: 'Diagnóstico, limpeza e reparos para seu computador voltar à rotina.',
    note: 'PC · NOTEBOOK',
  },
  {
    number: '02',
    icon: 'network',
    title: 'Redes e conexão',
    description: 'Wi-Fi, internet e rede de trabalho organizados para funcionar melhor.',
    note: 'CASA · EMPRESA',
  },
  {
    number: '03',
    icon: 'software',
    title: 'Sistemas e programas',
    description: 'Instalação, configuração e suporte para os programas do seu dia a dia.',
    note: 'SUPORTE PRÁTICO',
  },
];

const steps = [
  { number: '01', title: 'Conta pra gente', body: 'Chame no WhatsApp e explique o que está acontecendo.' },
  { number: '02', title: 'Combinamos o atendimento', body: 'Agende uma visita ou traga o equipamento até a loja.' },
  { number: '03', title: 'Resolvemos juntos', body: 'Você recebe uma explicação clara, prazo combinado e garantia no serviço.' },
];

const reviews = [
  { quote: 'Meu computador estava muito lento. Explicaram o que precisava ser feito, sem complicar, e ficou ótimo.', name: 'Mariana A.', context: 'Atendimento na loja', initials: 'MA' },
  { quote: 'A rede do escritório vivia caindo. A equipe organizou tudo e ainda deixou dicas para o dia a dia.', name: 'Roberto S.', context: 'Atendimento para empresa', initials: 'RS' },
  { quote: 'Atendimento paciente e preço combinado antes. Foi bom saber o que estavam fazendo em cada etapa.', name: 'Camila F.', context: 'Manutenção de notebook', initials: 'CF' },
];

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ComputerRepair',
  name: 'Tech Computer',
  description: 'Assistência de computadores, redes e software em Recife.',
  telephone: phoneLabel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Conde da Boa Vista, 1270, Soledade',
    addressLocality: 'Recife',
    addressRegion: 'PE',
    postalCode: '50060-004',
    addressCountry: 'BR',
  },
  openingHours: 'Mo-Su 07:00-22:00',
  priceRange: '$$',
  sameAs: ['https://www.instagram.com/techcomputer/'],
};

function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" fill="none">
      <rect x="5" y="7" width="38" height="27" rx="5" stroke="currentColor" strokeWidth="3" />
      <path d="M18 41h12M24 34v7M14 16h20M14 22h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="35" cy="27" r="2" fill="currentColor" />
    </svg>
  );
}

function ServiceIcon({ kind }: { kind: string }) {
  if (kind === 'network') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none"><circle cx="24" cy="11" r="5"/><circle cx="10" cy="36" r="5"/><circle cx="38" cy="36" r="5"/><path d="M21 16 13 31m14-15 8 15M15 36h18"/></svg>;
  }
  if (kind === 'software') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none"><rect x="7" y="8" width="34" height="32" rx="5"/><path d="M7 17h34M14 13h.1M19 13h.1M17 26h14M17 32h9" strokeLinecap="round"/></svg>;
  }
  return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none"><rect x="5" y="7" width="38" height="27" rx="4"/><path d="M17 41h14M24 34v7M15 16h18" strokeLinecap="round"/><circle cx="32" cy="26" r="3"/></svg>;
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M20.1 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4.1a8 8 0 1 1 14.8-4.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9 8.5c.3-.4.6-.4.9-.1l1 1.3c.2.3.1.5-.1.8l-.5.6c.6 1.1 1.4 1.9 2.6 2.5l.6-.6c.2-.2.5-.3.8-.1l1.3.7c.3.2.4.5.2.8-.3.7-.9 1.1-1.7 1.1-2.5-.1-5.9-3.1-6.3-5.6-.1-.6.4-1.2 1.2-1.4Z" fill="currentColor"/></svg>;
}

export default function Home() {
  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <div className="topline"><span>TECNOLOGIA COM JEITO DE GENTE</span><span>RECIFE, PE <i aria-hidden="true">✳</i> 07H—22H</span></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Tech Computer — início"><span className="brand-mark"><BrandMark /></span><span className="brand-name">tech<span>computer</span><b>.</b></span></a>
        <nav className="nav-links" aria-label="Navegação principal"><a href="#servicos">Serviços</a><a href="#como-funciona">Como funciona</a><a href="#loja">A loja</a></nav>
        <a className="header-cta" href={whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon /><span>Chamar no WhatsApp</span><span className="arrow" aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> ASSISTÊNCIA DE COMPUTADORES · RECIFE</p>
          <h1 id="hero-title">Tecnologia<br />que <em>descomplica.</em></h1>
          <p className="hero-description">Computador travou? A conexão caiu? A gente resolve com conversa clara, cuidado de verdade e experiência de quem já viu de tudo um pouco.</p>
          <div className="hero-actions"><a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer">Falar com a equipe <span aria-hidden="true">↗</span></a><a className="text-link" href="#servicos">Conhecer serviços <span aria-hidden="true">↓</span></a></div>
          <div className="hero-proof"><span className="proof-icon" aria-hidden="true">✓</span><span>Atendimento com hora marcada</span><span className="proof-divider" /><span>Para casa e empresa</span></div>
        </div>
        <div className="hero-visual" role="img" aria-label="Ilustração de um computador em manutenção">
          <div className="visual-head"><span><i /> NA BANCADA, COM CUIDADO</span><span>TC / 01</span></div>
          <div className="visual-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="visual-note note-top"><span>CHECK-UP</span><b>feito com calma</b></div>
          <div className="monitor"><div className="monitor-screen"><div className="screen-bar"><span /><span /><span /></div><div className="screen-sun" /><div className="screen-line line-one" /><div className="screen-line line-two" /><div className="screen-line line-three" /><div className="screen-check">✓</div></div><div className="monitor-neck" /><div className="monitor-foot" /></div>
          <div className="tool-shape tool-one" /><div className="tool-shape tool-two" />
          <div className="visual-note note-bottom"><b>Pronto pra voltar</b><span>à sua rotina <i>✳</i></span></div>
          <div className="visual-foot"><span>MANUTENÇÃO · REDES · SOFTWARE</span><span>01 — 03</span></div>
          <span className="visual-sticker">TUDO<br />CERTO!</span>
        </div>
        <a className="scroll-cue" href="#servicos"><span /> CONHEÇA A TECH COMPUTER</a>
      </section>

      <div className="ticker" aria-label="Nossos compromissos"><span>Explicação sem enrolação</span><b aria-hidden="true">✳</b><span>Prazo combinado</span><b aria-hidden="true">✳</b><span>Garantia no serviço</span><b aria-hidden="true">✳</b><span>Atendimento próximo</span></div>

      <section className="services section-wrap" id="servicos" aria-labelledby="services-title">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> UM PROBLEMA DE CADA VEZ</p><h2 id="services-title">A gente cuida<br />do <em>seu mundo digital.</em></h2></div><p className="section-intro">Do computador de casa à rede do escritório: explicamos o que precisa ser feito e cuidamos de cada detalhe.</p></div>
        <div className="service-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-number">{service.number}</span><div className="service-icon"><ServiceIcon kind={service.icon} /></div><div className="service-copy"><h3>{service.title}</h3><p>{service.description}</p></div><span className="service-note">{service.note}</span><a href={getServiceWhatsAppLink(service.title)} className="row-arrow" aria-label={`Perguntar sobre ${service.title} pelo WhatsApp`} target="_blank" rel="noreferrer">↗</a></article>)}</div>
        <p className="service-footnote">Não encontrou o que precisa? <a href={whatsappLink} target="_blank" rel="noreferrer">Conta pra gente no WhatsApp <span aria-hidden="true">↗</span></a></p>
      </section>

      <section className="promise" aria-labelledby="promise-title"><div className="promise-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> NOSSO JEITO DE ATENDER</p><h2 id="promise-title">Sem mistério.<br /><em>Sem surpresa.</em></h2><p>Antes de qualquer serviço, a gente conversa, explica as opções e combina o prazo. Você acompanha tudo com tranquilidade — e o serviço tem garantia.</p><a href={whatsappLink} className="button button-light" target="_blank" rel="noreferrer">Tirar uma dúvida <span aria-hidden="true">↗</span></a></div><div className="promise-side"><div className="promise-stamp"><BrandMark /><span>JEITO<br />TECH</span></div><div className="promise-list"><div><span>01</span><p><strong>Experiência que acolhe</strong><small>Vários computadores, sistemas e histórias.</small></p><b>✳</b></div><div><span>02</span><p><strong>Prazo combinado</strong><small>Você sabe o que esperar e quando.</small></p><b>✳</b></div><div><span>03</span><p><strong>Garantia no serviço</strong><small>Mais segurança depois do atendimento.</small></p><b>✳</b></div></div><span className="side-caption">CUIDADO EM CADA CONEXÃO · RECIFE, PE</span></div></section>

      <section className="process section-wrap" id="como-funciona" aria-labelledby="process-title"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> DO PRIMEIRO OI À SOLUÇÃO</p><h2 id="process-title">É fácil <em>resolver.</em></h2></div><p className="section-intro">Sem formulário complicado. Você fala com uma pessoa da equipe e combina o próximo passo.</p></div><div className="steps">{steps.map((step) => <article className="step" key={step.number}><span className="step-number">{step.number}</span><div className="step-rule" /><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></section>

      <section className="reviews section-wrap" aria-labelledby="reviews-title"><div className="section-heading review-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> GENTE QUE JÁ PASSOU POR AQUI</p><h2 id="reviews-title">Conversa boa,<br /><em>serviço bem feito.</em></h2></div><p className="section-intro">A gente acredita que confiança se constrói em cada atendimento — com atenção, clareza e capricho.</p></div><div className="review-grid">{reviews.map((review) => <figure className="review" key={review.name}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{review.quote}</blockquote><figcaption><span className="avatar" aria-hidden="true">{review.initials}</span><span><strong>{review.name}</strong><small>{review.context}</small></span><span className="review-stars" aria-label="5 de 5 estrelas">★★★★★</span></figcaption></figure>)}</div><p className="fiction-note">Depoimentos ilustrativos para a demonstração desta loja fictícia.</p></section>

      <section className="visit" id="loja" aria-labelledby="visit-title"><div className="visit-map" role="img" aria-label="Ilustração do mapa da loja no bairro Soledade, Recife"><div className="map-road road-horizontal" /><div className="map-road road-vertical" /><div className="map-road road-diagonal" /><div className="map-block block-one" /><div className="map-block block-two" /><div className="map-block block-three" /><div className="map-block block-four" /><div className="map-pin"><span><BrandMark /></span></div><div className="map-label">TECH COMPUTER <i>VOCÊ CHEGOU</i></div><span className="map-neighborhood">BOA VISTA</span><span className="map-city">RECIFE · PE</span></div><div className="visit-copy"><p className="eyebrow"><span className="eyebrow-dot" /> PODE CHEGAR</p><h2 id="visit-title">A loja fica<br /><em>pertinho.</em></h2><p>Prefere conversar pessoalmente? Nossa equipe te recebe na loja. Se quiser atendimento presencial com hora marcada, é só chamar antes.</p><address>{address}</address><div className="hours"><span className="hours-icon">◷</span><span><strong>Todos os dias, das 7h às 22h</strong><small>Atendimento na loja e com agendamento</small></span></div><a className="button button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer">Ver rota no mapa <span aria-hidden="true">↗</span></a></div></section>

      <section className="contact" id="contato" aria-labelledby="contact-title"><div className="contact-inner"><div><p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A GENTE TÁ POR AQUI</p><h2 id="contact-title">Vamos resolver<br /><em>isso juntos?</em></h2><p>Chame a Tech Computer. Conte o que aconteceu e a gente te orienta sobre o melhor próximo passo.</p></div><div className="contact-action"><a href={whatsappLink} target="_blank" rel="noreferrer" className="button button-white"><WhatsAppIcon /> Chamar no WhatsApp <span aria-hidden="true">↗</span></a><span className="contact-phone">{phoneLabel}</span><span className="contact-hours">Todos os dias · 7h às 22h</span></div></div><div className="contact-bottom"><span>RECIFE · PERNAMBUCO</span><span>AV. CONDE DA BOA VISTA · SOLEDADE</span><a href="https://www.instagram.com/techcomputer/" target="_blank" rel="noreferrer">@TechComputer ↗</a></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><BrandMark /></span><span className="brand-name">tech<span>computer</span><b>.</b></span></a><span className="footer-message">Tecnologia com jeito de gente.</span><a href="#top" className="back-top">VOLTAR AO TOPO ↑</a><span className="copyright">© 2026 TECH COMPUTER</span></footer>
      <a className="mobile-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon /> Chamar no WhatsApp <span aria-hidden="true">↗</span></a>
    </main>
  );
}
