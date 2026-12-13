import { useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
import { request } from "../api/request";
import { formatCleanDate } from "../utils/formatDate";

const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const NoteDetails = ({ note }) => {
  const { dispatch } = useNoteContext();
  const [isEditing, setIsEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const [busy, setBusy] = useState(false);

  const handleDelete = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const json = await request(`${API_URL}/${note._id}`, {
        method: "DELETE",
      });
      dispatch({ type: "DELETE_NOTE", payload: json });
    } catch (err) {
      if (err.status === 404) {
        dispatch({ type: "DELETE_NOTE", payload: note });
      } else {
        setError(err.message);
        setConfirmingDelete(false);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const json = await request(`${API_URL}/${note._id}`, {
        method: "PUT",
        body: JSON.stringify({ title, content }),
        headers: { "Content-Type": "application/json" },
      });
      dispatch({ type: "UPDATE_NOTE", payload: json });
      setError(null);
      setEmptyFields([]);
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
      setEmptyFields(err.emptyFields || []);
    } finally {
      setBusy(false);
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
          placeholder="Title"
          maxLength={40}
          className={emptyFields.includes("title") ? "input-error" : ""}
          onChange={(e) => {
            setTitle(e.target.value);
            setEmptyFields((prev) => prev.filter((f) => f !== "title"));
          }}
        />
        <small className="char-count">{title.length}/40</small>
        <textarea
          value={content}
          placeholder="Content"
          className={emptyFields.includes("content") ? "input-error" : ""}
          onChange={(e) => {
            setContent(e.target.value);
            setEmptyFields((prev) => prev.filter((f) => f !== "content"));
          }}
        />
        {error && <p className="error">{error}</p>}
        <div className="actions">
          <button className="secondary" onClick={handleCancel} disabled={busy}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={busy}>
            {busy ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <p>{formatCleanDate(note.createdAt)}</p>
      {error && <p className="error">{error}</p>}

      {confirmingDelete ? (
        <div className="confirm-delete">
          <span>Delete this note?</span>
          <div className="actions">
            <button
              className="secondary"
              onClick={() => setConfirmingDelete(false)}
              disabled={busy}
            >
              Cancel
            </button>
            <button
              className="danger-solid"
              onClick={handleDelete}
              disabled={busy}
            >
              {busy ? "Deleting..." : "Yes, delete"}
            </button>
          </div>
        </div>
      ) : (
        <div className="actions">
          <button
            className="secondary"
            onClick={() => setIsEditing(true)}
            disabled={busy}
          >
            Edit
          </button>
          <button
            className="danger"
            onClick={() => setConfirmingDelete(true)}
            disabled={busy}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default NoteDetails;
