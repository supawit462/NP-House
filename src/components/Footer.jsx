import { AREAS, CONTACT, tel } from '../data.js';
import { DOTS, proj } from '../mapDots.js';
import Pill from './Pill.jsx';

// Isan only, cut from the same dot map as v1; one path per colour keeps the DOM small
const VIEWBOX = '395 -8 480 440';
const paths = [1, 2].map(k => DOTS.filter(p => p[2] === k).map(([x, y]) => `M${(x - 3.6).toFixed(1)} ${y}a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0`).join(''));
const LABEL = { left: [-14, 6, 'end'], right: [14, 6, 'start'], below: [-4, 34, 'end'] };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-top">
        <div className="foot-l m">
          <a className="brand" href="#top"><img src="images/logo.webp" width="52" height="52" alt="" loading="lazy" /><span>NP HOUSE <small>1981</small></span></a>
          <p>รับสร้างบ้านมาตรฐานสูง</p>
          <Pill light href={tel(CONTACT.phones[0])}>โทร {CONTACT.phones[0]}</Pill>
        </div>
        <div className="foot-r" id="area">
          <div><h2>พื้นที่ให้บริการ</h2><ul>{AREAS.map((a, n) => <li key={a.th} style={{ '--n': n }}>{a.th}</li>)}</ul></div>
          <svg viewBox={VIEWBOX} role="img" aria-label={`แผนที่ภาคอีสาน แสดงพื้นที่ให้บริการ ${AREAS.map(a => a.th).join(' ')}`}>
            <path d={paths[0]} className="d1" /><path d={paths[1]} className="d2" />
            {AREAS.map((a, n) => {
              const [x, y] = proj(a.lon, a.lat), [dx, dy, anchor] = LABEL[a.label];
              return <g key={a.th} style={{ '--n': n }}><circle className="ring" cx={x} cy={y} r="8" /><circle cx={x} cy={y} r="8" /><text x={x + dx} y={y + dy} textAnchor={anchor}>{a.th}</text></g>;
            })}
          </svg>
        </div>
      </div>
      <p className="foot-line">© 2026 NP House 1981</p>
    </footer>
  );
}
