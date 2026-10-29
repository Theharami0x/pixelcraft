import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects, services } from "../data.js";
import { WHATSAPP_URL } from "../utils.js";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse-dot"></span> INDEPENDENT WEB STUDIO · INDIA
              </div>

            <h1>
              Websites that<br />make your brand<br /><em>impossible to ignore.</em>
            </h1>

            <p className="hero-description">
              We design and build thoughtful digital experiences for ambitious businesses ready for their next chapter.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="button button-primary">Start a project <Arrow /></Link>
              <Link to="/work" className="text-link">Explore our work <Arrow /></Link>
            </div>

            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>AK</span><span>RS</span><span>PM</span>
              </div>

              <div>
                <strong>
                  Small studio. Big attention.
                  </strong>
                  <small>
                    Built around your business goals.
                  </small>
                </div>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract premium website design preview">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>
            <div className="art-sun"></div>
            <div className="art-card art-card-top">
              <span>STRATEGY / 01</span>
              <strong>Make it<br /><i>matter.</i></strong>
              <small>Digital, with purpose.</small>
              </div>

            <div className="art-card art-card-bottom">
              <span>PIXELCRAFT STUDIO</span>
              <div className="art-bars">
                <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                </div>
                <strong>Ideas into impact.</strong>
                </div>


            <div className="art-stamp">GOOD<br />THINGS<br /><b>ONLINE ↗</b></div>
            <span className="art-caption">DESIGN / BUILD / GROW</span>
          </div>
        </div>
        <div className="container hero-bottom-line">
          <span>DESIGN THAT THINKS.</span><span>DEVELOPMENT THAT DELIVERS.</span><span>EXPERIENCES THAT LAST.</span>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span>MADE FOR THE NEXT GENERATION OF</span>
          <div className="trust-words">
            <b>Founders</b><b>Creators</b><b>Local brands</b><b>Growing teams</b>
            </div>
        </div>
      </section>

      <section className="section section-services">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO"
           title={<>Less noise.<br /><span className="muted-heading">More meaningful design.</span></>}
            text="From your first website to your next big refresh, we make every pixel earn its place."
             />

          <div className="service-grid">
            {services.slice(0, 3).map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span>{service.number}</span><span className="service-icon">{service.icon}</span>
                  </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="card-link">Explore service <Arrow /></Link>
              </article>
            ))}
          </div>

          <div className="section-link-row">
            <Link to="/services" className="button button-outline">All services <Arrow /></Link>
            </div>
        </div>
      </section>


      <section className="section section-work">
        <div className="container">
          <div className="heading-row">
            <SectionHeading eyebrow="SELECTED WORK"
             title={<>Good work speaks<br /><span className="muted-heading">for itself.</span></>}
              text="A small look at the kind of digital experiences we love to make." 
              />
            <Link to="/work" className="text-link">View all projects <Arrow /></Link>
          </div>

          <div className="project-grid">
            {projects.slice(0, 2).map((project) => (
              <Link to="/work" className={`project-card ${project.className}`} key={project.name}>
                <div className="project-visual">
                  <div className="project-window">
                    <div className="window-dots"><i></i><i></i><i></i></div>
                    <span className="project-label">{project.type} / {project.year}</span>
                    <strong>{project.label}</strong>
                    <span className="project-window-foot">A DIGITAL EXPERIENCE ↗</span>
                  </div>
                </div>
            
                <div className="project-meta">
                  <div>
                    <h3>{project.name}</h3><p>{project.description}</p>
                   </div><span className="project-arrow">↗</span>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container stats-grid">
          <div>
            <span className="eyebrow">OUR APPROACH</span><h2>Small on purpose.<br /><em>Thoughtful by design.</em></h2>
            </div>

          <p>We keep the process collaborative and the details intentional. No bloated process, no design for design’s sake — just a website built around what your business needs next.</p>
          <div className="stat-item">
            <strong>01</strong><span>Clear strategy</span>
            </div>

          <div className="stat-item">
            <strong>02</strong><span>Premium design</span>
            </div>

          <div className="stat-item">
            <strong>03</strong><span>Reliable build</span>
            </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-panel">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Let’s make your<br /><em>website work harder.</em></h2>
          <p>Tell us what you’re building. We’ll help you figure out the next step.</p>
          <a href={WHATSAPP_URL} className="button button-dark" target="_blank" rel="noreferrer">Chat on WhatsApp <Arrow /></a>
          <div className="cta-decoration">P.</div>
        </div>
      </section>
    </>
  );
}
