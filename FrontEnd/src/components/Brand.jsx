export default function Brand({ size = 'md' }) {
  return (
    <div className="brand" style={{ fontSize: size === 'lg' ? '1.4rem' : undefined }}>
      <span className="brand-mark">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2 12h4l2-7 4 14 3-9 2 4h5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-text">Pulse</span>
    </div>
  )
}
