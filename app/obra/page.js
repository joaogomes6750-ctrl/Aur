const synopsis = `Em um mundo governado por deuses, monstros e antigas linhagens, o poder determina quem merece viver e quem deve desaparecer. Erian Veyr nasceu sem qualquer afinidade mágica. Enquanto outros jovens despertavam poderes capazes de destruir montanhas, ele mal conseguia acender uma pequena chama. Abandonado pela própria família e desprezado por todos, Erian aprendeu que, naquele mundo, os fracos não recebiam misericórdia. Até o dia em que encontrou uma criatura que nem mesmo os deuses ousavam nomear. À beira da morte, uma voz desconhecida ecoou em sua mente. [SISTEMA DO TRONO DESPERTADO.] [Portador identificado: Herdeiro do Deus Esquecido.] [Autoridade divina: BLOQUEADA.] Erian recebeu um poder impossível: absorver fragmentos das criaturas que derrotava, evoluir suas habilidades e transformar suas sombras em armas. Mas havia um preço. Cada fragmento absorvido carregava memórias, desejos e horrores de seus antigos donos. Enquanto Erian se fortalece, os deuses começam a perceber que algo que deveria permanecer morto voltou a respirar. E desta vez, o mundo inteiro poderá se ajoelhar diante dele. Os deuses criaram o mundo. Mas alguém criou o trono que eles temem.`;

const genres = ['Romance', 'Fantasia', 'Sistema', 'Mistério', 'Magia', 'Ação', 'Aventura'];

export const metadata = {
  title: 'O Trono do Deus Esquecido — Véu Áureo',
  description: 'Detalhes da obra de fantasia de VeyronZero, publicada pela Véu Áureo.'
};

