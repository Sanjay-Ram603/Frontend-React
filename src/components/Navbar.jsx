import { useNavigate } from "react-router-dom";

function Navbar({ onLogout }) {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  return (
    <div style={styles.navbar}>

      <div>
        <h2>Employee Dashboard</h2>
      </div>

      <div style={styles.rightSection}>

        <span style={styles.username}>
          Welcome, {username}
        </span>

        <button
          style={styles.btn}
          onClick={() => navigate("/profile")}
        >
          My Profile
        </button>

        <button style={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

const styles = {

  navbar: {
    height: "70px",
    backgroundColor: "#1e293b",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px"
  },

  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  username: {
    fontWeight: "bold"
  },

  btn: {
    padding: "8px 14px",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px"
  },

  logoutBtn: {
    padding: "8px 14px",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
    backgroundColor: "#ef4444",
    color: "white"
  }
};

export default Navbar;