import { Link } from "react-router";

const StartScherm = () => {
  return (
    <main className="start-screen">
      <h1 className="title">Duelora</h1>
      <Link className="button-start" to="/lobby">
        Start Game
      </Link>
    </main>
  );
};

export default StartScherm;
