import PlayersList from "./PlayersList";
function App() {
  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f3f5",
        backgroundImage:
          "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
        paddingBottom: "40px"
      }}
    >
      <PlayersList />
    </div>
  );
}

export default App;