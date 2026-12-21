"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      setState("error");
      form.reportValidity();
      return;
    }

    setState("submitting");
    window.setTimeout(() => {
      form.reset();
      setState("success");
    }, 450);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        <span>Name *</span>
        <input autoComplete="name" name="name" required type="text" />
      </label>
      <div className="contact-form__grid">
        <label>
          <span>Email *</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <label>
          <span>Phone *</span>
          <input autoComplete="tel" name="phone" required type="tel" />
        </label>
      </div>
      <div className="contact-form__grid">
        <label>
          <span>Location *</span>
          <input autoComplete="address-level2" name="location" required type="text" />
        </label>
        <label>
          <span>Type Of Request *</span>
          <select defaultValue="Schedule a meeting" name="requestType" required>
            <option>Schedule a meeting</option>
            <option>Contact Us</option>
            <option>Book Consultation</option>
          </select>
        </label>
      </div>
      <label>
        <span>Message *</span>
        <textarea name="message" required rows={5} />
      </label>
      {/* DPDP notice (Rule 3) and consent (s. 6), given before anything is submitted */}
      <div className="contact-form__notice">
        <p>
          <strong>How we use these details:</strong> Arete Partners collects your name, email, phone number, location, type of
          request and message only to respond to this request and follow up on it. You can withdraw consent, or ask to access,
          correct or erase your data, at any time by emailing{" "}
          <a href="mailto:info@aretepartners.com?subject=Data%20protection%20request">info@aretepartners.com</a>, and you can
          complain to the Data Protection Board of India. Details are in our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
        <label className="contact-form__consent">
          <input name="consent" required type="checkbox" value="yes" />
          <span>I consent to Arete Partners processing the personal data above for this purpose. *</span>
        </label>
      </div>
      <button className="contact-form__button" disabled={state === "submitting"} type="submit">
        {state === "submitting" ? "Sending" : "Submit"}
      </button>
      <div aria-live="polite" className="contact-form__status">
        {state === "success" ? "Submitted" : null}
        {state === "error" ? "All fields are required*" : null}
      </div>
    </form>
  );
}
