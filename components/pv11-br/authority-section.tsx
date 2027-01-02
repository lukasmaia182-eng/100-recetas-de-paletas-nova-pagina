import { IMAGES } from "./data"

export function AuthoritySection() {
  return (
    <section className="section autoridade">
      <div className="container">
        <div className="chef-card reveal-scale">
          <h3 className="chef-name">Método 100 Bolos Sorvetes Artesanais™</h3>
          <img
            className="chef-photo"
            src={IMAGES.creatorPhoto}
            alt="Coleção 100 Bolos Sorvetes Artesanais™ — Edição Verão 2027"
            loading="eager"
          />
          <div className="chef-text">
            <p>
              Bolo sorvete artesanal não precisa de sorveteira cara nem de laboratório: precisa de
              equilíbrio entre massa, creme e temperatura de freezer.
            </p>
            <p>
              Por isso reunimos as <b>100 melhores combinações</b> em fichas limpas e fáceis de
              seguir — dos clássicos que agradam toda a família até a linha Dubai de vitrine.
            </p>
            <p>
              Cada ficha separa massa, sorvete, recheio e cobertura com passo a passo ilustrado para
              você acertar de primeira.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
