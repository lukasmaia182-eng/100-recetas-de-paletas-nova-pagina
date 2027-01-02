import { PromoDate } from "./promo-date"

export function OfferSection() {
  return (
    <section className="section offer" id="oferta">
      <div className="container">
        <div className="plans-head reveal">
          <h2>Escolha o seu plano — Edição Verão 2027</h2>
          <p>Acesso digital imediato pelo celular, tablet ou computador com garantia de 7 dias.</p>
        </div>
        <div className="plans-grid stagger">
          <div className="oferta-card">
            <span className="plan-eyebrow">1 PDF digital • Edição Verão 2027</span>
            <h3>Plano Básico</h3>
            <p className="plan-subtitle">100 receitas ilustradas de bolos sorvetes artesanais</p>
            <img className="oferta-mockup" src="/images/opt/pv9-plano-basico.webp" alt="Mockup do Plano Básico com o livro 100 Bolos Sorvetes Artesanais e fatia de bolo sorvete Dubai de pistache" loading="eager" />
            <ul className="plan-list">
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>100 fichas ilustradas de bolos sorvetes artesanais</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>10 módulos temáticos organizados por sabor e estilo</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Formato digital em PDF A4 vertical pronto para imprimir</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Massa, sorvete, recheio e cobertura em gramas e mL</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Preparo ilustrado em 6 etapas com dica de corte e textura</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Orientações de forma, rendimento, conservação e alergênicos</span></li>
            </ul>
            <div className="plan-footer">
              <hr className="oferta-divider" />
              <div className="oferta-de">Por apenas</div>
              <div className="oferta-price">R$ 10,00</div>
              <div className="oferta-avista">pagamento único • acesso imediato</div>
              <a href="https://pay.cakto.com.br/34av938_1575778" rel="noopener" className="btn btn-green btn-pulse-green">QUERO O PLANO BÁSICO →</a>
              <div className="oferta-validade">{"PROMOÇÃO VÁLIDA ATÉ "}<PromoDate /></div>
            </div>
          </div>
          <div className="oferta-card featured">
            <div className="plan-badge">MAIS ESCOLHIDO</div>
            <span className="plan-eyebrow">Coleção completa + 3 bônus • Edição Verão 2027</span>
            <h3>Plano Completo</h3>
            <p className="plan-subtitle">200 receitas, fichas e ferramentas em 21 módulos</p>
            <img className="oferta-mockup" src="/images/opt/pv9-plano-completo-v2.webp" alt="Mockup do Plano Completo com o livro 100 Bolos Sorvetes Artesanais e os 3 bônus exclusivos" loading="eager" />
            <ul className="plan-list">
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Tudo do Plano Básico (100 receitas ilustradas)</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Bônus 01: 50 Recheios e Crocantes Gelados™</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Bônus 02: 30 Coberturas e Caldas Artesanais™</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Bônus 03: Kit de Precificação e Vendas™</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>200 receitas, fichas e ferramentas em 21 módulos</span></li>
              <li><span className="vs-ck" aria-hidden="true">✓</span><span>Acesso imediato pelo celular, tablet ou computador</span></li>
            </ul>
            <div className="plan-footer">
              <hr className="oferta-divider" />
              <div className="oferta-de">Por apenas</div>
              <div className="oferta-price">R$ 29,90</div>
              <div className="oferta-avista">pagamento único • acesso imediato</div>
              <a href="https://pay.cakto.com.br/36gxo5i_1592354" rel="noopener" className="btn btn-ambar btn-pulse">QUERO O PLANO COMPLETO →</a>
              <div className="oferta-validade">{"PROMOÇÃO VÁLIDA ATÉ "}<PromoDate /></div>
            </div>
          </div>
        </div>
        <div className="oferta-email">📧 RECEBA SEU ACESSO NO E-MAIL</div>
      </div>
    </section>
  )
}
