export function PurchaseToast({ buyer, visible }: { buyer: string; visible: boolean }) {
  return (
    <div className={`sp-toast${visible ? " show" : ""}`} role="status" aria-live="polite">
      <span className="sp-ic">✓</span>
      <div className="sp-body">
        <span>
          <span className="sp-name">{buyer}</span> comprou o <strong>100 Bolos Sorvetes Artesanais™</strong>
        </span>
        <span className="sp-when">
          <span className="sp-dot"></span> agora mesmo
        </span>
      </div>
    </div>
  )
}
