import styles from "./page.module.css";
import { RevealProvider } from "./RevealProvider";

const experience = [
  {
    role: "Software Developer",
    company: "Grupo Soico",
    period: "Mar 2025 — Present",
    points: [
      "Development of STV and STV Notícias websites in a multidisciplinary team.",
      "End-to-end project planning: wireframes for designers and technical implementation.",
      "Next.js frontend for performance, scalability, and modern UX.",
      "Strapi CMS backend for dynamic, personalized content for editorial teams.",
    ],
  },
  {
    role: "IT Technician",
    company: "ARA-Sul, IP",
    period: "Jul 2024 — Oct 2024",
    points: [
      "User management in Active Directory: onboarding, renewals, access permissions.",
      "Windows installation and updates, network printers, Wi‑Fi troubleshooting.",
      "Hardware and software support: UPS replacement, relocations, LAN and switch changes.",
    ],
  },
  {
    role: "Developer",
    company: "CASCO",
    period: "Mar 2024 — Jun 2024",
    points: [
      "Landing page with Next.js, TailwindCSS, i18n, and Sanity.",
      "Multi-tenancy in a Django web app for multiple clients.",
      "Email notification system and React Native mobile app for the same product.",
    ],
  },
];

const projects = [
  {
    name: "Classmate Website & Mobile",
    desc: "Study app for university students — web and mobile frontends with Next.js / React Native, Material UI, Formik, TailwindCSS, Redux, and Axios.",
  },
  {
    name: "Be Friendly",
    desc: "Mobile app for inclusion and equality: report discriminatory practices and discover businesses committed to equity.",
  },
  {
    name: "SupplyGuard AI",
    desc: "AI platform to analyze dependencies, detect vulnerabilities, assess risk, and monitor software supply chain.",
  },
];

const skills = {
  languages: ["Python", "Java", "JavaScript", "TypeScript"],
  frameworks:
    "React.js, Next.js, Django, React Native, Expo, Axios, Redux, Tailwind CSS, Styled Components, ShadCN, Framer Motion, Material UI",
  tools:
    "Git, GitHub, Netlify, Vercel, WordPress, Firebase, Figma, Docker, Sanity, Strapi, Express, MySQL, PostgreSQL",
};

const education = [
  {
    school: "Higher Institute of Transport and Communications",
    degree: "Finalist — Information and Telecommunications Engineering",
    period: "2020 — 2024",
  },
  {
    school: "São Gabriel Secondary School",
    degree: "Secondary Education",
    period: "Concluded 2019",
  },
];

const languages = [
  { lang: "Portuguese", level: "Fluent" },
  { lang: "English", level: "Intermediate" },
  { lang: "Changana", level: "Intermediate" },
];

