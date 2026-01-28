import { useState } from 'react'
import './App.css'

function App() {
  const [showSkills, setShowSkills] = useState({})

  const toggleSkill = (title) => {
    setShowSkills(prev => ({
      ...prev,
      [title]: !prev[title]
    }))
  }

  const experienceData = [
    {
      date: 'Oct 2023 - present',
      title: (
        <span>
          Backend Engineer
          <br />
          Block (Cash App)
        </span>
      ),
      description: (
        <ul>
          <li>
            Partner closely with product managers, designers, engineers, and business leads to scope, design, and build new products & features
          </li>
          <li>
            Work on impactful, multi-team projects that cross Engineering team boundaries
          </li>
          <li>
            Lead important technical, design, and product discussions with leaders across the company
          </li>
          <li>
            Hold teammates—and myself—to high engineering standards
          </li>
          <li>
            Build financial technologies that serve people from all walks of life
          </li>
          <li>
            Navigate regulations in moving money from one place to another to enable secure and seamless money transfers
          </li>
        </ul>
      ),
    },
    {
      date: 'May 2022 - Sep 2022',
      title: (
        <span>
          Mobile Developer Intern
          <br />
          Royal Bank of Canada
        </span>
      ),
      description: (
        <ul>
          <li>
            Developed the Wealth Management banking application allowing
            customers to manage investments, utilizing Kotlin for Android and
            Swift for iOS applications.
          </li>
          <li>
            Collaborated with team members through SCRUM events, code reviews,
            and Git version control to deliver a robust user experience handling
            15 million USD per month in cheque deposits
          </li>
        </ul>
      ),
    },
    {
      date: 'Sep 2021 - Apr 2022',
      title: (
        <span>
          Full Stack Web Developer Intern
          <br /> Royal Bank of Canada
        </span>
      ),
      description: (
        <ul>
          <li>
            Developed the banking web application using Javascript + Angular for
            the front end, and Node + Java/Springboot for the backend.
          </li>
          <li>
            Identified and resolved urgent bugs affecting the client experience
            through defect tracking.
          </li>
        </ul>
      ),
    },
    {
      date: 'May 2021 - Aug 2021',
      title: (
        <span>
          Full Stack Engineer Intern
          <br />
          RemBRAINdt
        </span>
      ),
      description: (
        <ul>
          <li>
            Drove strategy towards modern programming languages and libraries
            through data driven decisions, improving average application speed
            by 37%, and a consensus in improved customer satisfaction
          </li>
          <li>
            Launched MVP in 6 months by turning ideas into actionable plans
            through leading sprints, prioritization, assessing progress, risk
            management, and design sessions.
          </li>
        </ul>
      ),
    },
    {
      date: 'Sept 2019 - Apr 2021',
      title: (
        <span>
          Software UI Lead
          <br />
          Relectric Car
        </span>
      ),
      description: (
        <ul>
          <li>
            Founding team member and Software Lead. Led and collaborated with 6
            engineers to build a responsive dashboard for an electric converted
            car from design to MVP.
          </li>
          <li>
            Implemented Agile methods to lead the team, planned system design
            sessions, and coordinated communications across cross functional
            teams.
          </li>
          <li>
            Implemented a migration from Python to Javascript, improving speed
            and hardware compatibility.
          </li>
        </ul>
      ),
    },
  ]

  const educationData = [
    {
      title: 'Bachelor in Software Engineering',
      content: 'Minor in Biomedical Engineering',
      date: 'Apr 2023',
    },
    {
      title: 'Foundations of Project Management',
      content: 'Issued by Google via Coursera',
      date: 'Mar 2023',
    },
    {
      title: 'Blockchain Builder',
      content: 'Bootcamp issued by NEAR',
      date: '2021',
    },
  ]

  const skillsData = [
    {
      title: 'Product Management',
      description: (
        <ul>
          <li>Kanban + Jira</li>
          <li>Agile Methodologies</li>
          <li>Data Analysis</li>
          <li>Market Research</li>
          <li>Product Roadmapping</li>
          <li>Product Analytics</li>
          <li>Communication</li>
        </ul>
      ),
    },
    {
      title: 'Software Development',
      description: (
        <ul>
          <li>Javascript + Typescript</li>
          <li>React + Angular</li>
          <li>HTML/CSS</li>
          <li>Swift</li>
          <li>Kotlin</li>
          <li>Java</li>
          <li>C/C++</li>
          <li>Python</li>
        </ul>
      ),
    },
    {
      title: 'UI/UX',
      description: (
        <ul>
          <li>Figma</li>
          <li>Adobe Suite (Photoshop, Illustrator)</li>
          <li>User Centered Design</li>
          <li>Design Principles</li>
          <li>Creativity and Eye for Design</li>
        </ul>
      ),
    },
  ]

  const projectData = [
    {
      title: 'Visualization Platform',
      description:
        'As a product manager and engineer, I collaborated with 4 engineers to build a full stack aggregration and visualization project from scratch, achieving adoption by sponsored company to be used by 100+ employees and local hospitals. Set up regular stakeholder meetings to align project mission and goals. Led Agile sprint planning, retrospectives, and monitored Jira board to track team progress and timeline. Also led API design sessions, clarifying requirements amongst the cross functional. Developed the front end application using Typescript and React. [2023]',
      link: 'https://www.circlecvi.com',
    },
    {
      title: 'This Website',
      description:
        'This website is developed using Javascript, HTML/CSS, and React. A personal project to act as a portfolio that showcases my skills, experience, and recent works. I took the initiative to create my own website to improve my web development skills and encourage constant growth. [2023]',
      link: 'http://chanelle.me',
    },
    {
      title: 'Spacestagram',
      description:
        'An application that consumes NASA\'s API to retrieve their photos of the day. You can infinitely browse through photos, read the background about it, "like" your favourite images to add it to your collection, and share the images with friends! Need to take a coffee break from scrolling through space? Go ahead, this application utilizes browser caching to save your favourite images even if you leave the page. [2022]',
      link: 'https://b4yc.github.io/spacestagram/',
    },
    {
      title: 'NearFunding',
      description:
        'Developed a full stack crowdfunding application built on the NEAR block-chain protocol to exchange cryptocurrency. Developed and deployed smart contracts written in AssemblyScript to allow linking of wallets to the application and securely transfer NEAR coins between wallets. [2022]',
      link: 'https://github.com/b4yc/nearfunding',
    },
    {
      title: 'Shoppies',
      description:
        "Web app that searches the OMDB API for movies for a voting competition. It allows you to save up to 5 of your favourite movies that you'd like to nominate. This app utilizes cookies to store the state of the application in case the user would like to return. [2021]",
      link: 'http://b4yc.github.io/shoppies',
    },
  ]

  return (
    <div className="app">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="logo">
          <a href="#intro">Chanelle Cheung</a>
        </div>
        <div className="social-links">
          <a
            href="https://ca.linkedin.com/in/chanellec"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/b4yc"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            Github
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        {/* Intro Section */}
        <section id="intro" className="intro-section">
          <div className="intro">
            A software engineer building products with impact, creating experiences,
            and achieving value driven results.
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
     
          <div className="about">
          Passionate about building thoughtful, end-to-end product experiences. With a strong backend foundation in large-scale, reliable systems for financial platforms, I enjoy working across the stack—from data and APIs to user-facing interfaces. I care about performance, clarity, and reliability at every layer, and I like turning complex systems into products that feel simple, fast, and dependable to use.

          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="experience-section">
          <div className="container">
            <div className="section-title">Experience</div>
            {experienceData.map((experience, index) => (
              <div key={index} className="experience-item">
                <div className="duration">{experience.date}</div>
                <div className="title">{experience.title}</div>
                <div className="description">{experience.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="education-section">
          <div className="container">
            <div className="section-title">Education</div>
            <div className="education-container">
              {educationData.map((education, index) => (
                <div key={index} className="education-item">
                  <div className="education-title">{education.title}</div>
                  <br />
                  <div className="education-date">{education.date}</div>
                  <div>{education.content}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="skills-section">
          <div className="skills-container">
            <div className="section-title">Specialties</div>
            <div className="accordion">
              {skillsData.map((skill, index) => (
                <div key={index} className="accordion-item">
                  <div
                    onClick={() => toggleSkill(skill.title)}
                    className="accordion-title"
                  >
                    <div>{skill.title}</div>
                    <div>{showSkills[skill.title] ? '-' : '+'}</div>
                  </div>
                  {showSkills[skill.title] && (
                    <div className="accordion-content">
                      <p>{skill.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="projects-section">
          <div className="container">
            <div className="section-title">Notable</div>
            {projectData.map((project, index) => (
              <div key={index} className="project-container">
                <div className="project-index">{String(index + 1).padStart(2, '0')}</div>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <div className="project-title">{project.title}</div>
                </a>
                <div className="project-content">{project.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="footer">
            <a href="mailto:chanellebayleec@gmail.com">Get in Touch.</a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
