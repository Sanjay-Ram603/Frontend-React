function Sidebar({ activeTab, setActiveTab }) {

  return (
    <div style={styles.sidebar}>

      <div
        style={
          activeTab === "home"
            ? styles.activeItem
            : styles.item
        }
        onClick={() => setActiveTab("home")}
      >
        Home
      </div>

      <div
        style={
          activeTab === "tasks"
            ? styles.activeItem
            : styles.item
        }
        onClick={() => setActiveTab("tasks")}
      >
        Tasks
      </div>

    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    backgroundColor: "#f0f0f0",
    minHeight: "calc(100vh - 60px)",
    paddingTop: "20px"
  },

  item: {
    padding: "15px",
    cursor: "pointer"
  },

  activeItem: {
    padding: "15px",
    cursor: "pointer",
    backgroundColor: "#222",
    color: "white"
  }
};

export default Sidebar;