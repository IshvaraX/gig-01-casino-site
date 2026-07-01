import { useState } from 'react';
import {
  FaBars,
  FaBitcoin,
  FaDice,
  FaGamepad,
  FaGift,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaStar,
  FaTrophy,
  FaWallet,
} from 'react-icons/fa';
import './App.css';
import Login from './components/Login/login';
import Footer from './components/Footer/Footer';

const siteContent = {
  hero: {
    eyebrow: 'Trusted online casino',
    title: 'Play smart. Win calmly.',
    description: 'A clean, secure casino experience built for future backend integrations and simple content updates.',
    stats: [
      { value: '24/7', label: 'Support' },
      { value: '1.2k+', label: 'Players online' },
      { value: '98.7%', label: 'Player satisfaction' },
    ],
  },
  games: [
    {
      title: 'Golden Dragon',
      tag: 'Hot slot',
      desc: 'Balanced gameplay with quick rounds and rewarding bonus features.',
    },
    {
      title: 'Royal Roulette',
      tag: 'Live table',
      desc: 'Simple, elegant table play with real-time dealer interaction.',
    },
    {
      title: 'Jackpot Blitz',
      tag: 'Progressive',
      desc: 'A lightweight jackpot experience with clear reward tracking.',
    },
  ],
  categories: [
    { icon: <FaGamepad />, title: 'Slots', desc: 'Classic and modern hits' },
    { icon: <FaDice />, title: 'Live Casino', desc: 'Roulette, blackjack, baccarat' },
    { icon: <FaTrophy />, title: 'Tournaments', desc: 'Daily leaderboard prizes' },
  ],
  benefits: [
    {
      icon: <FaShieldAlt />,
      title: 'Secure play',
      desc: 'Encrypted payments and easy-to-connect account security flows.',
    },
    {
      icon: <FaGift />,
      title: 'Fast bonuses',
      desc: 'Reward systems designed to plug into a simple admin panel.',
    },
    {
      icon: <FaRocket />,
      title: 'Instant access',
      desc: 'Fast onboarding and a layout ready for API-driven content.',
    },
  ],
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="casino-app">
      <header className="hero-section">
        <nav className="top-nav">
          <div className="top-nav-left">
            <button className="icon-button" aria-label="Open menu">
              <FaBars />
            </button>
            <div className="brand">SilverBhai</div>
          </div>

          <div className="top-nav-center">
            <label className="search-box" htmlFor="game-search">
              <FaSearch />
              <input id="game-search" placeholder="Search games, tables, bonuses" />
            </label>
          </div>

          <div className="top-nav-right">
            <button className="wallet-pill" type="button">
              <FaWallet /> Balance: $2,480.00
            </button>
          </div>
        </nav>

        <nav className="info-nav" aria-label="Basic info">
          <a href="#games">Home</a>
          <a href="#games">Live Casino</a>
          <a href="#games">Slots</a>
          <a href="#offers">Promotions</a>
          <a href="#security">VIP</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteContent.hero.eyebrow}</p>
            <h1>{siteContent.hero.title}</h1>
            <p className="hero-text">{siteContent.hero.description}</p>
            <div className="hero-actions">
              <a className="button primary" href="#offers">Claim bonus</a>
              <a className="button secondary" href="#games">Explore games</a>
            </div>
            <div className="hero-stats">
              {siteContent.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-badge">
              <FaTrophy /> Live jackpot
            </div>
            <div className="hero-card-amount">$2.4M</div>
            <p>Clear reward tracking and smooth account flows for future backend upgrades.</p>
            <ul>
              <li><FaStar /> Daily free spins</li>
              <li><FaBitcoin /> Crypto withdrawals</li>
              <li><FaShieldAlt /> Secure account access</li>
            </ul>
            <a className="button primary full" href="#offers">Start playing</a>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="games">
          <div className="section-heading">
            <p className="eyebrow">Featured games</p>
            <h2>Top picks for tonight</h2>
          </div>
          <div className="games-grid">
            {siteContent.games.map((game) => (
              <article className="game-card" key={game.title}>
                <span className="game-tag">{game.tag}</span>
                <h3>{game.title}</h3>
                <p>{game.desc}</p>
                <a href="#offers">Play now</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Browse by category</p>
            <h2>Everything you need in one place</h2>
          </div>
          <div className="perks-grid">
            {siteContent.categories.map((group) => (
              <article className="perk-card" key={group.title}>
                <div className="perk-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section promo-section" id="offers">
          <div className="promo-card">
            <p className="eyebrow">Welcome bonus</p>
            <h2>Get up to $500 + 200 free spins</h2>
            <p>Simple bonus logic and clean UI blocks that can be connected to a rewards API later.</p>
            <a className="button primary" href="#">Join now</a>
          </div>
          <div className="promo-card alt">
            <p className="eyebrow">Weekly rewards</p>
            <h2>Cashback every Friday</h2>
            <p>Easy-to-update promo content for future admin management and content feeds.</p>
          </div>
        </section>

        <section className="section" id="security">
          <div className="section-heading">
            <p className="eyebrow">Why players trust us</p>
            <h2>Built for simple, safe, and scalable play</h2>
          </div>
          <div className="perks-grid">
            {siteContent.benefits.map((benefit) => (
              <article className="perk-card" key={benefit.title}>
                <div className="perk-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;