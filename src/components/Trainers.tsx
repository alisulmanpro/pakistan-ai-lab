import Image from "next/image";
import { trainers } from "@/data/trainers";
import { site } from "@/data/site";

/**
 * The cards look like links but do not open anything yet. When the profile
 * pages exist, turn "View profile" into a <Link>.
 */
export function Trainers() {
  return (
    <ul className="trainers">
      {trainers.map(({ name, role, image }) => (
        <li key={name} data-reveal>
          <article className="trainer" data-testid="trainer-card" data-glow>
            <div className="trainer-photo">
              <Image
                src={image}
                alt={`${name}, ${role} and trainer at ${site.name}`}
                width={480}
                height={480}
                sizes="(min-width: 1260px) 176px, 14vw"
              />
            </div>
            <div className="trainer-text">
              <h3>{name}</h3>
              <p>{role}</p>
              <span className="trainer-profile">View profile</span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
