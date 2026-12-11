export function MihrabArch({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 280" fill="none" aria-hidden="true">
      <path
        d="M1 280V118C1 118 168 10 400 10C632 10 799 118 799 118V280"
        stroke="#E6B85C"
        strokeWidth="2.4"
      />
      <path
        d="M18 280V128C18 128 176 28 400 28C624 28 782 128 782 128V280"
        stroke="#F3D08A"
        strokeWidth="1.2"
        opacity="0.85"
      />
    </svg>
  );
}

export function HangingLanterns() {
  return (
    <div className="su-lanterns" aria-hidden="true">
      <span className="su-lantern is-a" />
      <span className="su-lantern is-b" />
    </div>
  );
}

export function Crescent({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M30 6a18 18 0 1 0 0 36 14 14 0 1 1 0-36Z"
        fill="#F3D08A"
      />
    </svg>
  );
}
