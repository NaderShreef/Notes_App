import { useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
//variable
const API_URL = `${import.meta.env.VITE_API_URL}/notes`;
const NoteForm = () => {
  const { dispatch } = useNoteContext();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ title, content }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await response.json();

      if (!response.ok) {
        setError(json.message);
        setEmptyFields(json.emptyFields || []);
        return;
      }

      setTitle("");
      setContent("");
      setError(null);
      setEmptyFields([]);
      dispatch({ type: "CREATE_NOTE", payload: json });
    } catch (err) {
      setError("Could not reach the server");
    }
  };
  return (
    <section className="form-side">
      <h2>What's on your mind?</h2>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          placeholder="Title"
          className={emptyFields.includes("title") ? "input-error" : ""}
        />
        <textarea
          onChange={(e) => setContent(e.target.value)}
          value={content}
          placeholder="Content"
          className={emptyFields.includes("content") ? "input-error" : ""}
        />
        <button type="submit">Save Note</button>
        {
          <p className="error">
            {emptyFields.length > 0 ? `Please write a title` : error}
          </p>
        }
      </form>
    </section>
  );
};
export default NoteForm;
