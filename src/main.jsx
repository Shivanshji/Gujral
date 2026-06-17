import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  AtSign,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Search,
  Share2,
  ShieldCheck,
  Star,
  UsersRound
} from 'lucide-react';
import './styles.css';

const phone = '+918496810000';
const altPhone = '+918646810000';
const email = 'gcisconsultant@gmail.com';
const address = 'Ground Floor, Bedi Paradise, Opp. Hotel Residency, Near Bus Stand, Jalandhar, Punjab 144001';

const assets = {
  logo: '/images/gcis/logo.png',
  hero: '/images/hero.png',
  brandFounder: '/images/gcis-brand-founder.png',
  studyAbroad: '/images/gcis-study-abroad-wide.png',
  ukVisitor: '/images/gcis-uk-visitor-kiranraj.png',
  ukStudy: '/images/gcis-uk-study-sumit.png',
  canadaStudy: '/images/gcis-canada-anmol.png'
};

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M16.04 3.2c-7.04 0-12.76 5.72-12.76 12.76 0 2.24.59 4.43 1.7 6.35L3.2 28.8l6.64-1.74a12.7 12.7 0 0 0 6.2 1.58h.01c7.03 0 12.75-5.72 12.75-12.76S23.08 3.2 16.04 3.2Zm0 23.28h-.01c-1.96 0-3.89-.53-5.57-1.53l-.4-.24-3.94 1.03 1.05-3.84-.26-.39a10.54 10.54 0 0 1-1.62-5.55c0-5.93 4.82-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.67 10.67 0 0 1 3.15 7.6c0 5.93-4.83 10.76-10.76 10.76Zm5.9-8.05c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.52-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.11-1.13 2.7s1.16 3.13 1.32 3.34c.16.22 2.29 3.49 5.54 4.89.78.34 1.38.54 1.85.69.78.25 1.48.21 2.04.13.62-.09 1.91-.78 2.18-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  );
}

const nav = [
  ['Study Visa', '#study'],
  ['Visit Visa', '#visit'],
  ['Coaching', '#coaching'],
  ['Process', '#process'],
  ['Contact', '#contact']
];

