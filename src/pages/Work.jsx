import React, { useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data.js";
import { WHATSAPP_URL } from "../utils.js";

const filters = ["All projects", "Brand websites", "E-commerce", "Portfolio"];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All projects");
  const shownProjects = projects.filter((project, index) => {
    if (activeFilter === "All projects") return true;
    if (activeFilter === "E-commerce") return project.name === "Earth & Ember";
    if (activeFilter === "Portfolio") return project.name === "Northline";
    return project.name === "Sora Studio";
  });

  return (
    <>
      <section className="page-hero work-page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            A FEW THINGS WE’VE MADE
            </span>

          <h1>Work with<br /><em>a little more meaning.</em></h1>
          <p>We believe a good website should feel like the business behind it — clear, distinctive and made for real people.</p>
        </div>
      </section>


      <section className="section work-gallery-section">
        <div className="container">
          <div className="filter-row" aria-label="Filter projects">
            {filters.map((filter) => 
            <button type="button"
             key={filter}
             className={`filter-chip ${activeFilter === filter ? "selected" : ""}`} 
             onClick={() => setActiveFilter(filter)}>
               {filter}
              </button>
            )}
          </div>

          <div className="work-gallery">
            {shownProjects.map((project, index) => (
              <article className={`gallery-project ${project.className}`} key={project.name}>
                <div className="gallery-art">
                  <div className="gallery-art-orb"></div>
                  <div className="gallery-mock">
                    <span>{project.type.toUpperCase()} — {project.year}</span>
                    <strong>{project.label}</strong>
                    <i>DISCOVER THE DIFFERENCE ↗</i>
                  </div>
                  <span className="gallery-index">0{index + 1} / 0{shownProjects.length}</span>
                </div>
                <div className="gallery-meta">
                  <div>
                    <span className="eyebrow">{project.type}</span>
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    </div>
                    <span className="gallery-arrow">↗</span>
                    </div>
              </article>
            ))}
          </div>

          <div className="work-note">
            <span className="note-star">✳</span>
            <p>These are concept projects created to show our visual direction. Your project will be designed around your own brand, audience and goals.</p>
            </div>
        </div>
      </section>

      <section className="section compact-cta">
        <div className="container compact-cta-inner">
          <h2>Your project could be next.</h2>
          <p>Let’s turn your idea into something people remember.</p>
          <a href={WHATSAPP_URL}
           className="button button-primary" 
           target="_blank" rel="noreferrer">Start a conversation <span>↗</span>
           </a>
           </div>
           </section>
    </>
  );
}
