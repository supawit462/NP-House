// Line icons drawn on a 24px grid around its centre, so they sit dead-centre in round buttons
// (text glyphs like × ‹ › ☰ ☎ rest on the font baseline and look like they drop).
const icon = d => ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{d}</svg>
);

export const CloseIcon = icon(<path d="M6 6l12 12M18 6L6 18" />);
export const PrevIcon = icon(<path d="M14.5 5.5L8 12l6.5 6.5" />);
export const NextIcon = icon(<path d="M9.5 5.5L16 12l-6.5 6.5" />);
export const MenuIcon = icon(<path d="M4 7h16M4 12h16M4 17h16" />);
export const PhoneIcon = icon(<path d="M5.5 4h3l1.5 4-2 1.3a11 11 0 005.7 5.7l1.3-2 4 1.5v3a1.5 1.5 0 01-1.6 1.5A15.5 15.5 0 014 5.6 1.5 1.5 0 015.5 4z" />);
export const ArrowIcon = icon(<path d="M5 12h14M13 6l6 6-6 6" />);
export const HomeIcon = icon(<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />);
export const ZoomIcon = icon(<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />);
export const MailIcon = icon(<path d="M4 6h16v12H4zM4 7l8 6 8-6" />);
export const PinIcon = icon(<><path d="M12 21c4-4.6 6.5-8 6.5-11.2a6.5 6.5 0 00-13 0C5.5 13 8 16.4 12 21z" /><circle cx="12" cy="9.8" r="2.3" /></>);
export const FacebookIcon = icon(<path d="M15.5 4H14a3.5 3.5 0 00-3.5 3.5V20M7.5 11.5h7" />);
export const TikTokIcon = icon(<path d="M13 4v11.2a3.6 3.6 0 11-3.6-3.6M13 4c.3 2.8 2.1 4.6 5 4.9" />);
