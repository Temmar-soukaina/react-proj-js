import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div style={{ padding: "30px 20px" }}>
      <h2
        style={{
          textAlign: "center",
          color: "#495057",
          fontWeight: "bold",
          marginBottom: "30px"
        }}
      >
        Mes joueurs préférés
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px"
        }}
      >
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </div>
    </div>
  );
}

export default PlayersList;