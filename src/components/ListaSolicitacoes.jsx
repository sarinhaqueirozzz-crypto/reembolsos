import { useState, useEffect } from "react";

import ItemSolicitacao from "./ItemSolicitacao";

import Paginacao from "./Paginacao";

function ListaSolicitacoes({ refunds }) {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [refunds]);

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const endIndex = startIndex + itemsPerPage;

  const currentItems = refunds.slice(
    startIndex,
    endIndex
  );

  const totalPages = Math.ceil(
    refunds.length / itemsPerPage
  );

  return (
    <div className="refund-list">
      {currentItems.length > 0 ? (
        currentItems.map((refund) => (
          <ItemSolicitacao
            key={refund.id}
            refund={refund}
          />
        ))
      ) : (
        <p>Nenhuma solicitação encontrada.</p>
      )}

      <Paginacao
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default ListaSolicitacoes;