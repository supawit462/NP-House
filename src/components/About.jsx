import { CONTACT, DESIGNS, SITE_PHOTO, tel } from '../data.js';
import Photo from './Photo.jsx';
import Lines from './Lines.jsx';

// Section 2
export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-in">
        <div className="lift a"><figure className="float a"><Photo p={DESIGNS[2]} sizes="440px" /><figcaption>ภาพจำลอง</figcaption></figure></div>
        <div className="about-copy m">
          <span className="eyebrow">คุยกับเรา</span>
          <Lines lines={['มีบ้านในใจแล้วใช่ไหม', <>เล่าให้ <em>NP House</em> ฟัง</>, 'แล้วเริ่มจากตรงนั้น']} />
          <p>บอกเราว่าอยากอยู่บ้านแบบไหน และจะสร้างที่จังหวัดอะไร</p>
          <div className="lines">
            {CONTACT.phones.map(p => <a key={p} href={tel(p)}>{p}</a>)}
            <a className="mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
        </div>
        <div className="lift b"><figure className="float b"><Photo p={SITE_PHOTO} sizes="440px" /><figcaption>หน้างานจริง</figcaption></figure></div>
      </div>
    </section>
  );
}
