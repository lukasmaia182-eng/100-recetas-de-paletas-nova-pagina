import { FB_POSTS } from "./data"

export function SocialProofSection() {
  return (
    <section className="section fbprova">
      <div className="container">
        <div className="fb-head reveal">
          <div className="fb-kicker">⭐ Comunidade Edição Verão 2027</div>
          <h2>Veja os resultados compartilhados por quem já está preparando em casa</h2>
          <p>
            Bolos sorvetes montados em forma caseira, potes individuais e caixas prontas para
            encomendas e festas.
          </p>
        </div>
      </div>
      <div className="fb-marquee-wrap">
        <div className="fb-marquee">
          {[0, 1].map((loop) =>
            FB_POSTS.map((post) => (
              <div key={`${loop}-${post.name}`} className="fb-card" aria-hidden={loop === 1}>
                <div className="fb-post">
                  <div className="fb-user">
                    <span className="fb-avatar" aria-hidden="true">
                      {post.initials}
                    </span>
                    <div className="fb-meta">
                      <strong>{post.name}</strong>
                      <span>{post.time}</span>
                    </div>
                  </div>
                  <p className="fb-text">{post.text}</p>
                  <img
                    className="fb-photo"
                    src={post.photo}
                    alt={loop === 0 ? post.photoAlt : ""}
                    loading="eager"
                  />
                  <div className="fb-actions">
                    <span>👍 {post.likes}</span>
                    <span>Comentar</span>
                  </div>
                </div>
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  )
}
