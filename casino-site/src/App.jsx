import { useMemo, useState } from 'react';
import { FaDice, FaGamepad, FaGift, FaRocket, FaShieldAlt, FaTrophy } from 'react-icons/fa';
import './App.css';
import Login from './components/Login/login';
import Footer from './components/Footer/Footer';
import TopNav from './components/TopNav/TopNav';
import Sidebar from './components/Sidebar/Sidebar';
import GameGrid from './components/GameGrid/GameGrid';
import Highlights from './components/Highlights/Highlights';
import GameDetailPage from './components/GameDetailPage/GameDetailPage';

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
    { title: 'Golden Dragon', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80', tag: 'Hot slot', desc: 'Bright reels and rich multipliers.' },
    { title: 'Royal Roulette', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80', tag: 'Live table', desc: 'Real-time dealer action on every spin.' },
    { title: 'Jackpot Blitz', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80', tag: 'Progressive', desc: 'Rapid-fire prizes with rising jackpots.' },
    { title: 'Midnight Dice', image: 'https://images.unsplash.com/photo-1573108724029-4c4f7c6c3c2b?auto=format&fit=crop&w=900&q=80', tag: 'Fast play', desc: 'Quick rounds built for streaks.' },
    { title: 'Neon Poker', image: 'https://images.unsplash.com/photo-1561454418-c9b4fdfd2fb5?auto=format&fit=crop&w=900&q=80', tag: 'Classic', desc: 'Sharp strategy and bold payouts.' },
    { title: 'Crystal Quest', image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80', tag: 'Adventure', desc: 'Explore fantasy worlds and bonus maps.' },
    { title: 'Velvet Spins', image: 'https://images.unsplash.com/photo-1610890731698-34f4e2c12388?auto=format&fit=crop&w=900&q=80', tag: 'New', desc: 'Fresh mechanics and instant wins.' },
    { title: 'Empire Baccarat', image: 'https://images.unsplash.com/photo-1620371350502-999e9d331e6f?auto=format&fit=crop&w=900&q=80', tag: 'VIP', desc: 'High-class play with premium tables.' },
    { title: 'Solar Storm', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80', tag: 'Bonus', desc: 'Fiery symbols and cascading wins.' },
    { title: 'Blackjack Rush', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80', tag: 'Live', desc: 'High-energy blackjack with fast rounds.' },
    { title: 'Phoenix Reels', image: 'https://images.unsplash.com/photo-1560507074-b7f0c2f0f0e0?auto=format&fit=crop&w=900&q=80', tag: 'Legendary', desc: 'Respin bonuses and wild arks.' },
    { title: 'Lucky Loop', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80', tag: 'Arcade', desc: 'Lightning quick play with prize chains.' },
    { title: 'Diamond Dive', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80', tag: 'Ocean', desc: 'Treasure hunts beneath bright waves.' },
    { title: 'Turbo Seven', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=900&q=80', tag: 'Retro', desc: 'Classic charm with modern speed.' },
    { title: 'Shadow Cash', image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80', tag: 'Mystery', desc: 'Hidden prizes behind dark reels.' },
    { title: 'Circuit Spin', image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80', tag: 'Tech', desc: 'Neon graphics and sleek mechanics.' },
    { title: 'Moonlight Keno', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80', tag: 'Lucky', desc: 'Relaxed pacing with big ticket wins.' },
    { title: 'Gold Rush', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80', tag: 'Mining', desc: 'Strike gold with expanding symbols.' },
    { title: 'Skyline Poker', image: 'https://images.unsplash.com/photo-1561454418-c9b4fdfd2fb5?auto=format&fit=crop&w=900&q=80', tag: 'High stakes', desc: 'Urban action and sharp hand rankings.' },
    { title: 'Cherry Blaze', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80', tag: 'Classic', desc: 'Simple, vivid, and rewarding.' },
    { title: 'Rumble Roulette', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80', tag: 'Live', desc: 'Fast wheel rounds with crowd energy.' },
    { title: 'Dragon Vault', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80', tag: 'Epic', desc: 'Unlock secret treasure gates.' },
    { title: 'Vegas Wave', image: 'https://images.unsplash.com/photo-1573108724029-4c4f7c6c3c2b?auto=format&fit=crop&w=900&q=80', tag: 'Slick', desc: 'Modern style and compact sessions.' },
    { title: 'Neon Nexus', image: 'https://images.unsplash.com/photo-1560507074-b7f0c2f0f0e0?auto=format&fit=crop&w=900&q=80', tag: 'Digital', desc: 'Synthwave visuals with bonus ladders.' },
    { title: 'Prize Parade', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80', tag: 'Festival', desc: 'Celebrate every win with stacked prizes.' },
    { title: 'Lucky Harbor', image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80', tag: 'Coastal', desc: 'Sunny vibes and regular free spins.' },
    { title: 'Turbo Joker', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80', tag: 'Classic', desc: 'Classic symbols with punchy rewards.' },
    { title: 'Galaxy Quest', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80', tag: 'Space', desc: 'Interstellar thrills and bonus galaxies.' },
    { title: 'Crown Clash', image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80', tag: 'Royal', desc: 'A bold battle for big wins.' },
    { title: 'Rapid Reel', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80', tag: 'Quick', desc: 'A compact experience with serious momentum.' },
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
  const [menuOpen, setMenuOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return siteContent.games;

    return siteContent.games.filter((game) =>
      [game.title, game.tag, game.desc ?? ''].some((value) => value.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="casino-app">
      <div className="page-frame">
        <TopNav
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((value) => !value)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <div className={`hero-shell ${menuOpen ? 'has-sidebar' : ''}`}>
          <Sidebar menuOpen={menuOpen} />

          <div className="hero-main">
            {selectedGame ? (
              <section className="hero-section-inner">
                <GameDetailPage game={selectedGame} onBack={() => setSelectedGame(null)} />
              </section>
            ) : (
              <section className="hero-section-inner">
                <div className="hero-copy">
                  <p className="eyebrow">{siteContent.hero.eyebrow}</p>
                  <h1>{siteContent.hero.title}</h1>
                  <p className="hero-text">{siteContent.hero.description}</p>
                  <div className="hero-actions">
                    <a className="button primary" href="#offers">View offers</a>
                    <a className="button secondary" href="#games">Browse games</a>
                  </div>
                </div>

                <div className="marquee" aria-hidden="true">
                  <span>NEW RELEASES • JACKPOT RUSH • LIVE TABLES • BONUS BOOST • </span>
                  <span>NEW RELEASES • JACKPOT RUSH • LIVE TABLES • BONUS BOOST • </span>
                </div>

                <GameGrid games={filteredGames} onSelectGame={setSelectedGame} />
              </section>
            )}

            <Highlights categories={siteContent.categories} benefits={siteContent.benefits} />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;