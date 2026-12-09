import { useEffect, useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
import { request } from "../api/request";
//components
import NoteDetails from "../components/NoteDetails";
import NoteForm from "../components/NoteForm";
//variable
const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const Home = () => {
  const { notes, dispatch } = useNoteContext();
  const [error, setError] = useState(null);
  const fetchNotes = async () => {
    setError(null);
    try {
      const json = await request(API_URL);
      dispatch({ type: "SET_NOTES", payload: json });
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [dispatch]);
  return (
    <div className="home">
      <NoteForm />

      <section className="list-side">
        <h2>Saved Notes</h2>
        {error && (
          <div className="error">
            <p>{error}</p>
            <button onClick={fetchNotes}>Retry</button>
          </div>
        )}

        {!error && notes === null && <p className="empty">Loading...</p>}
        {notes && notes.length === 0 && (
          <p className="empty">There are no notes yet</p>
        )}
        {notes &&
          notes.map((note) => <NoteDetails key={note._id} note={note} />)}
      </section>
    </div>
  );
};

export default Home;
