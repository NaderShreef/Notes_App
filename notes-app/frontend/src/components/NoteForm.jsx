import { useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
import { request } from "../api/request";

const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const NoteForm = () => {
  const { dispatch } = useNoteContext();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);

    try {
      const json = await request(API_URL, {
        method: "POST",
        body: JSON.stringify({ title, content }),
        headers: { "Content-Type": "application/json" },
      });
      setTitle("");
      setContent("");
      setError(null);
      setEmptyFields([]);
      dispatch({ type: "CREATE_NOTE", payload: json });
    } catch (err) {
      setError(err.message);
      setEmptyFields(err.emptyFields || []);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="form-side">
      <h2>What's on your mind?</h2>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          placeholder="Title"
          maxLength={40}
          className={emptyFields.includes("title") ? "input-error" : ""}
          onChange={(e) => setTitle(e.target.value)}
        />
        <small className="char-count">{title.length}/40</small>
        <textarea
          value={content}
          placeholder="Content"
          className={emptyFields.includes("content") ? "input-error" : ""}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save Note"}
        </button>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
};

export default NoteForm;
