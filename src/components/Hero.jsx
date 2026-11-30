import Lines from './Lines.jsx';

// Section 1
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-media"><img className="hero-img" src="images/hero.webp" srcSet="images/sm/hero.webp 720w, images/hero.webp 1327w" sizes="(max-width: 760px) 100vw, 78vw"
        alt="ภาพจำลองบ้านสองชั้นโทนครีม หลังคากระเบื้องดินเผา" fetchpriority="high" /></div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <Lines as="h1" lines={['ความหรูหรา', <>ที่มาพร้อม<em>มาตรฐาน</em></>]} />
          <p>และความใส่ใจในการสร้างบ้าน กับ NP&nbsp;House&nbsp;1981<br />ศูนย์รับสร้างบ้านมาตรฐานสูง</p>
        </div>
      </div>
    </section>
  );
}
