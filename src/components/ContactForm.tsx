"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import { googleListingUrl } from "@/data/site";
import { courseMessage, whatsappLink } from "@/lib/whatsapp";

export function ContactForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState(courses[0].title);

  return (
    <form
      className="contact-form"
      aria-label="Ask about a course"
      data-testid="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = whatsappLink(courseMessage(course, name));
      }}
    >
      <div>
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-course">Course</label>
        <select
          id="contact-course"
          value={course}
          onChange={(event) => setCourse(event.target.value)}
        >
          {courses.map(({ slug, title }) => (
            <option key={slug}>{title}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="button button-green">
        Send on WhatsApp
      </button>
      <p>This opens WhatsApp with your message already written.</p>
      <a className="button button-outline" href={googleListingUrl}>
        Open in Google Maps
      </a>
    </form>
  );
}
