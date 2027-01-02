export function BonusesSection() {
  return (
    <section className="section leque">
      <div className="container">
        <h2 className="reveal">{"🎁 Bônus que você leva "}<span className="hl-amber">ainda hoje</span></h2>
        <p className="leque-sub reveal">Recheios crocantes, coberturas, precificação, embalagens e corte perfeito: 5 guias exclusivos inclusos gratuitamente no seu acesso.</p>
        <div className="leque-grid stagger">
          <div className="lcard">
            <div className="limg"><img src="/images/opt/pv9-bonus-recheios.webp" alt="50 Recheios e Crocantes Gelados™" loading="eager" /></div>
            <div className="lbody"><span className="lname">50 Recheios e Crocantes Gelados™</span><span className="lprice"><s>{"De "}R$ 27</s>{" por "}<b>GRÁTIS</b></span></div>
          </div>
          <div className="lcard">
            <div className="limg"><img src="/images/opt/pv9-bonus-coberturas.webp" alt="30 Coberturas e Caldas Artesanais™" loading="eager" /></div>
            <div className="lbody"><span className="lname">30 Coberturas e Caldas Artesanais™</span><span className="lprice"><s>{"De "}R$ 27</s>{" por "}<b>GRÁTIS</b></span></div>
          </div>
          <div className="lcard">
            <div className="limg"><img src="/images/opt/pv9-bonus-precificacao.webp" alt="Kit de Precificação e Vendas™" loading="eager" /></div>
            <div className="lbody"><span className="lname">Kit de Precificação e Vendas™</span><span className="lprice"><s>{"De "}R$ 19</s>{" por "}<b>GRÁTIS</b></span></div>
          </div>
          <div className="lcard">
            <div className="limg"><img src="/images/opt/pv11-bonus-embalagens.webp" alt="Guia de Embalagens e Delivery™" loading="eager" /></div>
            <div className="lbody"><span className="lname">Guia de Embalagens e Delivery™</span><span className="lprice"><s>{"De "}R$ 17</s>{" por "}<b>GRÁTIS</b></span></div>
          </div>
          <div className="lcard">
            <div className="limg"><img src="/images/opt/pv11-bonus-conservacao.webp" alt="Manual de Conservação e Corte Perfeito™" loading="eager" /></div>
            <div className="lbody"><span className="lname">Manual de Conservação e Corte Perfeito™</span><span className="lprice"><s>{"De "}R$ 10</s>{" por "}<b>GRÁTIS</b></span></div>
          </div>
        </div>
        <div className="leque-cta reveal"><a href="#oferta" className="btn btn-green btn-pulse-green">Quero tudo isso agora →</a></div>
      </div>
    </section>
  )
}
