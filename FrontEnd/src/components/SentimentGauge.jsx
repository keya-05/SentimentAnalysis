function getTier(comparative) {
  if (comparative > 0.5) return { emoji: '🤩', label: 'Very Positive', cls: 'positive' }
  if (comparative > 0) return { emoji: '🙂', label: 'Positive', cls: 'positive' }
  if (comparative === 0) return { emoji: '😐', label: 'Neutral', cls: 'neutral' }
  if (comparative > -0.5) return { emoji: '🙁', label: 'Negative', cls: 'negative' }
  return { emoji: '😠', label: 'Very Negative', cls: 'negative' }
}

export default function SentimentGauge({ score, comparative }) {
  const clamped = Math.max(-1, Math.min(1, comparative))
  const angle = clamped * 90
  const tier = getTier(comparative)

  return (
    <div className="gauge">
      <div className="gauge-dial">
        <div className="gauge-arc" />
        <div className="gauge-needle" style={{ transform: `translateX(-50%) rotate(${angle}deg)` }} />
        <div className="gauge-pivot" />
      </div>
      <div className="gauge-readout">
        <span className="gauge-emoji" key={tier.label}>
          {tier.emoji}
        </span>
        <div className={`gauge-label ${tier.cls}`}>{tier.label}</div>
        <div className="gauge-score">
          score {score} · comparative {comparative.toFixed(2)}
        </div>
      </div>
    </div>
  )
}
