import { PEOPLE_DATA } from '@/data/home';

export function PeopleSection() {
  return (
    <section className="section section--alt" id={PEOPLE_DATA.id}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{PEOPLE_DATA.eyebrow}</span>
          <h2>{PEOPLE_DATA.title}</h2>
        </div>

        <div className="people-row">
          {PEOPLE_DATA.people.map((person) => (
            <div
              key={person.imageSrc}
              className={person.featured ? 'person-card featured' : 'person-card'}
            >
              <img src={person.imageSrc} alt={person.imageAlt} />
              <div className="person-overlay">
                <small>{person.role}</small>
                <strong>{person.name}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
