import { Link } from "react-router";

const Kaartenoverzicht = () => {
  return (
    <main className="page-screen">
      <h1 className="page-title">Kaartenoverzicht</h1>
      <p>Bekijk hier de kaarten van het spel.</p>
      <Link className="button-start" to="/game">
        Terug naar het spel
      </Link>
    </main>
  );
};

export default Kaartenoverzicht;
