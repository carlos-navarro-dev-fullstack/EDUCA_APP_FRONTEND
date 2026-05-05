import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import api from "../api/api";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/courses/dashboard/")
      .then(res => setData(res.data))
      .catch(err => console.log("ERROR DASHBOARD:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      setEnrollingId(courseId);

      await api.post(`/courses/${courseId}/enroll/`);

      // 👇 actualización SIN reload
      setData(prev => ({
        ...prev,
        recommended: prev.recommended.filter(c => c.id !== courseId),
        my_courses: [
          ...prev.my_courses,
          {
            course_id: courseId,
            course_title: "Nuevo curso",
            progress: 0
          }
        ]
      }));

    } catch (err) {
      console.log("ERROR ENROLL:", err);
    } finally {
      setEnrollingId(null);
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <p style={styles.loading}>Loading dashboard...</p>
      </>
    );
  }

  return (
    <>
      <Header />

      <div style={styles.container}>
        <h1 style={styles.title}>Dashboard</h1>

        {/* STATS */}
        <div style={styles.stats}>
          <StatCard value={data.my_courses.length} label="My Courses" />
          <StatCard value={data.recommended.length} label="Recommended" />
        </div>

        {/* CONTINUE WATCHING */}
        <Section title="Continue Watching">
          {data.continue_watching.length === 0 ? (
            <Empty text="No tienes nada en progreso 👀" />
          ) : (
            <div style={styles.grid}>
              {data.continue_watching.map(item => (
                <Card
                  key={item.lesson_id}
                  onClick={() =>
                    navigate(`/courses/${item.course_id}?lesson=${item.lesson_id}`)
                  }
                >
                  <h3>{item.course_title}</h3>
                  <p style={styles.lesson}>{item.lesson_title}</p>

                  <ProgressBar value={item.progress_percent} />

                  <p style={styles.progressText}>
                    {Math.floor(item.last_position_seconds / 60)} min watched
                  </p>
                </Card>
              ))}
            </div>
          )}
        </Section>

        {/* MY COURSES */}
        <Section title="My Courses">
          {data.my_courses.length === 0 ? (
            <Empty text="No tienes cursos aún 🚀" />
          ) : (
            <div style={styles.grid}>
              {data.my_courses.map(c => (
                <Card
                  key={c.course_id}
                  onClick={() => navigate(`/courses/${c.course_id}`)}
                >
                  <h3>{c.course_title}</h3>

                  <ProgressBar
                    value={c.progress}
                    success={c.progress === 100}
                  />

                  <p style={styles.progressText}>
                    {c.progress}% completed
                  </p>
                </Card>
              ))}
            </div>
          )}
        </Section>

        {/* RECOMMENDED */}
        <Section title="Recommended">
          {data.recommended.length === 0 ? (
            <Empty text="No hay recomendaciones aún 👀" />
          ) : (
            <div style={styles.grid}>
              {data.recommended.map(c => (
                <Card
                  key={c.id}
                  onClick={() => navigate(`/courses/${c.id}`)}
                >
                  <h3>{c.title}</h3>
                  <p style={styles.description}>{c.description}</p>

                  <button
                    style={styles.button}
                    disabled={enrollingId === c.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnroll(c.id);
                    }}
                  >
                    {enrollingId === c.id ? "Inscribiendo..." : "Inscribirse"}
                  </button>
                </Card>
              ))}
            </div>
          )}
        </Section>
      </div>
    </>
  );
}

/* ================= COMPONENTES ================= */

const Section = ({ title, children }) => (
  <section style={styles.section}>
    <h2 style={styles.sectionTitle}>{title}</h2>
    {children}
  </section>
);

const Card = ({ children, onClick }) => (
  <div
    style={styles.card}
    onClick={onClick}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
  >
    {children}
  </div>
);

const StatCard = ({ value, label }) => (
  <div style={styles.statCard}>
    <h3>{value}</h3>
    <p>{label}</p>
  </div>
);

const Empty = ({ text }) => (
  <p style={{ color: "#666" }}>{text}</p>
);

const ProgressBar = ({ value, success }) => (
  <div style={styles.progressBar}>
    <div
      style={{
        ...styles.progressFill,
        width: `${value}%`,
        background: success ? "#16a34a" : "#4f46e5",
      }}
    >
      <span style={styles.progressLabel}>{value}%</span>
    </div>
  </div>
);

/* ================= STYLES ================= */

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

  stats: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  },

  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
    minWidth: "140px",
    textAlign: "center",
  },

  section: {
    marginTop: "30px",
  },

  sectionTitle: {
    marginBottom: "15px",
    fontSize: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "all 0.2s ease",
    cursor: "pointer",
  },

  lesson: {
    fontSize: "14px",
    color: "#4f46e5",
  },

  progressBar: {
    width: "100%",
    height: "10px",
    background: "#e5e7eb",
    borderRadius: "10px",
    marginTop: "10px",
  },

  progressFill: {
    height: "100%",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "flex-end",
    paddingRight: "5px",
    color: "white",
    fontSize: "11px",
  },

  progressLabel: {
    fontWeight: "bold",
  },

  progressText: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#555",
  },

  description: {
    fontSize: "14px",
    color: "#666",
  },

  button: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "8px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  loading: {
    textAlign: "center",
    marginTop: "50px",
  },
};