import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import CreateLessonForm from "../components/CreateLessonForm";
import api from "../api/api";

export default function LessonPlayer() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const lessonId = searchParams.get("lesson");

  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);

  useEffect(() => {
    api.get(`/courses/${id}/`)
      .then(res => {
        const data = res.data;
        setCourse(data);

        const modules = data.modules || [];

        const allLessons = modules.flatMap(m => m.lessons || []);

        if (allLessons.length === 0) {
          setCurrentLesson(null);
          return;
        }

        const firstLesson = allLessons[0];

        const selected =
          allLessons.find(l => l.id === Number(lessonId)) ||
          firstLesson;

        setCurrentLesson(selected);
      })
      .catch(err => {
        console.log("ERROR LESSON PLAYER:", err.response?.data || err.message);
      });
  }, [id, lessonId]);

  const handleComplete = () => {
    if (!currentLesson) return;

    api.post(`/courses/lessons/${currentLesson.id}/complete/`)
      .then(() => {
        alert("Lesson completed!");
      })
      .catch(err => {
        console.log("ERROR COMPLETE:", err.response?.data || err.message);
      });
  };

  if (!course) {
    return (
      <>
        <Header />
        <p style={styles.loading}>Loading...</p>
      </>
    );
  }

  const modules = course.modules || [];

  return (
    <>
      <Header />

      <div style={styles.container}>
        {/* PLAYER */}
        <div style={styles.player}>
          {currentLesson ? (
            <>
              <h2>{currentLesson.title}</h2>
              <p>{currentLesson.content}</p>

              <button style={styles.button} onClick={handleComplete}>
                Mark as completed
              </button>
            </>
          ) : (
            <p style={styles.empty}>
              Este curso aún no tiene lecciones
            </p>
          )}
        </div>

        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <h3>Lessons</h3>

          {modules.length === 0 ? (
            <p>No modules yet</p>
          ) : (
            modules.map(module => (
              <div key={module.id} style={styles.module}>
                <h4>{module.title}</h4>

                {/* LESSONS */}
                {(module.lessons || []).length === 0 ? (
                  <p style={styles.emptySmall}>No lessons</p>
                ) : (
                  module.lessons.map(lesson => (
                    <div
                      key={lesson.id}
                      style={{
                        ...styles.lessonItem,
                        background:
                          lesson.id === currentLesson?.id
                            ? "#e0e7ff"
                            : "transparent",
                      }}
                      onClick={() => setCurrentLesson(lesson)}
                    >
                      {lesson.title}
                    </div>
                  ))
                )}

                {/* CREATE LESSON FORM */}
                <CreateLessonForm
                  moduleId={module.id}
                  onLessonCreated={(newLesson) => {
                    setCourse(prev => {
                      const updatedModules = prev.modules.map(m => {
                        if (m.id !== module.id) return m;

                        return {
                          ...m,
                          lessons: [
                            ...(m.lessons || []),
                            newLesson,
                          ],
                        };
                      });

                      return { ...prev, modules: updatedModules };
                    });
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    display: "flex",
    paddingTop: "70px",
    height: "100vh",
  },

  empty: {
    marginTop: "20px",
    color: "#666",
    fontSize: "14px",
  },

  emptySmall: {
    color: "#888",
    fontSize: "13px",
    marginLeft: "10px",
  },

  loading: {
    textAlign: "center",
    marginTop: "80px",
  },

  player: {
    flex: 3,
    padding: "30px",
    background: "#fff",
  },

  sidebar: {
    flex: 1,
    background: "#f9fafb",
    padding: "20px",
    overflowY: "auto",
    borderLeft: "1px solid #ddd",
  },

  module: {
    marginBottom: "20px",
  },

  lessonItem: {
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  button: {
    marginTop: "20px",
    padding: "10px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};