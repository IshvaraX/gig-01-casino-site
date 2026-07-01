import { FaBars, FaSearch, FaWallet } from 'react-icons/fa';
import './TopNav.css';

const TopNav = ({ menuOpen, onToggleMenu, searchTerm, onSearchChange }) => {
  return (
    <nav className="top-nav">
      <div className="top-nav-left">
        <button className="icon-button" aria-label="Open menu" onClick={onToggleMenu}>
          <FaBars />
        </button>
        <div className="brand">Placeholder</div>
      </div>

      <div className="top-nav-center">
        <label className="search-box" htmlFor="game-search">
          <FaSearch />
          <input
            id="game-search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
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
  );
};

export default TopNav;
