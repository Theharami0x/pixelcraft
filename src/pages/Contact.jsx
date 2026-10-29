import React, { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { createWhatsAppLink } from "../utils.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", project: "Business website", budget: "₹15,000 – ₹30,000", message: "" });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const message = [
      "Hi PixelCraft! I’d like to discuss a website project.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email || "Not provided"}`,
      `Project type: ${form.project}`,
      `Budget range: ${form.budget}`,
      `Project details: ${form.message || "I'd like to discuss my requirements."}`,
    ].join("\n");
    window.open(createWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">CONTACT / YOUR TURN</span>
          <h1>Tell us what<br /><em>you’re imagining.</em></h1>
          <p>You don’t need a perfect brief. A few details are enough to get a good conversation started.</p>
        </div>
      </section>


      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-sidebar">
            <SectionHeading eyebrow="LET’S TALK"
             title={<>A good project<br /><span className="muted-heading">starts here.</span></>} 
             text="Share a little about your business and what you want your website to do. We’ll take it from there." 
             />

            <div className="contact-detail">
              <span className="contact-detail-icon">↗</span>
              <div>
                <small>PREFER A QUICK CHAT?</small>
                <a href={createWhatsAppLink("Hi PixelCraft! I’d like to talk about a website project.")}
                 target="_blank" 
                 rel="noreferrer">Chat on WhatsApp
                 </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">✳</span>
              <div>
                <small>WHAT WE WORK ON</small>
                <strong>Websites · Stores · Landing pages</strong>
                </div>
            </div>

            <div className="contact-small-note">
              We’re an independent studio based in India, working with ambitious businesses everywhere.
              </div>
          </div>


          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <span className="eyebrow">
                PROJECT ENQUIRY</span>
                <span className="form-step">01 — 04</span>
                </div>

            <label htmlFor="name">Your name <span>*</span></label>
            <input id="name"
             name="name"
              value={form.name}
               onChange={updateField}
                placeholder="What should we call you?" required 
                />

            <label htmlFor="email">Email address <span className="optional">(optional)</span></label>
            <input id="email"
             name="email"
              type="email"
               value={form.email}
                onChange={updateField}
                 placeholder="you@yourbusiness.com"
                  />

            <label htmlFor="project">What do you need?</label>
            <select id="project"
             name="project"
              value={form.project}
               onChange={updateField}>
              <option>Business website</option>
              <option>E-commerce store</option>
              <option>Landing page</option>
              <option>Website redesign</option>
              <option>Something else</option>
            </select>

            <label htmlFor="budget">Approximate budget</label>
            <select id="budget"
             name="budget"
              value={form.budget}
               onChange={updateField}>
              <option>Under ₹15,000</option>
              <option>₹15,000 – ₹30,000</option>
              <option>₹30,000 – ₹60,000</option>
              <option>₹60,000+</option>
              <option>Not sure yet</option>
            </select>

            <label htmlFor="message">
              Tell us a little about it
               <span className="optional">(optional)</span>
               </label>

            <textarea 
            id="message"
             name="message"
              value={form.message}
               onChange={updateField}
                rows="4" placeholder="Your business, your goals, your big idea..."
                 />

            <button
             type="submit"
             className="button button-primary form-submit">
              Continue on WhatsApp 
              <span>↗</span>
              </button>
              
            <p className="form-note">Your details will be placed into a WhatsApp message for you to review and send.</p>
          </form>
        </div>
      </section>
    </>
  );
}
