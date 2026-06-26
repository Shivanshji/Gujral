// import React, { useState, useEffect } from 'react';
// import { createRoot } from 'react-dom/client';
// import {
//   ArrowRight,
//   AtSign,
//   BookOpenCheck,
//   CheckCircle2,
//   ChevronRight,
//   Clock3,
//   FileCheck2,
//   GraduationCap,
//   Mail,
//   MapPin,
//   MessageCircle,
//   Phone,
//   Plane,
//   Search,
//   Share2,
//   ShieldCheck,
//   Star,
//   UsersRound,
//   X
// } from 'lucide-react';
// import './styles.css';

const phone = '+918496810000';
const altPhone = '+917696271575'; // Updated phone number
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

// Updated Navigation based on handwritten note
const nav = [
  ['Enquiry Form', '#enquiry'],
  ['Success Stories', '#success'],
  ['Contact', '#contact'],
  ['Gallery', '#gallery'],
  ['About', '#about'],
  ['Book an Appointment', `https://wa.me/${phone.replace('+', '')}?text=I%20want%20to%20book%20an%20appointment`]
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
    href: '#enquiry'
  },
  {
    title: 'Visit overseas',
    text: 'Tourist and visitor visa file support for holidays, family visits and short stays.',
    icon: Plane,
    href: '#enquiry'
  },
  {
    title: 'Prepare for IELTS/PTE',
    text: 'English-test counselling and preparation direction for better admission profiles.',
    icon: BookOpenCheck,
    href: '#enquiry'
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
  ['Europe / Schengen', ['Study options', 'Tourist visa', 'Document planning']],
  ['Cyprus', ['Study options', 'Visitor Visa', 'Admission support']]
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
  ['21+', 'Years Experience in Visa Consulting'],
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

// Components

function Popup() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="popup-close" onClick={() => setIsOpen(false)} aria-label="Close popup">
          <X size={24} />
        </button>
        <div className="popup-header">
          <h2>Book an Appointment</h2>
          <p>Get in touch with GCIS for expert visa consulting and fast-track your process.</p>
        </div>
        <a className="action action-primary popup-action" href={`https://wa.me/${phone.replace('+', '')}?text=I%20want%20to%20book%20an%20appointment`} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={20} />
          Redirect to WhatsApp
        </a>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="top-bar">
      <a href={`tel:${phone}`}><Phone size={15} /> {phone.replace('+91', '')}</a>
      <a href={`tel:${altPhone}`}><Phone size={15} /> {altPhone.replace('+91', '')}</a>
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
        {nav.map(([label, href]) => (
          <a href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined}>{label}</a>
        ))}
      </nav>
      <a className="header-cta" href={`https://wa.me/${phone.replace('+', '')}?text=I%20want%20to%20book%20an%20appointment`} target="_blank" rel="noreferrer">
        Book Appointment
      </a>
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
        <h1>21+ Years Experience in Visa Consulting.</h1>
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
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="about-grid">
        <div className="about-copy">
          <p className="eyebrow">About GCIS</p>
          <h2>Over two decades of trusted visa guidance.</h2>
          <p>Since 2005, Gujral Consultant & Immigration Services has been a pillar of trust in Jalandhar. We provide transparent, honest, and up-to-date guidance for all your visa needs.</p>
          <p>Whether you're looking to study abroad, travel for leisure, or settle with your family, our 21+ years of experience ensures that your application is in the safest hands.</p>
        </div>
        <div className="about-stats">
          <div className="stat-box">
            <strong>21+</strong>
            <span>Years Experience</span>
          </div>
          <div className="stat-box">
            <strong>1000s</strong>
            <span>Successful Visas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsAndDeals() {
  const deals = ['UK', 'Schengen', 'Canada', 'USA', 'Cyprus', 'Australia'];
  const visas = ['Visitor Visa', 'Study Visa', 'Work Visa', 'Spouse Visa', 'PR', 'Business Visa', 'Tourist Visa', 'Family Visa', 'Dependent Visa'];

  return (
    <section className="section products-deals" id="products">
      <div className="section-head text-center mx-auto">
        <p className="eyebrow">Products & Services</p>
        <h2>Best Deals & Comprehensive Visa Services</h2>
      </div>
      <div className="deals-grid">
        <div className="deal-card">
          <h3>Best Deals In</h3>
          <p>We provide exclusive guidance and fast-track processing for top destinations globally.</p>
          <div className="tags-container">
            {deals.map(d => <span key={d} className="deal-tag">{d}</span>)}
          </div>
        </div>
        <div className="deal-card">
          <h3>We Deal In</h3>
          <p>End-to-end visa filing support for every type of requirement.</p>
          <div className="tags-container">
            {visas.map(v => <span key={v} className="deal-tag highlight-tag">{v}</span>)}
          </div>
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

function Gallery({ id = "gallery", title = "Gallery & Creative updates", eyebrow = "GCIS updates" }) {
  const galleryImages = [
    [assets.canadaStudy, 'Canada study visa success for Anmol'],
    [assets.ukStudy, 'UK study visa success for Sumit Kumar'],
    [assets.ukVisitor, 'UK visitor visa success for Kiranraj'],
    [assets.brandFounder, 'Gujral Consultant IELTS study visa tourist visa creative']
  ];

  return (
    <section className="gallery section" id={id}>
      <div className="gallery-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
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

function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="section-head">
        <p className="eyebrow">Reviews & Comments</p>
        <h2>What our clients say about us.</h2>
      </div>
      <div className="reviews-grid">
        <div className="review-card">
          <div className="review-stars">
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
          </div>
          <p className="review-text">"Excellent service! The team guided me perfectly through my UK study visa process. Highly recommend their 21+ years of experience."</p>
          <strong className="review-author">- Happy Student</strong>
        </div>
        <div className="review-card">
          <div className="review-stars">
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
          </div>
          <p className="review-text">"Got my Canada Visitor visa without any hassle. The staff is very polite and answers all queries promptly."</p>
          <strong className="review-author">- Satisfied Traveler</strong>
        </div>
        <div className="review-card">
          <div className="review-stars">
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
            <Star size={18} fill="#d9822b" color="#d9822b" />
          </div>
          <p className="review-text">"The IELTS coaching really helped me boost my scores. Transparent process and genuine advice."</p>
          <strong className="review-author">- IELTS Candidate</strong>
        </div>
      </div>
    </section>
  );
}

function EnquiryForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your enquiry. We will contact you soon.');
  };

  return (
    <section className="section enquiry" id="enquiry">
      <div className="enquiry-container">
        <div className="enquiry-copy">
          <p className="eyebrow">Visa Enquiry Form</p>
          <h2>Start your visa journey with confidence.</h2>
          <p>Fill out the form below with your details and visa requirements. Our expert team will review your profile and get in touch with you shortly.</p>
        </div>
        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="+91 98765 43210" required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label>Visa Type</label>
            <select required>
              <option value="">Select Visa Type</option>
              <option value="Study">Study Visa</option>
              <option value="Visitor">Visitor / Tourist Visa</option>
              <option value="Work">Work Visa</option>
              <option value="Spouse">Spouse Visa</option>
              <option value="PR">PR / Permanent Residency</option>
              <option value="Business">Business Visa</option>
              <option value="Family">Family / Dependent Visa</option>
            </select>
          </div>
          <div className="form-group">
            <label>Your Query / Message</label>
            <textarea placeholder="Tell us more about your travel or study goals..." rows="4"></textarea>
          </div>
          <button type="submit" className="action action-primary form-submit">
            Submit Enquiry
          </button>
        </form>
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
        <div><Phone size={20} /><span>Phone</span><strong>{phone.replace('+91', '')} / {altPhone.replace('+91', '')}</strong></div>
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

// New components for IBT-inspired structure

function TrustBadges() {
  return (
    <section className="trust-badges">
      <div className="badge-item">
        <ShieldCheck size={32} />
        <div>
          <strong>Govt. Approved</strong>
          <span>Punjab Government Certified</span>
        </div>
      </div>
      <div className="badge-item">
        <Star size={32} />
        <div>
          <strong>4.8/5 Rating</strong>
          <span>143+ Reviews</span>
        </div>
      </div>
      <div className="badge-item">
        <UsersRound size={32} />
        <div>
          <strong>21+ Years</strong>
          <span>Of Visa Excellence</span>
        </div>
      </div>
      <div className="badge-item">
        <FileCheck2 size={32} />
        <div>
          <strong>High Success Rate</strong>
          <span>In Complex & Refusal Cases</span>
        </div>
      </div>
    </section>
  );
}

function ChooseDestination() {
  return (
    <section className="section destinations-showcase" id="destinations">
      <div className="section-head text-center mx-auto">
        <p className="eyebrow">Where do you want to go?</p>
        <h2>Choose Your Dream Destination</h2>
      </div>
      <div className="destinations-cards">
        {destinations.map(([country, items]) => (
          <div className="dest-card" key={country}>
            <h3>{country}</h3>
            <ul>
              {items.map((item) => <li key={item}><CheckCircle2 size={16} /> {item}</li>)}
            </ul>
            <a href={`https://wa.me/${phone.replace('+', '')}?text=I%20am%20interested%20in%20${country}`} className="dest-cta" target="_blank" rel="noreferrer">
              Apply for {country} <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProgramsAndEligibility() {
  return (
    <section className="section programs-eligibility">
      <div className="pe-grid">
        <div className="pe-box">
          <h3>Available Programs</h3>
          <ul>
            <li><strong>Post Diploma / PG Diploma</strong> - Fast track programs for graduates.</li>
            <li><strong>Undergraduate (Bachelors)</strong> - 3 to 4-year degree programs.</li>
            <li><strong>Post Graduate (Masters)</strong> - Advanced degree programs.</li>
            <li><strong>Language Courses</strong> - ESL and pathway programs.</li>
          </ul>
        </div>
        <div className="pe-box">
          <h3>Basic Eligibility Criteria</h3>
          <ul>
            <li><strong>Academics:</strong> Minimum 50-60% in previous qualifications.</li>
            <li><strong>Language:</strong> Required IELTS / PTE / TOEFL scores.</li>
            <li><strong>Gap Acceptability:</strong> Justifiable gaps are accepted in many countries.</li>
            <li><strong>Funds:</strong> Sufficient financial proof as per country norms.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function TopUniversities() {
  const unis = [
    'Centennial College', 'Humber College', 'Lambton College', 'Sheridan College', 'York University',
    'Seneca College', 'George Brown College', 'Conestoga College', 'Langara College', 'University of Melbourne',
    'University of Sydney', 'Monash University'
  ];
  return (
    <section className="section top-unis">
      <div className="section-head text-center mx-auto">
        <p className="eyebrow">Study in Recognized Institutions</p>
        <h2>Top Universities & Colleges</h2>
      </div>
      <div className="uni-marquee">
        <div className="uni-track">
          {unis.map(u => <span key={u} className="uni-item">{u}</span>)}
          {/* Duplicate for infinite scroll effect */}
          {unis.map(u => <span key={`dup-${u}`} className="uni-item">{u}</span>)}
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Popup />
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustBadges />
        <ChooseDestination />
        
        {/* Bring Enquiry form higher up to capture leads early */}
        <EnquiryForm />
        
        <ProductsAndDeals />
        <ProgramsAndEligibility />
        <TopUniversities />
        
        <Services />
        <Process />
        
        <Gallery id="success" title="Visa Success Stories" eyebrow="Client Success" />
        <Reviews />
        
        <About />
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
