export type Countdown = { h: string; m: string; s: string }

export function UrgencyBar({ countdown }: { countdown: Countdown }) {
  return (
    <div className="urgency-bar">
      <span className="clock" aria-hidden="true">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      </span>
      <span className="urgency-text">
        <span className="u-label">Edição Verão 2027 • Oferta expira em</span>
        <span className="u-timer">
          <span>{countdown.h}</span>
          <span className="sep">:</span>
          <span>{countdown.m}</span>
          <span className="sep">:</span>
          <span>{countdown.s}</span>
        </span>
      </span>
    </div>
  )
}
