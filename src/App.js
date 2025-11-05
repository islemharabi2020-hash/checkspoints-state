import React from "react";

class App extends React.Component {
  state = {
    Person: {
      fullName: "Harrabi Islem",
      bio: "A passionate web developer who loves React and modern UI design.",
      imgSrc:
        "/AI-Software-Engineer.png",
      profession: "Frontend Developer",
    },
    shows: false,
    mountedTime: 0,
    darkMode: false,
  };

  handleToggle = () => {
    this.setState({ shows: !this.state.shows });
  };

  toggleDarkMode = () => {
    this.setState({ darkMode: !this.state.darkMode });
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { Person, shows, mountedTime, darkMode } = this.state;

    // 🌈 Main app container
    const appStyle = {
      fontFamily: "'Poppins', sans-serif",
      textAlign: "center",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: darkMode
        ? "linear-gradient(135deg, #141E30, #243B55)"
        : "linear-gradient(135deg, #a1c4fd, #c2e9fb, #e0c3fc, #8ec5fc)",
      backgroundSize: "400% 400%",
      color: darkMode ? "#eee" : "#333",
      transition: "all 0.6s ease-in-out",
    };

    // 🧍‍♀️ Profile Card
    const cardStyle = {
      background: darkMode ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.9)",
      borderRadius: "25px",
      padding: "30px",
      width: "300px",
      boxShadow: darkMode
        ? "0 8px 25px rgba(255,255,255,0.15)"
        : "0 10px 30px rgba(0,0,0,0.15)",
      textAlign: "center",
      marginTop: "25px",
      backdropFilter: "blur(6px)",
      animation: "fadeIn 0.8s ease-in-out",
    };

    // 🖼 Profile Image
    const imgStyle = {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.4)",
      transition: "0.4s ease",
    };

    // 🎨 Button style
    const buttonStyle = {
      backgroundColor: "#6C63FF",
      color: "white",
      border: "none",
      padding: "12px 25px",
      borderRadius: "30px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
      margin: "10px",
      boxShadow: "0 4px 10px rgba(108,99,255,0.4)",
      transition: "all 0.3s ease",
    };

    const modeButtonStyle = {
      ...buttonStyle,
      backgroundColor: "#FFB347",
      boxShadow: "0 4px 10px rgba(255,179,71,0.4)",
    };

    return (
      <div style={appStyle}>
        <h1 style={{ marginBottom: "20px", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          🌸 React Class Component 🌸
        </h1>

        <div>
          <button
            onClick={this.handleToggle}
            style={buttonStyle}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          <button
            onClick={this.toggleDarkMode}
            style={modeButtonStyle}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {shows && (
          <div style={cardStyle}>
            <img
              src={Person.imgSrc}
              alt="Profile"
              style={imgStyle}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            />
            <h2 style={{ color: darkMode ? "#b3a9ff" : "#6C63FF" }}>
              {Person.fullName}
            </h2>
            <h3 style={{ fontWeight: "500", color: darkMode ? "#ddd" : "#555" }}>
              {Person.profession}
            </h3>
            <p style={{ color: darkMode ? "#ccc" : "#777", fontSize: "14px" }}>
              {Person.bio}
            </p>
          </div>
        )}

        <p style={{ marginTop: "30px", color: darkMode ? "#eee" : "#444" }}>
          ⏱ Component mounted for <strong>{mountedTime}</strong> seconds
        </p>
      </div>
    );
  }
}

export default App;
