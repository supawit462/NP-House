// Sources and what still needs client confirmation: see CONTENT.md
export const CONTACT = {
  phones: ['062-915-1417', '090-961-4817'],
  email: 'kobkero2417@gmail.com',
  address: '169/12 ต.บ้านเป็ด (ศรีจันทร์) จ.ขอนแก่น',
  facebook: 'https://www.facebook.com/NPHouse1981',
  tiktok: 'https://www.tiktok.com/@thanapornkerochan3',
};
export const tel = p => `tel:${p.replace(/-/g, '')}`;

export const NAV = [
  ['#top', 'หน้าแรก'],
  ['#about', 'คุยกับเรา'],
  ['#designs', 'แบบบ้าน'],
  ['#works', 'รวมแบบบ้าน'],
  ['#contact', 'ติดต่อ'],
];

// sm = 720px, src = up to 1600px (w is its real width, for srcset)
const pic = (n, alt, w = 1600) => ({ src: `images/${n}.webp`, sm: `images/sm/${n}.webp`, xs: `images/xs/${n}.webp`, alt, w });

// renders, not finished homes; titles describe the picture because the client has not given plan names yet
export const DESIGNS = [
  { ...pic('design-white', 'ภาพจำลองบ้านสองชั้นผนังขาว หลังคากระเบื้องสีอิฐ ประตูซุ้มโค้ง'), name: 'บ้านผนังขาว', note: 'หลังคาสีอิฐ กระจกบานสูง', foot: 'สองชั้น' },
  { ...pic('hero', 'ภาพจำลองบ้านสองชั้นโทนครีม ระเบียงซุ้มโค้ง', 1327), name: 'บ้านโทนครีม', note: 'ระเบียงซุ้มโค้ง โคมเหล็ก', foot: 'สองชั้น' },
  { ...pic('design-living', 'ภาพจำลองห้องรับแขกโถงสูง ซุ้มโค้งและคานไม้', 1536), name: 'โถงรับแขก', note: 'เพดานสูง ซุ้มโค้ง คานไม้', foot: 'ภายใน' },
];
export const BEDROOM = pic('design-bed', 'ภาพจำลองห้องนอนโทนครีม คานไม้และประตูซุ้มโค้ง', 1536);

// the one real site photo still on the page
export const SITE_PHOTO = pic('c-gable', 'บ้านสองปีก ผนังระแนงและหลังคาจั่ว', 734);

// House plans from the client's Facebook page (renders + floor plans). area = the figure printed on that plan's own poster.
// Names without a style word describe the picture: the poster gives no name.
const plan = (key, name, area, cover, shots) => ({
  name, area, cover: pic(...cover),
  photos: shots.map(([n, label]) => pic(`${key}-${n}`, `${name} ${label} (ภาพจำลอง)`)),
});
export const PLANS = [
  plan('classic', 'บ้านคลาสสิก หลังคาดำ', 'ประมาณ 520', ['classic-cover', ''],
    [[8, 'ด้านหน้า'], [7, 'มุมเฉียงขวา'], [2, 'มุมเฉียงซ้าย'], [1, 'มุมสูง'], [3, 'โถงรับแขก'], [4, 'ห้องครัว'], [6, 'ห้องนอน'], [5, 'ห้องน้ำ'], [0, 'แปลนบ้าน']]),
  plan('european', 'บ้านสไตล์ยุโรป', 'ประมาณ 420', ['european-cover', ''],
    [[8, 'ด้านหน้า'], [7, 'มุมเฉียงขวา'], [2, 'มุมเฉียงซ้าย'], [1, 'มุมสูง'], [4, 'ห้องครัว'], [6, 'ห้องนอน'], [5, 'ห้องน้ำ'], [0, 'แปลนบ้าน']]),
  plan('farmhouse', 'บ้านจั่วขาว มีสระ', '456', ['farmhouse-cover', '', 1417],
    [[7, 'ด้านหน้า'], [6, 'มุมเฉียงขวา'], [2, 'มุมเฉียงซ้าย'], [1, 'มุมสูง'], [5, 'โถงรับแขก'], [3, 'ห้องครัว'], [4, 'ห้องน้ำ'], [0, 'แปลนบ้าน']]),
  plan('mediterranean', 'Spanish / Mediterranean', 'ประมาณ 360', ['mediterranean-2', ''],
    [[8, 'ด้านหน้า'], [7, 'มุมเฉียงขวา'], [2, 'มุมเฉียงซ้าย'], [1, 'มุมสูง'], [4, 'โถงรับแขก'], [3, 'ห้องครัว'], [6, 'ห้องนอน'], [5, 'ห้องน้ำ'], [0, 'แปลนบ้าน']]),
  plan('spanish', 'บ้านขาว หลังคาสีอิฐ', null, ['design-white', ''],
    [[7, 'ด้านหน้า'], [2, 'มุมเฉียงขวา'], [6, 'มุมเฉียงซ้าย'], [1, 'มุมสูง']]),
];

export const AREAS = [
  { th: 'อุดรธานี', lon: 102.79, lat: 17.41, label: 'left' },
  { th: 'ขอนแก่น', lon: 102.83, lat: 16.44, label: 'left' },
  { th: 'มหาสารคาม', lon: 103.30, lat: 16.18, label: 'below' },
  { th: 'ร้อยเอ็ด', lon: 103.65, lat: 16.05, label: 'right' },
  { th: 'นครราชสีมา', lon: 102.10, lat: 14.97, label: 'right' },
];
