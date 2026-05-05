import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";

export default function Header() {
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>EducaApp</h2>

      <button style={styles.button} onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}

const styles = {
  header: {
    height: "60px",
    background: "#4f46e5",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },
  logo: {
    margin: 0,
  },
  button: {
    background: "white",
    color: "#4f46e5",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};