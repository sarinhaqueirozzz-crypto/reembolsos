import { useState } from "react";

function SolicitacaoForm({ addRefund }) {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  function handleFile(e) {
    const selected = e.target.files[0];

    if (!selected) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "application/pdf",
    ];

    if (!allowedTypes.includes(selected.type)) {
      setError("Arquivo inválido. Use PNG, JPG ou PDF.");
      return;
    }

    setError("");
    setFile(selected);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !value || !category || !description || !file) {
      setError("Preencha todos os campos.");
      return;
    }

    const statusList = ["Pendente", "Aprovado", "Recusado"];

    const newRefund = {
      id: Date.now(),
      title,
      value,
      category,
      description,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      status:
        statusList[Math.floor(Math.random() * statusList.length)],
    };

    addRefund(newRefund);

    setTitle("");
    setValue("");
    setCategory("");
    setDescription("");
    setFile(null);
    setError("");
  }

  return (
    <form className="refund-form" onSubmit={handleSubmit}>
      <h2>Nova Solicitação</h2>

      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Valor"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Selecione uma categoria</option>
        <option value="Alimentação">Alimentação</option>
        <option value="Transporte">Transporte</option>
        <option value="Hospedagem">Hospedagem</option>
        <option value="Outros">Outros</option>
      </select>

      <textarea
        placeholder="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label className="file-upload">
  <span>Escolher arquivo</span>

  <input
    type="file"
    onChange={handleFile}
  />
</label>

      {file && (
        <p className="file-name">
          Arquivo selecionado: {file.name}
        </p>
      )}

      <button type="submit">
        Enviar solicitação
      </button>
    </form>
  );
}

export default SolicitacaoForm;
