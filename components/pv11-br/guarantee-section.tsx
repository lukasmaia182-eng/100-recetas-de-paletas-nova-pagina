import { CHECKOUT } from "./data"

export function GuaranteeSection() {
  return (
    <section className="section guarantee">
      <div className="container">
        <svg
          className="seal reveal-scale"
          viewBox="0 0 220 220"
          role="img"
          aria-label="Selo Risco Zero - Garantia de 7 dias"
        >
          <defs>
            <linearGradient id="pv11SealGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#005e6b" />
              <stop offset="100%" stopColor="#003e47" />
            </linearGradient>
            <linearGradient id="pv11GoldRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe566" />
              <stop offset="50%" stopColor="#ffd200" />
              <stop offset="100%" stopColor="#d9a300" />
            </linearGradient>
          </defs>
          <circle cx="110" cy="110" r="104" fill="url(#pv11GoldRing)" />
          <circle cx="110" cy="110" r="93" fill="url(#pv11SealGrad)" />
          <circle
            cx="110"
            cy="110"
            r="83"
            fill="none"
            stroke="#ffd200"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <text
            x="110"
            y="62"
            textAnchor="middle"
            fill="#ffd200"
            fontFamily="Poppins, sans-serif"
            fontSize="14"
            fontWeight="800"
            letterSpacing="2"
          >
            GARANTIA
          </text>
          <text
            x="110"
            y="124"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Poppins, sans-serif"
            fontSize="68"
            fontWeight="900"
          >
            7
          </text>
          <text
            x="110"
            y="150"
            textAnchor="middle"
            fill="#ffd200"
            fontFamily="Poppins, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="2"
          >
            DIAS
          </text>
          <rect x="46" y="162" width="128" height="24" rx="12" fill="#20b254" />
          <text
            x="110"
            y="179"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Poppins, sans-serif"
            fontSize="12"
            fontWeight="800"
            letterSpacing="1"
          >
            RISCO ZERO
          </text>
        </svg>
        <h3 className="reveal">SATISFAÇÃO GARANTIDA E RISCO ZERO!</h3>
        <p className="g-text reveal">
          Se você adquirir o material e por algum motivo não se sentir satisfeito, em até 7 dias
          corridos devolvemos 100% do seu dinheiro.
        </p>
        <div className="g-pills stagger">
          <div className="g-pill">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>{" "}
            Compra 100% segura
          </div>
          <div className="g-pill">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M14.5 9.3c0-1-1-1.6-2.5-1.6s-2.5.6-2.5 1.8.9 1.5 2.5 1.8 2.5.8 2.5 1.9-1 1.7-2.5 1.7-2.5-.7-2.5-1.7M12 6.4v11.2" />
            </svg>{" "}
            Reembolso garantido
          </div>
          <div className="g-pill">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
            </svg>{" "}
            7 dias de garantia
          </div>
          <div className="g-pill">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z" />
            </svg>{" "}
            Qualidade garantida
          </div>
        </div>
        <div className="g-contact reveal">
          Suporte por e-mail: <a href={`mailto:${CHECKOUT.email}`}>{CHECKOUT.email}</a>
        </div>
      </div>
    </section>
  )
}
