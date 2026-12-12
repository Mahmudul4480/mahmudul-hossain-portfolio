export function MihrabArch({ className }: { className?: string }) {
  return (
    // Decorative vector frame. next/image would rasterize the aspect we size in CSS.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src="/salah-upgrader/assets/mihrab-arch.svg"
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}

/** 12-fold teal-and-gold rosette. Spin it with `.su-rosette` (transform only). */
export function IslamicRosette({ className }: { className?: string }) {
  return <span className={className} aria-hidden="true" />;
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
