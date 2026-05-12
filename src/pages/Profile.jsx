import { useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1>My Profile</h1>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          style={styles.image}
        />

        <h2>{username}</h2>

        <p>React Developer Trainee</p>

        <div style={styles.infoSection}>
          <p><strong>Email/Username:</strong> {username}</p>
          <p><strong>Department:</strong> Engineering</p>
          <p><strong>Location:</strong> Mumbai</p>
        </div>

        <button
          style={styles.button}
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9"
  },

  card: {
    width: "400px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100px",
    margin: "20px 0"
  },

  infoSection: {
    textAlign: "left",
    marginTop: "20px"
  },

  button: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#1e293b",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Profile;