const synopsis = `Em um mundo governado por deuses, monstros e antigas linhagens, o poder determina quem merece viver e quem deve desaparecer. Erian Veyr nasceu sem qualquer afinidade mágica. Enquanto outros jovens despertavam poderes capazes de destruir montanhas, ele mal conseguia acender uma pequena chama. Abandonado pela própria família e desprezado por todos, Erian aprendeu que, naquele mundo, os fracos não recebiam misericórdia. Até o dia em que encontrou uma criatura que nem mesmo os deuses ousavam nomear. À beira da morte, uma voz desconhecida ecoou em sua mente. [SISTEMA DO TRONO DESPERTADO.] [Portador identificado: Herdeiro do Deus Esquecido.] [Autoridade divina: BLOQUEADA.] Erian recebeu um poder impossível: absorver fragmentos das criaturas que derrotava, evoluir suas habilidades e transformar suas sombras em armas. Mas havia um preço. Cada fragmento absorvido carregava memórias, desejos e horrores de seus antigos donos. Enquanto Erian se fortalece, os deuses começam a perceber que algo que deveria permanecer morto voltou a respirar. E desta vez, o mundo inteiro poderá se ajoelhar diante dele. Os deuses criaram o mundo. Mas alguém criou o trono que eles temem.`;

const plans = [
  {
    name: 'Capítulo avulso',
    price: 'R$ 2,90',
    detail: 'Desbloqueie o próximo capítulo.',
    featured: false,
    action: 'Ler em breve'
  },
  {
    name: 'Pacote de 10',
    price: 'R$ 24,90',
    detail: 'Dez capítulos para continuar a jornada.',
    featured: true,
    action: 'Quero o pacote'
  },
  {
    name: 'Clube mensal',
    price: 'R$ 29,90',
    detail: 'Uma leitura contínua, mês após mês.',
    featured: false,
    action: 'Conhecer assinatura'
  }
];

function BrandMark() {
  return (
    <a className="brand" href="#inicio" aria-label="Véu Áureo, início">
      <span className="brand-symbol" aria-hidden="true">✦</span>
      <span>VÉU <b>ÁUREO</b></span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <BrandMark />
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#obra">A obra</a>
          <a href="#sinopse">Sinopse</a>
          <a href="#planos">Apoie a leitura</a>
        </nav>
        <a className="header-cta" href="#planos">Descobrir a história <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> UMA FANTASIA ÉPICA ORIGINAL</p>
          <h1>O Trono<br />do Deus <em>Esquecido</em></h1>
          <p className="hero-subtitle">Quando os deuses temem o próprio passado, um herdeiro desperta.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#sinopse">Entrar neste mundo <span>↓</span></a>
            <span className="chapter-note">Uma história de poder, legado e sombras.</span>
          </div>
          <div className="hero-meta">
            <span><b>FANTASIA</b> · PROGRESSÃO</span>
            <span>UMA OBRA DE <b>VÉU ÁUREO</b></span>
          </div>
        </div>
        <div className="hero-art" aria-label="Ilustração abstrata de um trono sob um eclipse">
          <div className="eclipse" />
          <div className="art-rune rune-one">ᚷ</div>
          <div className="art-rune rune-two">✧</div>
          <div className="throne-halo" />
          <div className="throne">
            <div className="throne-crown" />
            <div className="throne-back"><span /></div>
            <div className="throne-seat" />
            <div className="throne-base" />
          </div>
          <div className="art-caption"><span>01</span><i /> O DESPERTAR DO TRONO</div>
        </div>
        <div className="hero-bottomline"><span>ARRASTE PARA DESCOBRIR</span><span>✦</span><span>UMA NOVA LENDA COMEÇA</span></div>
      </section>

      <section className="intro-section" id="obra">
        <div className="section-index">01 <span>—</span> A OBRA</div>
        <div className="intro-content">
          <p className="eyebrow">NEM TODO HERDEIRO NASCE COM UM DOM</p>
          <h2>O poder escolhe<br />quem <em>permanece.</em></h2>
          <p className="intro-text">Erian Veyr nasceu sem magia em um mundo que só respeita os fortes. Agora, um sistema impossível despertou — e os deuses começam a olhar para ele.</p>
          <a className="text-link" href="#sinopse">Conheça a história <span>⟶</span></a>
        </div>
        <div className="intro-ornament" aria-hidden="true">✦</div>
      </section>

      <section className="synopsis-section" id="sinopse">
        <div className="synopsis-art">
          <div className="sigil"><span>✦</span><i>VEIL<br />AUREUM</i></div>
          <div className="sigil-ring ring-a" /><div className="sigil-ring ring-b" />
          <p>O TRONO<br />AGUARDA.</p>
        </div>
        <div className="synopsis-copy">
          <div className="section-index">02 <span>—</span> SINOPSE</div>
          <p className="eyebrow">ANTES DO TRONO, HOUVE A QUEDA</p>
          <h2>Uma chama pequena.<br /><em>Uma fome divina.</em></h2>
          <p className="synopsis-text">{synopsis}</p>
          <div className="system-message">
            <span className="system-label">✦ SISTEMA DO TRONO</span>
            <p>[ SISTEMA DO TRONO DESPERTADO. ]</p>
            <p>[ PORTADOR IDENTIFICADO: HERDEIRO DO DEUS ESQUECIDO. ]</p>
            <p>[ AUTORIDADE DIVINA: <b>BLOQUEADA.</b> ]</p>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-star">✦</span>
        <p>Os deuses criaram o mundo.<br /><em>Mas alguém criou o trono que eles temem.</em></p>
        <span className="quote-credit">O TRONO DO DEUS ESQUECIDO</span>
      </section>

      <section className="plans-section" id="planos">
        <div className="plans-heading">
          <div className="section-index">03 <span>—</span> CONTINUE A JORNADA</div>
          <p className="eyebrow">CADA CAPÍTULO ABRE UMA NOVA PORTA</p>
          <h2>Escolha como<br /><em>seguir a história.</em></h2>
          <p className="plans-intro">Apoie a publicação e acompanhe a ascensão de Erian Veyr.</p>
        </div>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card${plan.featured ? ' featured' : ''}`} key={plan.name}>
              {plan.featured && <span className="popular-tag">MELHOR VALOR</span>}
              <span className="plan-symbol">✦</span>
              <h3>{plan.name}</h3>
              <p>{plan.detail}</p>
              <div className="plan-price">{plan.price}<small>{plan.name === 'Clube mensal' ? ' / mês' : plan.name === 'Pacote de 10' ? ' / pacote' : ' / capítulo'}</small></div>
              <a className={plan.featured ? 'button button-gold' : 'button button-outline'} href="mailto:leitura@veuaureo.com?subject=Quero%20acompanhar%20O%20Trono%20do%20Deus%20Esquecido">{plan.action} <span>↗</span></a>
            </article>
          ))}
        </div>
        <p className="payment-note">A loja e os pagamentos online ainda estão sendo preparados. Entre em contato para receber novidades sobre o lançamento.</p>
      </section>

      <footer className="site-footer">
        <BrandMark />
        <p>Histórias que atravessam o véu.</p>
        <span>© {new Date().getFullYear()} VÉU ÁUREO · TODOS OS DIREITOS RESERVADOS</span>
      </footer>
    </main>
  );
}
