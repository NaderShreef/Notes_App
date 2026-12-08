import { useEffect, useState } from "react";
import { useNoteContext } from "../hooks/useNoteContext";
//components
import NoteDetails from "../components/NoteDetails";
import NoteForm from "../components/NoteForm";
//variable
const API_URL = `${import.meta.env.VITE_API_URL}/notes`;

const Home = () => {
  const { notes, dispatch } = useNoteContext();
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch(API_URL);
        const json = await response.json();

        if (!response.ok) {
          setError(json.message);
          return;
        }
        dispatch({ type: "SET_NOTES", payload: json });
      } catch (err) {
        setError("Could not load notes");
      }
    };
    fetchNotes();
  }, [dispatch]);

  return (
    <div className="home">
      <NoteForm />

      <section className="list-side">
        <h2>Saved Notes</h2>
        {error && <p className="error">{error}</p>}
        {!error && notes === null && <p className="empty">Loading...</p>}
        {notes && notes.length === 0 && <p className="empty">No notes yet</p>}
        {notes &&
          notes.map((note) => <NoteDetails key={note._id} note={note} />)}
      </section>
    </div>
  );
};

export default Home;
