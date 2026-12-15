import { Link } from "react-router";

const Speluitleg = () => {
  return (
    <main className="page-screen">
      <h1 className="page-title">Speluitleg</h1>
      <p>
        Duelora is een kaartspel. Bekijk het kaartenoverzicht om de kaarten te
        leren kennen en ga naar het speelscherm om te spelen.
      </p>
      <p>
        Vanuit de lobby kun je op elk moment naar het speelscherm, het
        kaartenoverzicht of deze uitleg navigeren.
      </p>
      <Link className="button-start" to="/lobby">
        Terug naar de lobby
      </Link>
    </main>
  );
};

export default Speluitleg;
