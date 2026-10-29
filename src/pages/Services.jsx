import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { services, faqs } from "../data.js";
import { WHATSAPP_URL } from "../utils.js";

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">OUR SERVICES / 01—04</span>
          <h1>Digital, done<br /><em>with intention.</em></h1>
          <p>Useful websites with a point of view — built to look considered, feel effortless and help your business move forward.</p>
          <a href={WHATSAPP_URL} className="button button-primary" target="_blank" rel="noreferrer">Find your fit <span>↗</span></a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="HOW WE CAN HELP"
           title={<>The right solution<br /><span className="muted-heading">for where you’re going.</span></>}
            />

          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-row-number">{service.number}</span>
                <div className="service-row-main">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>

                  <div className="tag-list">
                    {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                </div>

                <span className="service-row-icon">{service.icon}</span>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="section process-section">
        <div className="container">
          <SectionHeading eyebrow="THE PROCESS"
           title={<>Simple steps.<br /><span className="muted-heading">No mystery.</span></>}
            text="You’ll know what’s happening, what we need from you and what comes next."
             />

          <div className="process-grid">
            {[
              ["01", "Discover", "We learn about your business, audience and goals."],
              ["02", "Design", "We shape the visual direction and page experience."],
              ["03", "Build", "We turn the approved design into a responsive website."],
              ["04", "Launch", "We check the details, launch and help you take it forward."],
            ].
            map(([num, title, description]) => 
            <article className="process-card"
             key={num}><span>{num}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>


      <section className="section faq-section">
        <div className="container faq-layout">
          <SectionHeading eyebrow="GOOD TO KNOW" 
          title={<>A few things<br /><span className="muted-heading">you might wonder.</span></>} 
          text="Still have questions? Send us a message and we’ll talk it through."
           />

          <div className="faq-list">
            {faqs.map((faq) =>
               <details className="faq-item"
                key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="section compact-cta">
        <div className="container compact-cta-inner">
          <h2>Not sure what you need yet?</h2>
          <p>That’s a perfectly good place to start.</p>
          <a href={WHATSAPP_URL}
           className="button button-primary"
            target="_blank" rel="noreferrer">Talk it through
             <span>↗</span>
             </a>
             </div>
          </section>
    </>
  );
}
