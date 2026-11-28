const phone = '5581999999999';
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent('Oi, Barber! Quero combinar um horário para cortar o cabelo.')}`;

function Mark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" aria-hidden="true" fill="none"><path d="M9 8l17 17M9 40l17-17M26 25l12-12M26 23l12 12" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/><circle cx="8" cy="7" r="4" stroke="currentColor" strokeWidth="3"/><circle cx="8" cy="41" r="4" stroke="currentColor" strokeWidth="3"/><circle cx="38" cy="11" r="2" fill="currentColor"/><circle cx="38" cy="37" r="2" fill="currentColor"/></svg>;
}

const reviews = [
  { quote: 'Atendimento massa, corte ficou do jeito que pedi. Já virei cliente!', name: 'Lucas M.', detail: 'Cliente da casa' },
  { quote: 'Ambiente tranquilo e preço justo. Bom demais ter uma barbearia assim por perto.', name: 'Rafael S.', detail: 'Cliente da casa' },
  { quote: 'Cortam bem na máquina e na tesoura. Atendimento de primeira.', name: 'André C.', detail: 'Cliente da casa' },
];

export default function Home() {
  return <main>
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Barber — início"><span className="brand-mark"><Mark /></span><span>barber<span className="brand-period">.</span></span></a>
      <nav aria-label="Navegação principal" className="nav-links"><a href="#servicos">Serviços</a><a href="#sobre">A casa</a><a href="#contato">Contato</a></nav>
      <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer"><span>Chama no WhatsApp</span><span aria-hidden="true">↗</span></a>
    </header>

    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> BARBEARIA DE FAMÍLIA · RECIFE</p>
        <h1 id="hero-title">Seu corte.<br /><span>Seu jeito.</span></h1>
        <p className="hero-description">Na tesoura ou na máquina, o importante é sair daqui se sentindo bem. Chega mais — a casa é sua.</p>
        <div className="hero-actions"><a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">Bora marcar um corte <span aria-hidden="true">↗</span></a><a className="text-link" href="#servicos">Conheça os cortes <span aria-hidden="true">↓</span></a></div>
        <div className="hero-note"><span className="status-dot" /> Aberto hoje <span className="note-divider">·</span> 8h às 20h</div>
      </div>
      <div className="hero-art" aria-label="Ilustração gráfica de ferramentas de barbearia" role="img">
        <div className="art-topline"><span>DESDE SEMPRE, NA MORAL</span><span>01 / 03</span></div>
        <div className="art-circle circle-outer" /><div className="art-circle circle-inner" />
        <div className="poster-word">CORTE<br /><em>bom</em><br />É AQUI<span className="poster-star">✳</span></div>
        <div className="comb" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
        <div className="art-stamp"><Mark /><span>NA<br />RÉGUA</span></div>
        <div className="art-caption"><span>TESOURA · MÁQUINA · RESENHA</span><span>RECIFE, PE</span></div>
      </div>
      <a className="scroll-cue" href="#servicos" aria-label="Descer para os serviços"><span /> DESCUBRA A BARBER</a>
    </section>

    <section className="intro-strip" aria-label="Destaques da Barber"><span>Sem pressa, sem complicação.</span><span className="strip-star">✳</span><span>Um bom corte muda o dia.</span><span className="strip-star">✳</span><span>Chega junto.</span></section>

    <section className="services section-wrap" id="servicos" aria-labelledby="services-title">
      <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> O QUE A GENTE FAZ</p><h2 id="services-title">Corte bom,<br /><span>conversa melhor.</span></h2></div><p className="section-intro">Aqui é direto ao ponto: você escolhe como quer cortar, a gente cuida do resto.</p></div>
      <div className="service-list">
        <article className="service-row"><span className="service-number">01</span><div className="service-icon scissors-icon"><Mark /></div><div className="service-copy"><h3>Corte na tesoura</h3><p>Na conversa e no detalhe, do comprimento ao acabamento.</p></div><span className="service-tag">CLÁSSICO</span><a href={whatsapp} className="row-arrow" aria-label="Perguntar sobre corte na tesoura pelo WhatsApp" target="_blank" rel="noreferrer">↗</a></article>
        <article className="service-row"><span className="service-number">02</span><div className="service-icon machine-icon"><span className="clipper-head" /><span className="clipper-body" /><span className="clipper-cord" /></div><div className="service-copy"><h3>Corte na máquina</h3><p>Prático, alinhado e na altura que você curte.</p></div><span className="service-tag">NA RÉGUA</span><a href={whatsapp} className="row-arrow" aria-label="Perguntar sobre corte na máquina pelo WhatsApp" target="_blank" rel="noreferrer">↗</a></article>
      </div>
      <p className="service-footnote">Não sabe qual escolher? <a href={whatsapp} target="_blank" rel="noreferrer">Chama a gente e troca uma ideia <span aria-hidden="true">↗</span></a></p>
    </section>

    <section className="about" id="sobre" aria-labelledby="about-title"><div className="about-art"><div className="about-frame"><div className="frame-top"><span>BARBER & FAMÍLIA</span><span>DESDE O PRIMEIRO CORTE</span></div><div className="family-mark"><Mark /><span>barber<span>.</span></span></div><div className="frame-bottom"><span>RESPEITO NO ATENDIMENTO</span><span>✳ RECIFE, PE</span></div></div><span className="about-side-note">GENTE DA GENTE · 2026</span></div><div className="about-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> MAIS QUE UM CORTE</p><h2 id="about-title">Barbearia de família.<br /><em>Do jeito que tem que ser.</em></h2><p>Um lugar simples, feito pra você chegar de boa, sentar na cadeira e sair com o corte em dia. Aqui todo mundo é recebido pelo nome — e com aquela resenha boa.</p><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Vem conhecer a casa <span aria-hidden="true">↗</span></a></div></section>

    <section className="reviews section-wrap" aria-labelledby="reviews-title"><div className="section-heading review-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> QUEM JÁ PASSOU POR AQUI</p><h2 id="reviews-title">A resenha <span>rola.</span></h2></div><div className="rating-note"><span className="rating-stars" aria-label="5 de 5 estrelas">★★★★★</span><span>Gente que já cortou<br />e recomenda.</span></div></div><div className="review-grid">{reviews.map((review) => <figure className="review" key={review.name}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{review.quote}</blockquote><figcaption><span className="avatar" aria-hidden="true">{review.name.split(' ').map((part) => part[0]).join('')}</span><span><strong>{review.name}</strong><small>{review.detail}</small></span><span className="review-stars" aria-hidden="true">★★★★★</span></figcaption></figure>)}</div><p className="fiction-note">Avaliações fictícias para demonstração do template.</p></section>

    <section className="contact" id="contato" aria-labelledby="contact-title"><div className="contact-inner"><div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> TÁ ESPERANDO O QUÊ?</p><h2 id="contact-title">O próximo corte<br /><em>pode ser o seu.</em></h2></div><div className="contact-action"><p>Chama no WhatsApp e a gente combina direitinho.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="button button-white">Chamar no WhatsApp <span aria-hidden="true">↗</span></a><span className="contact-phone">(81) 99999-9999</span></div></div><div className="contact-bottom"><span>RECIFE · PERNAMBUCO</span><span>SEGUNDA A SÁBADO · 8H ÀS 20H</span><a href="https://instagram.com/barber" target="_blank" rel="noreferrer">@barber ↗</a></div></section>

    <footer className="footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Mark /></span><span>barber<span className="brand-period">.</span></span></a><span>Feito com cuidado, em família.</span><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a><span className="copyright">© 2026 BARBER</span></footer>
    <a className="mobile-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span> Chamar no WhatsApp</a>
  </main>;
}
