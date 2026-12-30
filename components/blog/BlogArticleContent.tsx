import Link from 'next/link';
import type { BlogContentSection } from '@/types/blog';

export interface BlogArticleContentProps {
  sections: BlogContentSection[];
}

export function BlogArticleContent({ sections }: BlogArticleContentProps) {
  return (
    <div className="bd-article-content">
      {sections.map((section, index) => {
        if (section.type === 'paragraph') {
          const key = section.id ?? `paragraph-${index}`;
          const HeadingTag = section.headingLevel ?? 'h2';
          return (
            <section
              key={key}
              id={section.id}
              className="bd-article-section"
            >
              {section.heading && (
                <HeadingTag className="bd-section-heading">
                  {section.heading}
                </HeadingTag>
              )}
              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="bd-paragraph">
                  {paragraph}
                </p>
              ))}
            </section>
          );
        }

        if (section.type === 'list') {
          const ListTag = section.ordered ? 'ol' : 'ul';
          const HeadingTag = section.headingLevel ?? 'h2';
          return (
            <section
              key={section.id}
              id={section.id}
              className="bd-article-section"
            >
              <HeadingTag className="bd-section-heading">
                {section.heading}
              </HeadingTag>
              {section.intro && (
                <p className="bd-paragraph bd-list-intro">{section.intro}</p>
              )}
              <ListTag
                className={
                  section.ordered ? 'bd-list bd-list--ordered' : 'bd-list'
                }
              >
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="bd-list-item">
                    {item.title && (
                      <strong className="bd-list-title">{item.title}: </strong>
                    )}
                    <span className="bd-list-text">{item.text}</span>
                  </li>
                ))}
              </ListTag>
            </section>
          );
        }

        if (section.type === 'callout') {
          return (
            <section
              key={section.id}
              id={section.id}
              className="bd-article-section bd-callout"
            >
              <span className="eyebrow">{section.eyebrow}</span>
              <h2 className="bd-callout-title">{section.title}</h2>
              <p className="bd-callout-body">{section.body}</p>
              {section.ctaLabel && section.ctaHref && (
                <div className="bd-callout-actions">
                  <Link
                    href={section.ctaHref}
                    className="btn btn--primary btn--sm bd-callout-cta"
                  >
                    <span>{section.ctaLabel}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
                        stroke="currentColor"
                        strokeWidth="1.275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              )}
            </section>
          );
        }

        return (
          <section
            key={section.id}
            id={section.id}
            className="bd-article-section bd-checklist-card"
          >
            <h2 className="bd-section-heading">{section.heading}</h2>
            <ul className="bd-checklist">
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx} className="bd-checklist-item">
                  <span className="bd-check-icon" aria-hidden="true">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.2 8.4L6.4 11.6L12.8 4.8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
