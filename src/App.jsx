
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2,
  Layers3, Mail, Menu, MessageCircle, MonitorSmartphone,
  Send, Sparkles, X, Zap, Database, Server, Globe
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const EMAIL = "chaurasiyapradyumna5955@gmail.com";
const GITHUB = "https://github.com/Pradyumna5777";

const projects = [
  {
    number: "01",
    name: "Thermo Packers",
    category: "Application",
    type: "Business Web Application",
    description:
      "A full-stack business operations platform supporting internal teams, business workflows, document handling and manufacturing processes.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    tone: "thermo",
    featured: true,
    liveUrl: "https://www.thermopackers.com/"
  },
  {
    number: "02",
    name: "CarePoint Healthcare",
    category: "Website",
    type: "Healthcare Website Concept",
    description:
      "A modern healthcare website featuring medical specialties, doctor profiles, appointment enquiries and a responsive patient-first experience.",
    stack: ["React", "Vite", "Framer Motion"],
    tone: "care",
    liveUrl: "https://carepoint-healthcare-yt4d.vercel.app/"
  },
  {
    number: "03",
    name: "ForgeWorks",
    category: "Website",
    type: "Manufacturing Website Concept",
    description:
      "An industrial website for manufacturers and suppliers, designed to present capabilities, quality standards and generate enquiries.",
    stack: ["React", "Vite", "CSS"],
    tone: "forge",
    liveUrl: "https://forgeworks-manufacturing.vercel.app/"
  },
  {
    number: "04",
    name: "Savoria",
    category: "Website",
    type: "Restaurant Website Concept",
    description:
      "A hospitality website featuring menu highlights, dining experiences and a table reservation enquiry interface.",
    stack: ["React", "Vite", "Framer Motion"],
    tone: "savor",
    liveUrl: "https://savoria-restaurant-nu-nine.vercel.app/"
  },
  {
    number: "05",
    name: "Estateora",
    category: "Website",
    type: "Real Estate Website Concept",
    description:
      "A property website featuring listings, property details, search filters and lead-generation sections.",
    stack: ["React", "Vite", "Lucide"],
    tone: "estate",
    liveUrl: "https://estateora-real-estate.vercel.app/"
  },
  {
    number: "06",
    name: "Apex Home Services",
    category: "Website",
    type: "Home Services Website Concept",
    description:
      "A conversion-focused website for local service providers, designed around trust, clear services and customer enquiries.",
    stack: ["React", "Vite", "Responsive CSS"],
    tone: "apex",
    liveUrl: "https://apex-home-services-iota.vercel.app/"
  },
  {
    number: "07",
    name: "E-Commerce Web Application",
    category: "Application",
    type: "E-Commerce Platform",
    description:
      "A feature-rich e-commerce platform built with React.js, featuring user authentication, product catalog browsing, shopping cart management and secure checkout. Optimized for performance with lazy loading, code splitting, efficient state management and a fully responsive user experience.",
    stack: [
      "React.js",
      "JavaScript",
      "State Management",
      "Lazy Loading",
      "Responsive Design"
    ],
    tone: "shop",
    liveUrl: "https://dreamy-platypus-0d1a67.netlify.app/"
  }
];

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Modern, responsive websites that communicate your value, build trust and turn visitors into enquiries."
  },
  {
    icon: Layers3,
    title: "Web Application Development",
    description:
      "Custom dashboards, admin panels, internal tools and workflow applications built around your business."
  },
  {
    icon: Zap,
    title: "Website Revamp & Support",
    description:
      "Refresh an outdated website with a sharper interface, better mobile experience and reliable improvements."
  }
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: MonitorSmartphone,
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"]
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "Role-based Access"]
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MongoDB", "Git & GitHub", "Cloudinary", "Vite", "Postman"]
  }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Work", "#work"],
    ["Skills", "#skills"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="header">
      <a href="#home" className="brand">
        <span className="brand-icon">P.</span>
        <span>
          PRADYUMNA
          <small>WEB DEVELOPER</small>
        </span>
      </a>

      <nav className="desktop-nav">
        {links.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>

      <a href="#contact" className="header-talk">
        Let's talk <ArrowUpRight size={16} />
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(true)}
        aria-label="Open navigation"
      >
        <Menu />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.aside
              className="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28 }}
            >
              <div className="drawer-head">
                <span className="brand-icon">P.</span>
                <button onClick={() => setMenuOpen(false)} aria-label="Close navigation">
                  <X />
                </button>
              </div>

              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label} <ArrowUpRight size={17} />
                </a>
              ))}

              <a
                className="drawer-button"
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                Start a project <ArrowRight size={17} />
              </a>

              <p>Building digital experiences that move businesses forward.</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function ProjectArtwork({ project }) {
  const artwork = {
    thermo: ["THERMO", "PACKERS", "MANUFACTURING / OPERATIONS"],
    care: ["CARE", "POINT", "HEALTHCARE / PATIENT FIRST"],
    forge: ["FORGE", "WORKS", "INDUSTRIAL / PRECISION"],
    savor: ["SAVOR", "IA", "DINING / HOSPITALITY"],
    estate: ["ESTATE", "ORA", "PROPERTY / LIVING"],
    apex: ["APEX", "HOME", "HOME SERVICES / LOCAL"],
    shop: ["E-COM", "MERCE", "ONLINE SHOPPING / DIGITAL RETAIL"]
  };

  const [first, second, subtitle] = artwork[project.tone];

  return (
    <div className={`project-art ${project.tone}`}>
      <div className="art-nav">
        <b>{first}<i>{second}</i></b>
        <span>MENU&nbsp; ☰</span>
      </div>

      <div className="art-title">
        <small>DESIGNED TO MAKE AN IMPACT</small>
        <strong>{first}<br /><i>{second}</i></strong>
        <label>{subtitle}</label>
      </div>

      <div className="art-foot">
        <span>PROJECT {project.number}</span>
        <span>EXPLORE EXPERIENCE ↗</span>
      </div>

      <div className="art-ring" />
    </div>
  );
}

