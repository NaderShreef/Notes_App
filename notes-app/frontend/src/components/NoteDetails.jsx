import { useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";

//variable
const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const NoteDetails = ({ note }) => {
  const { dispatch } = useNoteContext();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const handleDelete = async () => {
    const response = await fetch(`${API_URL}/${note._id}`, {
      method: "DELETE",
    });
    const json = await response.json();
    if (response.ok) {
      dispatch({ type: "DELETE_NOTE", payload: json });
    }
  };
  const handleSave = async () => {
    try {
      const response = await fetch(`${API_URL}/${note._id}`, {
        method: "PATCH",
        body: JSON.stringify({ title, body }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await response.json();

      if (!response.ok) {
        setError(json.message);
        setEmptyFields(json.emptyFields || []);
        return;
      }

      dispatch({ type: "UPDATE_NOTE", payload: json });
      setError(null);
      setEmptyFields([]);
      setIsEditing(false);
    } catch (err) {
      setError("Could not reach the server");
    }
  };
  const handleCancel = () => {
    setTitle(note.title);
    setBody(note.body);
    setError(null);
    setEmptyFields([]);
    setIsEditing(false);
  };
  if (isEditing) {
    return (
      <div className="note-card editing">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className={emptyFields.includes("title") ? "input-error" : ""}
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Body"
          className={emptyFields.includes("body") ? "input-error" : ""}
        />
        {error && <p className="error">{error}</p>}
        <div className="actions">
          <button className="secondary" onClick={handleCancel}>
            Cancel
          </button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    );
  } else {
    return (
      <div className="note-card">
        <h3>{note.title}</h3>
        <p>{note.body}</p>
        <div className="actions">
          <button className="secondary" onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button className="danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    );
  }
};
export default NoteDetails;