export default function Home() {
  return (
    <RevealProvider>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <nav className={styles.nav}>
            <a href="#hero" className={styles.logo} aria-label="Home">
              NN
            </a>
            <ul className={styles.navLinks}>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </header>

        <main>
          <section id="hero" className={styles.hero}>
            <div className={styles.heroContent}>
              <p className={styles.heroLabel} data-reveal>
                Information & Telecommunications Engineer
              </p>
              <h1 className={styles.heroTitle} data-reveal>
                Nércio Nordino
                <span className={styles.heroTitleAccent}> Nhatave</span>
              </h1>
              <p className={styles.heroTagline} data-reveal>
                Software developer building web and mobile products — from CMS
                and editorial platforms to inclusive apps and AI tooling.
              </p>
              <div className={styles.heroCtas} data-reveal>
                <a
                  href="#contact"
                  className={styles.ctaPrimary}
                  aria-label="Get in touch"
                >
                  Get in touch
                </a>
                <a
                  href="https://www.linkedin.com/in/nercio-nhatave/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaSecondary}
                  aria-label="LinkedIn profile"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <div className={styles.heroDeco} aria-hidden />
          </section>

          <section id="about" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                About
              </h2>
              <div className={styles.aboutGrid}>
                <p className={styles.aboutLead} data-reveal>
                  I&apos;m an Information and Telecommunications Engineer based
                  in Mozambique, focused on full‑stack development and practical
                  problem‑solving for editorial, enterprise, and product teams.
                </p>
                <p className={styles.aboutBody} data-reveal>
                  I work with Next.js and React for the web, Django for backend
                  systems, and React Native for mobile — and I care about
                  performance, clear architecture, and content workflows that
                  scale. When I&apos;m not shipping features, I build side
                  projects around education (Classmate), inclusion (Be
                  Friendly), and security (SupplyGuard AI).
                </p>
              </div>
            </div>
          </section>

          <section id="experience" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                Experience
              </h2>
              <ul className={styles.timeline}>
                {experience.map((job, i) => (
                  <li key={i} className={styles.timelineItem} data-reveal>
                    <div className={styles.timelineDot} />
                    <div className={styles.timelineContent}>
                      <div className={styles.timelineHead}>
                        <span className={styles.timelineRole}>{job.role}</span>
                        <span className={styles.timelineCompany}>
                          {job.company}
                        </span>
                        <time className={styles.timelinePeriod}>
                          {job.period}
                        </time>
                      </div>
                      <ul className={styles.timelinePoints}>
                        {job.points.map((point, j) => (
                          <li key={j}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="projects" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                Personal Projects
              </h2>
              <ul className={styles.projectList}>
                {projects.map((proj, i) => (
                  <li key={i} className={styles.projectCard} data-reveal>
                    <h3 className={styles.projectName}>{proj.name}</h3>
                    <p className={styles.projectDesc}>{proj.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="skills" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                Competencies
              </h2>
              <div className={styles.skillsGrid} data-reveal>
                <div className={styles.skillsBlock}>
                  <h3 className={styles.skillsSubtitle}>
                    Programming languages
                  </h3>
                  <p className={styles.skillsText}>
                    {skills.languages.join(", ")}
                  </p>
                </div>
                <div className={styles.skillsBlock}>
                  <h3 className={styles.skillsSubtitle}>
                    Frameworks & libraries
                  </h3>
                  <p className={styles.skillsText}>{skills.frameworks}</p>
                </div>
                <div className={styles.skillsBlock}>
                  <h3 className={styles.skillsSubtitle}>Tools & platforms</h3>
                  <p className={styles.skillsText}>{skills.tools}</p>
                </div>
              </div>
            </div>
          </section>

          <section id="education" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                Education & languages
              </h2>
              <div className={styles.eduGrid}>
                <div className={styles.eduBlock} data-reveal>
                  <h3 className={styles.skillsSubtitle}>Academic background</h3>
                  {education.map((e, i) => (
                    <div key={i} className={styles.eduItem}>
                      <strong>{e.school}</strong>
                      <span>{e.degree}</span>
                      <time>{e.period}</time>
                    </div>
                  ))}
                </div>
                <div className={styles.eduBlock} data-reveal>
                  <h3 className={styles.skillsSubtitle}>Languages</h3>
                  <ul className={styles.langList}>
                    {languages.map((l, i) => (
                      <li key={i}>
                        <span className={styles.langName}>{l.lang}</span>
                        <span className={styles.langLevel}>{l.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle} data-reveal>
                Contact
              </h2>
              <div className={styles.contactGrid} data-reveal>
                <a
                  href="mailto:nhatave10@gmail.com"
                  className={styles.contactLink}
                >
                  nhatave10@gmail.com
                </a>
                <a href="tel:+258849448994" className={styles.contactLink}>
                  +258 849 448 994
                </a>
                <a
                  href="https://github.com/Nercio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  github.com/Nercio
                </a>
                <a
                  href="https://nercionhatave.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  nercionhatave.vercel.app
                </a>
                <a
                  href="https://www.linkedin.com/in/nercio-nhatave/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  linkedin.com/in/nercio-nhatave
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.container}>
            <p className={styles.footerText}>
              © {new Date().getFullYear()} Nércio Nordino Nhatave. Built with
              Next.js.
            </p>
          </div>
        </footer>
      </div>
    </RevealProvider>
  );
}
