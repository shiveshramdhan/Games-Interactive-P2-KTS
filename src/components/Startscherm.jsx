import { Link } from "react-router";

const StartScherm = () => {
  return (
    <main className="start-screen">
      <h1 className="title">Duelora</h1>
      <button className="button-start" type="button">
        <Link to="/lobby">Start Game</Link>
      </button>
    </main>
  );
};

export default StartScherm;
