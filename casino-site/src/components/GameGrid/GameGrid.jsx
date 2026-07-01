import './GameGrid.css';

const GameGrid = ({ games }) => {
  return (
    <div className="hero-game-panel" id="games">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Featured</p>
          <h2>All Games</h2>
        </div>
        <span className="panel-count">{games.length} games</span>
      </div>

      <div className="games-grid">
        {games.map((game, index) => (
          <article className="game-card" key={game.title} style={{ animationDelay: `${index * 70}ms` }}>
            <img className="game-image" src={game.image} alt={game.title} />
            <div className="game-card-body">
              <span className="game-tag">{game.tag}</span>
              <h3>{game.title}</h3>
              <p>{game.desc ?? 'Fresh picks for every mood.'}</p>
              <a className="play-button" href="#offers">Play now</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default GameGrid;
