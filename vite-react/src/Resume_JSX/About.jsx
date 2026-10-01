import '../Resume_CSS/About.css';

import React, {
  useRef,
  useState,
} from 'react';

import Antigravity from '../assets/Antigravity.png';
import AWS from '../assets/AWS.png';
import Bar1 from '../assets/Bar1.png';
import ChatGPT from '../assets/ChatGPT.png';
import Claude from '../assets/Claude.png';
import Cursor from '../assets/Cursor.png';
import Dart from '../assets/Dart.png';
import Deepseek from '../assets/Deepseek.png';
import Figma from '../assets/Figma.png';
import Firebase from '../assets/Firebase.png';
import Flutter from '../assets/Flutter.png';
import GoogleCloud from '../assets/G_Cloud.png';
import Gemini from '../assets/Gemini.png';
import Git from '../assets/Git.png';
import Github from '../assets/Github.png';
import GithubCopilot from '../assets/Github_  Copilot.png';
import Gitlab from '../assets/Gitlab.png';
import HTML_CSS from '../assets/HTML_CSS.png';
import Illustrator from '../assets/Illustrator.png';
import int1 from '../assets/int1.jpg';
import int2 from '../assets/int2.jpg';
import intern1 from '../assets/intern1.jpg';
import intern2 from '../assets/intern2.jpg';
import intern3 from '../assets/intern3.jpg';
import intern4 from '../assets/intern4.jpg';
import Java from '../assets/java.png';
import JavaScript from '../assets/JS.png';
import Laravel from '../assets/Laravel.png';
import logo_de_salitran from '../assets/logo_de_salitran.jpg';
import MyPhoto1 from '../assets/MyPhoto1.jpg';
import MyPhoto2 from '../assets/MyPhoto2.jpg';
import MyPhoto3 from '../assets/MyPhoto3.jpg';
import MyPhoto4 from '../assets/MyPhoto4.jpg';
import MySQL from '../assets/MySQL.png';
import Netlify from '../assets/Netlify.png';
import NodeJS from '../assets/NodeJS.png';
import NU_shield from '../assets/NU_shield.png';
import Photoshop from '../assets/Photoshop.png';
import PHP from '../assets/Php.png';
import PMI from '../assets/PMI.png';
import Python from '../assets/Python.png';
import ReactJS from '../assets/ReactJS.png';
import RibbonLeft from '../assets/ribbon1.png';
import RibbonRight from '../assets/ribbon2.png';
import scroll3 from '../assets/scroll3.png';
import scroll4 from '../assets/scroll4.png';
import scroll6 from '../assets/scroll6.png';
import scroll7 from '../assets/scroll7.png';
import Scroll from '../assets/scroll8.png';
import Supabase from '../assets/Supabase.png';
import tarp from '../assets/tarp.jpg';
import TQ from '../assets/TQ.png';
import TypeScript from '../assets/TS.png';
import VScode from '../assets/VScode.png';
import XAMPP from '../assets/XAMPP.png';

const techGroups = [
  {
    id: 'languages', title: 'Programming Languages & Web Technologies',
    items: [
      { name: 'HTML / CSS', icon: HTML_CSS }, { name: 'Java', icon: Java },
      { name: 'JavaScript', icon: JavaScript }, { name: 'TypeScript', icon: TypeScript },
      { name: 'Python', icon: Python }, { name: 'PHP', icon: PHP },
      { name: 'Dart', icon: Dart },
    ],
  },
  {
    id: 'frameworks', title: 'Frameworks & Runtime',
    items: [
      { name: 'Flutter', icon: Flutter }, { name: 'Laravel', icon: Laravel },
      { name: 'Node.js', icon: NodeJS }, { name: 'React', icon: ReactJS },
    ],
  },
  {
    id: 'platforms', title: 'Databases & Cloud Platforms',
    items: [
      { name: 'Firebase', icon: Firebase }, { name: 'MySQL', icon: MySQL },
      { name: 'Supabase', icon: Supabase }, { name: 'AWS', icon: AWS },
      { name: 'Google Cloud', icon: GoogleCloud }, { name: 'Netlify', icon: Netlify },
    ],
  },
  {
    id: 'development-tools', title: 'Development Tools',
    items: [
      { name: 'Git', icon: Git }, { name: 'GitHub', icon: Github },
      { name: 'GitLab', icon: Gitlab }, { name: 'VS Code', icon: VScode },
      { name: 'XAMPP', icon: XAMPP },
    ],
  },
  {
    id: 'design', title: 'UI/UX & Design',
    items: [
      { name: 'Figma', icon: Figma }, { name: 'Adobe Photoshop', icon: Photoshop },
      { name: 'Adobe Illustrator', icon: Illustrator },
    ],
  },
  {
    id: 'ai-tools', title: 'AI Coding & Generative AI',
    items: [
      { name: 'Antigravity', icon: Antigravity }, { name: 'Cursor', icon: Cursor },
      { name: 'GitHub Copilot', icon: GithubCopilot }, { name: 'ChatGPT', icon: ChatGPT },
      { name: 'Claude', icon: Claude }, { name: 'Gemini', icon: Gemini },
      { name: 'DeepSeek', icon: Deepseek },
    ],
  },
];

