'use client';

import {
  Scissors,
  Wind,
  Palette,
  Sparkles,
  Sparkle,
  HeartPulse,
  Crown,
  Clock,
  Stethoscope,
  Users,
  FlaskConical,
  MapPin,
  Phone,
  MessageSquare,
  ChevronRight,
  Quote,
} from 'lucide-react';

const phone = '5581999999999';
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent('Olá, Fresh Hair! Gostaria de saber mais sobre os serviços e agendar um horário.')}`;
const whatsappPhone = '(81) 99999-9999';

function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 14c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M30 34c0 5.5-4.5 10-10 10s-10-4.5-10-10 4.5-10 10-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24 14v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      <circle cx="24" cy="14" r="2" fill="currentColor" opacity="0.7"/>
      <circle cx="24" cy="34" r="2" fill="currentColor" opacity="0.7"/>
    </svg>
  );
}

const services = [
  {
    number: '01',
    title: 'Corte & Finalização',
    description: 'Corte personalizado na tesoura ou navalha, com finalização adequada ao seu tipo de fio e rotina.',
    icon: Scissors,
    tag: 'ESSENCIAL',
  },
  {
    number: '02',
    title: 'Escova & Modelagem',
    description: 'Escova lisa, ondulada ou com volume. Finalização com proteção térmica e acabamento duradouro.',
    icon: Wind,
    tag: 'DIÁRIO',
  },
  {
    number: '03',
    title: 'Coloração Global',
    description: 'Cobertura de brancos ou mudança de tom com produtos profissionais e tratamento selante incluso.',
    icon: Palette,
    tag: 'TRANSFORMAÇÃO',
  },
  {
    number: '04',
    title: 'Mechas & Luzes',
    description: 'Técnicas de iluminação personalizadas — balayage, babylights, foilyage — para dimensão natural.',
    icon: Sparkles,
    tag: 'ARTESANAL',
  },
  {
    number: '05',
    title: 'Tratamentos Capilares',
    description: 'Hidratação, nutrição, reconstrução e cronograma capilar sob diagnóstico tricológico.',
    icon: HeartPulse,
    tag: 'CUIDADO',
  },
  {
    number: '06',
    title: 'Penteados & Noivas',
    description: 'Penteados para eventos, noivas, formaturas e madrinhas. Prova inclusa para noivas.',
    icon: Crown,
    tag: 'OCASIÃO',
  },
];

const prices = [
  { service: 'Corte feminino', from: '120' },
  { service: 'Corte + escova', from: '180' },
  { service: 'Escova modelada', from: '80' },
  { service: 'Hidratação profunda', from: '150' },
  { service: 'Nutrição / Reconstrução', from: '180' },
  { service: 'Cronograma capilar (3 sessões)', from: '480' },
  { service: 'Coloração global', from: '280' },
  { service: 'Retoque de raiz', from: '200' },
  { service: 'Mechas / Balayage', from: '450' },
  { service: 'Luzes parciais', from: '320' },
  { service: 'Penteado social', from: '220' },
  { service: 'Penteado noiva (com prova)', from: '550' },
];

const reviews = [
  {
    quote: 'Nunca tinha me sentido tão bem num salão. O corte respeitou meu cabelo cacheado e a cor ficou exatamente como imaginei.',
    name: 'Mariana L.',
    detail: 'Cliente desde 2023',
  },
  {
    quote: 'Atendimento impecável do começo ao fim. A equipe explica tudo, não tem pressa e o resultado dura semanas.',
    name: 'Carla R.',
    detail: 'Cliente desde 2022',
  },
  {
    quote: 'Fiz meu penteado de noiva aqui e foi a melhor decisão. A prova me deu segurança e no dia ficou perfeito até o fim.',
    name: 'Juliana S.',
    detail: 'Noiva 2024',
  },
];

const highlights = [
  {
    icon: Clock,
    text: 'Atendimento com hora marcada — sem espera',
  },
  {
    icon: Stethoscope,
    text: 'Diagnóstico tricológico incluso nos tratamentos',
  },
  {
    icon: Users,
    text: 'Equipe em formação contínua',
  },
  {
    icon: FlaskConical,
    text: 'Produtos profissionais selecionados',
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header" role="banner">
        <a className="brand" href="#inicio" aria-label="Fresh Hair — início">
          <span className="brand-mark"><Monogram /></span>
          <span>Fresh <em>Hair</em></span>
        </a>
        <nav aria-label="Navegação principal" className="nav-links">
          <a href="#servicos">Serviços</a>
          <a href="#precos">Preços</a>
          <a href="#salao">O Salão</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">
          <span>Agendar</span>
          <ChevronRight className="icon-sm" aria-hidden="true" />
        </a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SALÃO DE BELEZA · RECIFE</p>
          <h1 id="hero-title">Seu cabelo,<br /><em>cuidado com intenção.</em></h1>
          <p className="hero-description">Cortes, cores e tratamentos pensados para a sua rotina. Atendimento presencial no Recife, com hora marcada e sem pressa.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">
              Agendar pelo WhatsApp <ChevronRight className="icon-sm" aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="#servicos">Conhecer serviços</a>
          </div>
          <div className="hero-note">
            <span className="status-dot" aria-hidden="true" />
            Aberto hoje · 9h às 18h
          </div>
        </div>
        <div className="hero-art" aria-label="Composição visual com tipografia e linhas orgânicas" role="img">
          <div className="art-main-text">
            Cabelo<br /><em>bem cuidado</em><br />é identidade
          </div>
          <div className="art-gold-line" aria-hidden="true" />
          <div className="art-decoration" aria-hidden="true" />
          <div className="art-hair-lines" aria-hidden="true">
            <span /><span /><span /><span />
          </div>
          <div className="art-footer">
            <span>CORTE · COR · TRATAMENTO</span>
            <span>RECIFE, PE</span>
          </div>
        </div>
        <a className="scroll-cue" href="#servicos" aria-label="Descer para os serviços">
          <span aria-hidden="true" />
          Serviços
        </a>
      </section>

      <div className="intro-strip" aria-label="Destaques do salão">
        <span>Sem pressa, sem fórmulas prontas.</span>
        <span className="strip-divider">✶</span>
        <span>Seu cabelo conta uma história.</span>
        <span className="strip-divider">✶</span>
        <span>A gente só ajuda a escrever o próximo capítulo.</span>
      </div>

      <section className="section" id="servicos" aria-labelledby="services-title">
        <div className="section-header">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> O QUE FAZEMOS</p>
            <h2 id="services-title">Serviços que<br /><em>valorizam você.</em></h2>
          </div>
          <p className="section-intro">Cada serviço começa com escuta. Avaliamos seu fio, sua rotina e seu desejo antes de qualquer tesoura ou pincel.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="service-card">
                <p className="service-number">{service.number}</p>
                <div className="service-icon" aria-hidden="true">
                  <Icon className="icon-lg" strokeWidth={1.8} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="service-link" href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Perguntar sobre ${service.title} pelo WhatsApp`}>
                  Saber mais <ChevronRight className="icon-xs" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section prices" id="precos" aria-labelledby="prices-title">
        <div className="section-header">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> INVESTIMENTO</p>
            <h2 id="prices-title">Preços<br /><em>demonstrativos.</em></h2>
          </div>
          <div>
            <p className="section-intro">Valores iniciais para orientação.</p>
            <p className="price-disclaimer">Os preços finais podem variar conforme comprimento, volume, técnica e diagnóstico do cabelo. Consulte no agendamento.</p>
          </div>
        </div>
        <div className="price-table-wrapper">
          <table className="price-table" aria-labelledby="prices-title">
            <thead>
              <tr>
                <th scope="col">Serviço</th>
                <th scope="col" className="price-header">A partir de</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((item, i) => (
                <tr key={i}>
                  <td>{item.service}</td>
                  <td className="price-cell"><span className="currency">R$</span>{item.from}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Valores em reais (BRL). Demonstrativos — não constituem orçamento.</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="section salon" id="salao" aria-labelledby="salon-title">
        <div className="salon-grid">
          <div className="salon-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> FRESH HAIR</p>
            <h2 id="salon-title">Um salão que<br /><em>escuta seu cabelo.</em></h2>
            <p>Localizado no Recife, a Fresh Hair nasceu da vontade de oferecer um atendimento onde o tempo é seu. Sem cadeira giratória apressada, sem pacotes impostos. Aqui a conversa vem antes da tesoura — e o diagnóstico, antes da cor.</p>
            <p>Trabalhamos com produtos profissionais, técnicas atuais e um olhar atento à saúde do fio. Seja um corte de manutenção, uma transformação de cor ou o penteado do grande dia, o compromisso é o mesmo: você sai se reconhecendo no espelho.</p>
            <div className="salon-highlights">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="highlight-item">
                    <span className="highlight-icon" aria-hidden="true">
                      <Icon className="icon-md" strokeWidth={2} />
                    </span>
                    <span className="highlight-text">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="salon-image" aria-label="Espaço do salão">
            <div className="salon-image-content">
              <em>Fresh Hair</em><br />Recife, PE
            </div>
            <div className="salon-image-lines" aria-hidden="true">
              <span /><span /><span />
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials" id="depoimentos" aria-labelledby="reviews-title">
        <div className="section-header">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> QUEM CONFIA</p>
            <h2 id="reviews-title">Experiências<br /><em>reais de clientes.</em></h2>
          </div>
        </div>
        <div className="testimonials-grid">
          {reviews.map((review) => (
            <figure key={review.name} className="testimonial-card">
              <blockquote className="testimonial-quote">{review.quote}</blockquote>
              <figcaption className="testimonial-author">
                <span className="author-avatar" aria-hidden="true">
                  {review.name.split(' ').map((part) => part[0]).join('')}
                </span>
                <div className="author-info">
                  <strong>{review.name}</strong>
                  <small>{review.detail}</small>
                </div>
                <span className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="fiction-note">Depoimentos ilustrativos para demonstração do template. Substitua por avaliações reais antes de publicar.</p>
      </section>

      <section className="section contact" id="contato" aria-labelledby="contact-title">
        <div className="section-header">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> VAMOS CONVERSAR</p>
            <h2 id="contact-title">Agende seu<br /><em>horário.</em></h2>
          </div>
        </div>
        <div className="contact-grid">
          <div className="contact-copy">
            <p>Escolha o melhor dia e horário, tire dúvidas sobre serviços ou combine seu penteado de evento. A equipe responde direto no WhatsApp.</p>
            <a className="whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer">
              Chamar no WhatsApp <ChevronRight className="icon-sm" aria-hidden="true" />
            </a>
          </div>
          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon" aria-hidden="true"><MessageSquare className="icon-md" /></span>
              <div>
                <p>WhatsApp</p>
                <a href={whatsapp} target="_blank" rel="noreferrer">{whatsappPhone}</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon" aria-hidden="true"><Clock className="icon-md" /></span>
              <div>
                <p>Horário de atendimento</p>
                <a href="#contato">Segunda a sábado · 9h às 18h</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon" aria-hidden="true"><MapPin className="icon-md" /></span>
              <div>
                <p>Localização</p>
                <a href="#contato">Recife, PE</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" role="contentinfo">
        <a className="footer-brand" href="#inicio" aria-label="Fresh Hair — topo">
          <span className="brand-mark"><Monogram /></span>
          <span>Fresh <em>Hair</em></span>
        </a>
        <p className="footer-tagline">Seu cabelo, cuidado com intenção. Salão de beleza no Recife — corte, cor, tratamento e penteados.</p>
        <nav className="footer-links" aria-label="Links do rodapé">
          <a href="#servicos">Serviços</a>
          <a href="#precos">Preços</a>
          <a href="#salao">O Salão</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
        </nav>
        <p className="footer-copyright">© 2025 Fresh Hair. Template demonstrativo para Next.js + GitHub Pages.</p>
      </footer>

      <a className="mobile-cta" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp">
        <span className="whatsapp-button">Chamar no WhatsApp <ChevronRight className="icon-sm" aria-hidden="true" /></span>
      </a>
    </main>
  );
}