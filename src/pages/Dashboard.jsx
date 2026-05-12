import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {

  const [activeTab, setActiveTab] = useState("home");

  const [showWelcome, setShowWelcome] = useState(false);

  const animationStyle = `
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(25%);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
`;

  const navigate = useNavigate();

  useEffect(() => {

  const shouldShowWelcome =
    sessionStorage.getItem("showWelcome");

  if (shouldShowWelcome === "true") {

    setShowWelcome(true);

    sessionStorage.removeItem("showWelcome");

    setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
  }

}, []);

  const handleLogout = () => {

    localStorage.removeItem("username");

    navigate("/");
  };

  return (
    <div>

      <style>{animationStyle}</style>

      <Navbar onLogout={handleLogout} />

      <div style={styles.layout}>

        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div style={styles.content}>

          {showWelcome && (

        <div style={styles.welcomeBanner}>

        <div>
        Welcome to Dashboard 🎉
        </div>

        <span
        style={styles.closeBtn}
        onClick={() => setShowWelcome(false)}
        >
           ✖
        </span>

        </div>
      )}

          {activeTab === "home" && (

            <div>

              <h1>Dashboard Overview</h1>

              <p style={styles.welcomeText}>
                Welcome to the employee dashboard.
                Track your tasks and monitor activities here.
              </p>

              <div style={styles.cardContainer}>

                <div style={styles.card}>
                  <h2>10</h2>
                  <p>Total Tasks</p>
                </div>

                <div style={styles.card}>
                  <h2>7</h2>
                  <p>Completed Tasks</p>
                </div>

                <div style={styles.card}>
                  <h2>3</h2>
                  <p>Pending Tasks</p>
                </div>

              </div>

              <div style={styles.section}>

                <h2>Recent Activity</h2>

                <ul>
                  <li>Completed React Login Page</li>
                  <li>Updated Dashboard UI</li>
                  <li>Reviewed assigned tasks</li>
                </ul>

              </div>

              <div style={styles.section}>

                <h2>Company Announcements</h2>

                <ul>
                  <li>React training session scheduled for Friday.</li>
                  <li>Project demo submission deadline is Monday.</li>
                  <li>Team meeting at 4 PM today.</li>
                </ul>

              </div>

            </div>
          )}

          {activeTab === "tasks" && (

            <div>

              <h1>My Tasks</h1>

              <p style={styles.welcomeText}>
                Below are your assigned tasks and progress.
              </p>

              <div style={styles.taskCard}>
                <h3>Create Login Page</h3>
                <p>Status: Completed</p>
                <p>Priority: High</p>
              </div>

              <div style={styles.taskCard}>
                <h3>Create Sidebar Navigation</h3>
                <p>Status: In Progress</p>
                <p>Priority: Medium</p>
              </div>
              

              <div style={styles.taskCard}>
                <h3>Responsive UI Improvements</h3>
                <p>Status: Pending</p>
                <p>Priority: High</p>
              </div>

              <div style={styles.section}>

                <h2>Task Progress</h2>

                <div style={styles.progressContainer}>
                  <div style={styles.progressBar}></div>
                </div>

                <p>70% Tasks Completed</p>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

const styles = {

  welcomeBanner: {
  position: "fixed",
  top: "20px",
  right: "20px",
  backgroundColor: "#22c55e",
  color: "white",
  padding: "15px 20px",
  borderRadius: "10px",
  fontWeight: "bold",
  fontSize: "16px",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  zIndex: 1000,
  animation: "slideIn 3s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minWidth: "280px"
},

  closeBtn: {
  marginLeft: "15px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px"
},

  layout: {
    display: "flex"
  },

  content: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f8fafc",
    minHeight: "100vh"
  },

  welcomeText: {
    marginTop: "10px",
    color: "#555",
    lineHeight: "1.6"
  },

  cardContainer: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "180px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)"
  },

  section: {
    marginTop: "30px",
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)"
  },

  taskCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "15px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)"
  },

  progressContainer: {
    width: "100%",
    height: "20px",
    backgroundColor: "#ddd",
    borderRadius: "10px",
    marginTop: "10px"
  },

  progressBar: {
    width: "70%",
    height: "100%",
    backgroundColor: "#22c55e",
    borderRadius: "10px"
  }
};

export default Dashboard;