const internshipPhotos = [
  { src: logo_de_salitran, alt: 'Colegio De Salitran logo' },
  { src: tarp, alt: 'School vision and mission tarpaulin design' },
  { src: int1, alt: 'Colegio De Salitran website home page' },
  { src: int2, alt: 'Colegio De Salitran website About page' },
];

const teamQuestPhotos = [
  { src: TQ, alt: 'TeamQuest Technology Inc. logo' },
  { src: intern1, alt: 'TeamQuest internship: email support work' },
  { src: intern2, alt: 'TeamQuest internship team' },
  { src: intern3, alt: 'TeamQuest IC programming training presentation' },
  { src: intern4, alt: 'TeamQuest video training module in CapCut' },
];

const galleryPhotos = [
  { src: MyPhoto1, alt: 'Formal portrait of Zenjee' },
  { src: MyPhoto2, alt: 'Zenjee at his graduation ceremony' },
  { src: MyPhoto3, alt: 'Zenjee holding his graduation award with a family member' },
  { src: MyPhoto4, alt: 'Zenjee in graduation attire with a family member' },
];

const About = () => {
  const viewerRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [activePhotos, setActivePhotos] = useState(internshipPhotos);
  const openPhoto = (index, photos = internshipPhotos) => {
    setActivePhotos(photos);
    setActivePhoto(index);
    viewerRef.current.showModal();
  };
  const changePhoto = (step) => {
    setActivePhoto((index) => (index + step + activePhotos.length) % activePhotos.length);
  };
  return (
    <section
      className="page-panel about-panel"
      aria-labelledby="about-heading"
      style={{
        "--title-scroll": `url(${scroll3})`,
        "--photo-scroll": `url(${scroll4})`,
        "--about-scrollbar-thumb": `url(${Bar1})`,
      }}
    >
      <header className="about-heading-row">
        <img className="about-title-ribbon about-title-ribbon--left" src={RibbonLeft} alt="" aria-hidden="true" draggable={false} />
        <h1 id="about-heading" className="about-title">About Me</h1>
        <img className="about-title-ribbon about-title-ribbon--right" src={RibbonRight} alt="" aria-hidden="true" draggable={false} />
      </header>
      <div className="about-card">
        <div className="about-gallery" aria-label="Photo gallery">
          {galleryPhotos.map((photo) => (
            <figure className="about-photo" key={photo.src}>
              <div className="about-photo-window">
                <img src={photo.src} alt={photo.alt} decoding="async" />
              </div>
            </figure>
          ))}
        </div>
        <article className="about-copy">
          <p className="about-text">
            My name is Zenjee Viel S. Borjal, and I hold a degree in Information
            Technology with a specialization in Mobile and Web Applications from
            National University - Dasmarinas. I have always been driven by an
            interest in tech and a strong work ethic. I take pride in being
            reliable and adaptable, ensuring that any task entrusted to me is
            carried out thoroughly. As a fresh graduate, I am confident in my
            capability to deliver results and create value for your company.
          </p>
        </article>
      </div>
      <section className="about-work" aria-labelledby="work-heading" style={{ '--work-scroll': `url(${scroll6})` }}>
        <header className="about-heading-row about-work-heading">
          <img className="about-title-ribbon about-title-ribbon--left" src={RibbonLeft} alt="" aria-hidden="true" />
          <h2 id="work-heading" className="about-title about-work-title">Work Experience</h2>
          <img className="about-title-ribbon about-title-ribbon--right" src={RibbonRight} alt="" aria-hidden="true" />
        </header>
        <div className="about-work-layout">
          <article className="about-work-description">
            <p>During my UI/UX Design internship at Colegio De Salitran Inc., I managed both print branding and digital interface design. Using Adobe Photoshop and Illustrator, I created large-format marketing assets such as enrollment banners, event tarpaulins, and ID templates to elevate the school’s visual identity. On the web side, I overhauled the site's UI/UX architecture using dynamic layouts and deployed interactive front-end components, including a contact form that improved user communication. Through this role, I learned to bridge visual design theory with technical implementation while maintaining brand consistency across different media. Ultimately, the experience strengthened my ability to translate user needs into clean, functional digital solutions that enhance engagement and balance aesthetics with practical execution.</p>
          </article>
          <div className="about-work-photos">
            <div className="about-work-stack" style={{ '--card-count': internshipPhotos.length }}>
              {internshipPhotos.map((photo, index) => (
                <button type="button" className="about-work-card" key={photo.src}
                  style={{ '--card-index': index }} onClick={() => openPhoto(index)}
                  aria-label={`Enlarge: ${photo.alt}`}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <p className="about-work-hint">Colegio De Salitran Inc</p>
          </div>
        </div>
        <div className="about-work-layout" role="group" aria-label="TeamQuest Technology Inc. internship">
          <article className="about-work-description">
            <p>During my Technical Support Internship at TeamQuest Technology Inc., I provided helpdesk support by guiding clients through account management, password recovery, and access troubleshooting. I also assisted clients with cloud collaboration by teaching Google Drive file organization, data migration workflows, and Google Forms setup. Beyond helpdesk duties, I converted static PowerPoint presentations into dynamic CapCut video training modules to enhance internal onboarding and corporate learning resources. Through this role, I learned how to translate complex technical instructions into clear guidance for users, optimize cloud organization systems, and leverage video editing tools for effective knowledge sharing. The experience strengthened my problem-solving skills, technical communication, and ability to improve user productivity.</p>
          </article>
          <div className="about-work-photos">
            <div className="about-work-stack" style={{ '--card-count': teamQuestPhotos.length }}>
              {teamQuestPhotos.map((photo, index) => (
                <button type="button" className="about-work-card" key={photo.src}
                  style={{ '--card-index': index }} onClick={() => openPhoto(index, teamQuestPhotos)}
                  aria-label={`Enlarge: ${photo.alt}`}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <p className="about-work-hint">TeamQuest Technology Inc.</p>
          </div>
        </div>
      </section>
      <section className="about-education-section" aria-labelledby="education-heading" style={{ '--education-scroll': `url(${scroll7})` }}>
        <header className="about-heading-row">
          <img className="about-title-ribbon about-title-ribbon--left" src={RibbonLeft} alt="" aria-hidden="true" />
          <h2 id="education-heading" className="about-title about-education-title">Education</h2>
          <img className="about-title-ribbon about-title-ribbon--right" src={RibbonRight} alt="" aria-hidden="true" />
        </header>
        <div className="about-education-layout">
          <div className="about-education-sidebar">
          <figure className="about-education-school">
            <div className="about-education-frame">
              <img src={NU_shield} alt="National University shield" loading="lazy" decoding="async" />
            </div>
            <figcaption>National University – Dasmariñas</figcaption>
          </figure>
          <section className="about-certifications" aria-labelledby="certifications-heading">
            <h3 id="certifications-heading" className="about-certifications-title">Certifications</h3>
            <a className="about-certificate-link" href={PMI} target="_blank" rel="noreferrer" aria-label="Open PMI Project Management Ready certificate full size">
              <img src={PMI} alt="PMI Project Management Ready certificate awarded to Zenjee Viel Sayson Borjal" loading="lazy" decoding="async" />
            </a>
          </section>
          </div>
          <article className="about-education-description" aria-label="Education at National University">
            <p>National University – Dasmariñas was where I first discovered and learned programming, establishing my core foundation in software engineering while earning my Bachelor of Science in Information Technology specializing in Mobile and Web Applications. Through hands-on coursework, capstone projects, and earning my PMI Project Management Ready certification, I learned to write clean code, design databases, and build seamless web and mobile experiences. Graduating from NU equipped me with technical discipline, systematic problem-solving, and the adaptability needed to master new technologies in the evolving tech landscape.</p>
          </article>
        </div>
      </section>
      <section className="about-tech" aria-labelledby="tech-heading" style={{ '--tech-scroll': `url(${Scroll})` }}>
        <header className="about-heading-row">
          <img className="about-title-ribbon about-title-ribbon--left" src={RibbonLeft} alt="" aria-hidden="true" />
          <h2 id="tech-heading" className="about-title about-tech-title">Tech Stack</h2>
          <img className="about-title-ribbon about-title-ribbon--right" src={RibbonRight} alt="" aria-hidden="true" />
        </header>
        <div className="about-tech-grid">
          {techGroups.map((group) => (
            <section className="about-tech-group" key={group.id} aria-labelledby={`tech-${group.id}`}>
              <h3 className="about-tech-category" id={`tech-${group.id}`}>{group.title}</h3>
              <ul className="about-tech-list">
                {group.items.map((tech) => (
                  <li className="about-tech-item" key={tech.name}>
                    <img src={tech.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <dialog className="about-image-viewer" ref={viewerRef} aria-label="Internship photo viewer"
        onClick={(event) => { if (event.target === event.currentTarget) viewerRef.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') { event.preventDefault(); changePhoto(1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); changePhoto(-1); }
        }}>
        <div className="about-viewer-content">
          <button type="button" className="about-viewer-close" onClick={() => viewerRef.current.close()} autoFocus>Close ×</button>
          <img src={activePhotos[activePhoto].src} alt={activePhotos[activePhoto].alt} />
          <p aria-live="polite">{activePhotos[activePhoto].alt} — {activePhoto + 1} / {activePhotos.length}</p>
          <nav aria-label="Photo navigation">
            <button type="button" onClick={() => changePhoto(-1)}>← Previous</button>
            <a href={activePhotos[activePhoto].src} target="_blank" rel="noreferrer">Open full image</a>
            <button type="button" onClick={() => changePhoto(1)}>Next →</button>
          </nav>
        </div>
      </dialog>
    </section>
  );
};

export default About;