const actions = [
  {
    label: 'Call',
    href: `tel:${phone}`,
    icon: Phone
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${phone.replace('+', '')}?text=Hi%20Gujral%20Consultant%2C%20I%20want%20a%20free%20visa%20consultation.`,
    icon: WhatsAppIcon
  },
  {
    label: 'Email',
    href: `mailto:${email}`,
    icon: Mail
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/gujralconsultant/',
    icon: AtSign
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/infogcis/',
    icon: Share2
  }
];

const taskCards = [
  {
    title: 'Study abroad',
    text: 'Course, country, college and visa pathway counselling for students and families.',
    icon: GraduationCap,
    href: '#study'
  },
  {
    title: 'Visit overseas',
    text: 'Tourist and visitor visa file support for holidays, family visits and short stays.',
    icon: Plane,
    href: '#visit'
  },
  {
    title: 'Prepare for IELTS/PTE',
    text: 'English-test counselling and preparation direction for better admission profiles.',
    icon: BookOpenCheck,
    href: '#coaching'
  },
  {
    title: 'Check my file',
    text: 'Profile review, documentation checklist and refusal-case discussion before filing.',
    icon: FileCheck2,
    href: '#contact'
  }
];

const destinations = [
  ['Canada', ['Study Visa', 'Visitor Visa', 'Refusal guidance']],
  ['Australia', ['Study Visa', 'Visitor Visa', 'GAP case review']],
  ['United Kingdom', ['Student Visa', 'Visitor Visa', 'SOP support']],
  ['USA', ['Student Visa', 'Visitor Visa', 'Interview guidance']],
  ['Europe', ['Study options', 'Tourist visa', 'Document planning']],
  ['Schengen', ['Visit Visa', 'Travel file', 'Family trip support']]
];

const services = [
  {
    id: 'study',
    title: 'Study Visa',
    kicker: 'For students',
    icon: GraduationCap,
    image: '/images/gcis-uk-study-sumit.png',
    points: ['Country and course selection', 'College and university guidance', 'SOP and document checklist', 'Visa file preparation']
  },
  {
    id: 'visit',
    title: 'Tourist & Visitor Visa',
    kicker: 'For travellers',
    icon: Plane,
    image: '/images/gcis-uk-visitor-kiranraj.png',
    points: ['Travel-purpose documentation', 'Financial file guidance', 'Family visitor cases', 'Refusal review support']
  },
  {
    id: 'coaching',
    title: 'IELTS, PTE & TOEFL',
    kicker: 'For score building',
    icon: BookOpenCheck,
    image: '/images/gcis-brand-founder.png',
    points: ['Test pathway counselling', 'Band-score planning', 'Spoken English direction', 'Student profile improvement']
  }
];

const stats = [
  ['Est. 2005', 'Public Instagram profile'],
  ['4.8 rated', 'Justdial listing'],
  ['143 reviews', 'Public rating count'],
  ['Mon-Sat', '09:30 AM - 07:00 PM']
];

const process = [
  ['01', 'Free consultation', 'Speak with the GCIS team and share your study, travel or visa goal.'],
  ['02', 'Profile assessment', 'Review education, travel history, financials, gaps and existing documents.'],
  ['03', 'Pathway selection', 'Choose the country, course, institution or visit plan that suits the case.'],
  ['04', 'File preparation', 'Prepare documents, statements, forms and supporting records before filing.'],
  ['05', 'Application support', 'Track the application and prepare for biometrics, interview and travel steps.']
];

function TopBar() {
  return (
    <div className="top-bar">
      <a href={`tel:${phone}`}><Phone size={15} /> 84968-10000</a>
      <a href={`https://wa.me/${phone.replace('+', '')}`} target="_blank" rel="noreferrer"><WhatsAppIcon size={15} /> WhatsApp</a>
      <a href={`mailto:${email}`}><Mail size={15} /> {email}</a>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Gujral Consultant home">
        <img src={assets.logo} alt="Gujral Consultant & Immigration Services logo" />
        <span>
          <strong>Gujral Consultant</strong>
          <small>& Immigration Services</small>
        </span>
      </a>
      <nav aria-label="Primary navigation">
        {nav.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Free Consultation</a>
    </header>
  );
}

function ActionLink({ action, tone = 'light' }) {
  const Icon = action.icon;
  const external = action.href.startsWith('http');
  return (
    <a className={`action action-${tone}`} href={action.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <Icon size={18} />
      {action.label}
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><ShieldCheck size={17} /> Punjab Govt. approved consultant, Jalandhar</p>
        <h1>Visa guidance that makes the next step clear.</h1>
        <p className="hero-text">
          GCIS helps students and travellers prepare stronger applications for study visas, tourist visas, IELTS, PTE and TOEFL pathways from its Jalandhar office near Bus Stand.
        </p>
        <div className="hero-actions">
          <ActionLink action={actions[1]} tone="primary" />
          <ActionLink action={actions[0]} />
        </div>
      </div>
      <div className="hero-visual">
        <img src={assets.hero} alt="Gujral Consultant immigration services hero creative" />
        <div className="hero-badge">
          <Star size={18} fill="currentColor" />
          <strong>4.8</strong>
          <span>public listing rating</span>
        </div>
      </div>
      <div className="search-panel" aria-label="Service finder">
        <div>
          <Search size={20} />
          <span>What can we help you with today?</span>
        </div>
        <div className="search-links">
          <a href="#study">Study Visa</a>
          <a href="#visit">Tourist Visa</a>
          <a href="#coaching">IELTS / PTE</a>
          <a href="#contact">File Check</a>
        </div>
      </div>
    </section>
  );
}

function TaskGrid() {
  return (
    <section className="task-section">
      {taskCards.map((card) => {
        const Icon = card.icon;
        return (
          <a className="task-card" href={card.href} key={card.title}>
            <Icon size={26} />
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <span>Start here <ChevronRight size={17} /></span>
          </a>
        );
      })}
    </section>
  );
}

function Stats() {
  return (
    <section className="stats" aria-label="Public business proof">
      {stats.map(([value, label]) => (
        <div key={value}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}

function Destinations() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Popular visa pathways</p>
        <h2>Choose a destination and prepare the right file.</h2>
      </div>
      <div className="destination-grid">
        {destinations.map(([country, items]) => (
          <article className="destination-card" key={country}>
            <div>
              <h3>{country}</h3>
              <ArrowRight size={20} />
            </div>
            {items.map((item) => <span key={item}>{item}</span>)}
          </article>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="service-section">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <article className="service-row" id={service.id} key={service.title}>
            <div className="service-title">
              <Icon size={30} />
              <p>{service.kicker}</p>
              <h2>{service.title}</h2>
            </div>
            <ul>
              {service.points.map((point) => (
                <li key={point}><CheckCircle2 size={18} /> {point}</li>
              ))}
            </ul>
            <img className="service-image" src={service.image} alt={`${service.title} at Gujral Consultant`} />
          </article>
        );
      })}
    </section>
  );
}

function Process() {
  return (
    <section className="section process" id="process">
      <div className="section-head">
        <p className="eyebrow">How GCIS works</p>
        <h2>A simple, documented process before the application is filed.</h2>
      </div>
      <div className="process-grid">
        {process.map(([number, title, text]) => (
          <article key={number}>
            <strong>{number}</strong>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const galleryImages = [
    [assets.canadaStudy, 'Canada study visa success for Anmol'],
    [assets.ukStudy, 'UK study visa success for Sumit Kumar'],
    [assets.ukVisitor, 'UK visitor visa success for Kiranraj'],
    [assets.brandFounder, 'Gujral Consultant IELTS study visa tourist visa creative']
  ];

  return (
    <section className="gallery">
      <div className="gallery-copy">
        <p className="eyebrow">GCIS results</p>
        <h2>Study, visitor and success creatives from Gujral Consultant.</h2>
        <p>These visuals show the actual GCIS branding, destinations and visa success updates instead of generic office photographs.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map(([src, alt]) => (
          <img src={src} alt={alt} key={src} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">Free consultation</p>
        <h2>Talk to GCIS before you prepare your file.</h2>
        <p>{address}</p>
        <div className="contact-actions">
          {actions.map((action, index) => <ActionLink key={action.label} action={action} tone={index === 1 ? 'primary' : 'light'} />)}
        </div>
      </div>
      <aside className="contact-card">
        <div><Clock3 size={20} /><span>Office hours</span><strong>Mon-Sat, 09:30 AM - 07:00 PM</strong></div>
        <div><Phone size={20} /><span>Phone</span><strong>84968-10000 / 86468-10000</strong></div>
        <div><Mail size={20} /><span>Email</span><strong>{email}</strong></div>
        <div><MapPin size={20} /><span>Location</span><strong>Near Bus Stand, Jalandhar</strong></div>
      </aside>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src={assets.logo} alt="" />
        <span>Gujral Consultant & Immigration Services</span>
      </div>
      <p>Study visa, tourist visa, IELTS, PTE and TOEFL guidance from Jalandhar.</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TaskGrid />
        <Stats />
        <Destinations />
        <Services />
        <Process />
        <Gallery />
        <Contact />
      </main>
      <a className="floating-whatsapp" href={`https://wa.me/${phone.replace('+', '')}`} aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
