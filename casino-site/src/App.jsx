import { useMemo, useState } from "react";
import {
  FaDice,
  FaGamepad,
  FaGift,
  FaRocket,
  FaShieldAlt,
  FaTrophy,
} from "react-icons/fa";
import "./App.css";
import Login from "./components/Login/login";
import Footer from "./components/Footer/Footer";
import TopNav from "./components/TopNav/TopNav";
import Sidebar from "./components/Sidebar/Sidebar";
import GameGrid from "./components/GameGrid/GameGrid";
import Highlights from "./components/Highlights/Highlights";
import GameDetailPage from "./components/GameDetailPage/GameDetailPage";

const siteContent = {
  hero: {
    eyebrow: "Casino overview",
    title: "Simple browsing experience",
    description:
      "A minimal layout for game discovery, account access, and future backend integration.",
    stats: [
      { value: "24/7", label: "Support" },
      { value: "1.2k+", label: "Players online" },
      { value: "98.7%", label: "Player satisfaction" },
    ],
  },
  games: [
    {
      title: "Golden Dragon",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
      tag: "Hot slot",
      desc: "Bright reels and rich multipliers.",
    },
    {
      title: "Royal Roulette",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80",
      tag: "Live table",
      desc: "Real-time dealer action on every spin.",
    },
    {
      title: "Jackpot Blitz",
      image:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80",
      tag: "Progressive",
      desc: "Rapid-fire prizes with rising jackpots.",
    },
    {
      title: "Midnight Dice",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXJELKIPmUXiHV9rVvpNi8-6W3Aji15FUQzFMeM7-kzA&s=10",
      tag: "Fast play",
      desc: "Quick rounds built for streaks.",
    },
    {
      title: "Neon Poker",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvG_x92__z6FYFzDWSYn0vi3HcNmXc5Fyn1r_Rq4Php6kDRXQzjpj3RXk&s=10",
      tag: "Classic",
      desc: "Sharp strategy and bold payouts.",
    },
    {
      title: "Crystal Quest",
      image:
        "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80",
      tag: "Adventure",
      desc: "Explore fantasy worlds and bonus maps.",
    },
    {
      title: "Velvet Spins",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=900&q=80",
      tag: "New",
      desc: "Fresh mechanics and instant wins.",
    },
    {
      title: "Empire Baccarat",
      image:
        "https://i.pinimg.com/736x/32/8d/a2/328da249fcd9583dd85e8b58b52199b9.jpg",
      tag: "VIP",
      desc: "High-class play with premium tables.",
    },
    {
      title: "Solar Storm",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrjNcrxWyvTer72fVdMKZ5Xj1_Fftcc7KGipGhUC7ruUKFy5rtmiJLNoc&s=10",
      tag: "Bonus",
      desc: "Fiery symbols and cascading wins.",
    },
    {
      title: "Blackjack Rush",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
      tag: "Live",
      desc: "High-energy blackjack with fast rounds.",
    },
    {
      title: "Phoenix Reels",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTye8pXRkIwZPwCdZhooxoDD9w7c6eAIvv5gr-8o7xhpwy2mhJXGum1F38&s=10",
      tag: "Legendary",
      desc: "Respin bonuses and wild arks.",
    },
    {
      title: "Lucky Loop",
      image:
        "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80",
      tag: "Arcade",
      desc: "Lightning quick play with prize chains.",
    },
    {
      title: "Diamond Dive",
      image:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
      tag: "Ocean",
      desc: "Treasure hunts beneath bright waves.",
    },
    {
      title: "Turbo Seven",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=900&q=80",
      tag: "Retro",
      desc: "Classic charm with modern speed.",
    },
    {
      title: "Shadow Cash",
      image:
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80",
      tag: "Mystery",
      desc: "Hidden prizes behind dark reels.",
    },
    {
      title: "Circuit Spin",
      image:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
      tag: "Tech",
      desc: "Neon graphics and sleek mechanics.",
    },
    {
      title: "Moonlight Keno",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
      tag: "Lucky",
      desc: "Relaxed pacing with big ticket wins.",
    },
    {
      title: "Gold Rush",
      image:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80",
      tag: "Mining",
      desc: "Strike gold with expanding symbols.",
    },
    {
      title: "Skyline Poker",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNJV3nfnUbqAAOn0pRQ3_cp3ExtdjheeuBit62Vwahs1WJGTMUJNRQ5HYE&s=10",
      tag: "High stakes",
      desc: "Urban action and sharp hand rankings.",
    },
    {
      title: "Cherry Blaze",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
      tag: "Classic",
      desc: "Simple, vivid, and rewarding.",
    },
    {
      title: "Rumble Roulette",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80",
      tag: "Live",
      desc: "Fast wheel rounds with crowd energy.",
    },
    {
      title: "Dragon Vault",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
      tag: "Epic",
      desc: "Unlock secret treasure gates.",
    },
    {
      title: "Vegas Wave",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrCBLzjpmgNsiCzPwlFNc406tsE1JypJNx3QqQwx99wtXTHBZqCVwP2m0&s=10",
      tag: "Slick",
      desc: "Modern style and compact sessions.",
    },
    {
      title: "Neon Nexus",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq52B6C_KHzVQxZ6HM64iPmOtUIzbtT5knmI8L-J5Haj076Ui_5r3Hd_D3&s=10",
      tag: "Digital",
      desc: "Synthwave visuals with bonus ladders.",
    },
    {
      title: "Prize Parade",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
      tag: "Festival",
      desc: "Celebrate every win with stacked prizes.",
    },
    {
      title: "Lucky Harbor",
      image:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
      tag: "Coastal",
      desc: "Sunny vibes and regular free spins.",
    },
    {
      title: "Turbo Joker",
      image:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
      tag: "Classic",
      desc: "Classic symbols with punchy rewards.",
    },
    {
      title: "Galaxy Quest",
      image:
        "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80",
      tag: "Space",
      desc: "Interstellar thrills and bonus galaxies.",
    },
    {
      title: "Crown Clash",
      image:
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80",
      tag: "Royal",
      desc: "A bold battle for big wins.",
    },
    {
      title: "Rapid Reel",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
      tag: "Quick",
      desc: "A compact experience with serious momentum.",
    },
  ],
  categories: [
    { icon: <FaGamepad />, title: "Slots", desc: "Classic and modern hits" },
    {
      icon: <FaDice />,
      title: "Live Casino",
      desc: "Roulette, blackjack, baccarat",
    },
    {
      icon: <FaTrophy />,
      title: "Tournaments",
      desc: "Daily leaderboard prizes",
    },
  ],
  benefits: [
    {
      icon: <FaShieldAlt />,
      title: "Secure play",
      desc: "Encrypted payments and easy-to-connect account security flows.",
    },
    {
      icon: <FaGift />,
      title: "Fast bonuses",
      desc: "Reward systems designed to plug into a simple admin panel.",
    },
    {
      icon: <FaRocket />,
      title: "Instant access",
      desc: "Fast onboarding and a layout ready for API-driven content.",
    },
  ],
};

