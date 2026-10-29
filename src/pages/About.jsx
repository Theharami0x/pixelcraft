import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { WHATSAPP_URL } from "../utils.js";

export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">A SMALL STUDIO WITH A CLEAR POINT OF VIEW</span>
          <h1>Good design is<br /><em>good business.</em></h1>
          <p>PixelCraft is an independent web studio partnering with people who care about what they put into the world.</p>
        </div>
      </section>


      <section className="section about-intro">
        <div className="container about-intro-grid">
          <div className="about-art">
            <span className="about-art-small">
              THOUGHTFUL BY DESIGN
              </span>

              <div className="about-art-circle">P<span>.</span></div>
              <span className="about-art-bottom">INDEPENDENT / INDIA / ONLINE</span>
              </div>

          <div className="about-copy">
            <span className="eyebrow">WHY PIXELCRAFT</span>
            <h2>We make the internet feel a little more <em>human.</em></h2>
            <p>Your website is often the first conversation someone has with your business. We want that conversation to feel clear, confident and worth continuing.</p>
            <p>That means thoughtful strategy, considered visuals and a build that works on real devices — not just in a design presentation.</p>
            <Link to="/services" className="text-link">What we bring to the table <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE BELIEVE"
           title={<>A few principles<br />
           <span className="muted-heading">we don't compromise on.</span></>}
            />

          <div className="values-grid">
            <article><span>01 / CLARITY</span><h3>Make it make sense.</h3><p>Good design makes the important things easier to understand, not harder to find.</p></article>
            <article><span>02 / CRAFT</span><h3>Details add up.</h3><p>From the spacing to the smallest interaction, quality shows up in the little things.</p></article>
            <article><span>03 / PARTNERSHIP</span><h3>Better, together.</h3><p>The best work comes from honest conversations, shared context and clear decisions.</p></article>
          </div>
        </div>
      </section>

      <section className="section about-quote-section">
        <div className="container about-quote">
          <span className="eyebrow">THE PIXELCRAFT PROMISE</span>
          <blockquote>“A website should look like you, work for you, and make your next step feel obvious.”
            </blockquote><span className="quote-signoff">THE IDEA BEHIND EVERY PROJECT — P.
              </span>
              </div>
          </section>

      <section className="section compact-cta">
        <div className="container compact-cta-inner">
          <h2>Want to know if we’re a good fit?</h2>
          <p>Tell us what you’re working on. We’ll take it from there.</p>
          <a href={WHATSAPP_URL} 
          className="button button-primary"
           target="_blank" rel="noreferrer">
            Say hello on WhatsApp
            <span>↗</span>
            </a>
            </div>
      </section>
    </>
  );
}
