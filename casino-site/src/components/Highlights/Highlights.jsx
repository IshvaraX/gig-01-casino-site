import { FaDice, FaGamepad, FaGift, FaRocket, FaShieldAlt, FaTrophy } from 'react-icons/fa';
import './Highlights.css';

const Highlights = ({ categories, benefits }) => {
  return (
    <section className="section compact-highlights" id="offers">
      <div className="section-heading">
        <p className="eyebrow">Fast access</p>
        <h2>A cleaner way to explore your favourites</h2>
      </div>
      <div className="compact-highlight-grid">
        {categories.map((group) => (
          <article className="compact-highlight-card" key={group.title}>
            <div className="perk-icon">{group.icon}</div>
            <h3>{group.title}</h3>
            <p>{group.desc}</p>
          </article>
        ))}
        {benefits.map((benefit) => (
          <article className="compact-highlight-card" key={benefit.title}>
            <div className="perk-icon">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <p>{benefit.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Highlights;
