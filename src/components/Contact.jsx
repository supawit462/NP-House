import { BEDROOM, CONTACT, tel } from '../data.js';
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon, TikTokIcon } from './Icons.jsx';
import Photo from './Photo.jsx';
import Lines from './Lines.jsx';
import Pill from './Pill.jsx';

const SOCIAL = [
  ['Facebook', 'NPHouse1981', CONTACT.facebook, FacebookIcon],
  ['TikTok', '@thanapornkerochan3', CONTACT.tiktok, TikTokIcon],
];

// Section 5
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <span className="eyebrow">ติดต่อ</span>
        <Lines lines={['พร้อมเริ่มสร้างบ้าน', 'ของคุณหรือยัง']} />
        <div className="contact-grid">
          <div className="contact-card">
            <h3>ติดต่อเรา</h3>
            <ul className="reach m">
              {CONTACT.phones.map((p, i) => <li key={p}><i><PhoneIcon size={20} /></i><div><small>โทรศัพท์ {i + 1}</small><a href={tel(p)}>{p}</a></div></li>)}
              <li><i><MailIcon size={20} /></i><div><small>อีเมล</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
              <li><i><PinIcon size={20} /></i><div><small>สำนักงาน</small><span>{CONTACT.address}</span></div></li>
            </ul>
            <h3>ติดตามเรา</h3>
            <div className="social m">
              {SOCIAL.map(([name, id, href, Icon]) => (
                <a key={name} href={href} target="_blank" rel="noopener"><i><Icon size={22} /></i><span><b>{name}</b><small>{id}</small></span></a>
              ))}
            </div>
            <Pill href={tel(CONTACT.phones[0])}>โทรคุยกับทีมงาน</Pill>
          </div>
          <div className="contact-pic">
            <Photo p={BEDROOM} />
            <div className="quote"><b>หรูหรา ได้มาตรฐาน<br />และใส่ใจในการสร้างบ้าน</b><span><img src="images/logo.webp" width="36" height="36" alt="" loading="lazy" />NP House 1981 (ภาพจำลอง)</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
