import { Link } from "react-router";

const handCards = [
  { name: "Snelle aanval", type: "Aanval", cost: 1, description: "Breng 6 schade toe." },
  { name: "Schild", type: "Verdediging", cost: 1, description: "Krijg 5 verdediging." },
  { name: "Zware slag", type: "Aanval", cost: 2, description: "Breng 10 schade toe." },
];

function HealthBar({ name, current, total, color }) {
  const percentage = (current / total) * 100;

  return (
    <div className="health">
      <div className="health-label">
        <span>{name}</span>
        <strong>{current} / {total} HP</strong>
      </div>
      <div
        className="health-track"
        role="progressbar"
        aria-label={`${name} levenspunten`}
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <span className={`health-fill ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

const Lobby = () => {
  return (
    <main className="battle-page">
      <header className="battle-header">
        <div>
          <p className="eyebrow">DUELORA · GEVECHT</p>
          <h1>Jouw beurt</h1>
        </div>
        <div className="turn-badge">Beurt 1</div>
      </header>
      <nav aria-label="Navigatie">
        <Link className="button-start" to="/game">Naar het speelscherm</Link>
        <Link className="button-start" to="/cards">Naar het kaartenoverzicht</Link>
        <Link className="button-start" to="/uitleg">Speluitleg</Link>
      </nav>

      <section className="arena" aria-label="Speelveld">
        <article className="fighter-panel player-panel">
          <p className="fighter-side">Jij</p>
          <h2>De Reiziger</h2>
          <HealthBar name="Levenspunten" current={30} total={30} color="player-health" />
          <div className="player-stats">
            <div className="stat"><span>Energie</span><strong>3 / 3</strong></div>
            <div className="stat"><span>Verdediging</span><strong>5</strong></div>
          </div>
        </article>

        <div className="arena-divider" aria-hidden="true">
          <span>VS</span>
        </div>

        <article className="fighter-panel enemy-panel">
          <p className="fighter-side">Huidige vijand</p>
          <h2>Schaduwwezen</h2>
          <HealthBar name="Levenspunten" current={24} total={30} color="enemy-health" />
          <p className="enemy-intent">Bereidt een aanval voor</p>
        </article>
      </section>

      <section className="hand-section" aria-labelledby="hand-title">
        <div className="hand-heading">
          <div>
            <p className="eyebrow">KIES JE ACTIE</p>
            <h2 id="hand-title">Jouw hand</h2>
          </div>
          <span className="card-count">3 kaarten</span>
        </div>
        <div className="card-hand">
          {handCards.map((card) => (
            <article className="game-card" key={card.name}>
              <div className="card-topline">
                <span>{card.type}</span>
                <strong aria-label={`${card.cost} energie`}>{card.cost} energie</strong>
              </div>
              <h3>{card.name}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Lobby;
