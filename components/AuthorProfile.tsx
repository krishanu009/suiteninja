import Image from "next/image";
import Link from "next/link";
import { AuthorSocialLink } from "@/components/AuthorSocialLink";
import { author, site } from "@/lib/site";

export function AuthorProfile() {
  return (
    <section className="author-profile" aria-labelledby="author-profile-title">
      <div className="author-profile-card">
        <div className="author-profile-media">
          <Image
            src={author.image}
            alt={author.imageAlt}
            width={200}
            height={200}
            className="author-profile-photo"
            priority
          />
        </div>
        <div className="author-profile-body">
          <p className="author-profile-kicker">About the author</p>
          <h2 id="author-profile-title" className="author-profile-name">
            {author.name}
          </h2>
          <p className="author-profile-role">
            {author.role} at{" "}
            <a href={author.companyUrl} className="author-profile-company" rel="noopener noreferrer">
              {author.company}
            </a>
          </p>
          <div className="author-profile-bio">
            {author.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <div className="author-profile-socials">
            {site.socials.map((social) => (
              <AuthorSocialLink key={social.href} social={social} />
            ))}
          </div>
          <p className="author-profile-contact">
            <span className="author-profile-contact-label">Email</span>
            <a href={`mailto:${author.email}`} className="author-profile-contact-link">
              {author.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function AuthorByline({ compact }: { compact?: boolean }) {
  return (
    <Link href={site.authorPage} className={`author-byline${compact ? " author-byline--compact" : ""}`}>
      <Image
        src={author.image}
        alt=""
        width={compact ? 28 : 36}
        height={compact ? 28 : 36}
        className="author-byline-photo"
        priority={false}
      />
      <span>
        <span className="author-byline-label">Written by</span>
        <span className="author-byline-name">{author.name}</span>
      </span>
    </Link>
  );
}