
import "./App.css";

const skills = [
  {
    title: "Programming",
    items: ["Java", "JavaScript", "SQL", "Data Structures & Algorithms", "OOP"],
  },
  {
    title: "Backend Development",
    items: ["Spring Boot", "Spring Data JPA", "REST APIs", "Hibernate", "JWT"],
  },
  {
    title: "Frontend Development",
    items: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Cybersecurity & Blockchain",
    items: ["Cryptography", "TCP/IP", "OSI Model", "Hyperledger Fabric", "Bitcoin"],
  },
  {
    title: "AI & Tools",
    items: ["Generative AI", "LLMs", "RAG", "Git", "GitHub", "MySQL", "VS Code"],
  },
  {
    title: "DevOps & Scripting",
    items: ["Linux", "Shell Scripting", "Command Line"],
  },
];

const projects = [
  {
    number: "01",
    name: "Course Management & Certification System",
    description:
      "A backend-focused application for managing courses and certifications, built with Java and Spring technologies.",
    tech: ["Java", "Spring Boot", "REST APIs", "JPA", "Hibernate", "JWT", "MySQL"],
    github: "https://github.com/sinchancodes28/Course-Certification-Manager",
  },
  {
    number: "02",
    name: "EHR System Using Blockchain",
    description:
      "An electronic health record project exploring blockchain-based data management using Hyperledger Fabric.",
    tech: ["Hyperledger Fabric", "JavaScript", "Chaincode"],
    github: "https://github.com/sinchancodes28/EHR-Hyperledger-Fabric-Project",
  },
  {
    number: "03",
    name: "Enterprise Learning Platform",
    description:
      "A learning platform project involving backend technologies, data persistence and API development.",
    tech: ["Spring Data JPA", "Hibernate", "MySQL", "REST APIs"],
    github: "https://github.com/sinchancodes28/Enterprise-Learning-Platform",
  },
  {
    number: "04",
    name: "Sign Language Detection System",
    description:
      "A computer vision-based system that detects and recognizes sign language gestures to support accessible communication.",
    tech: ["Python", "OpenCV", "MediaPipe", "Machine Learning"],
    github: "https://github.com/sinchancodes28/Sign-language-detector",
  },
];

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home">
          SJ<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-contact" href="mailto:sinchanjain28@gmail.com">
          Let's Talk ↗
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>
              Sinchan <span>Jain.</span>
            </h1>
            <h2>Software Developer</h2>

            <p className="hero-description">
              I enjoy building practical software solutions and exploring
              the intersection of backend development, cybersecurity,
              blockchain and artificial intelligence.
            </p>

            <div className="hero-buttons">
              <a className="primary-button" href="#projects">
                Explore My Work ↗
              </a>
              <a
                className="secondary-button"
                href="mailto:sinchanjain28@gmail.com"
              >
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/sinchancodes28"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://leetcode.com/u/_sinchan28/"
                target="_blank"
                rel="noreferrer"
              >
                LeetCode ↗
              </a>
              <a
                href="https://www.linkedin.com/in/sinchan-jain-180890350/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="image-decoration"></div>
            <img
              className="profile-image"
              src="/profile.jpeg"
              alt="Sinchan Jain"
            />
            <div className="image-caption">
              <span className="status-dot"></span>
              Open to opportunities
            </div>
          </div>

          <div className="hero-watermark">SJ</div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              A little about <span>me.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I'm a Computer Science student based in Bhopal, Madhya Pradesh,
              interested in software development and emerging technologies.
              My technical foundation includes Java, backend development,
              databases and problem solving.
            </p>

            <p>
              I have worked on projects involving Spring Boot and
              Hyperledger Fabric. I am also developing my understanding
              of Linux and Shell Scripting for DevOps, while strengthening
              my knowledge of system administration and automation.
              I enjoy learning by building and improving my technical
              skills through consistent practice.
            </p>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>
              Technical <span>skills.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>
              Projects I've <span>built.</span>
            </h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="skill-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  className="text-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project ↗
                </a>
              </article>
            ))}
          </div>

          <a
            className="text-link"
            href="https://github.com/sinchancodes28"
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub for more ↗
          </a>
        </section>

        <section className="certifications section">
          <div className="section-heading">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>
              Certifications & <span>learning.</span>
            </h2>
          </div>

          <div className="certification-list">
            <p>Core Java Certification — MANIT Bhopal</p>
            <p>Introduction to Modern AI — Cisco</p>
            <p>Introduction to IoT — Cisco</p>
          </div>
        </section>

        <section className="contact section" id="contact">
          <p className="eyebrow">HAVE AN OPPORTUNITY?</p>

          <h2>
            Let's build something <span>meaningful.</span>
          </h2>

          <p>
            Interested in software development opportunities, internships
            and collaborations. Feel free to get in touch.
          </p>

          <a
            className="primary-button"
            href="mailto:sinchanjain28@gmail.com"
          >
            Email Me ↗
          </a>

          <a
            className="email-address"
            href="mailto:sinchanjain28@gmail.com"
          >
            sinchanjain28@gmail.com
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sinchan Jain</p>

        <div>
          <a
            href="https://github.com/sinchancodes28"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://leetcode.com/u/_sinchan28/"
            target="_blank"
            rel="noreferrer"
          >
            LeetCode
          </a>

          <a
            href="https://www.linkedin.com/in/sinchan-jain-180890350/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

