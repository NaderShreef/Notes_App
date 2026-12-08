import { useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
import { formatCleanDate } from "../utils/formatDate";

//variable
const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const NoteDetails = ({ note }) => {
  const { dispatch } = useNoteContext();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const handleDelete = async () => {
    try {
      const response = await fetch(`${API_URL}/${note._id}`, {
        method: "DELETE",
      });
      const json = await response.json();
      if (response.ok) {
        dispatch({ type: "DELETE_NOTE", payload: json });
      } else if (response.status === 404) {
        dispatch({ type: "DELETE_NOTE", payload: note });
      } else {
        setError(json.message);
      }
    } catch (err) {
      setError("Could not reach the server");
    }
  };
  const handleSave = async () => {
    try {
      const response = await fetch(`${API_URL}/${note._id}`, {
        method: "PUT",
        body: JSON.stringify({ title, content }),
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
    setContent(note.content);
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
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
          className={emptyFields.includes("content") ? "input-error" : ""}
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
        <p>{note.content}</p>

        <div className="actions">
          <p>Created at: {formatCleanDate(note.createdAt)}</p>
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
