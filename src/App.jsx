import { useEffect, useState } from "react";
import Header from "./components/Header";
import SolicitacaoForm from "./components/SolicitacaoForm";
import ListaSolicitacoes from "./components/ListaSolicitacoes";
import SearchBar from "./components/SearchBar";

function App() {
  const [refunds, setRefunds] = useState(() => {
    const saved = localStorage.getItem("refunds");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem("refunds", JSON.stringify(refunds));
  }, [refunds]);

  function addRefund(refund) {
    setRefunds((prev) => [refund, ...prev]);
  }

  const filteredRefunds = refunds.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header setShowForm={setShowForm} />

      <div className="container">
        {showForm && (
          <SolicitacaoForm addRefund={addRefund} />
        )}

        <SearchBar search={search} setSearch={setSearch} />

        <ListaSolicitacoes refunds={filteredRefunds} />
      </div>
    </div>
  );
}

export default App;