import "../styles/Header.css";

function Header({ setShowForm }) {
  return (
    <header className="header">
      <div>
        <h1>Reembolsos</h1>

        <p>
          Gerencie solicitações internas
        </p>
      </div>

      <button
        onClick={() => setShowForm(true)}
      >
        + Nova solicitação
      </button>
    </header>
  );
}

export default Header;