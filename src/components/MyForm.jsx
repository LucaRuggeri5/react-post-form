import { useState } from "react";

const MyForm = () => {
  // stato dei campi del form
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  // gestione cambiamenti nei campi del form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // gestione invio form
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts", formData)
      .then((res) => {
        console.log("Post creato:", res.data);
      })
      .catch((err) => console.error("Errore:", err));
  };

  return (
    <div className="container mt-4">
      <h2>Crea un nuovo post</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded bg-light">

        {/* Autore */}
        <div className="mb-3">
          <label className="form-label">Autore</label>
          <input
            type="text"
            name="author"
            className="form-control"
            required
            value={formData.author}
            onChange={handleChange}
          />
        </div>

        {/* Titolo */}
        <div className="mb-3">
          <label className="form-label">Titolo</label>
          <input
            type="text"
            name="title"
            className="form-control"
            required
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        {/* Testo */}
        <div className="mb-3">
          <label className="form-label">Testo del post</label>
          <textarea
            name="body"
            rows="5"
            className="form-control"
            required
            value={formData.body}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Checkbox pubblico */}
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            name="public"
            id="public"
            className="form-check-input"
            checked={formData.public}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="public">
            Rendi pubblico il post
          </label>
        </div>

        {/* Pulsante submit */}
        <button type="submit" className="btn btn-primary">
          Pubblica
        </button>
      </form>
    </div>
  );
};

export default MyForm;
