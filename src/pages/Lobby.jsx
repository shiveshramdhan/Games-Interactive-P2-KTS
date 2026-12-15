import { Link } from "react-router";

const Lobby = () => {
  return (
    <main className="page-screen">
      <h1 className="page-title">Lobby</h1>
      <p>Kies waar je naartoe wilt.</p>
      <Link className="button-start" to="/game">
        Naar het speelscherm
      </Link>
      <Link className="button-start" to="/cards">
        Naar het kaartenoverzicht
      </Link>
      <Link className="button-start" to="/uitleg">
        Speluitleg
      </Link>
    </main>
  );
};

export default Lobby;