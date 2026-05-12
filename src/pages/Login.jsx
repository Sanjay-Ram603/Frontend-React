import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {

  localStorage.setItem("username", email);

sessionStorage.setItem("showWelcome", "true");

navigate("/dashboard");
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login Page</h2>

        <input
          type="text"
          placeholder="Enter Email or Username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Login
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
    backgroundColor: "#f5f5f5"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "15px"
  },

  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Login;