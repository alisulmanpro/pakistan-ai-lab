"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import { services } from "@/data/services";
import { googleListingUrl } from "@/data/site";
import { courseMessage, serviceMessage, whatsappLink } from "@/lib/whatsapp";

const serviceOption = (title: string) =>
  /services$/i.test(title) ? title : `${title} service`;

export function ContactForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState(courses[0].title);

  return (
    <form
      className="contact-form"
      aria-label="Send us a question"
      data-testid="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        const service = services.find(
          ({ title }) => serviceOption(title) === course,
        );
        window.location.href = whatsappLink(
          service
            ? serviceMessage(service.title, name)
            : courseMessage(course, name),
        );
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
        <label htmlFor="contact-course">Course or service</label>
        <select
          id="contact-course"
          value={course}
          onChange={(event) => setCourse(event.target.value)}
        >
          <optgroup label="Courses">
            {courses.map(({ slug, title }) => (
              <option key={slug}>{title}</option>
            ))}
          </optgroup>
          <optgroup label="Software services">
            {services.map(({ slug, title }) => (
              <option key={slug}>{serviceOption(title)}</option>
            ))}
          </optgroup>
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