// Actual website preview for projects with a live URL
function ProjectPreview({ project }) {
  if (!project.liveUrl) {
    return <ProjectArtwork project={project} />;
  }

  return (
    <div className="project-preview">
      <iframe
        src={project.liveUrl}
        title={`${project.name} website preview`}
        loading="lazy"
        tabIndex="-1"
        aria-hidden="true"
      />
      <div className="preview-overlay" />
      <div className="preview-label">
        <span><i /> LIVE WEBSITE PREVIEW</span>
        <ArrowUpRight size={16} />
      </div>
    </div>
  );
}

function SectionHeading({ number, label, title, highlight, description }) {
  return (
    <div className="section-head">
      <div>
        <div className="kicker">{number} / {label}</div>
        <h2>{title}<br /><em>{highlight}</em></h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Website Development",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const visibleProjects = projects.filter(
    project => filter === "All" || project.category === filter
  );

  const updateForm = event => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = event => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nProject details:\n${form.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-grid" />

          <div className="hero-content">
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="availability">
                <i /> AVAILABLE FOR SELECT PROJECTS
              </div>

              <p className="eyebrow">
                MERN STACK DEVELOPER <b>·</b> INDIA / WORLDWIDE
              </p>

              <h1>
                Building digital<br />
                experiences that<br />
                <em>move you forward.</em>
              </h1>

              <p className="hero-desc">
                I'm Pradyumna — a web developer helping businesses turn ideas
                into modern, useful and high-performing digital experiences.
              </p>

              <div className="hero-buttons">
                <a className="btn primary" href="#work">
                  Explore my work <ArrowUpRight size={17} />
                </a>
                <a className="btn secondary" href="#contact">
                  Let's work together <ArrowDown size={15} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-graphic"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
            >
              <div className="orbit o1" />
              <div className="orbit o2" />

              <div className="monogram">
                <b>P</b>
                <small>CODE / CREATE / BUILD</small>
              </div>

              <div className="float-card fc1">
                <Code2 />
                <span>Clean code</span>
                <b>Built to scale</b>
              </div>

              <div className="float-card fc2">
                <Layers3 />
                <span>Full-stack</span>
                <b>End-to-end</b>
              </div>

              <div className="graphic-caption">
                DESIGN THINKING<br />MEETS DEVELOPMENT
              </div>
            </motion.div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE ↓</span>
            <span>REACT · MERN · WEB APPLICATIONS</span>
            <span>01 / 06</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about">
          <div className="kicker">01 / ABOUT ME <i /></div>

          <div className="about-grid">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Technology should<br />make things <em>better.</em>
            </motion.h2>

            <div>
              <p className="lead">
                I'm a developer who enjoys turning complex ideas into simple,
                useful digital products.
              </p>

              <p className="muted">
                From business websites to full-stack web applications, I focus
                on building experiences that look sharp, work smoothly and
                solve real problems. I care about the details — from the first
                interaction to the logic running behind the scenes.
              </p>

              <a className="inline-link" href="#services">
                What I can build for you <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="value-row">
            <div>
              <MonitorSmartphone />
              <b>Responsive by design</b>
              <small>Every screen, every device</small>
            </div>
            <div>
              <Zap />
              <b>Performance focused</b>
              <small>Fast, thoughtful experiences</small>
            </div>
            <div>
              <Sparkles />
              <b>Detail oriented</b>
              <small>Polished from end to end</small>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services" id="services">
          <SectionHeading
            number="02"
            label="SERVICES"
            title="Ideas into"
            highlight="real products."
            description="Practical development services for businesses, founders and teams that want to make their next move online."
          />

          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="service-no">0{index + 1}</span>
                  <div className="service-icon"><Icon /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact">
                    Discuss a project <ArrowUpRight size={15} />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section work" id="work">
          <SectionHeading
            number="03"
            label="SELECTED WORK"
            title="Built with purpose."
            highlight="Made to work."
            description="Explore a business application and five live website concepts built for different industries."
          />

          <div className="filters">
            {["All", "Application", "Website"].map(item => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item === "Application" ? "Web Application" : item}
              </button>
            ))}
          </div>

          <motion.div className="projects" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  className="project"
                  key={project.number}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <ProjectPreview project={project} />

                  <div className="project-body">
                    <div className="project-meta">
                      <span>{project.number} / {project.type}</span>
                      {project.featured && <b>REAL-WORLD PROJECT</b>}
                      {project.liveUrl && <b className="live-badge">LIVE WEBSITE</b>}
                    </div>

                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="tags">
                      {project.stack.map(item => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    {project.liveUrl && (
                      <div className="project-actions">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-live-link"
                        >
                          Live Preview <ArrowUpRight size={16} />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="project-note">
            Explore the live website concepts above. Thermo Packers is a
            real-world business application project.
          </p>
        </section>

        {/* SKILLS */}
        <section className="section skills" id="skills">
          <SectionHeading
            number="04"
            label="MY TOOLKIT"
            title="The tools behind"
            highlight="the outcome."
            description="The right technology for the job — selected to create reliable, maintainable and scalable digital products."
          />

          <div className="skills-grid">
            <div className="skill-feature">
              <strong>MERN<span>.</span></strong>
              <p>
                Full-stack JavaScript development — from intuitive interfaces
                to robust server-side logic and data.
              </p>
              <small><Code2 size={15} /> FULL-STACK DEVELOPMENT</small>
            </div>

            <div className="skill-list">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;

                return (
                  <div className="skill-group" key={group.title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3><Icon size={17} /> {group.title}</h3>
                      <div className="skill-tags">
                        {group.skills.map(skill => (
                          <b key={skill}>{skill}</b>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section experience">
          <div className="kicker">05 / EXPERIENCE <i /></div>

          <div className="experience-grid">
            <h2>Building for<br /><em>the real world.</em></h2>

            <article className="experience-card">
              <small>PROFESSIONAL EXPERIENCE</small>

              <div className="experience-title">
                <div>
                  <h3>MERN Stack Developer</h3>
                  <p>Thermo Packers</p>
                </div>
                <span><i /> CURRENT ROLE</span>
              </div>

              <p>
                Working across frontend and backend development to build and
                maintain business applications, internal workflows and digital
                tools for a manufacturing environment.
              </p>

              <div className="tags">
                {["React", "Node.js", "Express", "MongoDB", "REST APIs"].map(x => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <div className="contact-copy">
            <div className="kicker">06 / GET IN TOUCH</div>

            <h2>Have an idea?<br /><em>Let's build it.</em></h2>

            <p>
              Have a website in mind, need a custom web application, or want
              to improve what you already have? Tell me about it.
            </p>

            <a href={`mailto:${EMAIL}`}>
              <Mail /> {EMAIL} <ArrowUpRight />
            </a>

            <a href={GITHUB} target="_blank" rel="noreferrer">
              <FaGithub /> GitHub profile <ArrowUpRight />
            </a>

            <a href="https://www.linkedin.com/in/pradyumna-kumar-chaurasiya-b958611b7/" target="_blank" rel="noreferrer">
              <FaLinkedinIn /> LinkedIn <ArrowUpRight />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <b>START A CONVERSATION</b>
              <MessageCircle />
            </div>

            {submitted ? (
              <div className="success">
                <Check />
                <h3>Your email app should be opening.</h3>
                <p>
                  If it didn't, email me directly using the address on this page.
                </p>
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={updateForm}
                      placeholder="How should I call you?"
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateForm}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <label>
                  What do you need?
                  <select
                    name="service"
                    value={form.service}
                    onChange={updateForm}
                  >
                    <option>Website Development</option>
                    <option>Web Application Development</option>
                    <option>Website Revamp & Support</option>
                    <option>Something else</option>
                  </select>
                </label>

                <label>
                  Tell me about your project
                  <textarea
                    required
                    rows="4"
                    name="message"
                    value={form.message}
                    onChange={updateForm}
                    placeholder="A little about your idea, goals and timeline..."
                  />
                </label>

                <button className="btn primary send" type="submit">
                  Send project enquiry <Send size={16} />
                </button>

                <small className="form-note">
                  This opens your email app with your message prepared.
                </small>
              </>
            )}
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a className="brand" href="#home">
            <span className="brand-icon">P.</span>
            <span>
              PRADYUMNA
              <small>WEB DEVELOPER</small>
            </span>
          </a>

          <p>
            Building modern digital experiences<br />
            that make businesses stand out.
          </p>

          <a href="#home">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PRADYUMNA. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED & DEVELOPED WITH CARE.</span>
          <a href={GITHUB} target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
      </footer>
    </>
  );
}

export default App;
