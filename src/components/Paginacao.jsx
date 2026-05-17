function Paginacao({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="pagination">
      <button
        onClick={() =>
          setCurrentPage((prev) => Math.max(prev - 1, 1))
        }
        disabled={currentPage === 1}
      >
        Anterior
      </button>

      <span>
        Página {currentPage} de {totalPages || 1}
      </span>

      <button
        onClick={() =>
          setCurrentPage((prev) =>
            Math.min(prev + 1, totalPages)
          )
        }
        disabled={currentPage === totalPages || totalPages === 0}
      >
        Próxima
      </button>
    </div>
  );
}

export default Paginacao;