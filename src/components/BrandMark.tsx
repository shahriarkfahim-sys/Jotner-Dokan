/**
 * The Jotner Dokan mark: the figure from above the wordmark — a wheelchair
 * user leaning forward with a bag raised. Published as two layers so the
 * wheel can turn about its hub without the body moving.
 */
export default function BrandMark({
  size = 56,
  spin = 'hover',
  className = '',
}: {
  size?: number;
  spin?: 'hover' | 'always' | 'none';
  className?: string;
}) {
  // Artwork is 760 x 676.
  const height = Math.round((size * 676) / 760);
  return (
    <span
      className={`jd-mark ${className}`}
      data-spin={spin}
      style={{ width: size, height }}
      aria-hidden="true"
    >
      <img src="/assets/brand/mark-wheel.png" alt="" className="jd-wheel" />
      <img src="/assets/brand/mark-body.png" alt="" />
    </span>
  );
}
