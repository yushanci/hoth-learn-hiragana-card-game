export const GameHeader = ({ score, moves, onReset }) => {
  return (
    <div className="game-header">
      
      <div className="header-top">
        <h1>Learn Japanese Hiragana</h1>
        <button className="reset-btn" onClick={onReset}>
          Restart
        </button>
      </div>

      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">Matches:</span>
          <span className="stat-value">{score}</span>
        </div>

        <div className="stat-item">
          <span className="stat-label">Attempts:</span>
          <span className="stat-value">{moves}</span>
        </div>
      </div>

    </div>
  );
};