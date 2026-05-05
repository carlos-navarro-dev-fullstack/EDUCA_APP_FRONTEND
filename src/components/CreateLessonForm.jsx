import { useState } from "react";
import api from "../api/api";

export default function CreateLessonForm({ moduleId, onLessonCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    setLoading(true);

    try {
      const res = await api.post("/courses/lessons/", {
        title,
        content,
        module: moduleId,
        order: 1,
      });

      setTitle("");
      setContent("");

      if (onLessonCreated) {
        onLessonCreated(res.data);
      }

    } catch (err) {
      console.log("ERROR CREATING LESSON:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Lesson title"
        style={styles.input}
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
        style={styles.textarea}
      />

      <button style={styles.button} disabled={loading}>
        {loading ? "Creating..." : "Add Lesson"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ddd",
  },

  textarea: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    minHeight: "60px",
  },

  button: {
    padding: "8px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};