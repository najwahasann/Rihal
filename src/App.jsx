import './App.css'
import HeroHeader from './HeroHeader'
import airplaneIcon from './assets/images/airplane icon.png'
import carsImg from './assets/images/cars.png'
import driverImg from './assets/images/driver.png'
import placesImg from './assets/images/places.png'
const WA_PHONE = '966550794287'

const CityCarIcon = () => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 17h14v-5H5v5z"/><path d="M5 12l2-4h10l2 4"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>
)
const FamilyIcon = () => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3"/><circle cx="15" cy="7" r="3"/><path d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/><path d="M12 14v4"/><path d="M10 18h4"/></svg>
)
const PlaneIcon = () => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3 4 12H2"/></svg>
)
const BriefcaseIcon = () => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
)
const RoadIcon = () => (
  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 2c-3.87 0-7 3.13-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
)

const SERVICES = [
  { label: 'نقل أفراد داخل المدن', Icon: CityCarIcon },
  { label: 'رحلات عائلية', Icon: FamilyIcon },
  { label: 'توصيل من وإلى المطار', Icon: PlaneIcon, iconImage: airplaneIcon },
  { label: 'نقل شركات وموظفين', Icon: BriefcaseIcon },
  { label: 'رحلات بين المدن', Icon: RoadIcon },
]

function App() {
  return (
    <>
      <HeroHeader />
      <section id="services" className="services-section" dir="rtl">
        <div className="services-header">
          <h2 className="services-title">خدماتنا</h2>
        </div>
        <ul className="services-list">
          {SERVICES.map((item, i) => (
            <li key={i} className="services-card">
              <span className="services-card-icon" aria-hidden="true">
                {item.iconImage ? (
                  <img src={item.iconImage} alt="" className="services-card-icon-img" />
                ) : (
                  <item.Icon />
                )}
              </span>
              <span className="services-card-text">{item.label}</span>
            </li>
          ))}
        </ul>
      </section>
      <section id="cars" className="cars-section" dir="rtl">
        <div className="cars-inner">
          <div className="cars-col cars-col-image">
            <img src={carsImg} alt="" className="cars-image" />
          </div>
          <div className="cars-col cars-col-text">
            <h2 className="cars-title">السيارات</h2>
            <p className="cars-subtitle">سيارات عائلية حديثة ومريحة</p>
            <ul className="cars-list">
              <li className="cars-list-card">سيارات نظيفة ومكيّفة</li>
              <li className="cars-list-card">واسعة ومناسبة للعائلات</li>
              <li className="cars-list-card">صيانة دورية</li>
              <li className="cars-list-card">تجهيزات للراحة والأمان</li>
            </ul>
          </div>
        </div>
      </section>
      <section id="why" className="why-section" dir="rtl">
        <div className="why-inner">
          <div className="why-col why-col-square">
            <div className="why-square">
              <h2 className="why-title">ليش تختار رحال؟</h2>
              <ul className="why-list">
                <li className="why-item"><span className="why-item-icon" aria-hidden="true">✓</span>سائقين محترفين</li>
                <li className="why-item"><span className="why-item-icon" aria-hidden="true">✓</span>التزام كامل بالمواعيد</li>
                <li className="why-item"><span className="why-item-icon" aria-hidden="true">✓</span>أمان وراحة في كل رحلة</li>
                <li className="why-item"><span className="why-item-icon" aria-hidden="true">✓</span>أسعار مناسبة</li>
                <li className="why-item"><span className="why-item-icon" aria-hidden="true">✓</span>خدمة على مدار الساعة</li>
              </ul>
            </div>
          </div>
          <div className="why-col why-col-image">
            <img src={driverImg} alt="" className="why-image" />
          </div>
        </div>
      </section>
      <section id="areas" className="areas-section" dir="rtl">
        <div className="areas-inner">
          <h2 className="areas-title">مناطق الخدمة</h2>
          <div className="areas-image-wrap">
            <img src={placesImg} alt="مناطق الخدمة - الدمام الخبر المنطقة الشرقية" className="areas-image" />
          </div>
        </div>
      </section>
      <section id="contact" className="contact-section" dir="rtl">
        <div className="contact-inner">
          <h2 className="contact-title">تواصل معنا</h2>
          <p className="contact-intro">نسعد بخدمتكم وتقديم تجربة مميزة لكم، سلامتكم دائمًا أولويتنا.</p>
          <div className="contact-buttons" role="group" aria-label="تواصل معنا">
            <a href="tel:+966550794287" className="icon-btn contact-icon" aria-label="اتصال مباشر">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-9.81-3.58A19.86 19.86 0 0 1 3.08 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12 1.01.37 2 .73 2.94a2 2 0 0 1-.45 2.11L9.91 11.1a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.11-.45c.94.36 1.93.61 2.94.73A2 2 0 0 1 22 16.92z"/></svg>
            </a>
            <a href="https://www.instagram.com/rihaltransport?igsh=MTZlZ3A3andxYmh0dw%3D%3D&utm_source=qr" className="icon-btn contact-icon" target="_blank" rel="noopener noreferrer" aria-label="إنستجرام">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://www.facebook.com/share/1K9ygQmuTP/?mibextid=wwXIfr" className="icon-btn contact-icon" target="_blank" rel="noopener noreferrer" aria-label="فيسبوك">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 2h-3a4 4 0 0 0-4 4v3H7v4h4v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>
      </section>
      <a
        href={`https://wa.me/${WA_PHONE}`}
        className="whatsapp-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="none" width="24" height="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path fill="currentColor" d="M20.52 3.478A11.95 11.95 0 0012.007.999C6.489.999 1.999 5.49 1.999 10.999c0 1.937.514 3.834 1.49 5.506L2 22l5.66-1.47A11.983 11.983 0 0012.007 22c5.518 0 10.009-4.49 10.009-10.001 0-2.675-1.01-5.184-2.496-7.02zM12.007 20.5a9.43 9.43 0 01-4.88-1.35l-.35-.21-3.36.87.9-3.28-.23-.35A9.438 9.438 0 012.557 11c0-5.07 4.12-9.19 9.45-9.19 2.53 0 4.9.99 6.68 2.78 1.79 1.79 2.77 4.16 2.77 6.7 0 5.33-4.12 9.45-9.45 9.45z" />
          <path fill="currentColor" d="M17.57 14.24c-.29-.15-1.71-.85-1.97-.95-.26-.1-.45-.15-.64.15-.19.29-.74.95-.91 1.15-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.33-1.44-.86-.76-1.44-1.7-1.61-1.99-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.49.1-.19.05-.36-.03-.51-.08-.15-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49-.17-.01-.36-.01-.55-.01-.19 0-.5.07-.76.36-.26.29-1 1-1 2.44 0 1.44 1.03 2.83 1.17 3.03.14.2 2.03 3.1 4.92 4.35 2.9 1.25 2.9.83 3.42.78.52-.05 1.71-.7 1.95-1.38.24-.69.24-1.28.17-1.38-.07-.1-.26-.15-.54-.29z" />
        </svg>
      </a>
    </>
  )
}

export default App
