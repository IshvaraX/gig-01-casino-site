import { useMemo, useState } from 'react';
import {
  FaBars,
  FaDice,
  FaGamepad,
  FaGift,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaTrophy,
  FaWallet,
} from 'react-icons/fa';
import './App.css';
import Login from './components/Login/login';
import Footer from './components/Footer/Footer';

const siteContent = {
  hero: {
    eyebrow: 'Casino overview',
    title: 'Simple browsing experience',
    description: 'A minimal layout for game discovery, account access, and future backend integration.',
    stats: [
      { value: '24/7', label: 'Support' },
      { value: '1.2k+', label: 'Players online' },
      { value: '98.7%', label: 'Player satisfaction' },
    ],
  },
  games: [
    {
      title: 'Golden Dragon',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      tag: 'Hot slot',
    },
    {
      title: 'Royal Roulette',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
      tag: 'Live table',
    },
    {
      title: 'Jackpot Blitz',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80',
      tag: 'Progressive',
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGames = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return siteContent.games;

    return siteContent.games.filter((game) =>
      [game.title, game.tag, game.desc].some((value) => value.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="casino-app">
      <header className="hero-section">
        <nav className="top-nav">
          <div className="top-nav-left">
            <button className="icon-button" aria-label="Open menu" onClick={() => setMenuOpen((value) => !value)}>
              <FaBars />
            </button>
            <div className="brand">SilverBhai</div>
          </div>

          <div className="top-nav-center">
            <label className="search-box" htmlFor="game-search">
              <FaSearch />
              <input
                id="game-search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search games, tables, bonuses"
              />
            </label>
          </div>

          <div className="top-nav-right">
            <button className="wallet-pill" type="button">
              <FaWallet /> Wallet
            </button>
          </div>
        </nav>

        <div className="hero-shell">
          <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
            <h3>Casino Menu</h3>
            <a href="#games">Home</a>
            <a href="#games">Live Casino</a>
            <a href="#games">Slots</a>
            <a href="#offers">Promotions</a>
            <a href="#security">VIP</a>
          </aside>

          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow">{siteContent.hero.eyebrow}</p>
              <h1>{siteContent.hero.title}</h1>
              <p className="hero-text">{siteContent.hero.description}</p>
              <div className="hero-actions">
                <a className="button primary" href="#offers">View offers</a>
                <a className="button secondary" href="#games">Browse games</a>
              </div>
            </div>

            <div className="hero-game-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Featured</p>
                  <h2>All Games</h2>
                </div>
                <span className="panel-count">{filteredGames.length} games</span>
              </div>

              <div className="games-grid">
                {filteredGames.map((game) => (
                  <article className="game-card" key={game.title}>
                    <img className="game-image" src={game.image} alt={game.title} />
                    <div className="game-card-body">
                      <span className="game-tag">{game.tag}</span>
                      <h3>{game.title}</h3>
                      <a className="play-button" href="#offers">Play now</a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="games">
          <div className="section-heading">
            <p className="eyebrow">Featured games</p>
            <h2>Top picks</h2>
          </div>
          <div className="games-grid">
            {siteContent.games.map((game) => (
              <article className="game-card" key={game.title}>
                <img className="game-image" src={game.image} alt={game.title} />
                <div className="game-card-body">
                  <span className="game-tag">{game.tag}</span>
                  <h3>{game.title}</h3>
                  <a className="play-button" href="#offers">Play now</a>
                </div>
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
            <h2>Current promotions</h2>
            <p>Current offers are listed here and can be updated from a backend later.</p>
            <a className="button primary" href="#">View offers</a>
          </div>
          <div className="promo-card alt">
            <p className="eyebrow">Weekly rewards</p>
            <h2>Weekly rewards</h2>
            <p>Promotions and rewards can be managed from a simple admin or API source.</p>
          </div>
        </section>

        <section className="section" id="security">
          <div className="section-heading">
            <p className="eyebrow">Why players trust us</p>
            <h2>Built for simple, safe, and scalable use</h2>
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