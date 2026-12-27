import { Card } from "react-bootstrap";

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image
}) {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "15px",
        border: "1px solid #dee2e6",
        borderRadius: "14px",
        backgroundColor: "#f8f9fa",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{
          height: "200px",
          objectFit: "cover",
          filter: "grayscale(20%)"
        }}
      />

      <Card.Body
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1
        }}
      >
        <Card.Title
          style={{
            color: "#343a40",
            fontWeight: "bold",
            fontSize: "1.15rem",
            marginBottom: "10px"
          }}
        >
          {name}
        </Card.Title>

        <Card.Text
          style={{
            color: "#6c757d",
            fontSize: "0.9rem",
            lineHeight: "1.7",
            flexGrow: 1
          }}
        >
          <strong style={{ color: "#495057" }}>Équipe :</strong> {team}
          <br />
          <strong style={{ color: "#495057" }}>Nationalité :</strong> {nationality}
          <br />
          <strong style={{ color: "#495057" }}>Numéro :</strong> {jerseyNumber}
          <br />
          <strong style={{ color: "#495057" }}>Âge :</strong> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Player;