const embeddedAds = [
  {
    id: "ad-1",
    title: "Spin Boost",
    copy: "Claim a fresh 20-spin bonus before the next jackpot round.",
    cta: "Claim boost",
  },
  {
    id: "ad-2",
    title: "Live Dealer Edge",
    copy: "Watch the table heat up with fast rounds and instant chips.",
    cta: "Open table",
  },
  {
    id: "ad-3",
    title: "Weekend Rush",
    copy: "A compact challenge with rising rewards and bonus ladders.",
    cta: "Join rush",
  },
  {
    id: "ad-4",
    title: "Bonus Vault",
    copy: "Unlock free spins and surprise prizes in the vault lane.",
    cta: "Unlock vault",
  },
  {
    id: "ad-5",
    title: "Lucky Drop",
    copy: "Tap into a rapid-fire reward drop after every win streak.",
    cta: "Catch drop",
  },
  {
    id: "ad-6",
    title: "VIP Lounge",
    copy: "Exclusive rooms, premium perks, and fast-track access.",
    cta: "Enter lounge",
  },
  {
    id: "ad-7",
    title: "Night Shift",
    copy: "Late-night offers with boosted multipliers and sharp visuals.",
    cta: "Play now",
  },
];

const popupAds = [
  {
    id: "popup-1",
    title: "Gold Rush Pop",
    copy: "A limited offer is live. Close this card with the cross to continue browsing.",
    cta: "Take offer",
  },
  {
    id: "popup-2",
    title: "Mega Wheel",
    copy: "Spin to reveal instant bonuses and surprise cash drops.",
    cta: "Spin now",
  },
  {
    id: "popup-3",
    title: "Rapid Cash",
    copy: "Fresh rewards are waiting in the side lane for new players.",
    cta: "Grab bonus",
  },
];

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGame, setSelectedGame] = useState(null);
  const [visiblePopups, setVisiblePopups] = useState(() =>
    Object.fromEntries(popupAds.map((ad) => [ad.id, true])),
  );

  const filteredGames = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return siteContent.games;

    return siteContent.games.filter((game) =>
      [game.title, game.tag, game.desc ?? ""].some((value) =>
        value.toLowerCase().includes(term),
      ),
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

        <div className={`hero-shell ${menuOpen ? "has-sidebar" : ""}`}>
          <Sidebar menuOpen={menuOpen} />

          <div className="hero-main">
            {selectedGame ? (
              <section className="hero-section-inner">
                <GameDetailPage
                  game={selectedGame}
                  onBack={() => setSelectedGame(null)}
                />
              </section>
            ) : (
              <section className="hero-section-inner">
                <div className="hero-copy">
                  <p className="eyebrow">{siteContent.hero.eyebrow}</p>
                  <h1>{siteContent.hero.title}</h1>
                  <p className="hero-text">{siteContent.hero.description}</p>
                  <div className="hero-actions">
                    <a className="button primary" href="#offers">
                      View offers
                    </a>
                    <a className="button secondary" href="#games">
                      Browse games
                    </a>
                  </div>

                  <aside className="ad-slot ad-slot--embedded">
                    <p className="eyebrow">Sponsored</p>
                    <h3>{embeddedAds[0].title}</h3>
                    <p>{embeddedAds[0].copy}</p>
                    <button className="button secondary" type="button">
                      {embeddedAds[0].cta}
                    </button>
                  </aside>
                </div>

                <div className="marquee" aria-hidden="true">
                  <span>
                    NEW RELEASES • JACKPOT RUSH • LIVE TABLES • BONUS BOOST
                    •{" "}
                  </span>
                  <span>
                    NEW RELEASES • JACKPOT RUSH • LIVE TABLES • BONUS BOOST
                    •{" "}
                  </span>
                </div>

                <aside className="ad-slot ad-slot--embedded">
                  <p className="eyebrow">Featured ad</p>
                  <h3>{embeddedAds[1].title}</h3>
                  <p>{embeddedAds[1].copy}</p>
                  <button className="button primary" type="button">
                    {embeddedAds[1].cta}
                  </button>
                </aside>

                <GameGrid
                  games={filteredGames}
                  onSelectGame={setSelectedGame}
                />

                <aside className="ad-slot ad-slot--embedded">
                  <p className="eyebrow">Promoted</p>
                  <h3>{embeddedAds[2].title}</h3>
                  <p>{embeddedAds[2].copy}</p>
                  <button className="button secondary" type="button">
                    {embeddedAds[2].cta}
                  </button>
                </aside>
              </section>
            )}

            <aside className="ad-slot ad-slot--embedded">
              <p className="eyebrow">Bonus lane</p>
              <h3>{embeddedAds[3].title}</h3>
              <p>{embeddedAds[3].copy}</p>
              <button className="button primary" type="button">
                {embeddedAds[3].cta}
              </button>
            </aside>

            <Highlights
              categories={siteContent.categories}
              benefits={siteContent.benefits}
            />

            <aside className="ad-slot ad-slot--embedded">
              <p className="eyebrow">Offer strip</p>
              <h3>{embeddedAds[4].title}</h3>
              <p>{embeddedAds[4].copy}</p>
              <button className="button secondary" type="button">
                {embeddedAds[4].cta}
              </button>
            </aside>

            <aside className="ad-slot ad-slot--embedded">
              <p className="eyebrow">Premium slot</p>
              <h3>{embeddedAds[5].title}</h3>
              <p>{embeddedAds[5].copy}</p>
              <button className="button primary" type="button">
                {embeddedAds[5].cta}
              </button>
            </aside>

            <aside className="ad-slot ad-slot--embedded">
              <p className="eyebrow">Night offer</p>
              <h3>{embeddedAds[6].title}</h3>
              <p>{embeddedAds[6].copy}</p>
              <button className="button secondary" type="button">
                {embeddedAds[6].cta}
              </button>
            </aside>

            <Footer />

            <div className="ad-popup-layer" aria-label="Promotional popups">
              {popupAds.map((ad) =>
                visiblePopups[ad.id] ? (
                  <aside key={ad.id} className={`ad-popup-card ad-popup-card--${ad.id}`}>
                    <button
                      className="ad-slot__close"
                      type="button"
                      aria-label={`Close ${ad.title}`}
                      onClick={() =>
                        setVisiblePopups((current) => ({
                          ...current,
                          [ad.id]: false,
                        }))
                      }
                    >
                      ×
                    </button>
                    <p className="eyebrow">Popup ad</p>
                    <h3>{ad.title}</h3>
                    <p>{ad.copy}</p>
                    <button className="button primary" type="button">
                      {ad.cta}
                    </button>
                  </aside>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