export default function ObraPage() {
  return (
    <main className="work-page">
      <header className="work-header">
        <a className="work-brand" href="/">✦ VÉU <b>ÁUREO</b></a>
        <a className="back-link" href="/">Voltar ao início ↗</a>
      </header>

      <section className="work-hero">
        <div className="work-cover" aria-label="Arte abstrata dourada de um trono">
          <div className="cover-eclipse" />
          <div className="cover-throne"><span>✦</span></div>
          <div className="cover-title">O TRONO<br />DO DEUS<br /><em>ESQUECIDO</em></div>
          <div className="cover-author">VEYRONZERO</div>
        </div>
        <div className="work-info">
          <p className="work-kicker">UMA OBRA ORIGINAL · VÉU ÁUREO</p>
          <h1>O Trono do<br /><em>Deus Esquecido</em></h1>
          <p className="work-author">por <strong>VeyronZero</strong></p>
          <div className="work-genres">{genres.map((genre) => <span key={genre}>{genre}</span>)}</div>
          <div className="work-stats">
            <div><strong>959</strong><span>visualizações</span></div>
            <div><strong>2</strong><span>capítulos</span></div>
            <div><strong>18h</strong><span>desde a atualização</span></div>
          </div>
          <a className="read-button" href="#capitulos">Ver capítulos <span>↓</span></a>
          <p className="work-status">Fantasia épica · Atualizações em andamento</p>
        </div>
      </section>

      <section className="work-synopsis">
        <p className="work-kicker">A HISTÓRIA</p>
        <h2>Os deuses criaram o mundo.<br /><em>Mas alguém criou o trono que eles temem.</em></h2>
        <p>{synopsis}</p>
      </section>

      <section className="chapter-list" id="capitulos">
        <div className="chapter-heading">
          <div><p className="work-kicker">CONTINUE A JORNADA</p><h2>Capítulos</h2></div>
          <span>2 capítulos publicados</span>
        </div>
        <article className="chapter-row">
          <div className="chapter-number">01</div>
          <div className="chapter-description">
            <h3>Capítulo 1 — O Garoto Sem Poder</h3>
            <p>O despertar de Erian Veyr e o primeiro sinal do Sistema do Trono Abissal.</p>
          </div>
          <div className="chapter-action">
            <span>R$ 2,90</span>
            <button type="button" disabled title="A compra será ativada quando o Pix e a área de leitura estiverem configurados">Disponível em breve</button>
          </div>
        </article>
        <p className="chapter-notice">O texto completo do capítulo não foi publicado nesta página. A compra e a liberação automática por Pix ainda precisam ser configuradas; assim, seu conteúdo permanece reservado enquanto a loja não está pronta.</p>
      </section>

      <footer className="work-footer"><a className="work-brand" href="/">✦ VÉU <b>ÁUREO</b></a><span>Histórias que atravessam o véu.</span></footer>

      <style jsx>{`
        .work-page{--ink:#090b12;--gold:#c7a86c;--bright:#e1c58b;--cream:#e9e3d8;min-height:100vh;background:var(--ink);color:var(--cream);font-family:Arial,sans-serif;padding:0 7.5% 50px}
        .work-header{height:78px;border-bottom:1px solid rgba(255,255,255,.09);display:flex;align-items:center;justify-content:space-between}.work-brand{font-size:12px;letter-spacing:.2em;color:var(--cream);text-decoration:none}.work-brand b{color:var(--gold);font-weight:500}.back-link{font-size:12px;color:var(--bright);text-decoration:none}
        .work-hero{max-width:1060px;margin:80px auto 110px;display:grid;grid-template-columns:320px 1fr;gap:85px;align-items:center}.work-cover{height:450px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 34%,#51402d,#191922 45%,#0d0e15 76%);border:1px solid rgba(199,168,108,.3);box-shadow:0 25px 70px #0008;display:flex;align-items:center;justify-content:center;flex-direction:column}.cover-eclipse{position:absolute;top:50px;width:210px;height:210px;border-radius:50%;background:radial-gradient(circle,#d2b279 0%,#8d7048 34%,#171820 69%);opacity:.68}.cover-throne{z-index:1;margin-top:12px;width:108px;height:165px;border:1px solid rgba(225,197,139,.55);clip-path:polygon(10% 0,25% 35%,50% 0,75% 35%,90% 0,100% 100%,0 100%);background:linear-gradient(90deg,#18171b,#806440 50%,#17171b);display:grid;place-items:center;color:#ebce91}.cover-title{position:absolute;bottom:57px;text-align:center;font-family:Georgia,serif;letter-spacing:.17em;font-size:19px;line-height:1.15;text-shadow:0 2px 8px #000}.cover-title em{font-style:normal;color:var(--bright)}.cover-author{position:absolute;bottom:20px;font-size:8px;letter-spacing:.3em;color:#bbb0a0}.work-kicker{font-size:9px;letter-spacing:.21em;color:var(--gold);font-weight:bold}.work-info h1{font-family:Georgia,serif;font-size:clamp(48px,6vw,74px);font-weight:400;line-height:.98;letter-spacing:-.04em;margin:19px 0}.work-info h1 em,.work-synopsis h2 em{font-weight:400;color:var(--bright)}.work-author{color:#aaa5a2;font-size:14px}.work-author strong{color:var(--cream);font-weight:500}.work-genres{display:flex;gap:8px;flex-wrap:wrap;margin:27px 0}.work-genres span{border:1px solid rgba(199,168,108,.28);color:#c6bda9;padding:7px 10px;font-size:10px}.work-stats{display:flex;gap:34px;padding:20px 0;border-top:1px solid #ffffff16;border-bottom:1px solid #ffffff16;max-width:450px}.work-stats div{display:flex;flex-direction:column;gap:5px}.work-stats strong{font-family:Georgia,serif;color:var(--bright);font-size:23px;font-weight:400}.work-stats span,.work-status{font-size:10px;color:#928e91}.read-button{margin-top:24px;display:inline-flex;gap:38px;align-items:center;padding:15px 20px;background:var(--gold);color:#18140e;text-decoration:none;text-transform:uppercase;letter-spacing:.1em;font-size:10px}.work-status{margin-top:16px}
        .work-synopsis{max-width:850px;margin:0 auto 100px;padding:50px 55px;background:#10131c;border:1px solid #ffffff0d}.work-synopsis h2{font-family:Georgia,serif;font-weight:400;font-size:clamp(32px,4vw,47px);line-height:1.13;margin:17px 0 25px}.work-synopsis>p:last-child{font-size:13px;line-height:1.95;color:#aaa6a4}.chapter-list{max-width:850px;margin:0 auto}.chapter-heading{display:flex;align-items:end;justify-content:space-between;margin-bottom:22px}.chapter-heading h2{font-family:Georgia,serif;font-size:42px;font-weight:400;margin:8px 0 0}.chapter-heading>span{font-size:11px;color:#969196}.chapter-row{display:flex;align-items:center;gap:20px;padding:23px 20px;background:#10131c;border:1px solid #ffffff12}.chapter-number{font-family:Georgia,serif;font-size:26px;color:var(--gold)}.chapter-description{flex:1}.chapter-description h3{font-family:Georgia,serif;font-size:20px;font-weight:400;margin:0 0 6px}.chapter-description p{font-size:11px;color:#999499;margin:0}.chapter-action{display:flex;align-items:center;gap:15px}.chapter-action>span{font-family:Georgia,serif;color:var(--bright);font-size:18px;white-space:nowrap}.chapter-action button{border:1px solid #ffffff25;background:#1a1b20;color:#807c7d;padding:11px 12px;font-size:9px;letter-spacing:.06em;white-space:nowrap}.chapter-action button:disabled{cursor:not-allowed;opacity:.8}.chapter-notice{font-size:10px;line-height:1.7;color:#817d81;margin:16px 2px}.work-footer{max-width:850px;margin:105px auto 0;padding-top:22px;border-top:1px solid #ffffff14;display:flex;justify-content:space-between;align-items:center}.work-footer span{font-family:Georgia,serif;font-style:italic;color:#a39b8d;font-size:15px}
        @media(max-width:700px){.work-page{padding:0 6% 35px}.work-header{height:66px}.work-hero{grid-template-columns:1fr;gap:38px;margin:42px auto 70px}.work-cover{height:410px;max-width:290px;width:100%;margin:auto}.work-info h1{font-size:54px}.work-synopsis{padding:30px 24px;margin-bottom:75px}.chapter-row{align-items:flex-start;flex-wrap:wrap;padding:18px 15px}.chapter-description{min-width:calc(100% - 65px)}.chapter-action{margin-left:46px;flex-wrap:wrap}.chapter-heading{align-items:flex-start;gap:10px;flex-direction:column}.work-footer{margin-top:75px;align-items:flex-start;flex-direction:column;gap:12px}}
      `}</style>
    </main>
  );
}
