"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  Code2,
  Download,
  Github,
  GraduationCap,
  Home as HomeIcon,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MeshBackground } from "@/components/mesh-background";
import { ProfilePhoto } from "@/components/profile-photo";
import { SkillIcon } from "@/components/skill-icon";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  activities,
  certifications,
  education,
  profile,
  projects,
  skills,
  softSkills,
} from "@/lib/data";

const fade = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "journey", label: "Education", href: "#journey" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
      if (window.scrollY < 80) setActiveSection("home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observedIds = [
      ...navItems.map((item) => item.id),
      "activities",
    ];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -52% 0px", threshold: [0.05, 0.2, 0.45] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: `${projects.length}+`, label: "Projects", href: "#projects" },
    { value: `${certifications.length}+`, label: "Certificates", href: "#certifications" },
    { value: `${activities.length}+`, label: "Activities", href: "#activities" },
  ];

  const dockItems = [
    { id: "home", label: "Home", href: "#home", icon: HomeIcon },
    { id: "about", label: "About", href: "#about", icon: User },
    { id: "projects", label: "Projects", href: "#projects", icon: Code2, badge: projects.length },
    { id: "certifications", label: "Awards", href: "#certifications", icon: Award },
    { id: "contact", label: "Contact", href: "#contact", icon: Mail },
  ];

  return (
    <main>
      <MeshBackground />

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ramya Arjunan Home">
          <span className="brand-badge">{profile.initials}</span>
          <span className="brand-title">{profile.name}</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? "active" : undefined}
              onClick={() => {
                setActiveSection(item.id);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <button
            className="icon-button mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={fade}
          transition={{ duration: 0.55 }}
        >
          <div className="welcome-pill">
            <span aria-hidden="true">👋</span> Welcome to my portfolio
          </div>

          <h1>
            <span className="hero-greeting">Hi, I&apos;m</span>
            <span className="hero-name">{profile.name}.</span>
          </h1>

          <p className="hero-intro">
            I build practical web applications with thoughtful interfaces and Python-powered
            backends. Currently pursuing my <strong>M.Sc in Computer Science</strong> at PSG
            College of Arts &amp; Science, Coimbatore.
          </p>

          <div className="hero-stats">
            {stats.map((stat) => (
              <a key={stat.label} href={stat.href} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </a>
            ))}
          </div>

          <div className="hero-buttons">
            <a className="button button-primary" href="#projects">
              View Projects <ArrowRight size={17} />
            </a>
            <a className="button button-ghost" href="/Ramya-Arjunan-Resume.pdf" download>
              <Download size={16} /> Download Resume
            </a>
            <a className="button button-ghost" href="#contact">
              <Mail size={16} /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <ProfilePhoto />
        </motion.div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="about-grid">
          <div className="about-story">
            <div className="section-kicker">MY STORY</div>
            <h2>
              Building Practical Apps with{" "}
              <span className="gradient-text">Thoughtful Interfaces</span>
            </h2>
            <p>
              I&apos;m <strong>{profile.name}</strong>, a developer based in Pudukkottai, currently
              pursuing an <strong>M.Sc in Computer Science</strong> at PSG College of Arts &amp;
              Science. My interests include full-stack development, Python applications, and clean
              UI/UX design.
            </p>
            <p>
              My academic work includes a QR-based Student Attendance Management System with OTP
              and GPS validation, and a Student Record Management System built with Python,
              Django, and SQL databases. I enjoy connecting useful functionality with clear,
              intuitive visual design.
            </p>
            <div className="about-buttons">
              <a className="button button-primary" href="/Ramya-Arjunan-Resume.pdf" download>
                <Download size={16} /> Download Resume
              </a>
              <a
                className="button button-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub Profile
              </a>
            </div>
          </div>

          <div className="about-focus-card">
            <div className="focus-card-head">
              <span className="focus-location">
                <MapPin size={15} /> {profile.location}
              </span>
              <span className="focus-status">
                <i aria-hidden="true" /> Open to Work
              </span>
            </div>

            <div className="focus-pillars">
              <div className="focus-item">
                <span className="focus-icon">
                  <Sparkles size={18} />
                </span>
                <div>
                  <b>01 · Problem Solver</b>
                  <p>Turning academic and real-world requirements into structured web solutions.</p>
                </div>
              </div>
              <div className="focus-item">
                <span className="focus-icon">
                  <Layers size={18} />
                </span>
                <div>
                  <b>02 · Full-Stack Builder</b>
                  <p>Working across responsive frontends, Django REST APIs, and SQL databases.</p>
                </div>
              </div>
              <div className="focus-item">
                <span className="focus-icon">
                  <Code2 size={18} />
                </span>
                <div>
                  <b>03 · Continuous Learner</b>
                  <p>Growing every day through new frameworks, certifications, and team projects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="skills-header">
          <h2>Skills</h2>
          <p>
            Here are the technologies and tools I have been working with to build practical
            web applications.
          </p>
        </div>

        <div className="skills-grid">
          {["Programming", "Web development", "Databases", "Tools"].map((group) => (
            <motion.div className="skill-card" key={group} whileHover={{ y: -4 }}>
              <h3>{group}</h3>
              <div className="skill-pills">
                {skills
                  .filter((s) => s.group === group)
                  .map((skill) => (
                    <div className="skill-chip" key={skill.name}>
                      <SkillIcon name={skill.name} />
                      <span>{skill.name}</span>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="soft-skills">
          <span>ALSO BRINGING</span>
          {softSkills.map((skill) => (
            <b key={skill}>{skill}</b>
          ))}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-center-header">
          <h2>Projects</h2>
          <p>
            Academic projects where I applied full-stack concepts to solve practical problems.
          </p>
        </div>

        <div className="showcase-grid">
          {projects.map((project, index) => (
            <motion.article
              className="showcase-card"
              key={project.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={fade}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="card-meta-pill">
                PROJECT {project.number} · {project.category}
              </div>
              <h3>{project.title}</h3>
              <p className="showcase-desc">{project.description}</p>

              <div className="showcase-highlights">
                {project.highlights.map((point) => (
                  <span key={point}>
                    <Check size={14} />
                    {point}
                  </span>
                ))}
              </div>

              <div className="skill-pills">
                {project.stack.map((tag) => (
                  <div className="skill-chip" key={tag}>
                    <SkillIcon name={tag} />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <div className="section-center-header">
          <h2>Education</h2>
          <p>
            My academic foundation in Computer Science and continuous technical growth.
          </p>
        </div>

        <div className="showcase-grid">
          {education.map((item, index) => (
            <motion.article
              className="showcase-card"
              key={item.degree}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={fade}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="card-meta-pill">{item.period}</div>
              <h3>{item.degree}</h3>
              <p className="showcase-desc">{item.institution}</p>

              <div className="edu-chips">
                <div className="skill-chip">
                  <span
                    className="skill-badge-icon"
                    style={{ background: "var(--pill-bg)", color: "var(--blue)" }}
                  >
                    <GraduationCap size={16} />
                  </span>
                  <span>Score: {item.score}</span>
                </div>
                <div className="skill-pills">
                  <div className="skill-chip">
                    <span
                      className="skill-badge-icon"
                      style={{ background: "var(--pill-bg)", color: "var(--navy)" }}
                    >
                      <Calendar size={16} />
                    </span>
                    <span>{item.period}</span>
                  </div>
                  <div className="skill-chip">
                    <span
                      className="skill-badge-icon"
                      style={{ background: "var(--pill-bg)", color: "var(--sky)" }}
                    >
                      <MapPin size={16} />
                    </span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-wrap certifications-section" id="certifications">
        <div className="section-center-header">
          <h2>Certifications</h2>
          <p>
            Verified courses and technical certifications completed alongside my degree.
          </p>
        </div>

        <div className="showcase-grid">
          {certifications.map((cert, index) => (
            <motion.article
              className="showcase-card"
              key={cert.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={fade}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="card-meta-pill">VERIFIED CREDENTIAL</div>
              <h3>{cert.name}</h3>
              <p className="showcase-desc">
                Issued by {cert.issuer} in {cert.year}
              </p>

              <div className="skill-pills">
                <div className="skill-chip">
                  <span
                    className="skill-badge-icon"
                    style={{ background: "var(--pill-bg)", color: "var(--blue)" }}
                  >
                    <ShieldCheck size={16} />
                  </span>
                  <span>{cert.issuer}</span>
                </div>
                <div className="skill-chip">
                  <span
                    className="skill-badge-icon"
                    style={{ background: "var(--pill-bg)", color: "var(--navy)" }}
                  >
                    <Award size={16} />
                  </span>
                  <span>{cert.year}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-wrap activities-section" id="activities">
        <div className="section-center-header">
          <h2>Activities &amp; Leadership</h2>
          <p>
            Leadership, participation, and collaboration beyond coursework and code.
          </p>
        </div>

        <div className="showcase-grid">
          {activities.map((activity, i) => (
            <motion.article
              className="showcase-card"
              key={activity.role}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={fade}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="card-meta-pill">ROLE 0{i + 1}</div>
              <h3>{activity.role}</h3>
              <p className="showcase-desc">{activity.detail}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap">
          <div className="section-center-header">
            <h2>Reach Out Directly</h2>
            <p>
              Feel free to connect for entry-level opportunities, collaborations, or software
              development roles.
            </p>
          </div>

          <div className="reach-grid">
            <a className="reach-card" href={`tel:${profile.phone.replaceAll(" ", "")}`}>
              <span className="reach-icon" style={{ background: "#10b981" }}>
                <Phone size={20} />
              </span>
              <div className="reach-copy">
                <small>Phone</small>
                <b>{profile.phone}</b>
              </div>
              <ArrowUpRight size={17} className="reach-arrow" />
            </a>

            <a className="reach-card" href={`mailto:${profile.email}`}>
              <span className="reach-icon" style={{ background: "#2563eb" }}>
                <Mail size={20} />
              </span>
              <div className="reach-copy">
                <small>Email</small>
                <b>{profile.email}</b>
              </div>
              <ArrowUpRight size={17} className="reach-arrow" />
            </a>

            <a
              className="reach-card"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="reach-icon" style={{ background: "#0a66c2" }}>
                <Linkedin size={20} />
              </span>
              <div className="reach-copy">
                <small>LinkedIn</small>
                <b>linkedin.com/in/ramya-arjunan-052551292</b>
              </div>
              <ArrowUpRight size={17} className="reach-arrow" />
            </a>

            <a
              className="reach-card"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="reach-icon" style={{ background: "#10348c" }}>
                <Github size={20} />
              </span>
              <div className="reach-copy">
                <small>GitHub</small>
                <b>github.com/Ramya110204</b>
              </div>
              <ArrowUpRight size={17} className="reach-arrow" />
            </a>

            <a
              className="reach-card"
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
            >
              <span className="reach-icon" style={{ background: "#f59e0b" }}>
                <Code2 size={20} />
              </span>
              <div className="reach-copy">
                <small>LeetCode</small>
                <b>leetcode.com/u/2004RAMYA</b>
              </div>
              <ArrowUpRight size={17} className="reach-arrow" />
            </a>

            <div className="reach-card static">
              <span className="reach-icon" style={{ background: "#0284c7" }}>
                <MapPin size={20} />
              </span>
              <div className="reach-copy">
                <small>Location</small>
                <b>{profile.location}</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-badge small">{profile.initials}</span>
          <span>
            RAMYA <small>PORTFOLIO</small>
          </span>
        </a>
        <span>
          Designed &amp; built with care · © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>
      </footer>

      {showTop && (
        <a
          href="#home"
          className="scroll-top-fab"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </a>
      )}

      <nav className="bottom-dock" aria-label="Quick navigation">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={isActive ? "dock-item active" : "dock-item"}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="dock-icon">
                <Icon size={18} />
                {item.badge !== undefined && <em className="dock-badge">{item.badge}</em>}
              </span>
              <span className="dock-label">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </main>
  );
}
