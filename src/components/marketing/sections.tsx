import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";
import heroInterior from "@/assets/hero-interior.jpg.asset.json";
import interiorOne from "@/assets/interior-01.jpg.asset.json";
import interiorThree from "@/assets/interior-03.jpg.asset.json";
import interiorFour from "@/assets/interior-04.jpg.asset.json";
import interiorFive from "@/assets/interior-05.jpg.asset.json";
import processInterior from "@/assets/interior-process.jpg.asset.json";

const navigation = [
  { href: "#about", label: "Studio" },
  { href: "#projects", label: "Spaces" },
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
];

const services = [
  "Residential Interior Design",
  "Commercial Interior Design",
  "Office Interior Design",
  "Kitchen Interior Design",
  "Bedroom Interior Design",
  "Living Room Design",
  "Space Planning",
  "Furniture & Lighting Design",
  "3D Interior Visualization",
  "Interior Renovation & Remodeling",
  "Construction & Project Development",
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your vision, lifestyle, requirements, and the space itself.",
    image: heroInterior.url,
    alt: "Living room with carefully arranged furniture and a bright window wall",
    note: "Listen closely",
  },
  {
    number: "02",
    title: "Design",
    description: "Create concepts, layouts, moodboards, and a clear visual direction.",
    image: interiorOne.url,
    alt: "Open-plan interior with layered materials and warm wood detailing",
    note: "Shape the idea",
  },
  {
    number: "03",
    title: "Develop",
    description: "Refine materials, finishes, furniture, lighting, and the details in between.",
    image: processInterior.url,
    alt: "Quiet bedroom with layered natural light and soft neutral materials",
    note: "Refine every layer",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Bring the complete design vision together through thoughtful delivery.",
    image: interiorFour.url,
    alt: "Light-filled home with a timber staircase and generous windows",
    note: "Bring it to life",
  },
];

const serviceAreas = [
  "Gopalganj, Dhaka Division, Bangladesh",
  "Khulna, Khulna Division, Bangladesh",
  "Cox's Bazar, Chittagong Division, Bangladesh",
  "Dhaka, Dhaka Division, Bangladesh",
  "Manikganj, Dhaka Division, Bangladesh",
  "Magura, Khulna Division, Bangladesh",
  "Kumilla, Chittagong Division, Bangladesh",
  "Madaripur, Dhaka Division, Bangladesh",
  "Jessore, Khulna Division, Bangladesh",
  "Faridpur, Dhaka Division, Bangladesh",
];

function Reveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      id={id}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand-lockup" href="#top" aria-label="4star Interior & Construction, home">
        <span className="brand-name">4star</span>
        <span className="brand-divider" />
        <span className="brand-descriptor">Interior & Construction</span>
      </a>

      <nav className="desktop-navigation" aria-label="Main navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <Button asChild variant="outline" className="header-cta">
        <a href="#contact">
          Start a project <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <a href="#contact" onClick={closeMenu}>
              Start a project <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-heading">
      <div className="hero-image-wrap" aria-hidden="true">
        <img src={heroInterior.url} alt="" fetchPriority="high" />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <SiteHeader />

      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero-eyebrow">
          <span /> Faridpur, Bangladesh
        </p>
        <h1 id="hero-heading" className="hero-title">
          <span>Spaces That</span>
          <em>Inspire.</em>
        </h1>
        <p className="hero-description">
          Thoughtful interiors and considered construction, shaped around the way you live and work.
        </p>
        <div className="hero-actions">
          <Button asChild className="hero-primary-action">
            <a href="#projects">
              Explore Our Work <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" className="hero-secondary-action">
            <a href="#contact">Start Your Project</a>
          </Button>
        </div>
      </motion.div>

      <a className="hero-scroll-cue" href="#about">
        <span>Scroll to discover</span>
        <ArrowDown aria-hidden="true" />
      </a>
      <span className="hero-index" aria-hidden="true">
        4STAR <span /> INTERIOR & CONSTRUCTION
      </span>
    </section>
  );
}

