import "../styles/RefundCard.css";
function ItemSolicitacao({ refund }) {
  function statusClass(status) {
    switch (status) {
      case "Aprovado":
        return "approved";

      case "Recusado":
        return "rejected";

      default:
        return "pending";
    }
  }

  return (
    <div className="refund-card">
  <div>
    <h3>{refund.title}</h3>

    <p>{refund.category}</p>

    <p>{refund.description}</p>

    <a
  className="proof-btn"
  href={refund.fileUrl}
  target="_blank"
  rel="noreferrer"
>
  Ver comprovante
</a>
  </div>

  <div>
    <h2>R$ {refund.value}</h2>

    <span
      className={`status ${statusClass(refund.status)}`}
    >
      {refund.status}
    </span>
  </div>
</div>
  );
}

export default ItemSolicitacao;