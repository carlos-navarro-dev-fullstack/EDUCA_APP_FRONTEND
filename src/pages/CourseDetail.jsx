import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import Header from "../components/Header";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    api.get(`/courses/${id}/`)
      .then(res => {
        setCourse(res.data);
      })
      .catch(err => {
        console.log("ERROR COURSE DETAIL:", err.response?.data || err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <p style={styles.loading}>Loading course...</p>
      </>
    );
  }

  if (!course) {
    return (
      <>
        <Header />
        <p style={styles.error}>No se pudo cargar el curso</p>
      </>
    );
  }

  const modules = course.modules || [];

  return (
    <>
      <Header />

      <div style={styles.container}>
        <h1 style={styles.title}>{course.title}</h1>
        <p style={styles.description}>{course.description}</p>

        <h2 style={styles.sectionTitle}>Modules</h2>

        {modules.length === 0 ? (
          <p>Este curso aún no tiene módulos</p>
        ) : (
          modules.map(m => (
            <div key={m.id} style={styles.module}>
              <h3 style={styles.moduleTitle}>{m.title}</h3>

              {m.lessons?.length > 0 ? (
                <ul style={styles.list}>
                  {m.lessons.map(l => (
                    <li key={l.id} style={styles.lesson}>
                      {l.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={styles.empty}>No hay lecciones aún</p>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "40px",
    paddingTop: "90px",
    background: "#f5f7fa",
    minHeight: "100vh",
  },

  title: {
    fontSize: "28px",
    marginBottom: "10px",
  },

  description: {
    color: "#555",
    marginBottom: "20px",
  },

  sectionTitle: {
    marginTop: "20px",
    fontSize: "20px",
  },

  module: {
    marginTop: "20px",
    padding: "15px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  moduleTitle: {
    marginBottom: "10px",
  },

  list: {
    paddingLeft: "20px",
  },

  lesson: {
    marginBottom: "5px",
  },

  empty: {
    color: "#888",
    fontSize: "14px",
  },

  loading: {
    textAlign: "center",
    marginTop: "60px",
  },

  error: {
    textAlign: "center",
    marginTop: "60px",
    color: "red",
  },
};