export function IntroductionSection() {
  return (
    <section className="intro-section section-wrap" id="about" aria-labelledby="intro-heading">
      <Reveal className="intro-topline">
        <p className="eyebrow">01 / A considered approach</p>
        <span className="section-side-note">Interior design · Construction</span>
      </Reveal>

      <div className="intro-editorial">
        <Reveal className="intro-copy">
          <h2 className="section-title" id="intro-heading">
            Beyond Interior Design.
          </h2>
          <p className="intro-lead">
            A well-designed space should feel beautiful, work effortlessly, and belong to the people
            who use it.
          </p>
          <p className="body-copy">
            4star Interior & Construction brings design thinking and build planning into one
            considered conversation. From room flow and material choices to lighting and finishing
            touches, every direction begins with how a space should feel—and how it needs to work.
          </p>
          <a className="text-link" href="#services">
            Explore design categories <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="intro-photo-wrap">
          <div className="intro-photo-frame">
            <img
              src={interiorThree.url}
              alt="A softly layered neutral living room with natural textures"
              loading="lazy"
            />
          </div>
          <p className="image-caption">
            <span>01</span> Material, proportion, and light in conversation.
          </p>
        </Reveal>
      </div>

      <Reveal className="services-block" id="services">
        <div className="services-heading">
          <p className="eyebrow">Design categories</p>
          <h3>Considered from one room to the whole build.</h3>
        </div>
        <ul className="services-list">
          {services.map((service, index) => (
            <li key={service}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{service}</span>
              <ArrowUpRight aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function FeaturedProjectsSection() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="section-wrap projects-heading-wrap">
        <Reveal className="projects-heading">
          <div>
            <p className="eyebrow">02 / Selected inspiration</p>
            <h2 className="section-title" id="projects-heading">
              Spaces We've Transformed.
            </h2>
          </div>
          <p className="projects-intro">
            A visual study in proportion, materials, and the quiet details that make a room feel
            considered.
          </p>
        </Reveal>
      </div>
      <ImageAutoSlider />
      <div className="section-wrap projects-footnote">
        <span>Illustrative interior imagery</span>
        <span>Design inspiration, not a record of completed 4star projects</span>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const step = processSteps[activeStep];

  if (!step) return null;

  return (
    <section className="process-section" id="process" aria-labelledby="process-heading">
      <div className="section-wrap">
        <Reveal className="process-heading">
          <div>
            <p className="eyebrow">03 / The signature process</p>
            <h2 className="section-title" id="process-heading">
              From Vision to Reality.
            </h2>
          </div>
          <p className="process-intro">
            One connected journey, with each decision bringing the original idea into sharper focus.
          </p>
        </Reveal>

        <div className="process-experience">
          <div className="process-visual" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                className="process-visual-slide"
                key={step.number}
                initial={{ opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.36, ease: "easeOut" }}
              >
                <img src={step.image} alt={step.alt} loading="lazy" />
                <div className="process-visual-caption">
                  <span>{step.number} / 04</span>
                  <span>{step.note}</span>
                </div>
              </motion.div>
            </AnimatePresence>
            <span className="process-image-mark" aria-hidden="true">
              4S
            </span>
          </div>

          <div className="process-steps" role="group" aria-label="Design process stages">
            {processSteps.map((item, index) => (
              <Button
                key={item.number}
                type="button"
                variant="ghost"
                className={`process-step${activeStep === index ? " is-active" : ""}`}
                aria-pressed={activeStep === index}
                onClick={() => setActiveStep(index)}
              >
                <span className="process-step-number">{item.number}</span>
                <span className="process-step-copy">
                  <span className="process-step-title">{item.title}</span>
                  <span className="process-step-description">{item.description}</span>
                </span>
                <ArrowUpRight className="process-step-arrow" aria-hidden="true" />
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BeforeAfterSection() {
  const [position, setPosition] = useState(52);
  const comparisonStyle = { "--compare-position": `${position}%` } as CSSProperties;

  return (
    <section className="comparison-section section-wrap" id="transformation" aria-labelledby="comparison-heading">
      <Reveal className="comparison-heading">
        <div>
          <p className="eyebrow">04 / A visual study</p>
          <h2 className="section-title" id="comparison-heading">
            The Art of Transformation.
          </h2>
        </div>
        <p className="comparison-intro">
          Move through a shift in atmosphere, light, and finish. Illustrative comparison only—not a
          completed 4star project.
        </p>
      </Reveal>

      <Reveal className="comparison-frame-wrap">
        <div className="comparison-frame" style={comparisonStyle}>
          <img
            className="comparison-before"
            src={interiorFive.url}
            alt="Illustrative living room shown with a muted, unfinished visual treatment"
            draggable={false}
          />
          <img
            className="comparison-after"
            src={interiorFive.url}
            alt="The same living room shown in its full natural color and finish"
            draggable={false}
          />
          <span className="comparison-label comparison-label-before" aria-hidden="true">
            Before
          </span>
          <span className="comparison-label comparison-label-after" aria-hidden="true">
            After
          </span>
          <div className="comparison-divider" aria-hidden="true">
            <span>
              <ArrowLeftRight />
            </span>
          </div>
          <label className="sr-only" htmlFor="comparison-range">
            Drag to compare the visual study before and after
          </label>
          <input
            className="comparison-control"
            id="comparison-range"
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.currentTarget.value))}
            aria-valuetext={`${position}% before, ${100 - position}% after`}
          />
        </div>
        <div className="comparison-scale" aria-hidden="true">
          <span>Before</span>
          <span>Illustrative visual study</span>
          <span>After</span>
        </div>
      </Reveal>
    </section>
  );
}

export function ReelsSection() {
  return (
    <section className="reels-section section-wrap" id="reels" aria-labelledby="reels-heading">
      <Reveal className="reels-heading">
        <div>
          <p className="eyebrow">05 / Design in motion</p>
          <h2 className="section-title" id="reels-heading">
            Design in Motion.
          </h2>
        </div>
        <p className="reels-intro">A place for future moments from the studio and on site.</p>
      </Reveal>

      <div className="reels-grid" aria-label="Three empty Facebook Reel spaces">
        {[1, 2, 3].map((number) => (
          <div className="reel-item" key={number}>
            <div className="reel-placeholder" aria-label={`Empty Facebook Reel space ${number}`} />
            <p className="reel-caption">
              <span>Facebook Reel</span>
              <span>{String(number).padStart(2, "0")}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-image" aria-hidden="true">
        <img src={interiorOne.url} alt="" loading="lazy" />
      </div>
      <div className="contact-shade" aria-hidden="true" />
      <Reveal className="contact-content">
        <p className="eyebrow">06 / Begin a conversation</p>
        <h2 id="contact-heading">
          Let's Create Something <em>Extraordinary.</em>
        </h2>
        <p className="contact-intro">
          Tell us what you have in mind. We would be glad to hear about your space.
        </p>
        <Button asChild className="contact-action">
          <a href="mailto:4starinterior.construction@gmail.com?subject=Start%20your%20project">
            Start Your Project <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
        <div className="contact-details">
          <a href="tel:+8801516511992">
            <Phone aria-hidden="true" /> 01516-511992
          </a>
          <a href="mailto:4starinterior.construction@gmail.com">
            <Mail aria-hidden="true" /> 4starinterior.construction@gmail.com
          </a>
          <span>
            <MapPin aria-hidden="true" /> Dhaka, Faridpur, Bangladesh, 7850
          </span>
        </div>
      </Reveal>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#top">
              <span>4star</span>
              <span>Interior & Construction</span>
            </a>
            <p>Thoughtful spaces, shaped around everyday life.</p>
            <span className="footer-location">Faridpur, Bangladesh</span>
          </div>

          <div className="footer-column">
            <p className="footer-heading">Explore</p>
            <a href="#about">Studio</a>
            <a href="#projects">Spaces</a>
            <a href="#process">Process</a>
            <a href="#services">Services</a>
            <a href="#reels">Design in Motion</a>
          </div>

          <div className="footer-column footer-service-column">
            <p className="footer-heading">Service areas</p>
            <ul>
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-contact-column">
            <p className="footer-heading">Get in touch</p>
            <a href="tel:+8801516511992">01516-511992</a>
            <a href="mailto:4starinterior.construction@gmail.com">
              4starinterior.construction@gmail.com
            </a>
            <span>Dhaka, Faridpur, Bangladesh, 7850</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 4star Interior & Construction</span>
          <a href="#top">
            Back to top <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}