import './GameDetailPage.css';

const GameDetailPage = ({ game, onBack }) => {
  if (!game) {
    return null;
  }

  return (
    <div className="game-detail-page">
      <button className="back-button" type="button" onClick={onBack}>
        ← Back to lobby
      </button>

      <div className="detail-card">
        <img className="detail-image" src={game.image} alt={game.title} />

        <div className="detail-content">
          <span className="detail-tag">{game.tag}</span>
          <h2>{game.title}</h2>
          <p>{game.desc ?? 'Fresh picks for every mood.'}</p>
          <p>
            Jump into a high-energy experience with crisp visuals, fast pacing, and a bold reward loop built for nonstop play.
          </p>

          <div className="detail-actions">
            <button className="button primary" type="button">Launch game</button>
            <button className="button secondary" type="button">Add to favorites</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetailPage;
