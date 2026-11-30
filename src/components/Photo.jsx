export default function Photo({ p, sizes = '(max-width: 1060px) 100vw, 50vw', ...rest }) {
  return <img src={p.src} srcSet={`${p.sm} 720w, ${p.src} ${p.w}w`} sizes={sizes} alt={p.alt} loading="lazy" decoding="async" {...rest} />;
}
