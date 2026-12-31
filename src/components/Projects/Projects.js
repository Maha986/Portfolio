import React from "react";
import ProjectCard from "./ProjectCards";
import "./Projects.css";

const inclusense = {
  title: "Inclusense — an accessibility widget",
  languages: "Next.js · Node.js · MongoDB",
  description:
    "Site owners can add reading controls with one line of code. Visitors can resize text, increase contrast or listen to the page.",
  liveLink: "https://inclusense.eu/",
  role: "I worked on the frontend as part of Radium’s in-house team.",
  video: "inclusense",
};

const WORK = [
  {
    title: "Radium — the agency's own site",
    languages: "Next.js · Node.js · MongoDB",
    description:
      "The studio's own site — case studies, service pages, and the brand story for a digital agency working with clients like Canon Europe.",
    role: "I build and maintain the agency site with the frontend team.",
    liveLink: "https://frontend.radiumagency.com/",
  },
  {
    title: "iDonatio — a giving platform",
    languages: "Bootstrap Studio · HTML · CSS",
    description:
      "A web portal for charities, religious organizations, and individuals to manage incoming donations, paired with a donor-facing app for secure giving, automated Gift Aid claims, and real-time tracking.",
    liveLink: "https://www.idonatio.com/",
    video: "iDonatio",
  },
  {
    title: "UniVision — university selection, simplified",
    languages: "Bootstrap Studio · HTML · CSS",
    description:
      "An EdTech platform helping high-school students and their counselors compare 2,500+ universities, build watchlists, and get personalized recommendations, with an AI essay grader and a counselor-facing chatbot.",
    liveLink: "https://univision.hk/",
    video: "Univision",
  },
  {
    title: "Tracker — BCBA fieldwork documentation",
    languages: "React",
    description:
      "A documentation tool for Board Certified Behavior Analysts and their trainees, built to simplify BACB-compliant fieldwork tracking and keep the required seven years of records organized and secure.",
    instagram: "https://www.instagram.com/supervision_tracker/reels/",
    video: "tracker-fieldwork",
  },
  {
    title: "Metanoia — a Web3 community platform",
    languages: "React",
    description:
      "The frontend for an NFT-driven Web3 community brand, pairing a token-gated member experience with the kind of visual polish more commonly seen on traditional consumer products.",
    instagram: "https://www.instagram.com/metanoiacountry/",
    video: "metanoia-2",
  },
  {
    title: "Admin Dashboard",
    languages: "React",
    description:
      "An internal admin dashboard for managing users, content, and day-to-day operations.",
    video: "Admin",
  },
];

const cloud = {
  title: "Cloud3 — decentralized file storage",
  languages: "React · Node.js · Tailwind CSS · Sequelize (MySQL) · IPFS · Blockchain",
  description:
    "A storage platform that enhances the privacy and availability of user data by storing it in encrypted form on IPFS and logging metadata on the blockchain, with a companion browser extension for key management.",
  video: "cloud3",
};

const PERSONAL = [
  {
    title: "ProProgrammer — a full-stack learning platform",
    languages: "PHP · HTML · CSS · jQuery · MySQL",
    description:
      "A versatile web application with programming tutorials in written and video format, quizzes, assignments and certifications, chat, a note-keeping system, and an online library.",
    video: "proprogrammer",
    ghlink: "https://github.com/Maha986/ProProgrammers/",
  },
  {
    title: "Attire — a clothing e-commerce site",
    languages: "React · Material UI",
    description:
      "A complete, responsive UI for an online shopping experience — built with React and Material UI, focused on usability and visual polish across devices.",
    video: "attire",
    ghlink: "https://github.com/Maha986/The-Attire",
  },
  {
    title: "NoteWise — a note management solution",
    languages: "React · Bootstrap · Node.js · MongoDB",
    description:
      "A full-stack MERN platform for managing notes on the cloud, letting users create, update, and organize their notes without the hassle of local storage.",
    video: "notewise",
    ghlink: "https://github.com/Maha986/iNotebook",
  },
];

function Gallery({ heading, projects }) {
  return (
    <section>
      <h2 className="eyebrow">{heading}</h2>
      <div className="work-grid">
        {projects.map(project => <ProjectCard key={project.title} {...project} />)}
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <main className="section portfolio">
      <header>
        <div className="eyebrow">Selected work</div>
        <h1 className="section-title">Frontend engineering <em>in practice</em></h1>
        <p className="chapter-desc">
          I’m Maha Javed, a software engineer at Radium. I build React and Next.js
          interfaces, from shared components for Canon to tools that help people read the web.
        </p>
        <a className="text-link" href="#contact">Discuss a project ↓</a>
      </header>
      <section>
        <h2 className="eyebrow">Featured work</h2>
        <article className="work-feature canon">
          <div>
            <div className="work-stack">Radium · Storybook · Accessibility</div>
            <h3 className="chapter-title">Canon — one design system across departments</h3>
            <p className="chapter-desc">
              Teams building different internal tools need familiar controls that work
              consistently across products.
            </p>
          </div>
          <div>
            <strong>My role</strong>
            <p className="chapter-desc">
              I help build and maintain Canon’s shared design system. I prototype
              components in Storybook and check their accessibility before teams
              use them in their interfaces.
            </p>
          </div>
        </article>
        <ProjectCard {...inclusense} featured />
        <ProjectCard {...cloud} featured role="I built Cloud3 as a personal full-stack project using React and Node.js." />
      </section>
      <Gallery heading="More agency and client work" projects={WORK} />
      <Gallery heading="Personal projects" projects={PERSONAL} />
      <section id="contact">
        <div className="eyebrow">Work with me</div>
        <h2 className="section-title">What do you want to <em>improve?</em></h2>
        <p className="chapter-desc">
          I can help shoppers browse your store on mobile, speed up a slow website,
          or build accessible React components your team can reuse.
        </p>
        <p className="chapter-desc">Send me your site and one thing your customers find difficult, or tell me about an open engineering role.</p>
        <div className="chapter-links">
          <a className="text-link" href="mailto:mahajaved986@gmail.com">mahajaved986@gmail.com ↗</a>
          <a className="text-link" href="https://www.linkedin.com/in/maha-javed">LinkedIn ↗</a>
        </div>
      </section>
    </main>
  );
}
