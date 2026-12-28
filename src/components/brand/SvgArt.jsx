import { useId } from 'react';

// Draws one piece of Indigo artwork. Each copy on the page gets its own ids for
// its gradients and shadows, so many icons can sit on one page without clashing.
export default function SvgArt({ defs, art, size, label, viewBox, className, style }) {
  const prefix = useId().replace(/:/g, '');
  const markup = `<defs>${defs}</defs>${art}`
    .replace(/id="/g, `id="${prefix}-`)
    .replace(/url\(#/g, `url(#${prefix}-`);
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      className={className}
      style={{ display: 'block', overflow: 'visible', ...style }}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}