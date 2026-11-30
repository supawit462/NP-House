import { useRef, useState } from 'react';
import { CONTACT, PLANS } from '../data.js';
import Lightbox from './Lightbox.jsx';
import Photo from './Photo.jsx';
import Lines from './Lines.jsx';
import Pill from './Pill.jsx';

// Section 4: one tile per house plan; a tile opens every picture of that plan
export default function Works() {
  const [plan, setPlan] = useState(null); // null = closed
  const [i, setI] = useState(0);
  const last = useRef(null);
  const tile = (n, cls = '') => {
    const p = PLANS[n];
    return (
      <button className={`tile ${cls}`} aria-label={`ดูภาพ ${p.name} ทั้งหมด ${p.photos.length} ภาพ`}
        onClick={e => { last.current = e.currentTarget; setI(0); setPlan(p); }}>
        <Photo p={p.cover} alt="" sizes={cls ? undefined : '(max-width: 1060px) 50vw, 25vw'} />
        <span><b>{p.name}</b><small>{p.area && `${p.area} ตร.ม. `}{p.photos.length} ภาพ</small></span>
      </button>
    );
  };
  return (
    <section className="works" id="works">
      <div className="wrap split">
        <div className="bento">{tile(0, 'big')}{tile(1)}{tile(2)}</div>
        <div className="m">
          <span className="eyebrow">รวมแบบบ้าน</span>
          <Lines lines={['เลือกแบบที่ชอบ', 'ดูได้ครบทุกมุม']} />
          <p className="lead">ภาพจำลองแบบบ้านของ NP House กดที่แบบเพื่อดูภายนอก ภายใน และแปลน</p>
          <div className="mini">{tile(3)}{tile(4)}</div>
          <Pill light href={CONTACT.facebook} target="_blank" rel="noopener">ดูเพิ่มบน Facebook</Pill>
        </div>
      </div>
      {plan && <Lightbox title={plan.name} items={plan.photos} index={i} onIndex={setI} onClose={() => { setPlan(null); last.current?.focus(); }} />}
    </section>
  );
}
